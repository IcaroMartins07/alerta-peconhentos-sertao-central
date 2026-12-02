import {
  randomUUID,
  randomBytes,
  createHmac,
  timingSafeEqual,
} from "node:crypto";
import type { NextRequest, NextResponse } from "next/server";
const COOKIE = "ap_visitor";
const visitorGlobal = globalThis as typeof globalThis & {
  apVisitorLocalKey?: string;
};
function signingKey(): string {
  return (
    process.env.VISITOR_SIGNING_SECRET ||
    (visitorGlobal.apVisitorLocalKey ??= randomBytes(32).toString("hex"))
  );
}
export function signVisitor(id: string, secret: string): string {
  return `${id}.${createHmac("sha256", secret).update(id).digest("hex")}`;
}
export function verifyVisitor(
  cookie: string | undefined,
  secret: string,
): string | null {
  if (!cookie) return null;
  const [id, signature, extra] = cookie.split(".");
  if (
    extra ||
    !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(
      id ?? "",
    ) ||
    !/^[a-f0-9]{64}$/i.test(signature ?? "")
  )
    return null;
  const expected = createHmac("sha256", secret).update(id).digest();
  return timingSafeEqual(Buffer.from(signature, "hex"), expected) ? id : null;
}
export function visitorFor(request: NextRequest): {
  id: string;
  newCookie: string | null;
} {
  const existing = verifyVisitor(
    request.cookies.get(COOKIE)?.value,
    signingKey(),
  );
  if (existing) return { id: existing, newCookie: null };
  const id = randomUUID();
  return { id, newCookie: signVisitor(id, signingKey()) };
}
export function setVisitorCookie(
  response: NextResponse,
  cookie: string | null,
): void {
  if (cookie)
    response.cookies.set(COOKIE, cookie, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
    });
}
