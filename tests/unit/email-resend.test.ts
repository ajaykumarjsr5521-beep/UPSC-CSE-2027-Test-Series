import { describe, expect, it, vi } from "vitest";
import { resendTransport } from "@/server/email/transport";

const msg = { to: "student@example.com", subject: "Verify", text: "t", html: "<p>h</p>" };

describe("resend email transport", () => {
  it("posts the message to Resend's API with the key as a bearer token", async () => {
    const fetchImpl = vi.fn(async () => new Response("{}", { status: 200 }));
    await resendTransport("re_key", "Arjuna <no-reply@example.com>", fetchImpl as unknown as typeof fetch).send(msg);
    expect(fetchImpl).toHaveBeenCalledTimes(1);
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://api.resend.com/emails");
    expect(init.method).toBe("POST");
    expect((init.headers as Record<string, string>).Authorization).toBe("Bearer re_key");
    expect(JSON.parse(String(init.body))).toEqual({
      from: "Arjuna <no-reply@example.com>",
      to: ["student@example.com"],
      subject: "Verify",
      text: "t",
      html: "<p>h</p>",
    });
  });

  it("throws on a non-2xx reply without echoing the response body", async () => {
    const fetchImpl = vi.fn(async () => new Response("student@example.com is invalid", { status: 422 }));
    const err = await resendTransport("k", "f", fetchImpl as unknown as typeof fetch)
      .send(msg)
      .catch((e: Error) => e);
    expect(err).toBeInstanceOf(Error);
    expect((err as Error).message).toBe("Resend API failed with HTTP 422");
  });
});
