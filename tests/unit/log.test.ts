import { afterEach, describe, expect, it, vi } from "vitest";
import { logUnexpected } from "@/server/errors";
import { logEvent, scrub, scrubString } from "@/server/log";
import { onRequestError } from "@/instrumentation";
import { hmacSha256Hex, randomToken } from "@/server/auth/crypto";

afterEach(() => vi.restoreAllMocks());

describe("log scrubber (WI-002)", () => {
  const token = randomToken();
  const signature = hmacSha256Hex("k", "v");

  it.each([
    ["password in a printed object", `data: { password: "hunter2 with spaces" }`, "hunter2"],
    ["password hash", "got $argon2id$v=19$m=19456,t=2,p=1$c2FsdA$aGFzaA", "argon2"],
    ["JSON field", `{"newPassword":"hunter2"}`, "hunter2"],
    ["unterminated quoted secret", `token: "abc def`, "def"],
    ["reset link", "GET /reset-password?token=abc123&x=1", "abc123"],
    ["bare session token", `lookup ${token} failed`, token],
    ["hex signature", `expected ${signature}`, signature],
    ["authorization header", "Authorization: Bearer abcdefgh12345", "abcdefgh12345"],
    ["basic auth", "Basic cnpwX3Rlc3Q6c2VjcmV0", "cnpwX3"],
    ["cookie header", "cookie: theme=dark; session=abc", "session=abc"],
    ["database URL", "connect postgresql://upsc:dbpass@db:5432/x", "dbpass"],
    ["email address", "Unknown user asha.k+1@mail.example.co.in", "asha"],
    ["email body", `sendMail({ html: "<p>Reset here</p>" })`, "Reset here"],
  ])("removes a %s", (_name, input, secret) => {
    expect(scrubString(input)).not.toContain(secret);
  });

  it("keeps what is needed to debug", () => {
    for (const s of [
      "Order cmb1x2y3z0000abcd1234efgh not found",
      "at finalizeAttempt (/app/node_modules/@prisma/client/runtime/client.js:12:34)",
      "Razorpay API GET payments failed with HTTP 500",
    ])
      expect(scrubString(s)).toBe(s);
  });

  it("redacts sensitive keys, error causes and cycles without throwing", () => {
    const cyclic: Record<string, unknown> = { apiKey: "k1", payload: { link: "l1" }, orderId: "o1" };
    cyclic.self = cyclic;
    const err = new Error("outer", { cause: new Error("user a@b.com") });
    const out = JSON.stringify(scrub({ cyclic, err, n: BigInt(5) }));
    expect(out).not.toMatch(/k1|l1|a@b\.com/);
    expect(out).toContain("o1");
    expect(out).toContain("outer");
  });

  it("handles long hostile input quickly", () => {
    const start = performance.now();
    for (const c of ["a", "a-", "a.", "a@", "token", "cookie ", '"\\', "://a"]) scrubString(c.repeat(100_000));
    expect(performance.now() - start).toBeLessThan(2000);
  });
});

describe("structured log lines (WI-002)", () => {
  it("writes one JSON line, and fields cannot overwrite reserved keys", () => {
    const spy = vi.spyOn(console, "warn").mockImplementation(() => {});
    logEvent("warn", "x.y", { level: "info", event: "spoof", a: 1 });
    const line = spy.mock.calls[0][0] as string;
    expect(line).not.toContain("\n");
    expect(JSON.parse(line)).toMatchObject({ level: "warn", event: "x.y", a: 1, time: expect.any(String) });
  });

  it("logUnexpected scrubs the message and the stack", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    logUnexpected("ctx", new Error(`password="hunter2"`));
    const line = spy.mock.calls[0][0] as string;
    expect(line).not.toContain("hunter2");
    expect(JSON.parse(line)).toMatchObject({ event: "error.unexpected", context: "ctx", error: { name: "Error" } });
  });

  it("onRequestError drops headers and the query string", async () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    await onRequestError(
      new Error("boom"),
      { path: "/verify-email?t=tok1", method: "GET", headers: { cookie: "sid=s1" } },
      {
        routerKind: "App Router",
        routePath: "/verify-email",
        routeType: "render",
        renderSource: "react-server-components",
        revalidateReason: undefined,
      },
    );
    const line = spy.mock.calls[0][0] as string;
    expect(line).not.toMatch(/tok1|s1/);
    expect(JSON.parse(line)).toMatchObject({ event: "error.request", path: "/verify-email" });
  });
});
