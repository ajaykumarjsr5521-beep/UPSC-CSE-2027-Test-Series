import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentUser } from "@/server/auth/current";
import {
  countAttemptedTests,
  listCatalog,
  listExamPatterns,
  listSubjectsWithTopics,
  type CatalogFilters,
} from "@/server/services/catalog";
import { MainsComingSoonCard } from "@/components/MainsComingSoonCard";
import { NotesComingSoonCard } from "@/components/NotesComingSoonCard";
import { EmptyState, FilterIcon, ProgressBar } from "@/components/ui";
import {
  Ico,
  Icon,
  PatternTable,
  ScheduleList,
  UnitCard,
  UnitDetail,
  type ScheduleItem,
} from "@/components/CourseCatalog";
import { groupIntoUnits, type UnitKey } from "@/lib/catalog-units";
import { formatPaise } from "@/lib/format";
import { formatDate } from "@/lib/time";

export const metadata: Metadata = { title: "Test series" };
export const dynamic = "force-dynamic";

const pickEnum = <T extends string>(v: string | undefined, allowed: readonly T[]) =>
  v && (allowed as readonly string[]).includes(v) ? (v as T) : "";

const FORMAT_LABEL = { SECTIONAL: "Section-wise", HALF_LENGTH: "Half-length", FULL_LENGTH: "Full-length" } as const;
const DIFFICULTY_LABEL = { EASY: "Easy", MEDIUM: "Moderate", HARD: "Hard", MIXED: "Mixed" } as const;
const PRICE_LABEL = { free: "Free / has free tests", paid: "Paid" } as const;
const AVAILABILITY_LABEL = { AVAILABLE: "Available now", UPCOMING: "Upcoming", CLOSED: "Closed" } as const;
const TABS = [
  ["tests", "Tests"],
  ["schedule", "Schedule"],
  ["analysis", "My progress"],
  ["pattern", "Exam pattern"],
] as const;
type Tab = (typeof TABS)[number][0];

/** Sidebar list of what the platform offers. Keep it to features that exist. */
const FEATURES: [string, string[]][] = [
  [
    "Tests",
    [
      "Full-length GS Paper I and CSAT mocks on the UPSC pattern",
      "Half-length mocks and subject- and topic-wise tests",
      "Timed exam mode or untimed practice mode",
      "Question palette with mark for review",
      "Answers autosave as you go",
    ],
  ],
  [
    "Results",
    [
      "Instant score with UPSC negative marking",
      "Explanations for every question",
      "Rank, percentile and leaderboards",
    ],
  ],
  [
    "Analysis",
    [
      "Score, accuracy and rank trends",
      "Subject- and topic-wise accuracy",
      "Time management per question",
      "Strengths and recommended revision",
    ],
  ],
  [
    "Preparation",
    [
      "Mistake notebook: retry wrong, skipped and bookmarked questions",
      "Syllabus study plans with recommended tests",
      "Test reminders and daily streaks",
    ],
  ],
];

