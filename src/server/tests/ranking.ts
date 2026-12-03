import type { RankingRule, TieHandling } from "@/generated/prisma/client";

export type RankEntry = {
  userId: string;
  score: number;
  timeTakenSec: number;
  accuracy: number;
};

export type Ranked<T extends RankEntry> = T & { rank: number };

/** Compare two entries under a ranking rule. Negative = a ranks ahead of b; 0 = tie. */
export function compareEntries(a: RankEntry, b: RankEntry, rule: RankingRule): number {
  if (b.score !== a.score) return b.score - a.score;
  if (rule === "SCORE_THEN_TIME" && a.timeTakenSec !== b.timeTakenSec) return a.timeTakenSec - b.timeTakenSec;
  if (rule === "SCORE_THEN_ACCURACY" && a.accuracy !== b.accuracy) return b.accuracy - a.accuracy;
  return 0;
}

/**
 * Sort and assign ranks.
 * STANDARD ("competition") ranking: 1,2,2,4. DENSE: 1,2,2,3.
 * Entries that tie under the rule share a rank; display order within a tie is by userId for stability.
 */
export function assignRanks<T extends RankEntry>(entries: T[], rule: RankingRule, tie: TieHandling): Ranked<T>[] {
  const sorted = [...entries].sort((a, b) => compareEntries(a, b, rule) || a.userId.localeCompare(b.userId));
  const out: Ranked<T>[] = [];
  let rank = 0;
  let dense = 0;
  for (let i = 0; i < sorted.length; i++) {
    const cur = sorted[i];
    const prev = sorted[i - 1];
    if (i === 0 || compareEntries(prev, cur, rule) !== 0) {
      rank = i + 1;
      dense++;
    }
    out.push({ ...cur, rank: tie === "DENSE" ? dense : rank });
  }
  return out;
}

/** Public label for a leaderboard row, honouring the student's privacy choice. */
export function publicName(u: { id: string; name: string; displayName: string | null; showOnLeaderboard: boolean }) {
  if (u.showOnLeaderboard) return u.displayName?.trim() || u.name.split(" ")[0] || "Aspirant";
  return `Aspirant #${u.id.slice(-5).toUpperCase()}`;
}
