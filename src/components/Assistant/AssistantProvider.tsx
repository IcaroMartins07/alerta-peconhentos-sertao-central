"use client";
import {
  createContext,
  useContext,
  useState,
  useRef,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import {
  assistantReplySchema,
  type AssistantReply,
  type Quotas,
} from "@/schemas/assistant";
import { useSingleAssistantTab } from "@/hooks/useSingleAssistantTab";
import type { ChatMessage, ChatJob, TabLockState } from "@/types/assistant";
interface AssistantContextValue {
  active: boolean;
  activate: () => void;
  deactivate: () => void;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  lock: TabLockState;
  lockMessage: string;
  retry: () => void;
  mode: "guide" | "ai";
  quotas: Quotas | undefined;
  messages: ChatMessage[];
  queue: ChatJob[];
  current: ChatJob | null;
  submit: (text: string, photo?: File) => boolean;
  steer: (text: string) => Promise<void>;
  stop: () => void;
  clear: () => void;
  removeQueued: (id: string) => void;
  analyzePhoto: (photo: File, detail: boolean) => Promise<AssistantReply>;
}
const AssistantContext = createContext<AssistantContextValue | null>(null);
interface ExtendedJob extends ChatJob {
  detail?: boolean;
}
interface Completion {
  resolve: (reply: AssistantReply) => void;
  reject: (error: Error) => void;
}
export function AssistantProvider({
  children,
}: {
  children: ReactNode;
}): React.JSX.Element {
  const [active, setActive] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const session = useSingleAssistantTab(active);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [queue, setQueue] = useState<ExtendedJob[]>([]);
  const [current, setCurrent] = useState<ExtendedJob | null>(null);
  const working = useRef(false);
  const transport = useRef<AbortController | null>(null);
  const currentRef = useRef<ExtendedJob | null>(null);
  const completions = useRef(new Map<string, Completion>());
  const urls = useRef(new Set<string>());
  const activate = useCallback(() => setActive(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const openDrawer = useCallback(() => {
    setActive(true);
    setDrawerOpen(true);
  }, []);
  const enqueue = useCallback(
    (
      text: string,
      photo?: File,
      detail?: boolean,
      first = false,
    ): ExtendedJob | null => {
      if (
        session.status !== "ready" ||
        queue.length >= 5 ||
        text.length > 2000 ||
        (!text.trim() && !photo)
      )
        return null;
      const imageUrl = photo ? URL.createObjectURL(photo) : undefined;
      if (imageUrl) urls.current.add(imageUrl);
      const job: ExtendedJob = {
        id: crypto.randomUUID(),
        text: text.trim() || "Analisar a fotografia enviada",
        photo,
        imageUrl,
        detail,
      };
      setMessages((items) => [
        ...items,
        {
          id: job.id,
          role: "user",
          text: job.text,
          imageUrl,
          status: "queued",
        },
      ]);
      setQueue((items) => (first ? [job, ...items] : [...items, job]));
      return job;
    },
    [queue.length, session.status],
  );
  const submit = useCallback(
    (text: string, photo?: File): boolean => !!enqueue(text, photo),
    [enqueue],
  );
  const analyzePhoto = useCallback(
    (photo: File, detail: boolean): Promise<AssistantReply> => {
      const job = enqueue("Analisar a fotografia enviada", photo, detail);
      if (!job)
        return Promise.reject(
          new Error("Aguarde a abertura do assistente ou a conclusão da fila."),
        );
      return new Promise((resolve, reject) =>
        completions.current.set(job.id, { resolve, reject }),
      );
    },
    [enqueue],
  );
  const stop = useCallback((): void => {
    const job = currentRef.current;
    if (!job) return;
    void fetch("/api/assistente/sessao", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "cancel",
        tabId: session.tabId,
        jobId: job.id,
      }),
    }).catch(() => {});
    transport.current?.abort();
    setMessages((items) =>
      items.map((message) =>
        message.id === job.id ? { ...message, status: "cancelled" } : message,
      ),
    );
  }, [session.tabId]);
  const steer = useCallback(
    async (text: string): Promise<void> => {
      const previous = currentRef.current;
      if (!previous) {
        submit(text);
        return;
      }
      const combined = `Pergunta anterior: ${previous.text.slice(0, 700)}\nOrientação do usuário: ${text.slice(0, 1200)}`;
      if (!enqueue(combined, previous.photo, previous.detail, true)) return;
      await fetch("/api/assistente/sessao", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "cancel",
          tabId: session.tabId,
          jobId: previous.id,
        }),
      }).catch(() => {});
      transport.current?.abort();
      setMessages((items) =>
        items.map((message) =>
          message.id === previous.id
            ? { ...message, status: "cancelled" }
            : message,
        ),
      );
    },
    [enqueue, session.tabId, submit],
  );
  const removeQueued = useCallback((id: string): void => {
    setQueue((items) => items.filter((job) => job.id !== id));
    setMessages((items) =>
      items.map((message) =>
        message.id === id ? { ...message, status: "cancelled" } : message,
      ),
    );
    completions.current
      .get(id)
      ?.reject(new Error("Solicitação removida da fila."));
    completions.current.delete(id);
  }, []);
  const clear = useCallback((): void => {
    stop();
    setQueue([]);
    setMessages([]);
    for (const completion of completions.current.values())
      completion.reject(new Error("Conversa limpa."));
    completions.current.clear();
    for (const url of urls.current) URL.revokeObjectURL(url);
    urls.current.clear();
  }, [stop]);
  const deactivate = useCallback((): void => {
    clear();
    setActive(false);
    setDrawerOpen(false);
  }, [clear]);
  useEffect(() => {
    if (
      working.current ||
      current ||
      session.status !== "ready" ||
      !queue.length
    )
      return;
    const job = queue[0];
    working.current = true;
    currentRef.current = job;
    setCurrent(job);
    setQueue((items) => items.filter((item) => item.id !== job.id));
    setMessages((items) =>
      items.map((message) =>
        message.id === job.id ? { ...message, status: "running" } : message,
      ),
    );
    const controller = new AbortController();
    transport.current = controller;
    const history = messages
      .filter((message) => message.status === "done" && message.id !== job.id)
      .slice(-8)
      .map((message) => ({
        role: message.role,
        text: message.text.slice(0, 6000),
      }));
    const execute = async (): Promise<void> => {
      try {
        let response: Response | undefined;
        for (let attempt = 0; attempt < 36; attempt++) {
          const form = job.photo ? new FormData() : null;
          if (form && job.photo) {
            form.set("photo", job.photo);
            form.set("tabId", session.tabId);
            form.set("jobId", job.id);
            form.set("detail", String(job.detail ?? false));
            form.set("question", job.text);
          }
          response = await fetch(
            job.photo ? "/api/assistente/foto" : "/api/assistente/chat",
            {
              method: "POST",
              headers: form
                ? undefined
                : { "Content-Type": "application/json" },
              body:
                form ||
                JSON.stringify({
                  tabId: session.tabId,
                  jobId: job.id,
                  message: job.text,
                  history,
                }),
              signal: controller.signal,
            },
          );
          if (response.status !== 409) break;
          const busy: unknown = await response.clone().json();
          if (
            !busy ||
            typeof busy !== "object" ||
            !("code" in busy) ||
            busy.code !== "BUSY"
          )
            break;
          await new Promise((resolve) => setTimeout(resolve, 2000));
          controller.signal.throwIfAborted();
        }
        if (!response) throw new Error("Não foi possível enviar a mensagem.");
        const data: unknown = await response.json();
        controller.signal.throwIfAborted();
        if (!response.ok)
          throw new Error(
            data &&
              typeof data === "object" &&
              "error" in data &&
              typeof data.error === "string"
              ? data.error
              : "Não foi possível concluir a solicitação.",
          );
        const parsed = assistantReplySchema.safeParse(data);
        if (!parsed.success)
          throw new Error("Não foi possível validar a resposta recebida.");
        const reply = parsed.data;
        if (reply.quotas) session.setQuotas(reply.quotas);
        setMessages((items) => [
          ...items.map((message) =>
            message.id === job.id
              ? { ...message, status: "done" as const }
              : message,
          ),
          {
            id: crypto.randomUUID(),
            role: "assistant",
            text: reply.text,
            status: "done",
            reply,
          },
        ]);
        completions.current.get(job.id)?.resolve(reply);
      } catch (error: unknown) {
        if (!controller.signal.aborted) {
          const text =
            error instanceof Error
              ? error.message
              : "O assistente está indisponível. Tente novamente.";
          setMessages((items) => [
            ...items.map((message) =>
              message.id === job.id
                ? { ...message, status: "error" as const }
                : message,
            ),
            {
              id: crypto.randomUUID(),
              role: "assistant",
              text,
              status: "error",
            },
          ]);
          completions.current.get(job.id)?.reject(new Error(text));
        } else {
          completions.current
            .get(job.id)
            ?.reject(new Error("Solicitação interrompida."));
        }
      } finally {
        completions.current.delete(job.id);
        working.current = false;
        currentRef.current = null;
        transport.current = null;
        setCurrent(null);
      }
    };
    void execute();
  }, [queue, current, session, messages]);
  useEffect(
    () => () => {
      transport.current?.abort();
      for (const url of urls.current) URL.revokeObjectURL(url);
      for (const completion of completions.current.values())
        completion.reject(new Error("Sessão encerrada."));
    },
    [],
  );
  return (
    <AssistantContext.Provider
      value={{
        active,
        activate,
        deactivate,
        drawerOpen,
        openDrawer,
        closeDrawer,
        lock: session.status,
        lockMessage: session.message,
        retry: () => {
          setActive(true);
          session.retry();
        },
        mode: session.mode,
        quotas: session.quotas,
        messages,
        queue,
        current,
        submit,
        steer,
        stop,
        clear,
        removeQueued,
        analyzePhoto,
      }}
    >
      {children}
    </AssistantContext.Provider>
  );
}
export function useAssistant(): AssistantContextValue {
  const value = useContext(AssistantContext);
  if (!value) throw new Error("AssistantProvider ausente");
  return value;
}
