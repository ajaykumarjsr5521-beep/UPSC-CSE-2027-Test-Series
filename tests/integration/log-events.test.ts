import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createClient, prisma } from "@/server/db";
import { enqueueEmail, processOutbox } from "@/server/email/outbox";
import { setEmailTransport } from "@/server/email/transport";
import { logUnexpected } from "@/server/errors";
import { JOBS } from "@/server/jobs";
import { recordAttemptEvent, startAttempt } from "@/server/services/attempts";
import { handleWebhook } from "@/server/services/payments";
import { POST as cron } from "@/app/api/cron/[job]/route";
import { createPublishedTest, createUser, resetDb } from "../helpers";

vi.mock("server-only", () => ({}));

/** Alerts match on these event names (docs/DEPLOYMENT.md), so renaming one must fail a test. */
describe("alertable log events (WI-002)", () => {
  let lines: string[];
  const events = () => lines.map((l) => JSON.parse(l) as Record<string, unknown>);

  beforeEach(async () => {
    await resetDb();
    lines = [];
    for (const m of ["info", "warn", "error"] as const)
      vi.spyOn(console, m).mockImplementation((...[l]: unknown[]) => {
        if (typeof l === "string" && l.startsWith("{")) lines.push(l);
      });
  });
  afterEach(() => {
    vi.restoreAllMocks();
    setEmailTransport(null);
  });

  const callCron = (job: string, secret = "test-cron-secret") =>
    cron(
      new Request(`http://localhost/api/cron/${job}`, {
        method: "POST",
        headers: { authorization: `Bearer ${secret}` },
      }),
      {
        params: Promise.resolve({ job }),
      },
    );

  it("cron: completed, failed and rejected runs name the job", async () => {
    expect((await callCron("outbox")).status).toBe(200);
    vi.spyOn(JOBS, "cleanup").mockRejectedValueOnce(new Error("boom"));
    expect((await callCron("cleanup")).status).toBe(500);
    expect((await callCron("outbox", "wrong")).status).toBe(401);
    expect(events()).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ event: "cron.completed", job: "outbox" }),
        expect.objectContaining({ event: "cron.failed", job: "cleanup" }),
        expect.objectContaining({ event: "error.unexpected", context: "cron.cleanup" }),
        expect.objectContaining({ event: "cron.rejected", code: "UNAUTHENTICATED" }),
      ]),
    );
  });

  it("webhook with a bad signature", async () => {
    await expect(handleWebhook("sandbox", "{}", new Headers())).rejects.toMatchObject({ code: "UNAUTHENTICATED" });
    expect(events()).toContainEqual(
      expect.objectContaining({ event: "payments.webhook_rejected", provider: "sandbox" }),
    );
  });

  it("email that exhausts its retries is reported once, without the address or link", async () => {
    await enqueueEmail(prisma, {
      to: "asha@mail.example",
      template: "verify-email",
      payload: { name: "Asha", link: "http://x/verify?token=tok123" },
    });
    setEmailTransport({ send: () => Promise.reject(new Error("550 rejected asha@mail.example")) });
    for (let i = 0; i < 7; i++) {
      await prisma.emailOutbox.updateMany({ data: { sendAfter: new Date(0) } });
      await processOutbox();
    }
    expect(events().filter((e) => e.event === "email.outbox_failed")).toEqual([
      expect.objectContaining({ attempts: 6 }),
    ]);
    expect(lines.join("\n")).not.toMatch(/asha|tok123/i);
  });

  it("tab-switch termination is reported once", async () => {
    const { test } = await createPublishedTest({ access: "FREE", policy: "TERMINATE" });
    const u = await createUser();
    const { attemptId } = await startAttempt(u, test.id, { mode: "TIMED", consent: true });
    await Promise.all([
      recordAttemptEvent(u, attemptId, { type: "VISIBILITY_HIDDEN" }),
      recordAttemptEvent(u, attemptId, { type: "WINDOW_BLUR" }),
    ]);
    expect(events().filter((e) => e.event === "exam.terminated")).toEqual([
      expect.objectContaining({ attemptId, testId: test.id }),
    ]);
  });

  it("Prisma validation errors are not printed raw in production, and are logged without query arguments", async () => {
    const client = createClient("production");
    const raw = vi.spyOn(console, "error");
    try {
      const err = await client.user
        .create({
          data: { email: "asha@mail.example", name: "Asha Rao", passwordHash: "hash-value", nope: 1 } as never,
        })
        .catch((e: Error) => e);
      expect((err as Error).message).toContain("Asha Rao"); // the risk this test guards against
      expect(raw).not.toHaveBeenCalled();
      logUnexpected("test", err);
      expect(lines.at(-1)).not.toMatch(/asha|hash-value/i);
      expect(lines.at(-1)).toContain("Unknown argument `nope`");
    } finally {
      await client.$disconnect();
    }
  });
});
