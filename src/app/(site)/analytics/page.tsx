import type { Metadata } from "next";
import Link from "next/link";
import { requirePageUser } from "@/server/auth/current";
import { getStudentAnalytics, WEAK_ACCURACY_THRESHOLD } from "@/server/services/analytics";
import { getStreaks } from "@/server/services/activity";
import { Badge, BarList, EmptyState, LineChart, PageHeader, Stat } from "@/components/ui";
import { StreakPanel } from "@/components/student/StreakPanel";
import { FORMAT_LABEL, pct } from "@/lib/format";
import { formatDate, formatDuration } from "@/lib/time";

export const metadata: Metadata = { title: "Performance analysis" };

function Section({
  id,
  title,
  description,
  children,
  className = "",
}: {
  id: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section aria-labelledby={id} className={`card ${className}`}>
      <h2 id={id} className="text-lg font-semibold text-slate-900">
        {title}
      </h2>
      {description && <p className="mb-3 mt-1 text-sm text-slate-600">{description}</p>}
      <div className={description ? "" : "mt-3"}>{children}</div>
    </section>
  );
}

export default async function AnalyticsPage() {
  const user = await requirePageUser("/analytics");
  const tz = user.timezone;
  const [a, streaks] = await Promise.all([getStudentAnalytics(user.id), getStreaks(user.id)]);

  if (a.summary.testsTaken === 0) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Performance analysis"
          subtitle="Score trends, accuracy, time management and topic-wise strengths."
        />
        <EmptyState
          title="No submitted attempts yet"
          action={
            <Link className="btn-primary" href="/series">
              Find a test to attempt
            </Link>
          }
        >
          Your analysis builds automatically from server-scored attempts. Take a sectional test to get started.
        </EmptyState>
        <StreakPanel streaks={streaks} />
      </div>
    );
  }

  const short = (t: { title: string; date: Date | null }, i: number) =>
    `${i + 1}. ${t.title}${t.date ? ` (${formatDate(t.date, tz)})` : ""}`;
  const scorePoints = a.trend.map((t, i) => ({ x: short(t, i), y: t.scorePct }));
  const accuracyPoints = a.trend.map((t, i) => ({ x: short(t, i), y: t.accuracy }));
  const percentilePoints = a.ranks.map((r, i) => ({ x: `${i + 1}. ${r.title}`, y: r.percentile }));
  const s = a.summary;
  const attemptedTotal = s.correct + s.incorrect + s.unanswered;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Performance analysis"
        subtitle="Computed only from server-scored, submitted attempts. Practice attempts are included in accuracy but not in rankings."
        actions={
          <Link className="btn-secondary" href="/my-tests">
            Attempt history
          </Link>
        }
      />

      <section aria-labelledby="summary-heading">
        <h2 id="summary-heading" className="sr-only">
          Summary
        </h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Stat label="Tests taken" value={s.testsTaken} />
          <Stat label="Average score" value={`${s.avgScorePct}%`} hint="Score as % of maximum marks" />
          <Stat
            label="Overall accuracy"
            value={`${s.overallAccuracy}%`}
            hint={`${s.correct} correct · ${s.incorrect} wrong`}
          />
          <Stat label="Best rank" value={s.bestRank ? `#${s.bestRank}` : "—"} hint="Across timed (ranked) attempts" />
          <Stat label="Avg time / question" value={formatDuration(s.avgSecPerQuestion)} hint="Per attempted question" />
          <Stat
            label="Questions skipped"
            value={s.unanswered}
            hint={attemptedTotal ? `${pct(s.unanswered, attemptedTotal)}% of all questions` : undefined}
          />
          <Stat
            label="Negative-mark risk"
            value={`${pct(s.incorrect, s.correct + s.incorrect)}%`}
            hint="Share of attempted answers that were wrong"
          />
          <Stat
            label="Tab-switch terminations"
            value={s.tabSwitchTerminations}
            hint="Attempts ended by leaving the exam window"
          />
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Section
          id="score-trend"
          title="Score trend"
          description="Score as a percentage of maximum marks, oldest to newest."
        >
          <LineChart points={scorePoints} label="Score percentage per attempt" yMax={100} yLabel="%" />
        </Section>
        <Section
          id="accuracy-trend"
          title="Accuracy trend"
          description="Correct answers as a share of questions you attempted."
        >
          <LineChart points={accuracyPoints} label="Accuracy percentage per attempt" yMax={100} yLabel="%" />
        </Section>
        <Section
          id="rank-trend"
          title="Rank & percentile trend"
          description="Percentile among candidates in each timed test (higher is better)."
        >
          {a.ranks.length ? (
            <>
              <LineChart points={percentilePoints} label="Percentile per ranked test" yMax={100} />
              <div className="mt-3 overflow-x-auto">
                <table className="table">
                  <thead>
                    <tr>
                      <th scope="col">Test</th>
                      <th scope="col">Rank</th>
                      <th scope="col">Percentile</th>
                    </tr>
                  </thead>
                  <tbody>
                    {a.ranks.map((r) => (
                      <tr key={r.testId}>
                        <td>
                          <Link className="link" href={`/leaderboard/test/${r.testId}`}>
                            {r.title}
                          </Link>
                        </td>
                        <td className="whitespace-nowrap">
                          #{r.rank} <span className="text-xs text-slate-500">of {r.participants}</span>
                        </td>
                        <td>{r.percentile}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <p className="text-sm text-slate-600">
              Ranks appear after your first timed attempt. Only the first timed attempt per test is ranked.
            </p>
          )}
        </Section>
        <Section
          id="subject-accuracy"
          title="Subject-wise accuracy"
          description="Green ≥ 75%, amber 50–74%, red below 50%."
        >
          <BarList
            rows={[...a.subjects]
              .sort((x, y) => y.accuracy - x.accuracy)
              .map((sub) => ({
                label: sub.name,
                value: sub.accuracy,
                sub: `(${sub.correct}/${sub.correct + sub.incorrect})`,
              }))}
          />
        </Section>
      </div>

      <Section
        id="time-mgmt"
        title="Time management"
        description={`On average you spend ${formatDuration(s.avgSecPerQuestion)} per attempted question. In UPSC Prelims GS Paper I, 100 questions in 120 minutes is 72 seconds each.`}
      >
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Test</th>
                <th scope="col">Mode</th>
                <th scope="col">Attempted</th>
                <th scope="col">Time taken</th>
                <th scope="col">Time used</th>
                <th scope="col">Sec / question</th>
              </tr>
            </thead>
            <tbody>
              {[...a.trend].reverse().map((t) => (
                <tr key={t.attemptId}>
                  <td>
                    <Link className="link" href={`/results/${t.attemptId}`}>
                      {t.title}
                    </Link>
                    <span className="block text-xs text-slate-500">{FORMAT_LABEL[t.format] ?? t.format}</span>
                  </td>
                  <td>{t.mode === "TIMED" ? "Timed" : "Practice"}</td>
                  <td className="whitespace-nowrap">
                    {t.attempted} / {t.total}
                  </td>
                  <td className="whitespace-nowrap">{formatDuration(t.timeTakenSec)}</td>
                  <td>
                    <span className={t.timeUsedPct > 98 ? "font-medium text-amber-800" : ""}>{t.timeUsedPct}%</span>
                  </td>
                  <td>{t.attempted ? Math.round(t.timeTakenSec / t.attempted) : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Section
          id="strengths"
          title="Strengths"
          description="Topics with at least 75% accuracy (minimum 4 attempted questions)."
        >
          {a.strengths.length ? (
            <ul className="space-y-1 text-sm">
              {a.strengths.map((t) => (
                <li key={t.topicId} className="flex justify-between gap-2">
                  <span>
                    {t.topic} <span className="text-xs text-slate-500">· {t.subject}</span>
                  </span>
                  <Badge color="green">{t.accuracy}%</Badge>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-600">
              Keep practising — strong topics will show here once you have enough attempts.
            </p>
          )}
        </Section>
        <Section
          id="revision"
          title="Recommended revision"
          description={`Topics below ${WEAK_ACCURACY_THRESHOLD}% accuracy, with a sectional test to practise.`}
        >
          {a.recommendations.length ? (
            <ul className="space-y-3 text-sm">
              {a.recommendations.map((r) => (
                <li key={r.topicId} className="rounded-md border border-slate-200 p-3">
                  <div className="flex justify-between gap-2">
                    <span className="font-medium text-slate-900">
                      {r.topic} <span className="text-xs font-normal text-slate-500">· {r.subject}</span>
                    </span>
                    <Badge color={r.accuracy < 40 ? "red" : "amber"}>{r.accuracy}%</Badge>
                  </div>
                  <p className="mt-1 text-slate-600">{r.reason}</p>
                  {r.test ? (
                    <Link className="mt-1 inline-block link" href={`/tests/${r.test.id}`}>
                      Practise: {r.test.title}
                    </Link>
                  ) : (
                    <Link className="mt-1 inline-block link" href="/series">
                      Find a sectional test
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-600">No weak areas detected yet. Great going!</p>
          )}
        </Section>
      </div>

      <Section id="topics" title="Topic-wise breakdown" description="Sorted from weakest to strongest accuracy.">
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Topic</th>
                <th scope="col">Subject</th>
                <th scope="col">Questions</th>
                <th scope="col">Correct</th>
                <th scope="col">Wrong</th>
                <th scope="col">Skipped</th>
                <th scope="col">Accuracy</th>
                <th scope="col">Avg time</th>
              </tr>
            </thead>
            <tbody>
              {a.topics.map((t) => (
                <tr key={t.topicId}>
                  <td>{t.topic}</td>
                  <td>{t.subject}</td>
                  <td>{t.total}</td>
                  <td>{t.correct}</td>
                  <td>{t.incorrect}</td>
                  <td>{t.unanswered}</td>
                  <td>
                    <Badge
                      color={
                        t.attempted < 4
                          ? "gray"
                          : t.accuracy >= 75
                            ? "green"
                            : t.accuracy >= WEAK_ACCURACY_THRESHOLD
                              ? "amber"
                              : "red"
                      }
                    >
                      {t.accuracy}%
                    </Badge>
                  </td>
                  <td className="whitespace-nowrap">{formatDuration(t.avgTimeSec)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        id="comparison"
        title="Compare with other candidates"
        description="Your last five ranked tests against the average and top score of all ranked candidates."
      >
        {a.comparisons.length ? (
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th scope="col">Test</th>
                  <th scope="col">Your score</th>
                  <th scope="col">Average</th>
                  <th scope="col">Top score</th>
                  <th scope="col">Candidates</th>
                </tr>
              </thead>
              <tbody>
                {a.comparisons.map((c) => (
                  <tr key={c.testId}>
                    <td>
                      <Link className="link" href={`/leaderboard/test/${c.testId}`}>
                        {c.title}
                      </Link>
                    </td>
                    <td className="whitespace-nowrap font-medium">
                      {c.yourScore} / {c.maxScore}
                      {c.yourScore >= c.average ? (
                        <span className="ml-1 text-xs text-emerald-700">above avg</span>
                      ) : (
                        <span className="ml-1 text-xs text-amber-700">below avg</span>
                      )}
                    </td>
                    <td>{c.average}</td>
                    <td>{c.topScore}</td>
                    <td>{c.participants}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-slate-600">Take a timed test to compare with other candidates.</p>
        )}
      </Section>

      <StreakPanel streaks={streaks} />
    </div>
  );
}
