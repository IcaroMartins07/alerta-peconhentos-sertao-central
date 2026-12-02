import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";
import { createHash, randomUUID } from "node:crypto";
import { AssistantError } from "./assistant-http";
import { DEFAULT_GEMINI_MODEL, intSetting } from "./assistant-config";
import { POLICY_VERSION } from "../assistant-policy";
import type { Quotas } from "@/schemas/assistant";
export const RESERVE_QUOTA_SCRIPT = `
local user = tonumber(redis.call('GET', KEYS[1]) or '0')
local global = tonumber(redis.call('GET', KEYS[2]) or '0')
local time = redis.call('TIME'); local now = tonumber(time[1]) * 1000 + math.floor(tonumber(time[2]) / 1000)
redis.call('ZREMRANGEBYSCORE', KEYS[3], '-inf', now - 60000)
local minute = redis.call('ZCARD', KEYS[3])
local cap = tonumber(ARGV[1]); local globalcap = tonumber(ARGV[2]); local cost = tonumber(ARGV[3]); local rpm = tonumber(ARGV[4])
if user >= cap then return 1 end
if global + cost > globalcap then return 2 end
if minute + cost > rpm then return 3 end
redis.call('INCR', KEYS[1]); redis.call('EXPIRE', KEYS[1], 172800)
redis.call('INCRBY', KEYS[2], cost); redis.call('EXPIRE', KEYS[2], 172800)
for i=1,cost do redis.call('ZADD', KEYS[3], now, ARGV[5] .. ':' .. i) end; redis.call('EXPIRE', KEYS[3], 120)
return 0`;
export const OWN_LEASE_SCRIPT = `local owner = redis.call('GET', KEYS[1]); if owner and owner ~= ARGV[1] then return 0 end; redis.call('SET', KEYS[1], ARGV[1], 'EX', 120); return 1`;
const RELEASE_SCRIPT = `if redis.call('GET', KEYS[1]) == ARGV[1] then return redis.call('DEL', KEYS[1]) end; return 0`;
let client: Redis | undefined;
export function redisClient(): Redis {
  if (
    !process.env.UPSTASH_REDIS_REST_URL ||
    !process.env.UPSTASH_REDIS_REST_TOKEN
  )
    throw new AssistantError(
      503,
      "STORE",
      "O assistente está indisponível no momento. Tente novamente mais tarde.",
    );
  client ??= new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL,
    token: process.env.UPSTASH_REDIS_REST_TOKEN,
    retry: false,
  });
  return client;
}
export function dayKey(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Fortaleza",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}
export function privateCacheKey(
  visitor: string,
  question: string,
  history: unknown,
  image?: Buffer,
): string {
  const digest = createHash("sha256")
    .update(visitor)
    .update(POLICY_VERSION)
    .update(process.env.GEMINI_MODEL || DEFAULT_GEMINI_MODEL)
    .update(question.normalize("NFKC").trim().toLowerCase())
    .update(JSON.stringify(history));
  if (image) digest.update(image);
  return `ap:cache:${digest.digest("hex")}`;
}
export async function acquirePersistentLease(
  visitor: string,
  tabId: string,
): Promise<void> {
  if (
    (await redisClient().eval<unknown[], number>(
      OWN_LEASE_SCRIPT,
      [`ap:lease:${visitor}`],
      [tabId],
    )) !== 1
  )
    throw new AssistantError(
      409,
      "OTHER_TAB",
      "O chat já está aberto em outra aba deste navegador.",
    );
}
export async function releasePersistentLease(
  visitor: string,
  tabId: string,
): Promise<void> {
  await redisClient().eval(RELEASE_SCRIPT, [`ap:lease:${visitor}`], [tabId]);
}
export async function reserveBudget(
  visitor: string,
  kind: "text" | "photo",
): Promise<Quotas> {
  const redis = redisClient();
  const limiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(
      Math.max(1, intSetting("AI_REQUESTS_PER_MINUTE", 3, 3)),
      "1 m",
    ),
    prefix: "ap:rate",
    analytics: false,
  });
  if (!(await limiter.limit(visitor)).success)
    throw new AssistantError(
      429,
      "MINUTE_LIMIT",
      "Aguarde um minuto antes de enviar outra mensagem.",
    );
  const day = dayKey();
  const cap =
    kind === "photo"
      ? intSetting("AI_PHOTOS_PER_DAY", 2)
      : intSetting("AI_TEXT_PER_DAY", 5);
  const cost = 1;
  const code = await redis.eval<unknown[], number>(
    RESERVE_QUOTA_SCRIPT,
    [
      `ap:quota:${visitor}:${day}:${kind}`,
      `ap:global:${day}`,
      "ap:global-minute",
    ],
    [
      cap,
      intSetting("AI_GLOBAL_CALLS_PER_DAY", 0),
      cost,
      intSetting("AI_GLOBAL_CALLS_PER_MINUTE", 3, 3),
      randomUUID(),
    ],
  );
  if (code === 1)
    throw new AssistantError(
      429,
      "DAILY_LIMIT",
      "Você atingiu seu limite diário de utilização da IA. Tente novamente amanhã.",
    );
  if (code === 2 || code === 3)
    throw new AssistantError(
      429,
      "GLOBAL_LIMIT",
      "O assistente atingiu o limite de utilização disponível no momento. Tente novamente mais tarde.",
    );
  if (code !== 0)
    throw new AssistantError(
      503,
      "STORE",
      "Não foi possível confirmar o limite de uso. Tente novamente mais tarde.",
    );
  return remainingBudget(visitor);
}
export async function remainingBudget(visitor: string): Promise<Quotas> {
  const day = dayKey();
  const counts = await redisClient().mget<number[]>(
    `ap:quota:${visitor}:${day}:text`,
    `ap:quota:${visitor}:${day}:photo`,
  );
  return {
    textRemaining: Math.max(
      0,
      intSetting("AI_TEXT_PER_DAY", 5) - Number(counts[0] ?? 0),
    ),
    photoRemaining: Math.max(
      0,
      intSetting("AI_PHOTOS_PER_DAY", 2) - Number(counts[1] ?? 0),
    ),
  };
}
export async function reserveJob(
  visitor: string,
  jobId: string,
): Promise<void> {
  const success = await redisClient().set(`ap:job:${visitor}`, jobId, {
    nx: true,
    ex: 90,
  });
  if (!success)
    throw new AssistantError(
      409,
      "BUSY",
      "Há uma resposta em andamento. Aguarde a conclusão.",
    );
}
export async function releaseJob(
  visitor: string,
  jobId: string,
): Promise<void> {
  await redisClient().eval(RELEASE_SCRIPT, [`ap:job:${visitor}`], [jobId]);
}
