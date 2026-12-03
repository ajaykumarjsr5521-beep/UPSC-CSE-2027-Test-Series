import { addDaysToKey, formatDateOnly } from "@/lib/time";

type CalendarDay = { day: string; study: number; test: number };

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** Monday-based weekday index (0 = Mon … 6 = Sun) of a YYYY-MM-DD key. */
function weekdayIndex(key: string) {
  return (new Date(`${key}T00:00:00Z`).getUTCDay() + 6) % 7;
}

function describe(key: string, d: CalendarDay | undefined, future: boolean) {
  const date = formatDateOnly(`${key}T00:00:00Z`);
  if (future) return `${date}: upcoming`;
  if (!d || (d.study === 0 && d.test === 0)) return `${date}: no activity`;
  const parts = [`${d.study} study ${d.study === 1 ? "activity" : "activities"}`];
  if (d.test > 0) parts.push(`${d.test} ${d.test === 1 ? "test" : "tests"} submitted`);
  return `${date}: ${parts.join(", ")}`;
}

/**
 * Mini activity calendar for the last `weeks` weeks (Mon–Sun rows) ending with the
 * week that contains `today` (the student's local date). Server component.
 */
export function StreakCalendar({
  today,
  calendar,
  weeks = 5,
}: {
  today: string;
  calendar: CalendarDay[];
  weeks?: number;
}) {
  const byDay = new Map(calendar.map((c) => [c.day, c]));
  const start = addDaysToKey(addDaysToKey(today, -weekdayIndex(today)), -7 * (weeks - 1));
  const rows: string[][] = [];
  for (let w = 0; w < weeks; w++) rows.push(WEEKDAYS.map((_, i) => addDaysToKey(start, w * 7 + i)));

  return (
    <div>
      <table className="w-full max-w-xs table-fixed border-separate border-spacing-1 text-center text-[10px]">
        <caption className="sr-only">
          Activity over the last {weeks} weeks. Darker cells mean a test was submitted that day.
        </caption>
        <thead>
          <tr>
            {WEEKDAYS.map((d) => (
              <th key={d} scope="col" className="font-medium text-slate-500">
                <abbr title={d} className="no-underline">
                  {d[0]}
                </abbr>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((key) => {
                const d = byDay.get(key);
                const future = key > today;
                const isToday = key === today;
                const cls = future
                  ? "bg-transparent border border-dashed border-slate-200"
                  : d && d.test > 0
                    ? "bg-emerald-600"
                    : d && d.study > 0
                      ? "bg-emerald-300"
                      : "bg-slate-100";
                const label = describe(key, d, future) + (isToday ? " (today)" : "");
                return (
                  <td key={key} className="p-0">
                    <span
                      title={label}
                      className={`block aspect-square w-full rounded ${cls} ${isToday ? "ring-2 ring-brand-600 ring-offset-1" : ""}`}
                    >
                      <span className="sr-only">{label}</span>
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="mt-2 flex flex-wrap gap-3 text-xs text-slate-600" aria-label="Calendar legend">
        <li className="flex items-center gap-1">
          <span aria-hidden="true" className="inline-block h-3 w-3 rounded bg-slate-100" /> No activity
        </li>
        <li className="flex items-center gap-1">
          <span aria-hidden="true" className="inline-block h-3 w-3 rounded bg-emerald-300" /> Studied
        </li>
        <li className="flex items-center gap-1">
          <span aria-hidden="true" className="inline-block h-3 w-3 rounded bg-emerald-600" /> Test submitted
        </li>
      </ul>
    </div>
  );
}
