import type { AssistantReply } from "@/schemas/assistant";
export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  status?: "queued" | "running" | "done" | "cancelled" | "error";
  imageUrl?: string;
  reply?: AssistantReply;
}
export interface ChatJob {
  id: string;
  text: string;
  photo?: File;
  imageUrl?: string;
}
export type TabLockState =
  "idle" | "checking" | "ready" | "blocked" | "unsupported" | "error";
