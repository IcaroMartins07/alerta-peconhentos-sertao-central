import { NextRequest, NextResponse } from "next/server";
import { assistantReplySchema, chatRequestSchema } from "@/schemas/assistant";
import { visitorFor, setVisitorCookie } from "@/lib/server/visitor";
import { runExclusive } from "@/lib/server/assistant-session";
import { assistantConfigured } from "@/lib/server/assistant-config";
import {
  cacheGet,
  cacheSet,
  reserveBudget,
  privateCacheKey,
  remainingBudget,
} from "@/lib/server/assistant-store";
import {
  assertSameOrigin,
  readBoundedJson,
  AssistantError,
} from "@/lib/server/assistant-http";
import { assistantErrorResponse } from "@/lib/server/assistant-response";
import { answerFromGuide } from "@/lib/assistant-guide";
import { isUnsafeInput, SCOPE_REFUSAL } from "@/lib/assistant-policy";
import { askGemini } from "@/lib/server/gemini";
import { hospitalAnswer } from "@/lib/hospital-intent";
export const maxDuration = 70;
export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    assertSameOrigin(request);
    const parsed = chatRequestSchema.safeParse(await readBoundedJson(request));
    if (!parsed.success)
      throw new AssistantError(
        400,
        "INPUT",
        "Envie uma pergunta de até 2.000 caracteres.",
      );
    const visitor = visitorFor(request);
    const input = parsed.data;
    const reply = await runExclusive(
      visitor.id,
      input.tabId,
      input.jobId,
      request.signal,
      async (signal) => {
        if (
          isUnsafeInput(input.message) ||
          input.history.some((item) => isUnsafeInput(item.text))
        )
          return { mode: "guide" as const, text: SCOPE_REFUSAL, sources: [] };
        const hospital = await hospitalAnswer(input.message, input.history);
        if (hospital) return hospital;
        if (!assistantConfigured()) return answerFromGuide(input.message);
        const key = privateCacheKey(visitor.id, input.message, input.history);
        const cached: unknown = await cacheGet(key);
        const cache = assistantReplySchema.safeParse(cached);
        if (cache.success)
          return {
            ...cache.data,
            cached: true,
            quotas: await remainingBudget(visitor.id),
          };
        const quotas = await reserveBudget(visitor.id, "text");
        const result = await askGemini(input, signal);
        signal.throwIfAborted();
        await cacheSet(key, result);
        return { ...result, quotas };
      },
    );
    const response = NextResponse.json(reply, {
      headers: { "Cache-Control": "no-store" },
    });
    setVisitorCookie(response, visitor.newCookie);
    return response;
  } catch (error: unknown) {
    return assistantErrorResponse(error);
  }
}
