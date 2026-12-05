import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, sessionCookieOptions } from "@/server/auth/cookie";

/**
 * Keeps the session cookie from expiring while the user keeps visiting (ADR-0016). It never decides
 * access: the database session (sliding 30 days for students, 365 for staff) does that.
 * Only page GETs are touched, so the Set-Cookie here can never undo a logout or login action (POST).
 */
export function proxy(request: NextRequest) {
  const res = NextResponse.next();
  if (request.method !== "GET") return res;
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (token && token.length <= 100) res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions());
  return res;
}

export const config = {
  matcher: ["/((?!api/|_next/static|_next/image|favicon.ico|icon.svg|robots.txt|sitemap.xml).*)"],
};
