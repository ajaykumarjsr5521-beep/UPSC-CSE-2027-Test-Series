import "server-only";
import { NextResponse } from "next/server";
import { AppError, logUnexpected } from "./errors";
import { env } from "./env";

/** JSON error response that never leaks internals. `context` names the source in the log line. */
export function errorResponse(err: unknown, context = "api") {
  if (err instanceof AppError) {
    return NextResponse.json(
      { error: err.message, code: err.code, fieldErrors: err.fieldErrors },
      { status: err.status },
    );
  }
  logUnexpected(context, err);
  return NextResponse.json({ error: "Something went wrong.", code: "INTERNAL" }, { status: 500 });
}

/**
 * CSRF defence for cookie-authenticated JSON endpoints: require a same-origin
 * Origin (or Referer) header. Combined with SameSite=Lax cookies.
 */
export function assertSameOrigin(req: Request) {
  const origin =
    req.headers.get("origin") ?? (req.headers.get("referer") ? new URL(req.headers.get("referer")!).origin : null);
  const allowed = new Set([new URL(env().APP_URL).origin, new URL(req.url).origin]);
  if (!origin || !allowed.has(origin)) throw new AppError("FORBIDDEN", "Cross-origin request rejected.");
}

export async function readJson(req: Request, maxBytes = 200_000): Promise<unknown> {
  const text = await req.text();
  if (text.length > maxBytes) throw new AppError("BAD_REQUEST", "Request too large.");
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    throw new AppError("BAD_REQUEST", "Invalid JSON.");
  }
}

export function assertCron(req: Request) {
  const secret = env().CRON_SECRET;
  const auth = req.headers.get("authorization") ?? "";
  if (!secret || auth !== `Bearer ${secret}`) throw new AppError("UNAUTHENTICATED", "Invalid cron credentials.");
}

export const noStore = { headers: { "Cache-Control": "no-store" } };
