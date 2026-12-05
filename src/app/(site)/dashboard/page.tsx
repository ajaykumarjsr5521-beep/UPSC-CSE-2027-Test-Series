import type { Metadata } from "next";
import Link from "next/link";
import { pickNextStep, type NextStep } from "@/lib/next-step";
import { requirePageUser } from "@/server/auth/current";
import { getDashboard } from "@/server/services/dashboard";
import { Alert, Badge, EmptyState, PageHeader, ProgressBar } from "@/components/ui";
import { StreakPanel } from "@/components/student/StreakPanel";
import { formatDate, formatDateTime, formatDateOnly } from "@/lib/time";
import { num, pct } from "@/lib/format";

export const metadata: Metadata = { title: "Dashboard" };

function greeting(timeZone: string) {
  const hour = Number(
    new Intl.DateTimeFormat("en-GB", { timeZone, hour: "numeric", hourCycle: "h23" }).format(new Date()),
  );
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

function SectionCard({
  id,
  title,
  action,
  children,
  className = "",
}: {
  id: string;
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section aria-labelledby={id} className={`card ${className}`}>
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 id={id} className="text-lg font-semibold text-slate-900">
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ welcome?: string; error?: string }>;
}) {
  const user = await requirePageUser("/dashboard");
  const sp = await searchParams;
  const d = await getDashboard(user);
  const tz = user.timezone;
  const firstName = (user.displayName || user.name).split(" ")[0];
  const next = pickNextStep({
    inProgress: d.inProgress,
    planNextTest: d.plan?.nextTest ?? null,
    upcoming: d.upcoming,
    series: d.series,
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title={`${greeting(tz)}, ${firstName}`}
        subtitle="Your UPSC Prelims 2027 preparation at a glance."
        actions={
          <>
            <Link className="btn-secondary" href="/my-tests">
              My tests
            </Link>
            <Link className="btn-primary" href="/series">
              Browse test series
            </Link>
          </>
        }
      />

      {sp.error === "forbidden" && <Alert kind="error">You don&apos;t have access to that page.</Alert>}
      {sp.welcome === "1" && (
        <Alert kind="success" title="Welcome to Arjuna Test Series!">
          Your account is ready. Verify your email, then explore the{" "}
          <Link className="link" href="/series">
            test series
          </Link>{" "}
          and follow a{" "}
          <Link className="link" href="/study-plan">
            study plan
          </Link>{" "}
          to get reminders before each scheduled test.
        </Alert>
      )}

      <NextUp step={next} tz={tz} />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <SectionCard
            id="plan-heading"
            title="Study timeline"
            action={
              <Link className="link text-sm" href={d.plan ? `/study-plan/${d.plan.schedule.id}` : "/study-plan"}>
                {d.plan ? "Open plan" : "Choose a plan"}
              </Link>
            }
          >
            {d.plan ? (
              <div className="space-y-3">
                <p className="text-sm text-slate-700">
                  <span className="font-medium">{d.plan.schedule.title}</span> · {d.plan.progress.completed}/
                  {d.plan.progress.total} topics completed ({d.plan.progress.percent}%)
                </p>
                <ProgressBar value={d.plan.progress.percent} label={`${d.plan.schedule.title} progress`} />
                {d.plan.progress.overdue > 0 && (
                  <p className="text-sm text-amber-800">
                    {d.plan.progress.overdue} {d.plan.progress.overdue === 1 ? "topic is" : "topics are"} past the
                    recommended study window.
                  </p>
                )}
                <dl className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-md bg-slate-50 p-3">
                    <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Next topic</dt>
                    <dd className="mt-1 text-sm">
                      {d.plan.next ? (
                        <>
                          <span className="font-medium text-slate-900">{d.plan.next.title}</span>
                          <span className="block text-xs text-slate-600">
                            {d.plan.next.subject} · {formatDateOnly(d.plan.next.studyStart)} –{" "}
                            {formatDateOnly(d.plan.next.studyEnd)}
                          </span>
                        </>
                      ) : (
                        "All topics completed — great work!"
                      )}
                    </dd>
                  </div>
                  <div className="rounded-md bg-slate-50 p-3">
                    <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Next test</dt>
                    <dd className="mt-1 text-sm">
                      {d.plan.nextTest?.recommendedTest ? (
                        <>
                          <Link className="link font-medium" href={`/tests/${d.plan.nextTest.recommendedTest.id}`}>
                            {d.plan.nextTest.recommendedTest.title}
                          </Link>
                          <span className="block text-xs text-slate-600">
                            {d.plan.nextTest.testAt ? formatDateTime(d.plan.nextTest.testAt, tz) : ""}
                          </span>
                        </>
                      ) : (
                        "No upcoming scheduled test."
                      )}
                    </dd>
                  </div>
                </dl>
              </div>
            ) : (
              <EmptyState
                title="You aren't following a study plan yet"
                action={
                  <Link className="btn-primary" href="/study-plan">
                    See study plans
                  </Link>
                }
              >
                A study plan spreads the syllabus across weeks and schedules tests at the right time.
              </EmptyState>
            )}
          </SectionCard>

          <SectionCard id="upcoming-heading" title="Upcoming scheduled tests">
            {d.upcoming.length ? (
              <ul className="divide-y divide-slate-100">
                {d.upcoming.map((u) => (
                  <li key={u.id} className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm">
                    <div>
                      <p className="font-medium text-slate-900">{u.recommendedTest?.title ?? u.title}</p>
                      <p className="text-xs text-slate-600">
                        <time dateTime={u.testAt?.toISOString()}>{u.testAt ? formatDateTime(u.testAt, tz) : ""}</time> ·{" "}
                        {u.topic.name} · {u.schedule.title}
                      </p>
                    </div>
                    {u.recommendedTest ? (
                      <Link className="btn-secondary btn-sm" href={`/tests/${u.recommendedTest.id}`}>
                        View test<span className="sr-only">: {u.recommendedTest.title}</span>
                      </Link>
                    ) : (
                      <Link className="link text-xs" href={`/study-plan/${u.schedule.id}`}>
                        Open plan
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-600">
                No upcoming tests. Follow a{" "}
                <Link className="link" href="/study-plan">
                  study plan
                </Link>{" "}
                to see scheduled tests here. Times are shown in {tz}.
              </p>
            )}
          </SectionCard>

          <SectionCard
            id="series-heading"
            title="My test series"
            action={
              <Link className="link text-sm" href="/series">
                Browse all
              </Link>
            }
          >
            {d.series.length ? (
              <ul className="grid gap-4 sm:grid-cols-2">
                {d.series.map((s) => (
                  <li key={s.id} className="rounded-md border border-slate-200 p-3">
                    <Link className="link font-medium" href={`/series/${s.slug}`}>
                      {s.title}
                    </Link>
                    <p className="mt-1 text-xs text-slate-600">
                      {s.completed} of {s.total} tests attempted ({s.percent}%)
                    </p>
                    <div className="mt-2">
                      <ProgressBar value={s.percent} label={`${s.title}: ${s.percent}% of tests attempted`} />
                    </div>
                    <Link className="mt-2 inline-block text-xs link" href={`/leaderboard/series/${s.slug}`}>
                      Series leaderboard
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState
                title="You haven't enrolled in a test series yet"
                action={
                  <Link className="btn-primary" href="/series">
                    Explore test series
                  </Link>
                }
              >
                Start with a free series or pick a full-length mock series for Prelims 2027.
              </EmptyState>
            )}
          </SectionCard>

          <SectionCard
            id="results-heading"
            title="Recent results"
            action={
              <Link className="link text-sm" href="/analytics">
                Full analysis
              </Link>
            }
          >
            {d.recent.length ? (
              <div className="overflow-x-auto">
                <table className="table">
                  <thead>
                    <tr>
                      <th scope="col">Test</th>
                      <th scope="col">Score</th>
                      <th scope="col">Accuracy</th>
                      <th scope="col">Submitted</th>
                    </tr>
                  </thead>
                  <tbody>
                    {d.recent.map((a) => {
                      const score = num(a.score);
                      const max = num(a.maxScore);
                      return (
                        <tr key={a.id}>
                          <td>
                            <Link className="link" href={`/results/${a.id}`}>
                              {a.test.title}
                            </Link>
                            {a.mode === "PRACTICE" && (
                              <span className="ml-2">
                                <Badge>practice</Badge>
                              </span>
                            )}
                          </td>
                          <td className="whitespace-nowrap">
                            {score} / {max} <span className="text-xs text-slate-500">({pct(score, max)}%)</span>
                          </td>
                          <td>{num(a.accuracy)}%</td>
                          <td className="whitespace-nowrap">{a.submittedAt ? formatDate(a.submittedAt, tz) : "—"}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <EmptyState
                title="No results yet"
                action={
                  <Link className="btn-primary" href="/series">
                    Find a test
                  </Link>
                }
              >
                Attempt your first test to see scores, accuracy and rank here.
              </EmptyState>
            )}
          </SectionCard>
        </div>

        <div className="space-y-6">
          <StreakPanel streaks={d.streaks} />

          <SectionCard id="rank-heading" title="Latest rank">
            {d.latestRank ? (
              <div>
                <p className="text-3xl font-bold text-slate-900">
                  #{d.latestRank.rank}
                  <span className="ml-1 text-base font-normal text-slate-500">of {d.latestRank.participants}</span>
                </p>
                <p className="text-sm text-slate-700">{d.latestRank.percentile} percentile</p>
                <p className="mt-1 text-xs text-slate-600">{d.latestRank.title}</p>
                <Link className="mt-2 inline-block text-sm link" href={`/leaderboard/test/${d.latestRank.testId}`}>
                  View leaderboard
                </Link>
              </div>
            ) : (
              <p className="text-sm text-slate-600">
                Your rank appears after your first timed attempt. Only the first timed attempt of each test counts.
              </p>
            )}
          </SectionCard>

          <SectionCard id="announcements-heading" title="Announcements">
            {d.announcements.length ? (
              <ul className="space-y-3">
                {d.announcements.map((a) => (
                  <li key={a.id}>
                    <h3 className="text-sm font-semibold text-slate-900">{a.title}</h3>
                    {a.publishedAt && <p className="text-xs text-slate-500">{formatDate(a.publishedAt, tz)}</p>}
                    <p className="mt-1 whitespace-pre-line text-sm text-slate-700">{a.body}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-600">No announcements right now.</p>
            )}
          </SectionCard>

          <nav aria-label="Account shortcuts" className="card">
            <h2 className="text-lg font-semibold text-slate-900">Quick links</h2>
            <ul className="mt-2 space-y-1 text-sm">
              <li>
                <Link className="link" href="/notifications">
                  Notifications{d.unread ? ` (${d.unread} unread)` : ""}
                </Link>
              </li>
              <li>
                <Link className="link" href="/notebook">
                  Mistake notebook
                </Link>
              </li>
              <li>
                <Link className="link" href="/my-tests">
                  Attempt history
                </Link>
              </li>
              <li>
                <Link className="link" href="/orders">
                  Orders &amp; receipts
                </Link>
              </li>
              <li>
                <Link className="link" href="/support">
                  Help &amp; support
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}

/** The one next step, above everything else (WI-035). */
function NextUp({ step, tz }: { step: NextStep; tz: string }) {
  const resume = step.kind === "resume";
  return (
    <section
      aria-labelledby="next-heading"
      className={`flex flex-wrap items-center justify-between gap-4 rounded-xl p-5 ${resume ? "border border-amber-300 bg-amber-50" : "bg-gradient-to-r from-brand-800 to-brand-600 text-white"}`}
    >
      <div className="min-w-0">
        <p className={`text-xs font-semibold tracking-wide uppercase ${resume ? "text-amber-800" : "text-brand-100"}`}>
          {step.eyebrow}
        </p>
        <h2 id="next-heading" className={`mt-1 text-xl font-semibold ${resume ? "text-slate-900" : "text-white"}`}>
          {step.title}
        </h2>
        {(step.date || step.detail) && (
          <p className={`mt-1 text-sm ${resume ? "text-slate-700" : "text-brand-50"}`}>
            {step.date && (
              <>
                {resume ? "Ends " : ""}
                <time dateTime={step.date.toISOString()}>{formatDateTime(step.date, tz)}</time>
                {step.detail ? " · " : ""}
              </>
            )}
            {step.detail}
          </p>
        )}
      </div>
      <Link href={step.href} className={resume ? "btn-primary" : "btn bg-white text-brand-800 hover:bg-brand-50"}>
        {step.cta} →
      </Link>
    </section>
  );
}
