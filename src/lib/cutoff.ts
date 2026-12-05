/**
 * The reference line shown on full-length results (WI-035, SPEC-002 FR-9). Display only: it never
 * changes a score or rank. Worked in integer hundredths (ADR-0006).
 * - CSAT (Paper II) is qualifying: 33% of the maximum marks, a fixed UPSC rule.
 * - GS Paper I uses the admin-set reference cut-off (out of 200), scaled to the test's maximum.
 *   Nothing is shown until an admin sets it, so we never invent a number.
 */
export type Cutoff = { kind: "qualifying" | "reference"; label: string; marksX100: number };

export function cutoffFor(input: {
  format: string;
  paper: string;
  maxScore: number;
  gs1Marks: number | null;
  gs1Label: string;
}): Cutoff | null {
  if (input.format !== "FULL_LENGTH" || !(input.maxScore > 0)) return null;
  const maxX100 = Math.round(input.maxScore * 100);
  if (input.paper === "CSAT") {
    return { kind: "qualifying", label: "CSAT qualifying mark (33%)", marksX100: Math.round((maxX100 * 33) / 100) };
  }
  if (input.paper === "GS1" && input.gs1Marks !== null) {
    const refX100 = Math.round(input.gs1Marks * 100);
    return { kind: "reference", label: input.gs1Label, marksX100: Math.round((refX100 * maxX100) / 20000) };
  }
  return null;
}

/** Signed gap between a score and the cut-off, in hundredths (positive = above). */
export const gapX100 = (score: number, c: Cutoff) => Math.round(score * 100) - c.marksX100;

export const fromX100 = (v: number) => (v / 100).toFixed(2).replace(/\.?0+$/, "");
