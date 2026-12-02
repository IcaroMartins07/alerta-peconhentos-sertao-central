import { NextResponse } from "next/server";
import { AssistantError } from "./assistant-http";
export function assistantErrorResponse(error: unknown): NextResponse {
  const headers = { "Cache-Control": "no-store" };
  if (error instanceof AssistantError)
    return NextResponse.json(
      { error: error.message, code: error.code },
      { status: error.status, headers },
    );
  if (
    error instanceof Error &&
    (error.name === "AbortError" || error.name === "TimeoutError")
  )
    return NextResponse.json(
      {
        error:
          "A solicitação foi interrompida ou demorou demais. Tente novamente.",
        code: "CANCELLED",
      },
      { status: 408, headers },
    );
  if (
    error &&
    typeof error === "object" &&
    "status" in error &&
    error.status === 429
  )
    return NextResponse.json(
      {
        error:
          "O assistente atingiu o limite de utilização disponível no momento. Tente novamente mais tarde.",
        code: "PROVIDER_LIMIT",
      },
      { status: 429, headers },
    );
  return NextResponse.json(
    {
      error:
        "O assistente está indisponível no momento. Tente novamente mais tarde.",
      code: "UNAVAILABLE",
    },
    { status: 503, headers },
  );
}
