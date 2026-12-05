import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { proxy } from "@/proxy";
import { SESSION_COOKIE, SESSION_COOKIE_MAX_AGE_S } from "@/server/auth/cookie";

const req = (method: string, cookie?: string) =>
  new NextRequest("http://localhost/dashboard", {
    method,
    headers: cookie ? { cookie: `${SESSION_COOKIE}=${cookie}` } : {},
  });

describe("session cookie refresh proxy (ADR-0016)", () => {
  it("re-issues the session cookie with the long max-age on page GETs", () => {
    const set = proxy(req("GET", "tok123")).headers.get("set-cookie") ?? "";
    expect(set).toContain(`${SESSION_COOKIE}=tok123`);
    expect(set).toContain(`Max-Age=${SESSION_COOKIE_MAX_AGE_S}`);
    expect(set.toLowerCase()).toContain("httponly");
  });

  it("does nothing when signed out, and never touches POSTs (so logout wins)", () => {
    expect(proxy(req("GET")).headers.get("set-cookie")).toBeNull();
    expect(proxy(req("POST", "tok123")).headers.get("set-cookie")).toBeNull();
  });
});
