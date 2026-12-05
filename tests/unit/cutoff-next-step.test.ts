import { describe, expect, it } from "vitest";
import { cutoffFor, fromX100, gapX100 } from "@/lib/cutoff";
import { pickNextStep } from "@/lib/next-step";

describe("result cut-off line (WI-035)", () => {
  const base = { gs1Marks: null as number | null, gs1Label: "Ref" };

  it("shows CSAT's fixed 33% qualifying mark on full-length CSAT only", () => {
    expect(cutoffFor({ ...base, format: "FULL_LENGTH", paper: "CSAT", maxScore: 200 })).toEqual({
      kind: "qualifying",
      label: "CSAT qualifying mark (33%)",
      marksX100: 6600,
    });
    expect(cutoffFor({ ...base, format: "SECTIONAL", paper: "CSAT", maxScore: 50 })).toBeNull();
  });

  it("hides the GS line until an admin sets it, then scales it to the test's maximum", () => {
    expect(cutoffFor({ ...base, format: "FULL_LENGTH", paper: "GS1", maxScore: 200 })).toBeNull();
    const c = cutoffFor({ ...base, gs1Marks: 87.98, format: "FULL_LENGTH", paper: "GS1", maxScore: 200 })!;
    expect(c.marksX100).toBe(8798);
    expect(cutoffFor({ ...base, gs1Marks: 90, format: "FULL_LENGTH", paper: "GS1", maxScore: 100 })!.marksX100).toBe(
      4500,
    );
    expect(cutoffFor({ ...base, gs1Marks: 90, format: "HALF_LENGTH", paper: "GS1", maxScore: 100 })).toBeNull();
  });

  it("reports the gap in hundredths without float drift", () => {
    const c = { kind: "reference" as const, label: "x", marksX100: 8798 };
    expect(gapX100(102.84, c)).toBe(1486);
    expect(gapX100(87.98, c)).toBe(0);
    expect(gapX100(-3.32, c)).toBe(-9130);
    expect(fromX100(1486)).toBe("14.86");
    expect(fromX100(1500)).toBe("15");
    expect(fromX100(1480)).toBe("14.8");
  });
});

describe("dashboard next step (WI-035)", () => {
  const test = (id: string) => ({ id, title: `Test ${id}` });
  const empty = { inProgress: [], planNextTest: null, upcoming: [], series: [] };

  it("prefers a test in progress, then the next scheduled test, then a series, then a free test", () => {
    const inProgress = [{ id: "a1", mode: "TIMED", deadlineAt: null, test: { title: "Mock 3" } }];
    const upcoming = [{ testAt: new Date("2026-12-10T04:30:00Z"), recommendedTest: test("t9") }];
    const series = [
      { slug: "done", title: "Done", completed: 3, total: 3 },
      { slug: "gs", title: "GS mocks", completed: 2, total: 14 },
    ];
    expect(pickNextStep({ ...empty, inProgress, upcoming, series })).toMatchObject({
      kind: "resume",
      href: "/attempts/a1",
    });
    expect(pickNextStep({ ...empty, upcoming, series })).toMatchObject({ kind: "scheduled", href: "/tests/t9" });
    expect(pickNextStep({ ...empty, series })).toMatchObject({ kind: "series", href: "/series/gs" });
    expect(pickNextStep(empty)).toMatchObject({ kind: "free", href: "/series" });
  });

  it("skips scheduled entries without a linked test and uses the plan's next test first", () => {
    const step = pickNextStep({
      ...empty,
      planNextTest: { testAt: null, recommendedTest: test("plan") },
      upcoming: [{ testAt: null, recommendedTest: null }],
    });
    expect(step.href).toBe("/tests/plan");
    expect(
      pickNextStep({
        ...empty,
        upcoming: [
          { testAt: null, recommendedTest: null },
          { testAt: null, recommendedTest: test("x") },
        ],
      }).href,
    ).toBe("/tests/x");
  });
});
