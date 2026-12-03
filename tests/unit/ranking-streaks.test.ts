import { describe, expect, it } from "vitest";
import { assignRanks, publicName } from "@/server/tests/ranking";
import { computeStreak } from "@/server/tests/streaks";
import { addDaysToKey, localDateKey } from "@/lib/time";

const e = (userId: string, score: number, timeTakenSec = 100, accuracy = 50) => ({
  userId,
  score,
  timeTakenSec,
  accuracy,
});

describe("assignRanks", () => {
  const rows = [e("a", 90, 300), e("b", 95, 500), e("c", 90, 200), e("d", 80, 100), e("f", 90, 200)];

  it("SCORE_ONLY with STANDARD ties gives 1,2,2,2,5", () => {
    const r = assignRanks(rows, "SCORE_ONLY", "STANDARD");
    expect(r.map((x) => [x.userId, x.rank])).toEqual([
      ["b", 1],
      ["a", 2],
      ["c", 2],
      ["f", 2],
      ["d", 5],
    ]);
  });

  it("SCORE_ONLY with DENSE ties gives 1,2,2,2,3", () => {
    expect(assignRanks(rows, "SCORE_ONLY", "DENSE").map((x) => x.rank)).toEqual([1, 2, 2, 2, 3]);
  });

  it("SCORE_THEN_TIME breaks ties by less time; identical score+time still tie", () => {
    const r = assignRanks(rows, "SCORE_THEN_TIME", "STANDARD");
    expect(r.map((x) => [x.userId, x.rank])).toEqual([
      ["b", 1],
      ["c", 2],
      ["f", 2],
      ["a", 4],
      ["d", 5],
    ]);
  });

  it("SCORE_THEN_ACCURACY breaks ties by higher accuracy", () => {
    const r = assignRanks([e("x", 50, 1, 60), e("y", 50, 1, 80)], "SCORE_THEN_ACCURACY", "STANDARD");
    expect(r[0].userId).toBe("y");
    expect(r[1].rank).toBe(2);
  });

  it("publicName respects privacy opt-in", () => {
    expect(publicName({ id: "abcdefghij", name: "Asha Rao", displayName: null, showOnLeaderboard: false })).toBe(
      "Aspirant #FGHIJ",
    );
    expect(publicName({ id: "x", name: "Asha Rao", displayName: "AR", showOnLeaderboard: true })).toBe("AR");
    expect(publicName({ id: "x", name: "Asha Rao", displayName: null, showOnLeaderboard: true })).toBe("Asha");
  });
});

describe("streaks", () => {
  it("counts consecutive days ending today", () => {
    const today = "2027-01-10";
    expect(computeStreak(["2027-01-08", "2027-01-09", "2027-01-10"], today)).toEqual({
      current: 3,
      longest: 3,
      activeToday: true,
    });
  });

  it("keeps the streak alive through today if yesterday was active", () => {
    expect(computeStreak(["2027-01-08", "2027-01-09"], "2027-01-10").current).toBe(2);
  });

  it("breaks after a missed day and tracks longest", () => {
    const r = computeStreak(["2027-01-01", "2027-01-02", "2027-01-03", "2027-01-04", "2027-01-08"], "2027-01-10");
    expect(r.current).toBe(0);
    expect(r.longest).toBe(4);
  });

  it("handles month/year boundaries", () => {
    expect(computeStreak(["2026-12-31", "2027-01-01"], "2027-01-01").current).toBe(2);
    expect(addDaysToKey("2028-02-28", 1)).toBe("2028-02-29");
  });

  it("computes local days in the student's timezone", () => {
    // 18:45 UTC on 9 Jan is 00:15 on 10 Jan in India, but still 9 Jan in New York.
    const at = new Date("2027-01-09T18:45:00Z");
    expect(localDateKey(at, "Asia/Kolkata")).toBe("2027-01-10");
    expect(localDateKey(at, "America/New_York")).toBe("2027-01-09");
    expect(localDateKey(at, "UTC")).toBe("2027-01-09");
  });
});
