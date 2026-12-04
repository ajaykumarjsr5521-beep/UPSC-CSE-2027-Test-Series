import Link from "next/link";
import type { ReactNode } from "react";
import type { CatalogSeries } from "@/server/services/catalog";
import { DIFFICULTY_LABEL, formatPaise } from "@/lib/format";
import { Price } from "./Price";
import { formatDate } from "@/lib/time";
import { rangeLabel, unitStats, type UNITS } from "@/lib/catalog-units";

/** WI-027: building blocks of the course-style /series page. Server components; links only, no client state. */

type Unit = (typeof UNITS)[number] & { series: CatalogSeries[] };

const Icon = {
  doc: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  cal: "M6 5h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM4 10h16M9 3v4M15 3v4",
  lock: "M7 11h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zM8 11V8a4 4 0 0 1 8 0v3",
  layers: "m12 3 9 5-9 5-9-5zM3 13l9 5 9-5",
  gift: "M6 9h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2zM12 9v12M4 13h16",
  check: "m5 12 4.5 4.5L19 7",
};

export function Ico({ d, className = "h-4 w-4" }: { d: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}
export { Icon };

const shortDate = (d: Date, tz?: string) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: tz ?? "Asia/Kolkata" }).format(d);

const Pill = ({ tone, children }: { tone: "green" | "purple" | "gray"; children: ReactNode }) => (
  <span
    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${
      tone === "green"
        ? "bg-emerald-50 text-emerald-700"
        : tone === "purple"
          ? "bg-purple-50 text-purple-700"
          : "bg-slate-100 text-slate-600"
    }`}
  >
    {children}
  </span>
);

const Num = ({ n, big = false }: { n: number; big?: boolean }) => (
  <span
    className={`grid shrink-0 place-items-center rounded-xl bg-brand-50 font-bold text-brand-800 ${
      big ? "h-10 w-10 text-[15px]" : "h-8 w-8 text-sm"
    }`}
  >
    {n}
  </span>
);

function unitPrice(u: Unit, s: ReturnType<typeof unitStats>) {
  if (s.maxPricePaise === 0) return "Free";
  if (u.series.length === 1) return formatPaise(s.minPricePaise);
  const lo = formatPaise(
    u.series.filter((x) => x.pricePaise > 0).reduce((m, x) => Math.min(m, x.pricePaise), Infinity),
  );
  return `${lo}–${formatPaise(s.maxPricePaise)}`;
}

export function UnitCard({
  unit,
  n,
  selected,
  viewHref,
  tz,
}: {
  unit: Unit;
  n: number;
  selected: boolean;
  viewHref: string;
  tz?: string;
}) {
  const s = unitStats(unit.series);
  const single = unit.series.length === 1 ? unit.series[0] : null;
  return (
    <article
      className={`flex flex-col gap-3 rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md ${
        selected ? "border-brand-700 ring-1 ring-brand-700" : "border-slate-200 hover:border-brand-100"
      }`}
      aria-labelledby={`unit-${unit.key}`}
    >
      <div className="flex items-center justify-between gap-2">
        <Num n={n} />
        {s.opens ? (
          <Pill tone="purple">
            <Ico d={Icon.cal} className="h-3.5 w-3.5" />
            Opens {formatDate(s.opens, tz)}
          </Pill>
        ) : s.free > 0 ? (
          <Pill tone="green">{s.free === s.tests ? "All free" : `${s.free} free`}</Pill>
        ) : null}
      </div>
      <div>
        <h3 id={`unit-${unit.key}`} className="text-[17px] font-semibold leading-snug tracking-tight text-slate-900">
          {unit.title}
        </h3>
        <p className="mt-1 text-sm text-slate-600">{single ? single.summary : unit.sub}</p>
      </div>
      <dl className="grid grid-cols-3 gap-2">
        {[
          [s.tests, "tests"],
          [s.free, "free"],
          single ? [`${rangeLabel(s.minDuration, s.maxDuration)}m`, "per test"] : [unit.series.length, "subjects"],
        ].map(([v, l]) => (
          <div key={String(l)} className="rounded-lg bg-slate-50 px-3 py-2">
            <dd className="text-lg font-semibold tabular-nums leading-tight text-slate-900">{v}</dd>
            <dt className="text-xs text-slate-500">{l}</dt>
          </div>
        ))}
      </dl>
      <div className="space-y-1 text-[13px] text-slate-600">
        <p className="flex items-center gap-2">
          <Ico d={Icon.clock} className="h-4 w-4 text-slate-400" />
          {rangeLabel(s.minQuestions, s.maxQuestions)} questions · {rangeLabel(s.minDuration, s.maxDuration)} min
        </p>
        {!s.opens && (
          <p className="flex items-center gap-2">
            <Ico d={Icon.cal} className="h-4 w-4 text-slate-400" />
            {s.nextRelease ? `Next release ${shortDate(s.nextRelease, tz)}` : "All tests released"}
          </p>
        )}
      </div>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
        {unit.series.length === 1 ? (
          <Price
            size="sm"
            pricePaise={unit.series[0].pricePaise}
            compareAtPricePaise={unit.series[0].compareAtPricePaise}
            currency={unit.series[0].currency}
          />
        ) : (
          <span className="whitespace-nowrap text-base font-bold text-slate-900">{unitPrice(unit, s)}</span>
        )}
        <div className="flex gap-2">
          <Link
            href={viewHref}
            scroll={false}
            className="btn-secondary btn-sm"
            aria-current={selected ? "true" : undefined}
          >
            {selected ? "Viewing" : "View tests"}
          </Link>
          {single && (
            <Link
              href={`/series/${single.slug}`}
              className={single.enrolled ? "btn-secondary btn-sm" : "btn-primary btn-sm"}
            >
              {single.enrolled ? "Go to series" : single.isFree ? "Enrol free" : "Unlock"}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

function TestRow({ t, s, tz }: { t: CatalogSeries["tests"][number]; s: CatalogSeries; tz?: string }) {
  const upcomingSeries = s.availability === "UPCOMING";
  const releases = t.publishAt && t.publishAt > new Date() ? t.publishAt : null;
  const canStart = t.live && (t.free || s.enrolled || s.isFree);
  return (
    <li className="grid grid-cols-[34px_minmax(0,1fr)] items-center gap-3 border-b border-slate-100 px-4 py-3 last:border-b-0 hover:bg-slate-50/70 sm:grid-cols-[34px_minmax(0,1fr)_auto] sm:px-5">
      <span className="grid h-[34px] w-[34px] place-items-center rounded-lg bg-slate-100 text-slate-500">
        <Ico d={Icon.doc} />
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold leading-snug text-slate-900">{t.title}</p>
        <p className="text-[13px] text-slate-500">
          {t.questionCount} questions · {t.durationMinutes} min · {DIFFICULTY_LABEL[t.difficulty] ?? t.difficulty}
        </p>
      </div>
      <div className="col-start-2 flex items-center gap-3 sm:col-start-auto">
        {t.free && <span className="text-xs font-semibold text-emerald-700">Free</span>}
        {canStart ? (
          <Link href={`/tests/${t.id}`} className="btn-primary btn-sm">
            Start
          </Link>
        ) : upcomingSeries && s.availableFrom ? (
          <Pill tone="purple">
            <Ico d={Icon.cal} className="h-3.5 w-3.5" />
            Opens {shortDate(s.availableFrom, tz)}
          </Pill>
        ) : releases ? (
          <Pill tone="purple">
            <Ico d={Icon.cal} className="h-3.5 w-3.5" />
            Releases {shortDate(releases, tz)}
          </Pill>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Ico d={Icon.lock} className="h-3.5 w-3.5" />
            Locked
          </span>
        )}
      </div>
    </li>
  );
}

export function UnitDetail({ unit, n, closeHref, tz }: { unit: Unit; n: number; closeHref: string; tz?: string }) {
  const s = unitStats(unit.series);
  const grouped = unit.series.length > 1;
  return (
    <section
      id="unit-detail"
      className="mt-5 scroll-mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
      aria-labelledby="unit-detail-h"
    >
      <div className="grid grid-cols-[40px_minmax(0,1fr)_auto] items-center gap-4 border-b border-slate-200 px-5 py-4">
        <Num n={n} big />
        <div className="min-w-0">
          <h2 id="unit-detail-h" className="text-base font-semibold text-slate-900">
            {unit.title}
          </h2>
          <p className="text-[13px] text-slate-500">
            {s.tests} tests · {unit.sub}
          </p>
        </div>
        <Link href={closeHref} scroll={false} className="btn-secondary btn-sm">
          Close
        </Link>
      </div>
      {unit.series.map((se) => {
        const free = se.tests.filter((t) => t.free).length;
        const bar = (
          <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 px-4 py-3 text-[13px] text-slate-600 sm:px-5">
            {grouped ? (
              <Link href={`/series/${se.slug}`} className="font-semibold text-slate-900 hover:text-brand-700">
                {se.title.replace(/ — Section-wise Tests$/, "")}
              </Link>
            ) : (
              <span>
                {free} free · {se.isFree ? "every test is free" : "the rest unlock with the series"}
              </span>
            )}
            <span className="flex items-center gap-2">
              {grouped && (
                <span>
                  {se.tests.length} tests ·{" "}
                  <Price
                    size="sm"
                    showOff={false}
                    pricePaise={se.pricePaise}
                    compareAtPricePaise={se.compareAtPricePaise}
                    currency={se.currency}
                  />
                </span>
              )}
              {se.enrolled ? (
                <Link href={`/series/${se.slug}`} className="btn-secondary btn-sm">
                  Enrolled
                </Link>
              ) : !se.isFree ? (
                <Link href={`/series/${se.slug}`} className={grouped ? "btn-secondary btn-sm" : "btn-primary btn-sm"}>
                  Unlock{grouped ? "" : ` for ${formatPaise(se.pricePaise, se.currency)}`}
                </Link>
              ) : null}
            </span>
          </div>
        );
        return (
          <div key={se.id}>
            {grouped && bar}
            <ul className="border-t border-slate-100">
              {se.tests.map((t) => (
                <TestRow key={t.id} t={t} s={se} tz={tz} />
              ))}
            </ul>
            {!grouped && bar}
          </div>
        );
      })}
    </section>
  );
}

export type ScheduleItem = { at: Date; title: string; detail: string; href: string };

export function ScheduleList({ items, tz }: { items: ScheduleItem[]; tz?: string }) {
  if (!items.length)
    return (
      <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
        Every test is already released. New mocks will appear here when they are scheduled.
      </p>
    );
  const part = (d: Date, o: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-IN", { ...o, timeZone: tz ?? "Asia/Kolkata" }).format(d);
  return (
    <>
      <ul className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {items.map((it) => (
          <li
            key={`${it.title}-${it.at.toISOString()}`}
            className="grid grid-cols-[60px_minmax(0,1fr)] items-center gap-4 border-b border-slate-100 px-4 py-3 last:border-b-0 sm:grid-cols-[64px_minmax(0,1fr)_auto] sm:px-5"
          >
            <div className="overflow-hidden rounded-lg border border-slate-200 text-center leading-tight">
              <span className="block bg-brand-700 py-0.5 text-[11px] font-bold uppercase text-white">
                {part(it.at, { month: "short" })}
              </span>
              <span className="block py-1 text-lg font-bold text-slate-900">{part(it.at, { day: "numeric" })}</span>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900">{it.title}</p>
              <p className="text-[13px] text-slate-500">{it.detail}</p>
            </div>
            <Link href={it.href} className="btn-secondary btn-sm col-start-2 justify-self-start sm:col-start-auto">
              View series
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[13px] text-slate-500">
        Released tests stay open: take them on the day or later, and you are still ranked.
      </p>
    </>
  );
}

const fmtMarks = (n: number) => (Number.isInteger(n) ? `${n}` : n.toFixed(2).replace(/0$/, ""));

export function PatternTable({
  patterns,
}: {
  patterns: {
    key: string;
    name: string;
    questionCount: number;
    durationMinutes: number;
    marksPerCorrect: number;
    negativeMarks: number;
    paper: string;
  }[];
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">How the tests are scored</h2>
      <p className="mt-1 max-w-[70ch] text-sm text-slate-600">
        Mocks follow the UPSC Prelims pattern. A wrong answer loses one-third of the question&apos;s marks; an
        unanswered question scores zero. GS Paper I decides the merit list; CSAT Paper II only needs 33%.
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Pattern</th>
              <th className="text-right">Questions</th>
              <th className="text-right">Time</th>
              <th className="text-right">Correct</th>
              <th className="text-right">Wrong</th>
            </tr>
          </thead>
          <tbody>
            {patterns.map((p) => (
              <tr key={p.key}>
                <td className="font-medium text-slate-900">{p.name}</td>
                <td className="text-right tabular-nums">{p.questionCount}</td>
                <td className="whitespace-nowrap text-right tabular-nums">{p.durationMinutes} min</td>
                <td className="text-right tabular-nums">+{fmtMarks(p.marksPerCorrect)}</td>
                <td className="text-right tabular-nums">−{fmtMarks(p.negativeMarks)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2 className="mt-6 text-lg font-semibold text-slate-900">Ranks and analysis</h2>
      <p className="mt-1 max-w-[70ch] text-sm text-slate-600">
        Every mock gives you a rank and percentile among everyone on the platform who took it, subject and topic
        accuracy, and saves the questions you got wrong to your notebook.
      </p>
    </div>
  );
}
