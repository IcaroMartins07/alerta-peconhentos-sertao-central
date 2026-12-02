import { NextRequest, NextResponse } from "next/server";
import { sessionRequestSchema } from "@/schemas/assistant";
import { visitorFor, setVisitorCookie } from "@/lib/server/visitor";
import {
  acquireSession,
  endSession,
  cancelJob,
} from "@/lib/server/assistant-session";
import {
  assertSameOrigin,
  readBoundedJson,
  AssistantError,
} from "@/lib/server/assistant-http";
import { assistantConfigured } from "@/lib/server/assistant-config";
import { remainingBudget } from "@/lib/server/assistant-store";
import { assistantErrorResponse } from "@/lib/server/assistant-response";
export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    assertSameOrigin(request);
    const parsed = sessionRequestSchema.safeParse(
      await readBoundedJson(request, 1000),
    );
    if (!parsed.success)
      throw new AssistantError(400, "INPUT", "Solicitação inválida.");
    const visitor = visitorFor(request);
    const { action, tabId, jobId } = parsed.data;
    if (action === "acquire") await acquireSession(visitor.id, tabId);
    if (action === "release") await endSession(visitor.id, tabId);
    if (action === "cancel") cancelJob(visitor.id, tabId, jobId);
    const online = assistantConfigured();
    const response = NextResponse.json(
      {
        mode: online ? "ai" : "guide",
        quotas:
          online && action === "acquire"
            ? await remainingBudget(visitor.id)
            : undefined,
      },
      { headers: { "Cache-Control": "no-store" } },
    );
    setVisitorCookie(response, visitor.newCookie);
    return response;
  } catch (error: unknown) {
    return assistantErrorResponse(error);
  }
}
