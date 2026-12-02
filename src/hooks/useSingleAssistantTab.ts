"use client";
import { useCallback, useEffect, useState } from "react";
import { z } from "zod";
import { quotasSchema, type Quotas } from "@/schemas/assistant";
import type { TabLockState } from "@/types/assistant";
const sessionSchema = z.object({
  mode: z.enum(["guide", "ai"]),
  quotas: quotasSchema.optional(),
});
export function useSingleAssistantTab(enabled: boolean): {
  tabId: string;
  status: TabLockState;
  mode: "guide" | "ai";
  quotas: Quotas | undefined;
  setQuotas: (value: Quotas) => void;
  retry: () => void;
  message: string;
} {
  const [tabId] = useState(() => crypto.randomUUID());
  const [status, setStatus] = useState<TabLockState>("idle");
  const [mode, setMode] = useState<"guide" | "ai">("guide");
  const [quotas, setQuotas] = useState<Quotas>();
  const [message, setMessage] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const retry = useCallback(() => setRetryCount((value) => value + 1), []);
  useEffect(() => {
    if (!enabled) {
      return;
    }
    if (!navigator.locks) {
      queueMicrotask(() => {
        setStatus("unsupported");
        setMessage(
          "Este navegador não oferece bloqueio seguro entre abas. Use um navegador atualizado para acessar o assistente.",
        );
      });
      return;
    }
    let disposed = false;
    let release: (() => void) | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const endServerSession = (): void => {
      void fetch("/api/assistente/sessao", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "release", tabId }),
        keepalive: true,
      }).catch(() => {});
    };
    const attempt = async (): Promise<void> => {
      if (disposed) return;
      setStatus("checking");
      setMessage("");
      await navigator.locks.request(
        "ap-assistant-active-tab",
        { ifAvailable: true },
        async (lock) => {
          if (disposed) return;
          if (!lock) {
            setStatus("blocked");
            setMessage(
              "O assistente já está aberto em outra aba deste navegador. Feche ou encerre o assistente na outra aba para usar aqui.",
            );
            timer = setTimeout(() => void attempt(), 5000);
            return;
          }
          try {
            const response = await fetch("/api/assistente/sessao", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ action: "acquire", tabId }),
            });
            if (disposed) {
              endServerSession();
              return;
            }
            if (!response.ok) {
              setStatus(response.status === 409 ? "blocked" : "error");
              setMessage(
                response.status === 409
                  ? "O assistente está em uso em outra aba. Aguarde ou encerre a outra sessão."
                  : "Não foi possível abrir o assistente agora. Verifique a conexão.",
              );
              return;
            }
            const result = sessionSchema.safeParse(await response.json());
            if (!result.success) throw new Error("Sessão inválida");
            if (disposed) {
              endServerSession();
              return;
            }
            setMode(result.data.mode);
            setQuotas(result.data.quotas);
            setStatus("ready");
            await new Promise<void>((resolve) => {
              release = resolve;
              if (disposed) resolve();
            });
          } catch {
            if (!disposed) {
              setStatus("error");
              setMessage(
                "Não foi possível abrir o assistente. Verifique a conexão e tente novamente.",
              );
            }
          }
        },
      );
    };
    const onPageHide = (): void => {
      release?.();
      endServerSession();
    };
    const onPageShow = (event: PageTransitionEvent): void => {
      if (event.persisted) retry();
    };
    window.addEventListener("pagehide", onPageHide);
    window.addEventListener("pageshow", onPageShow);
    queueMicrotask(() => void attempt());
    return () => {
      disposed = true;
      if (timer) clearTimeout(timer);
      release?.();
      endServerSession();
      window.removeEventListener("pagehide", onPageHide);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [enabled, retryCount, tabId, retry]);
  return {
    tabId,
    status: enabled ? status : "idle",
    mode,
    quotas,
    setQuotas,
    retry,
    message,
  };
}
