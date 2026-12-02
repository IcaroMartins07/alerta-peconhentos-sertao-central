export const DEFAULT_GEMINI_MODEL = "gemini-3.5-flash-lite";

export function intSetting(name: string, fallback: number, max = 500): number {
  const raw = process.env[name];
  if (!raw) return fallback;
  const value = Number(raw);
  return Number.isInteger(value) && value >= 0 && value <= max
    ? value
    : fallback;
}
/** Redis é opcional: sem ele, cotas, cache e sessões ficam em memória. */
export function persistentStoreConfigured(): boolean {
  return (
    !!process.env.UPSTASH_REDIS_REST_URL &&
    !!process.env.UPSTASH_REDIS_REST_TOKEN
  );
}
export function assistantConfigured(): boolean {
  return (
    !!process.env.GEMINI_API_KEY &&
    (process.env.VISITOR_SIGNING_SECRET?.length ?? 0) >= 32 &&
    process.env.AI_FREE_TIER_CONFIRMED === "true" &&
    intSetting("AI_GLOBAL_CALLS_PER_DAY", 0) > 0 &&
    (process.env.GEMINI_MODEL || DEFAULT_GEMINI_MODEL) === DEFAULT_GEMINI_MODEL
  );
}
