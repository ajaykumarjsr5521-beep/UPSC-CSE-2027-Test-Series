import { describe, expect, it } from "vitest";
import { groupIntoUnits, rangeLabel, unitKeyFor, unitStats, type UnitSeries } from "@/lib/catalog-units";

const now = new Date("2026-12-04T00:00:00Z");
const day = (n: number) => new Date(now.getTime() + n * 86_400_000);
const series = (over: Partial<UnitSeries> = {}): UnitSeries => ({
  format: "FULL_LENGTH",
  paper: "GS1",
  availability: "AVAILABLE",
  availableFrom: null,
  pricePaise: 49900,
  enrolled: false,
  tests: [],
  ...over,
});

describe("unitKeyFor", () => {
  it("maps format and paper to a unit", () => {
    expect(unitKeyFor({ format: "FULL_LENGTH", paper: "GS1" })).toBe("gs-full");
    expect(unitKeyFor({ format: "FULL_LENGTH", paper: "CSAT" })).toBe("csat-full");
    expect(unitKeyFor({ format: "HALF_LENGTH", paper: "GS1" })).toBe("gs-half");
    expect(unitKeyFor({ format: "HALF_LENGTH", paper: "CSAT" })).toBe("other");
    expect(unitKeyFor({ format: "SECTIONAL", paper: "GS1" })).toBe("gs-sectional");
    expect(unitKeyFor({ format: "SECTIONAL", paper: "CSAT" })).toBe("csat-sectional");
  });
});

describe("groupIntoUnits", () => {
  it("orders units, keeps series order and drops empty units", () => {
    const a = { format: "SECTIONAL", paper: "GS1", id: "a" };
    const b = { format: "FULL_LENGTH", paper: "GS1", id: "b" };
    const c = { format: "SECTIONAL", paper: "GS1", id: "c" };
    const units = groupIntoUnits([a, b, c]);
    expect(units.map((u) => u.key)).toEqual(["gs-full", "gs-sectional"]);
    expect(units[1].series.map((s) => s.id)).toEqual(["a", "c"]);
  });
});

describe("unitStats", () => {
  const t = (over: Partial<UnitSeries["tests"][number]> = {}) => ({
    free: false,
    publishAt: null,
    durationMinutes: 120,
    questionCount: 100,
    ...over,
  });

  it("counts tests, free tests, next release and ranges", () => {
    const s = unitStats(
      [
        series({ pricePaise: 34900, tests: [t({ free: true }), t({ publishAt: day(10) })] }),
        series({ pricePaise: 49900, tests: [t({ publishAt: day(3), durationMinutes: 60, questionCount: 50 })] }),
      ],
      now,
    );
    expect(s).toMatchObject({
      tests: 3,
      free: 1,
      nextRelease: day(3),
      opens: null,
      minPricePaise: 34900,
      maxPricePaise: 49900,
      minDuration: 60,
      maxDuration: 120,
      minQuestions: 50,
      maxQuestions: 100,
      allEnrolled: false,
    });
  });

  it("ignores past releases", () => {
    expect(unitStats([series({ tests: [t({ publishAt: day(-1) })] })], now).nextRelease).toBeNull();
  });

  it("sets opens only when every series is upcoming", () => {
    const up = series({ availability: "UPCOMING", availableFrom: day(40) });
    expect(unitStats([up, series({ availability: "UPCOMING", availableFrom: day(20) })], now).opens).toEqual(day(20));
    expect(unitStats([up, series()], now).opens).toBeNull();
  });

  it("treats free series as enrolled", () => {
    expect(unitStats([series({ enrolled: true }), series({ pricePaise: 0 })], now).allEnrolled).toBe(true);
    expect(unitStats([], now).allEnrolled).toBe(false);
  });
});

describe("rangeLabel", () => {
  it("collapses equal ends", () => {
    expect(rangeLabel(5, 5)).toBe("5");
    expect(rangeLabel(5, 9)).toBe("5–9");
  });
});
