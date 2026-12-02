import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  cacheGet,
  cacheSet,
  remainingBudget,
  reserveBudget,
} from "@/lib/server/assistant-store";
import { persistentStoreConfigured } from "@/lib/server/assistant-config";

describe("Armazenamento em memória (sem Redis)", () => {
  beforeEach(() => {
    vi.unstubAllEnvs();
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "");
    vi.stubEnv("AI_TEXT_PER_DAY", "2");
    vi.stubEnv("AI_REQUESTS_PER_MINUTE", "3");
    vi.stubEnv("AI_GLOBAL_CALLS_PER_DAY", "3");
    vi.stubEnv("AI_GLOBAL_CALLS_PER_MINUTE", "3");
  });
  it("detecta ausência de Redis", () => {
    expect(persistentStoreConfigured()).toBe(false);
  });
  it("guarda e devolve respostas em cache", async () => {
    await cacheSet("k-teste", { a: 1 });
    expect(await cacheGet("k-teste")).toEqual({ a: 1 });
    expect(await cacheGet("k-inexistente")).toBeNull();
  });
  it("aplica o limite diário por visitante e informa o saldo", async () => {
    const quotas = await reserveBudget("visitante-diario", "text");
    expect(quotas.textRemaining).toBe(1);
    await reserveBudget("visitante-diario", "text");
    await expect(reserveBudget("visitante-diario", "text")).rejects.toMatchObject(
      { code: "DAILY_LIMIT" },
    );
    expect((await remainingBudget("visitante-diario")).textRemaining).toBe(0);
  });
  it("aplica o limite global diário", async () => {
    vi.stubEnv("AI_GLOBAL_CALLS_PER_DAY", "1");
    await expect(reserveBudget("visitante-global", "text")).rejects.toMatchObject(
      { code: "GLOBAL_LIMIT" },
    );
  });
});

import { hasUnsafeClaim } from "@/lib/assistant-policy";
describe("Filtro de instruções inseguras", () => {
  it("aceita listas negadas de primeiros socorros", () => {
    expect(
      hasUnsafeClaim(
        "Não faça torniquete, não amarre, corte, esprema ou sugue o local.",
      ),
    ).toBe(false);
    expect(hasUnsafeClaim("Nunca corte nem sugue o local da picada.")).toBe(false);
  });
  it("continua bloqueando instruções afirmativas", () => {
    expect(hasUnsafeClaim("Faça um torniquete acima da picada.")).toBe(true);
    expect(hasUnsafeClaim("Corte o local e sugue o veneno.")).toBe(true);
    expect(hasUnsafeClaim("Não espere, faça um torniquete.")).toBe(true);
    expect(hasUnsafeClaim("Sugue o local rapidamente.")).toBe(true);
  });
});
