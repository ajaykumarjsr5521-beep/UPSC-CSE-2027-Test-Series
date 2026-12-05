/** Session cookie settings, kept free of database imports so `src/proxy.ts` can use them (ADR-0016). */
export const SESSION_COOKIE = "uts_session";

/**
 * The cookie only carries the token; the database row decides whether it is still valid. It is set
 * to the browser maximum (Chrome caps cookies at 400 days) and refreshed by `src/proxy.ts`.
 */
export const SESSION_COOKIE_MAX_AGE_S = 400 * 24 * 60 * 60;

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: SESSION_COOKIE_MAX_AGE_S,
  };
}
