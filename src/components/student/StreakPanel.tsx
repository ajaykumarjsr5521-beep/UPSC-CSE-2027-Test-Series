import { StreakCalendar } from "./StreakCalendar";

type Streak = { current: number; longest: number; activeToday: boolean };
type Streaks = {
  today: string;
  timezone: string;
  study: Streak;
  test: Streak;
  calendar: { day: string; study: number; test: number }[];
};

function days(n: number) {
  return `${n} ${n === 1 ? "day" : "days"}`;
}

function StreakBox({ label, s, idleHint }: { label: string; s: Streak; idleHint: string }) {
  return (
    <div className="rounded-md border border-slate-200 p-3">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
      {s.current > 0 ? (
        <p className="mt-1 text-2xl font-bold text-slate-900">{days(s.current)}</p>
      ) : (
        <p className="mt-1 text-lg font-semibold text-brand-700">Start today</p>
      )}
      <p className="text-xs text-slate-500">Longest: {days(s.longest)}</p>
      <p className={`mt-1 text-xs ${s.activeToday ? "text-emerald-700" : "text-amber-700"}`}>
        {s.activeToday ? "Done for today" : idleHint}
      </p>
    </div>
  );
}

/** Study + test streak summary, 5-week calendar and plain-language definitions. */
export function StreakPanel({
  streaks,
  headingLevel = 2,
  showDefinitions = true,
}: {
  streaks: Streaks;
  headingLevel?: 2 | 3;
  showDefinitions?: boolean;
}) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <section aria-labelledby="streaks-heading" className="card">
      <H id="streaks-heading" className="text-lg font-semibold text-slate-900">
        Streaks
      </H>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <StreakBox label="Study streak" s={streaks.study} idleHint="Study or take a test today to keep it going" />
        <StreakBox label="Test streak" s={streaks.test} idleHint="Submit a test today to keep it going" />
      </div>
      <div className="mt-4">
        <StreakCalendar today={streaks.today} calendar={streaks.calendar} />
      </div>
      {showDefinitions && (
        <details className="mt-3 text-sm text-slate-600">
          <summary className="cursor-pointer font-medium text-slate-700">How streaks are counted</summary>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>
              <strong>Study streak:</strong> consecutive days with at least one study activity — marking a study-plan
              topic complete, or submitting any test or practice attempt.
            </li>
            <li>
              <strong>Test streak:</strong> consecutive days with at least one submitted test attempt.
            </li>
            <li>
              A streak stays current through today as long as yesterday had activity, so it doesn&apos;t look broken
              just after midnight.
            </li>
            <li>Days follow your timezone ({streaks.timezone}), which you can change in your profile.</li>
          </ul>
        </details>
      )}
    </section>
  );
}
