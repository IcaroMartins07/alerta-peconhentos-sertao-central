import { AssistantError } from "./assistant-http";
import { assistantConfigured, persistentStoreConfigured } from "./assistant-config";
const usesRedis = (): boolean =>
  assistantConfigured() && persistentStoreConfigured();
import {
  acquirePersistentLease,
  releasePersistentLease,
  reserveJob,
  releaseJob,
} from "./assistant-store";
interface Job {
  id: string;
  tabId: string;
  controller: AbortController;
}
interface SessionState {
  leases: Map<string, { tabId: string; expires: number }>;
  jobs: Map<string, Job>;
}
const sessionGlobal = globalThis as typeof globalThis & {
  apAssistantSessions?: SessionState;
};
const state = (sessionGlobal.apAssistantSessions ??= {
  leases: new Map(),
  jobs: new Map(),
});
export async function acquireSession(
  visitor: string,
  tabId: string,
): Promise<void> {
  if (usesRedis()) {
    await acquirePersistentLease(visitor, tabId);
    return;
  }
  const now = Date.now();
  for (const [id, lease] of state.leases)
    if (lease.expires < now && !state.jobs.has(id)) state.leases.delete(id);
  const previous = state.leases.get(visitor);
  if (previous && previous.tabId !== tabId && previous.expires > now)
    throw new AssistantError(
      409,
      "OTHER_TAB",
      "O chat já está aberto em outra aba deste navegador.",
    );
  state.leases.set(visitor, { tabId, expires: now + 120000 });
}
export async function endSession(
  visitor: string,
  tabId: string,
): Promise<void> {
  if (usesRedis()) {
    await releasePersistentLease(visitor, tabId);
  }
  if (state.leases.get(visitor)?.tabId === tabId) state.leases.delete(visitor);
  const job = state.jobs.get(visitor);
  if (job?.tabId === tabId) job.controller.abort();
}
export function cancelJob(
  visitor: string,
  tabId: string,
  jobId?: string,
): void {
  const job = state.jobs.get(visitor);
  if (job && job.tabId === tabId && (!jobId || job.id === jobId))
    job.controller.abort();
}
export async function runExclusive<T>(
  visitor: string,
  tabId: string,
  jobId: string,
  requestSignal: AbortSignal,
  work: (signal: AbortSignal) => Promise<T>,
): Promise<T> {
  await acquireSession(visitor, tabId);
  if (state.jobs.has(visitor))
    throw new AssistantError(
      409,
      "BUSY",
      "Há uma resposta em andamento. Aguarde a conclusão.",
    );
  const controller = new AbortController();
  const job: Job = { id: jobId, tabId, controller };
  state.jobs.set(visitor, job);
  let persistent = false;
  try {
    if (usesRedis()) {
      await reserveJob(visitor, jobId);
      persistent = true;
    }
    return await work(
      AbortSignal.any([
        controller.signal,
        requestSignal,
        AbortSignal.timeout(65000),
      ]),
    );
  } finally {
    if (state.jobs.get(visitor) === job) state.jobs.delete(visitor);
    if (persistent) await releaseJob(visitor, jobId).catch(() => {});
  }
}
