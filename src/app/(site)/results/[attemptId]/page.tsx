import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { requirePageUser } from "@/server/auth/current";
import { getAttemptResult } from "@/server/services/attempts";
import { AppError } from "@/server/errors";
import { Alert, Badge, BarList, PageHeader, Stat } from "@/components/ui";
import { formatDateTime, formatDuration } from "@/lib/time";
import { pct } from "@/lib/format";
import { getTestLeaderboard } from "@/server/services/leaderboard";
import { canUseNotebook, getBookmarks } from "@/server/services/notebook";
import { BookmarkButton } from "@/components/student/BookmarkButton";
import { getSetting } from "@/server/services/settings";
import { cutoffFor, fromX100, gapX100 } from "@/lib/cutoff";
import { ScoreMeter } from "@/components/student/ScoreMeter";

/** Long tests open on the questions that need attention (WI-035). */
const LONG_TEST = 30;

export const dynamic = "force-dynamic";

export default async function ResultPage({
  params,
  searchParams,
}: {
  params: Promise<{ attemptId: string }>;
  searchParams: Promise<{ filter?: string }>;
}) {
  const { attemptId } = await params;
  const { filter } = await searchParams;
  const user = await requirePageUser(`/results/${attemptId}`);
  let r;
  try {
    r = await getAttemptResult(user, attemptId);
  } catch (e) {
    if (e instanceof AppError && e.code === "NOT_FOUND") notFound();
    if (e instanceof AppError && e.code === "FORBIDDEN") redirect(`/attempts/${attemptId}`);
    throw e;
  }
  const a = r.attempt;
  const lb = a.rankable && a.userId === user.id ? await getTestLeaderboard(r.test.id, user.id) : null;
  // Staff can view a student's result, but only the student's own result offers bookmarks.
  const bookmarks =
    a.userId === user.id && canUseNotebook(user)
      ? await getBookmarks(
          user,
          r.questions.map((q) => q.id),
        )
      : new Map<string, boolean>();
  const attempted = a.correct + a.incorrect;
  const cutoffs = await getSetting("cutoffs");
  const cutoff = cutoffFor({
    format: r.test.format,
    paper: r.test.paper,
    maxScore: a.maxScore,
    gs1Marks: cutoffs.gs1Marks,
    gs1Label: cutoffs.gs1Label,
  });
  const valid = ["all", "correct", "incorrect", "unanswered"] as const;
  type FilterKey = (typeof valid)[number];
  const active: FilterKey = valid.includes(filter as FilterKey)
    ? (filter as FilterKey)
    : r.questions.length >= LONG_TEST && a.incorrect > 0
      ? "incorrect"
      : "all";
  const matches = (q: (typeof r.questions)[number], k: FilterKey) =>
    k === "incorrect"
      ? q.isCorrect === false
      : k === "unanswered"
        ? q.isCorrect === null
        : k === "correct"
          ? q.isCorrect === true
          : true;
  const questions = r.questions.filter((q) => matches(q, active));
  const filterCounts = Object.fromEntries(valid.map((k) => [k, r.questions.filter((q) => matches(q, k)).length]));

  return (
    <div>
      <p className="text-sm">
        <Link className="link" href={`/series/${r.test.series.slug}`}>
          ← {r.test.series.title}
        </Link>
      </p>
      <PageHeader
        title={`Result: ${r.test.title}`}
        subtitle={`${a.mode === "TIMED" ? "Timed attempt" : "Practice attempt"} · submitted ${a.submittedAt ? formatDateTime(a.submittedAt, user.timezone) : ""}`}
        actions={
          <>
            <Link className="btn-secondary" href={`/tests/${r.test.id}`}>
              Re-attempt
            </Link>
            <Link className="btn-secondary" href={`/leaderboard/test/${r.test.id}`}>
              Leaderboard
            </Link>
            <Link className="btn-secondary" href="/notebook">
              Mistake notebook
            </Link>
            <Link className="btn-primary" href="/analytics">
              Analysis board
            </Link>
          </>
        }
      />
      {a.submitReason === "TAB_SWITCH" && (
        <div className="mb-4">
          <Alert kind="error" title="Attempt terminated">
            This attempt was ended automatically because the exam page was hidden or you switched tab/window, as stated
            in the exam integrity policy. Answers saved up to that moment were evaluated.
          </Alert>
        </div>
      )}
      {a.submitReason === "TIME_UP" && (
        <div className="mb-4">
          <Alert kind="warn">Time ran out — the attempt was submitted automatically.</Alert>
        </div>
      )}

      <div className="mb-4 grid grid-cols-2 gap-4 md:grid-cols-4">
        <Stat
          label="Score"
          value={`${a.score} / ${a.maxScore}`}
          hint={`${pct(a.score, a.maxScore)}% · +${r.marksPerCorrect} / −${r.negativeMarks}`}
        />
        <Stat
          label="Rank"
          value={lb?.enabled && lb.viewer ? `#${lb.viewer.rank}` : "—"}
          hint={
            lb?.enabled ? `of ${lb.participants} participants` : a.rankable ? "" : "Not ranked (practice or re-attempt)"
          }
        />
        <Stat label="Accuracy" value={`${a.accuracy}%`} hint={`${a.correct} correct of ${attempted} attempted`} />
        <Stat label="Time taken" value={formatDuration(a.timeTakenSec)} hint={`of ${r.durationMinutes} min`} />
      </div>

      <section className="card mb-6 space-y-5" aria-label="Score breakdown">
        <AnswerSplit correct={a.correct} incorrect={a.incorrect} unanswered={a.unanswered} />
        {cutoff && (
          <div>
            <ScoreMeter
              scoreX100={Math.round(a.score * 100)}
              maxX100={Math.round(a.maxScore * 100)}
              cutoffX100={cutoff.marksX100}
              cutoffLabel={cutoff.label}
            />
            <p
              className={`mt-2 text-sm font-medium ${gapX100(a.score, cutoff) >= 0 ? "text-emerald-800" : "text-amber-800"}`}
            >
              {gapX100(a.score, cutoff) >= 0
                ? `${fromX100(gapX100(a.score, cutoff))} marks above the ${cutoff.kind === "qualifying" ? "qualifying mark" : "reference cut-off"} (${fromX100(cutoff.marksX100)}).`
                : `${fromX100(-gapX100(a.score, cutoff))} marks short of the ${cutoff.kind === "qualifying" ? "qualifying mark" : "reference cut-off"} (${fromX100(cutoff.marksX100)}).`}
              {cutoff.kind === "reference" && (
                <span className="block text-xs font-normal text-slate-600">
                  A guide only: real cut-offs change every year and by category.
                </span>
              )}
            </p>
          </div>
        )}
      </section>

      <section className="card mb-6" aria-labelledby="topicperf">
        <h2 id="topicperf" className="mb-3 text-lg font-semibold">
          Subject & topic performance
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <BarList
            rows={r.topics.map((t) => ({
              label: `${t.subject} › ${t.topic}`,
              value: pct(t.correct, t.correct + t.incorrect),
              sub: `${t.correct}/${t.total}`,
            }))}
          />
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Topic</th>
                  <th>Correct</th>
                  <th>Wrong</th>
                  <th>Skipped</th>
                  <th>Marks</th>
                </tr>
              </thead>
              <tbody>
                {r.topics.map((t) => (
                  <tr key={t.topicId}>
                    <td>{t.topic}</td>
                    <td>{t.correct}</td>
                    <td>{t.incorrect}</td>
                    <td>{t.unanswered}</td>
                    <td>{t.score}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section aria-labelledby="solutions">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 id="solutions" className="text-lg font-semibold">
            Answers & explanations
          </h2>
          <nav aria-label="Filter questions" className="flex gap-1 text-sm">
            {(
              [
                ["all", "All"],
                ["incorrect", "Incorrect"],
                ["unanswered", "Unanswered"],
                ["correct", "Correct"],
              ] as const
            ).map(([k, l]) => (
              <Link
                key={k}
                href={`?filter=${k}`}
                aria-current={active === k ? "page" : undefined}
                className={active === k ? "btn-primary btn-sm" : "btn-secondary btn-sm"}
              >
                {l} ({filterCounts[k]})
              </Link>
            ))}
          </nav>
        </div>
        {active === "incorrect" && !filter && (
          <p className="mb-3 text-sm text-slate-600">
            Showing the questions you got wrong first. Use the buttons above to see the rest.
          </p>
        )}
        {questions.length === 0 && <p className="card text-sm text-slate-600">No questions in this group.</p>}
        <ol className="space-y-4">
          {questions.map((q) => (
            <li key={q.id} className="card">
              <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-slate-800">Q{q.index + 1}</span>
                <span>
                  {q.subjectName} › {q.topicName}
                </span>
                {q.isCorrect === true && <Badge color="green">Correct +{q.marks}</Badge>}
                {q.isCorrect === false && <Badge color="red">Incorrect {q.marks}</Badge>}
                {q.isCorrect === null && <Badge>Unanswered 0</Badge>}
                <span>{formatDuration(q.timeSpentSec)}</span>
              </div>
              <p className="whitespace-pre-line text-sm text-slate-900">{q.stem}</p>
              <ul className="mt-3 space-y-1 text-sm">
                {q.choices.map((c) => {
                  const correct = c.id === q.correctChoiceId;
                  const chosen = c.id === q.selectedChoiceId;
                  return (
                    <li
                      key={c.id}
                      className={`rounded px-2 py-1 ${correct ? "bg-emerald-50 text-emerald-900" : chosen ? "bg-red-50 text-red-900" : ""}`}
                    >
                      ({c.label}) {c.text} {correct && <b>— correct answer</b>}{" "}
                      {chosen && !correct && <b>— your answer</b>} {chosen && correct && <b>(your answer)</b>}
                    </li>
                  );
                })}
              </ul>
              {q.isCorrect === true ? (
                <details className="mt-3 rounded-md bg-slate-50 text-sm text-slate-700">
                  <summary className="cursor-pointer px-3 py-2 font-medium text-brand-700">Show explanation</summary>
                  <p className="px-3 pb-3">{q.explanation}</p>
                </details>
              ) : (
                <div className="mt-3 rounded-md bg-slate-50 p-3 text-sm text-slate-700">
                  <b>Explanation:</b> {q.explanation}
                </div>
              )}
              {bookmarks.has(q.id) && (
                <div className="mt-3">
                  <BookmarkButton questionId={q.id} on={bookmarks.get(q.id)!} label={`question ${q.index + 1}`} />
                </div>
              )}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

/** Correct / incorrect / unanswered as one stacked bar with a legend (replaces four separate tiles). */
function AnswerSplit({ correct, incorrect, unanswered }: { correct: number; incorrect: number; unanswered: number }) {
  const total = correct + incorrect + unanswered || 1;
  const parts = [
    { n: correct, label: "correct", bar: "bg-emerald-600" },
    { n: incorrect, label: "incorrect", bar: "bg-red-500" },
    { n: unanswered, label: "unanswered", bar: "bg-slate-300" },
  ];
  return (
    <div>
      <div className="flex h-3 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
        {parts.map((p) =>
          p.n ? <div key={p.label} className={p.bar} style={{ width: `${(p.n / total) * 100}%` }} /> : null,
        )}
      </div>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-700">
        {parts.map((p) => (
          <li key={p.label}>
            <span className={`mr-1.5 inline-block h-2.5 w-2.5 rounded-full align-middle ${p.bar}`} aria-hidden="true" />
            <b>{p.n}</b> {p.label}
          </li>
        ))}
        <li className="text-slate-500">
          {correct + incorrect} of {correct + incorrect + unanswered} attempted
        </li>
      </ul>
    </div>
  );
}
