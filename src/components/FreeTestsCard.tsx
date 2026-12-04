import Link from "next/link";
import { Badge } from "./ui";

export type FreeTestItem = {
  id: string;
  title: string;
  questionCount: number;
  durationMinutes: number;
  seriesTitle: string;
};

/** Home page: the free tests across every series, styled to sit beside the series cards. */
export function FreeTestsCard({ tests, total }: { tests: FreeTestItem[]; total: number }) {
  return (
    <article className="card flex flex-col border-emerald-200 bg-emerald-50/40" aria-labelledby="free-tests-h">
      <div className="mb-2 flex flex-wrap gap-1.5">
        <Badge color="green">Free</Badge>
        <Badge>GS · Paper I + CSAT</Badge>
        <Badge color="green">Available now</Badge>
      </div>
      <h3 id="free-tests-h" className="text-lg font-semibold text-slate-900">
        Free Test Series
      </h3>
      <p className="mt-1 text-sm text-slate-600">
        A free test from every series, with full results, rank and explanations. No payment needed.
      </p>
      <ul className="mt-3 flex-1 divide-y divide-emerald-100 text-sm">
        {tests.map((t) => (
          <li key={t.id} className="flex items-center justify-between gap-3 py-2">
            <div className="min-w-0">
              <p className="truncate font-medium text-slate-900">{t.title}</p>
              <p className="text-xs text-slate-500">
                {t.questionCount} questions · {t.durationMinutes} min
              </p>
            </div>
            <Link href={`/tests/${t.id}`} className="btn-secondary btn-sm shrink-0">
              Start
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-emerald-100 pt-4">
        <div>
          <p className="text-xl font-bold text-slate-900">Free</p>
          <p className="text-xs text-emerald-700">
            {total} free test{total === 1 ? "" : "s"} available
          </p>
        </div>
        <Link href="/series?price=free" className="btn-primary">
          See all free tests
        </Link>
      </div>
    </article>
  );
}
