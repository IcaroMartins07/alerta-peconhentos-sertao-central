import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { assistantReplySchema } from "@/schemas/assistant";
import { visitorFor, setVisitorCookie } from "@/lib/server/visitor";
import { runExclusive } from "@/lib/server/assistant-session";
import { assistantConfigured } from "@/lib/server/assistant-config";
import {
  redisClient,
  reserveBudget,
  privateCacheKey,
  remainingBudget,
} from "@/lib/server/assistant-store";
import {
  assertSameOrigin,
  readBoundedBody,
  AssistantError,
} from "@/lib/server/assistant-http";
import { assistantErrorResponse } from "@/lib/server/assistant-response";
import {
  optimizeAnimalPhoto,
  MAX_PHOTO_BYTES,
} from "@/lib/server/image-processing";
import { analyzeWithGemini } from "@/lib/server/gemini";
import { isUnsafeInput } from "@/lib/assistant-policy";
export const maxDuration = 70;
export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    assertSameOrigin(request);
    if (
      !request.headers.get("content-type")?.startsWith("multipart/form-data;")
    )
      throw new AssistantError(415, "FORMAT", "Envie uma fotografia.");
    const bytes = await readBoundedBody(request, MAX_PHOTO_BYTES + 16000);
    let form: FormData;
    try {
      form = await new Response(new Uint8Array(bytes), {
        headers: { "Content-Type": request.headers.get("content-type") || "" },
      }).formData();
    } catch {
      throw new AssistantError(
        400,
        "FORM",
        "Não foi possível ler a fotografia enviada.",
      );
    }
    const tabId = z.string().uuid().safeParse(form.get("tabId"));
    const jobId = z.string().uuid().safeParse(form.get("jobId"));
    const file = form.get("photo");
    if (!tabId.success || !jobId.success || !(file instanceof File))
      throw new AssistantError(400, "INPUT", "Selecione uma foto válida.");
    const question = z
      .string()
      .max(2000)
      .safeParse(form.get("question") ?? "");
    if (!question.success || isUnsafeInput(question.data))
      throw new AssistantError(
        400,
        "INPUT",
        "Envie somente dúvidas educativas sobre animais.",
      );
    const optimized = await optimizeAnimalPhoto(
      file,
      form.get("detail") === "true",
    );
    if (!assistantConfigured())
      throw new AssistantError(
        503,
        "NOT_CONFIGURED",
        "A análise por foto está indisponível no momento. Se houve picada, procure atendimento e ligue 192.",
      );
    const visitor = visitorFor(request);
    const reply = await runExclusive(
      visitor.id,
      tabId.data,
      jobId.data,
      request.signal,
      async (signal) => {
        const key = privateCacheKey(visitor.id, question.data, [], optimized);
        const cached: unknown = await redisClient().get(key);
        const cache = assistantReplySchema.safeParse(cached);
        if (cache.success)
          return {
            ...cache.data,
            cached: true,
            quotas: await remainingBudget(visitor.id),
          };
        const quotas = await reserveBudget(visitor.id, "photo");
        const result = await analyzeWithGemini(
          optimized,
          signal,
          question.data,
        );
        signal.throwIfAborted();
        await redisClient().set(key, result, { ex: 86400 });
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
