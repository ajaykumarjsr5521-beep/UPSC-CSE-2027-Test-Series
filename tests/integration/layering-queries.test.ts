import { beforeEach, describe, expect, it, vi } from "vitest";

// Query modules import "server-only", which throws outside a React Server Component bundle.
vi.mock("server-only", () => ({}));

import { prisma } from "@/server/db";
import { entityExists, getOrderAmountPaise, getUserStatus } from "@/server/queries/admin-lookups";
import {
  countPublishedTests,
  countUnreadNotifications,
  getStudentTestAttempts,
  getTestInstructions,
} from "@/server/queries/student-pages";
import { beginEnrollment } from "@/server/services/payments";
import { startAttempt } from "@/server/services/attempts";
import { createPublishedTest, createUser, resetDb } from "../helpers";

// WI-009: queries moved out of src/app must behave exactly like the inline Prisma calls they replaced.

describe("admin lookups (WI-009)", () => {
  beforeEach(resetDb);

  it("entityExists reports existing and missing rows for every entity kind", async () => {
    const fx = await createPublishedTest({ access: "ENROLLED", pricePaise: 49900 });
    const user = await createUser();
    const req = await prisma.supportRequest.create({
      data: { userId: user.id, category: "GENERAL", subject: "Help", message: "Question about my test." },
    });
    expect(await entityExists("product", fx.product.id)).toBe(true);
    expect(await entityExists("testSeries", fx.series.id)).toBe(true);
    expect(await entityExists("test", fx.test.id)).toBe(true);
    expect(await entityExists("topic", fx.topics[0].id)).toBe(true);
    expect(await entityExists("supportRequest", req.id)).toBe(true);
    for (const kind of ["product", "testSeries", "test", "topic", "supportRequest"] as const) {
      expect(await entityExists(kind, "missing-id")).toBe(false);
    }
  });

  it("getOrderAmountPaise and getUserStatus return values or null", async () => {
    const fx = await createPublishedTest({ access: "ENROLLED", pricePaise: 49900 });
    const user = await createUser();
    const r = await beginEnrollment(user, fx.series.id);
    if (r.kind !== "checkout") throw new Error("expected checkout");
    expect(await getOrderAmountPaise(r.orderId)).toBe(49900);
    expect(await getOrderAmountPaise("missing-id")).toBeNull();
    expect(await getUserStatus(user.id)).toBe("ACTIVE");
    expect(await getUserStatus("missing-id")).toBeNull();
  });
});

describe("student page queries (WI-009)", () => {
  beforeEach(resetDb);

  it("count unread notifications and published tests", async () => {
    await createPublishedTest();
    const user = await createUser();
    await prisma.notification.createMany({
      data: [
        { userId: user.id, type: "test", title: "A", body: "unread" },
        { userId: user.id, type: "test", title: "B", body: "read", readAt: new Date() },
      ],
    });
    expect(await countUnreadNotifications(user.id)).toBe(1);
    expect(await countPublishedTests()).toBe(1);
  });

  it("getTestInstructions and getStudentTestAttempts reflect the student's attempts", async () => {
    const fx = await createPublishedTest({ n: 3, access: "FREE" });
    const user = await createUser();
    const info = await getTestInstructions(fx.test.id);
    expect(info?.series.id).toBe(fx.series.id);
    expect(info?._count.questions).toBe(3);
    expect(await getTestInstructions("missing-id")).toBeNull();

    expect(await getStudentTestAttempts(user.id, fx.test.id)).toEqual({ inProgress: null, priorTimed: 0 });
    const { attemptId } = await startAttempt(user, fx.test.id, { mode: "TIMED", consent: true });
    const after = await getStudentTestAttempts(user.id, fx.test.id);
    expect(after.inProgress?.id).toBe(attemptId);
    expect(after.priorTimed).toBe(1);
  });
});
