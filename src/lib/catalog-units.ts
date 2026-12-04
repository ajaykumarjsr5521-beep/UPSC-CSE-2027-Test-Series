/**
 * WI-027: the /series page groups published series into "units" (one card each).
 * Pure functions only, so the grouping and the card figures are unit-tested.
 */

export type UnitKey = "gs-full" | "gs-half" | "gs-sectional" | "csat-sectional" | "csat-full" | "other";

export const UNITS: { key: UnitKey; title: string; sub: string }[] = [
  { key: "gs-full", title: "GS Paper I · Full-length mocks", sub: "100 questions in 2 hours, on the UPSC pattern" },
  { key: "gs-half", title: "GS Paper I · Half-length mocks", sub: "50 questions in 1 hour, mixed subjects" },
  { key: "gs-sectional", title: "GS Paper I · Subject-wise tests", sub: "One subject at a time, topic by topic" },
  { key: "csat-sectional", title: "CSAT · Section-wise tests", sub: "Comprehension, reasoning and maths" },
  { key: "csat-full", title: "CSAT Paper II · Full-length mocks", sub: "Full Paper II mocks to clear the 33% bar" },
  { key: "other", title: "More series", sub: "Other practice series" },
];

export type UnitTest = {
  free: boolean;
  publishAt: Date | null;
  durationMinutes: number;
  questionCount: number;
};

export type UnitSeries = {
  format: string;
  paper: string;
  availability: "AVAILABLE" | "UPCOMING" | "CLOSED";
  availableFrom: Date | null;
  pricePaise: number;
  enrolled: boolean;
  tests: UnitTest[];
};

export function unitKeyFor(s: Pick<UnitSeries, "format" | "paper">): UnitKey {
  const csat = s.paper === "CSAT";
  if (s.format === "FULL_LENGTH") return csat ? "csat-full" : "gs-full";
  if (s.format === "HALF_LENGTH") return csat ? "other" : "gs-half";
  if (s.format === "SECTIONAL") return csat ? "csat-sectional" : "gs-sectional";
  return "other";
}

/** Groups series into units in a fixed order, keeping each unit's series in the order given. Empty units are dropped. */
export function groupIntoUnits<T extends Pick<UnitSeries, "format" | "paper">>(series: T[]) {
  return UNITS.map((u) => ({ ...u, series: series.filter((s) => unitKeyFor(s) === u.key) })).filter(
    (u) => u.series.length > 0,
  );
}

export type UnitStats = {
  tests: number;
  free: number;
  /** Earliest future test release, or null. */
  nextRelease: Date | null;
  /** Set when every series in the unit opens later: the earliest opening date. */
  opens: Date | null;
  minPricePaise: number;
  maxPricePaise: number;
  minDuration: number;
  maxDuration: number;
  minQuestions: number;
  maxQuestions: number;
  allEnrolled: boolean;
};

export function unitStats(series: UnitSeries[], now = new Date()): UnitStats {
  const tests = series.flatMap((s) => s.tests);
  const future = tests.map((t) => t.publishAt).filter((d): d is Date => !!d && d > now);
  const upcoming = series.every((s) => s.availability === "UPCOMING");
  const opens = upcoming
    ? (series
        .map((s) => s.availableFrom)
        .filter((d): d is Date => !!d)
        .sort((a, b) => a.getTime() - b.getTime())[0] ?? null)
    : null;
  const prices = series.map((s) => s.pricePaise);
  const durations = tests.map((t) => t.durationMinutes);
  const questions = tests.map((t) => t.questionCount);
  const min = (xs: number[]) => (xs.length ? Math.min(...xs) : 0);
  const max = (xs: number[]) => (xs.length ? Math.max(...xs) : 0);
  return {
    tests: tests.length,
    free: tests.filter((t) => t.free).length,
    nextRelease: future.sort((a, b) => a.getTime() - b.getTime())[0] ?? null,
    opens,
    minPricePaise: min(prices),
    maxPricePaise: max(prices),
    minDuration: min(durations),
    maxDuration: max(durations),
    minQuestions: min(questions),
    maxQuestions: max(questions),
    allEnrolled: series.length > 0 && series.every((s) => s.enrolled || s.pricePaise === 0),
  };
}

/** "12" or "12–40": a range label that collapses when both ends match. */
export const rangeLabel = (a: number, b: number) => (a === b ? `${a}` : `${a}–${b}`);