/** WI-027: course-style catalogue. Tabs and the open unit live in the URL (?tab=, ?unit=), so the page needs no client state. */
export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const sp = await searchParams;
  const filters: CatalogFilters = {
    q: sp.q?.slice(0, 100),
    subject: sp.subject,
    topic: sp.topic,
    format: pickEnum(sp.format, ["SECTIONAL", "HALF_LENGTH", "FULL_LENGTH"] as const),
    difficulty: pickEnum(sp.difficulty, ["EASY", "MEDIUM", "HARD", "MIXED"] as const),
    price: pickEnum(sp.price, ["free", "paid"] as const),
    availability: pickEnum(sp.availability, ["AVAILABLE", "UPCOMING", "CLOSED"] as const),
  };
  const tab: Tab =
    pickEnum(
      sp.tab,
      TABS.map((t) => t[0]),
    ) || "tests";
  const user = await getCurrentUser();
  const tz = user?.timezone;
  const [series, subjects, patterns] = await Promise.all([
    listCatalog(filters, user),
    listSubjectsWithTopics(),
    listExamPatterns(),
  ]);
  const active = Object.values(filters).some(Boolean);
  const q = filters.q?.trim() ?? "";

  // Removable chips for each applied filter (the search box is shown separately).
  const subjectName = subjects.find((s) => s.slug === filters.subject)?.name;
  const topicName = subjects.flatMap((s) => s.topics).find((t) => t.slug === filters.topic)?.name;
  const chips: { key: keyof CatalogFilters; label: string }[] = [];
  if (q) chips.push({ key: "q", label: `“${q}”` });
  if (filters.subject) chips.push({ key: "subject", label: subjectName ?? filters.subject });
  if (filters.topic) chips.push({ key: "topic", label: topicName ?? filters.topic });
  if (filters.format) chips.push({ key: "format", label: FORMAT_LABEL[filters.format] });
  if (filters.difficulty) chips.push({ key: "difficulty", label: DIFFICULTY_LABEL[filters.difficulty] });
  if (filters.price) chips.push({ key: "price", label: PRICE_LABEL[filters.price] });
  if (filters.availability) chips.push({ key: "availability", label: AVAILABILITY_LABEL[filters.availability] });
  const filterCount = chips.filter((c) => c.key !== "q").length;

  const filterParams = () => {
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries(filters)) if (v) params.set(k, String(v));
    return params;
  };
  const hrefWithout = (key: keyof CatalogFilters) => {
    const params = filterParams();
    params.delete(key);
    const s = params.toString();
    return s ? `/series?${s}` : "/series";
  };
  const hrefFor = (next: { tab?: Tab; unit?: UnitKey | null }, hash = "") => {
    const params = filterParams();
    const t = next.tab ?? tab;
    if (t !== "tests") params.set("tab", t);
    if (next.unit) params.set("unit", next.unit);
    const s = params.toString();
    return `/series${s ? `?${s}` : ""}${hash}`;
  };

  const units = groupIntoUnits(series);
  const openKey = units.find((u) => u.key === sp.unit)?.key ?? null;
  const openIndex = units.findIndex((u) => u.key === openKey);
  const now = new Date();
  const allTests = series.flatMap((s) => s.tests);
  const freeTests = allTests.filter((t) => t.free).length;
  const paid = series.filter((s) => s.pricePaise > 0).map((s) => s.pricePaise);
  const fromPaise = paid.length ? Math.min(...paid) : 0;
  const attempted =
    user && tab !== "tests"
      ? await countAttemptedTests(
          user.id,
          allTests.map((t) => t.id),
        )
      : null;
  const attemptedForCard = user
    ? (attempted ??
      (await countAttemptedTests(
        user.id,
        allTests.map((t) => t.id),
      )))
    : 0;

  const schedule: ScheduleItem[] = [
    ...series.flatMap((s) =>
      s.availability === "UPCOMING" && s.availableFrom
        ? [
            {
              at: s.availableFrom,
              title: `${s.title} opens`,
              detail: `${s.tests.length} tests`,
              href: `/series/${s.slug}`,
            },
          ]
        : s.tests
            .filter((t) => t.publishAt && t.publishAt > now)
            .map((t) => ({
              at: t.publishAt!,
              title: t.title,
              detail: `${t.questionCount} questions · ${t.durationMinutes} min · ${s.title}`,
              href: `/series/${s.slug}`,
            })),
    ),
  ].sort((a, b) => a.at.getTime() - b.at.getTime());
  const releasing = schedule.length;
  const lastRelease = schedule.at(-1)?.at;
  const firstFullFree = series
    .find((s) => s.format === "FULL_LENGTH" && s.paper === "GS1")
    ?.tests.find((t) => t.free && t.live);

  const facts: [string, React.ReactNode][] = [
    [
      Icon.doc,
      <>
        <b className="text-slate-900">{allTests.length}</b> tests
      </>,
    ],
    [
      Icon.layers,
      <>
        <b className="text-slate-900">{series.length}</b> series
      </>,
    ],
    [
      Icon.gift,
      <>
        <b className="text-slate-900">{freeTests}</b> free tests
      </>,
    ],
  ];
  if (releasing && lastRelease)
    facts.push([
      Icon.cal,
      <>
        <b className="text-slate-900">{releasing}</b> releases until {formatDate(lastRelease, tz)}
      </>,
    ]);

  return (
    <div>
      <section className="-mt-2 mb-6">
        <nav aria-label="Breadcrumb" className="mb-2 text-[13px] text-slate-500">
          <Link href="/" className="hover:text-brand-700">
            Home
          </Link>{" "}
          / Test series
        </nav>
        <div className="mb-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-800">
            GS Paper I + CSAT
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">English</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          UPSC Prelims 2027 Test Series
        </h1>
        <p className="mt-2 max-w-2xl text-base text-slate-600">
          Every test in one place: topic-wise practice, half-length and full-length GS mocks, and CSAT. Start with any
          free test, then unlock the series you need.
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
          {facts.map(([d, label], i) => (
            <li key={i} className="flex items-center gap-2 whitespace-nowrap">
              <Ico d={d} className="h-4 w-4 text-slate-400" />
              {label}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link
            href={
              firstFullFree ? `/tests/${firstFullFree.id}` : hrefFor({ tab: "tests", unit: "gs-full" }, "#unit-detail")
            }
            className="btn-primary"
          >
            Start free full-length mock
          </Link>
          <Link href={hrefFor({ tab: "schedule" })} className="btn-secondary">
            View release schedule
          </Link>
        </div>
        <nav aria-label="Course sections" className="mt-6 flex gap-1 overflow-x-auto border-b border-slate-200">
          {TABS.map(([key, label]) => (
            <Link
              key={key}
              href={hrefFor({ tab: key })}
              aria-current={tab === key ? "page" : undefined}
              className={`whitespace-nowrap border-b-2 px-3.5 py-3 text-sm font-semibold ${
                tab === key
                  ? "border-brand-700 text-brand-800"
                  : "border-transparent text-slate-500 hover:text-slate-900"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
      </section>

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0">
          {tab === "tests" && (
            <>
              <form method="get" className="mb-5" role="search" aria-label="Search and filter test series">
                <div className="flex flex-wrap items-stretch gap-2">
                  <div className="relative min-w-0 flex-1">
                    <label htmlFor="q" className="sr-only">
                      Search
                    </label>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      strokeLinecap="round"
                      className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    >
                      <circle cx="11" cy="11" r="7" />
                      <path d="m20 20-3.5-3.5" />
                    </svg>
                    <input
                      id="q"
                      name="q"
                      type="search"
                      defaultValue={filters.q}
                      className="input h-full pl-9"
                      placeholder="Search series or tests, e.g. polity, full-length, CSAT"
                    />
                  </div>

                  <details className="group relative">
                    <summary
                      className={`btn-secondary h-full cursor-pointer list-none select-none [&::-webkit-details-marker]:hidden ${
                        filterCount ? "border-brand-600 text-brand-700" : ""
                      }`}
                      aria-label={filterCount ? `Filters, ${filterCount} applied` : "Filters"}
                    >
                      <FilterIcon className="h-4 w-4" />
                      <span className="hidden sm:inline">Filters</span>
                      {filterCount > 0 && (
                        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-700 px-1.5 text-xs font-semibold text-white">
                          {filterCount}
                        </span>
                      )}
                    </summary>

                    <div className="absolute right-0 z-20 mt-2 w-[min(92vw,34rem)] rounded-lg border border-slate-200 bg-white shadow-xl ring-1 ring-black/5">
                      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3">
                        <h2 className="text-sm font-semibold text-slate-900">Filter test series</h2>
                        {filterCount > 0 && (
                          <Link href={q ? `/series?q=${encodeURIComponent(q)}` : "/series"} className="link text-xs">
                            Reset all
                          </Link>
                        )}
                      </div>

                      <div className="grid gap-4 px-5 py-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="subject" className="label">
                            Subject
                          </label>
                          <select id="subject" name="subject" defaultValue={filters.subject ?? ""} className="input">
                            <option value="">All subjects</option>
                            {subjects.map((s) => (
                              <option key={s.id} value={s.slug}>
                                {s.name}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label htmlFor="topic" className="label">
                            Topic
                          </label>
                          <select id="topic" name="topic" defaultValue={filters.topic ?? ""} className="input">
                            <option value="">All topics</option>
                            {subjects.map((s) => (
                              <optgroup key={s.id} label={s.name}>
                                {s.topics.map((t) => (
                                  <option key={t.id} value={t.slug}>
                                    {t.name}
                                  </option>
                                ))}
                              </optgroup>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label htmlFor="format" className="label">
                            Test format
                          </label>
                          <select id="format" name="format" defaultValue={filters.format} className="input">
                            <option value="">All formats</option>
                            {Object.entries(FORMAT_LABEL).map(([v, l]) => (
                              <option key={v} value={v}>
                                {l}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label htmlFor="difficulty" className="label">
                            Difficulty
                          </label>
                          <select id="difficulty" name="difficulty" defaultValue={filters.difficulty} className="input">
                            <option value="">Any difficulty</option>
                            {Object.entries(DIFFICULTY_LABEL).map(([v, l]) => (
                              <option key={v} value={v}>
                                {l}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label htmlFor="price" className="label">
                            Price
                          </label>
                          <select id="price" name="price" defaultValue={filters.price} className="input">
                            <option value="">Free & paid</option>
                            {Object.entries(PRICE_LABEL).map(([v, l]) => (
                              <option key={v} value={v}>
                                {l}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label htmlFor="availability" className="label">
                            Availability
                          </label>
                          <select
                            id="availability"
                            name="availability"
                            defaultValue={filters.availability}
                            className="input"
                          >
                            <option value="">Any availability</option>
                            {Object.entries(AVAILABILITY_LABEL).map(([v, l]) => (
                              <option key={v} value={v}>
                                {l}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="flex justify-end gap-2 rounded-b-lg border-t border-slate-100 bg-slate-50 px-5 py-3">
                        <button className="btn-primary" type="submit">
                          Show results
                        </button>
                      </div>
                    </div>
                  </details>

                  <button className="btn-primary" type="submit">
                    Search
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                  <p className="text-slate-600" aria-live="polite">
                    <span className="font-semibold text-slate-900">{series.length}</span> series found
                  </p>
                  {chips.length > 0 && (
                    <span className="text-slate-300" aria-hidden="true">
                      |
                    </span>
                  )}
                  {chips.map((c) => (
                    <Link
                      key={c.key}
                      href={hrefWithout(c.key)}
                      className="inline-flex items-center gap-1 rounded-full border border-brand-100 bg-brand-50 py-0.5 pr-1.5 pl-2.5 text-xs font-medium text-brand-800 hover:bg-brand-100"
                      aria-label={`Remove filter ${c.label}`}
                    >
                      {c.label}
                      <span aria-hidden="true" className="text-sm leading-none">
                        ×
                      </span>
                    </Link>
                  ))}
                  {chips.length > 1 && (
                    <Link href="/series" className="link text-xs">
                      Clear all
                    </Link>
                  )}
                </div>
              </form>

              {series.length === 0 ? (
                <EmptyState
                  title="No series match these filters"
                  action={
                    <Link className="btn-secondary" href="/series">
                      Clear filters
                    </Link>
                  }
                >
                  Try a different subject, format or availability.
                </EmptyState>
              ) : (
                <>
                  <div className="grid gap-4 md:grid-cols-2">
                    {units.map((u, i) => (
                      <UnitCard
                        key={u.key}
                        unit={u}
                        n={i + 1}
                        selected={u.key === openKey}
                        viewHref={hrefFor(
                          { unit: u.key === openKey ? null : u.key },
                          u.key === openKey ? "" : "#unit-detail",
                        )}
                        tz={tz}
                      />
                    ))}
                  </div>
                  {openKey && (
                    <UnitDetail unit={units[openIndex]} n={openIndex + 1} closeHref={hrefFor({ unit: null })} tz={tz} />
                  )}
                </>
              )}
              {!active && (
                <div className="mt-6 grid items-start gap-6 lg:grid-cols-2">
                  <MainsComingSoonCard />
                  <NotesComingSoonCard />
                </div>
              )}
            </>
          )}

          {tab === "schedule" && <ScheduleList items={schedule} tz={tz} />}

          {tab === "analysis" && (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  [user ? `${attempted ?? 0} / ${allTests.length}` : `0 / ${allTests.length}`, "Tests attempted"],
                  [`${freeTests}`, "Free tests to try"],
                  [`${series.filter((s) => s.enrolled).length}`, "Series enrolled"],
                ].map(([v, l]) => (
                  <div key={l} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <p className="text-2xl font-extrabold tabular-nums text-slate-900">{v}</p>
                    <p className="text-[13px] text-slate-500">{l}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-base font-semibold text-slate-900">Scores, ranks and accuracy</h2>
                <p className="mt-1 max-w-[65ch] text-sm text-slate-600">
                  {user
                    ? "Your score trend, rank and percentile, and subject and topic accuracy are on your analysis page."
                    : "Sign in and take a test to see your score trend, rank and percentile, and subject accuracy."}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {user ? (
                    <Link href="/analytics" className="btn-primary">
                      Open my analysis
                    </Link>
                  ) : (
                    <Link href="/login?next=/series" className="btn-primary">
                      Sign in
                    </Link>
                  )}
                  <Link href={hrefFor({ tab: "tests" })} className="btn-secondary">
                    Browse tests
                  </Link>
                </div>
              </div>
            </div>
          )}

          {tab === "pattern" && <PatternTable patterns={patterns} />}
        </div>

        <aside className="order-first space-y-4 lg:sticky lg:top-4 lg:order-none">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-[15px] font-semibold text-slate-900">Your progress</h2>
            <div className="mt-3 mb-1.5 flex justify-between text-[13px] text-slate-600">
              <span>Tests attempted</span>
              <b className="text-slate-900 tabular-nums">
                {attemptedForCard} of {allTests.length}
              </b>
            </div>
            <ProgressBar
              value={allTests.length ? (attemptedForCard / allTests.length) * 100 : 0}
              label="Tests attempted"
            />
            {fromPaise > 0 && (
              <p className="mt-4 text-[13px] text-slate-500">
                Series from
                <b className="block text-2xl font-bold tracking-tight text-slate-900">{formatPaise(fromPaise)}</b>
                {freeTests} free tests included
              </p>
            )}
            <div className="mt-4 grid gap-2">
              <Link
                href={
                  firstFullFree
                    ? `/tests/${firstFullFree.id}`
                    : hrefFor({ tab: "tests", unit: "gs-full" }, "#unit-detail")
                }
                className="btn-primary w-full"
              >
                Start free mock
              </Link>
              {!user && (
                <Link href="/register" className="btn-secondary w-full">
                  Create free account
                </Link>
              )}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-[15px] font-semibold text-slate-900">Everything included</h2>
            <div className="mt-3 space-y-4">
              {FEATURES.map(([group, items]) => (
                <div key={group}>
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">{group}</h3>
                  <ul className="mt-1.5 space-y-1.5 text-[13.5px] text-slate-600">
                    {items.map((f) => (
                      <li key={f} className="flex gap-2">
                        <Ico d={Icon.check} className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
