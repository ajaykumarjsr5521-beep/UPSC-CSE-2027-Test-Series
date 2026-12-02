import { addDaysToKey } from "@/lib/time";

/**
 * Streak definitions (shown to students on the streak calendar):
 *  - Study streak: consecutive local calendar days with at least one study activity
 *    (marking a study-plan topic complete OR submitting any test/practice attempt).
 *  - Test streak: consecutive local calendar days with at least one submitted test attempt.
 * A streak stays "current" through today even if today has no activity yet, as long as
 * yesterday had activity (so the streak is not shown as broken at 00:01).
 * Days are computed in the student's timezone at the time of the activity.
 */
export function computeStreak(activeDayKeys: Iterable<string>, todayKey: string) {
  const days = new Set(activeDayKeys);
  let current = 0;
  let cursor = days.has(todayKey) ? todayKey : addDaysToKey(todayKey, -1);
  while (days.has(cursor)) {
    current++;
    cursor = addDaysToKey(cursor, -1);
  }
  const sorted = [...days].sort();
  let longest = 0;
  let run = 0;
  let prev: string | null = null;
  for (const d of sorted) {
    run = prev && addDaysToKey(prev, 1) === d ? run + 1 : 1;
    longest = Math.max(longest, run);
    prev = d;
  }
  return { current, longest, activeToday: days.has(todayKey) };
}
