export class AssistantError extends Error {
  status: number;
  code: string;
  constructor(status: number, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}
export function assertSameOrigin(request: Request): void {
  if (request.headers.get("origin") !== new URL(request.url).origin)
    throw new AssistantError(
      403,
      "ORIGIN",
      "Esta solicitação não é permitida.",
    );
}
export async function readBoundedBody(
  request: Request,
  maxBytes: number,
): Promise<Buffer> {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > maxBytes)
    throw new AssistantError(
      413,
      "SIZE",
      "O arquivo ou a mensagem excedeu o tamanho permitido.",
    );
  if (!request.body)
    throw new AssistantError(400, "BODY", "Solicitação vazia.");
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    for (;;) {
      const part = await reader.read();
      if (part.done) break;
      total += part.value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        throw new AssistantError(
          413,
          "SIZE",
          "O arquivo ou a mensagem excedeu o tamanho permitido.",
        );
      }
      chunks.push(part.value);
    }
  } finally {
    reader.releaseLock();
  }
  return Buffer.concat(chunks);
}
export async function readBoundedJson(
  request: Request,
  maxBytes = 50000,
): Promise<unknown> {
  try {
    return JSON.parse(
      (await readBoundedBody(request, maxBytes)).toString("utf8"),
    ) as unknown;
  } catch (error: unknown) {
    if (error instanceof AssistantError) throw error;
    throw new AssistantError(
      400,
      "JSON",
      "Não foi possível ler a solicitação.",
    );
  }
}
