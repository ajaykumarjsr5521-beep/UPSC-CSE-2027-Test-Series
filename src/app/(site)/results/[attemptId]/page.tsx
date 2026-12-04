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
  const questions = r.questions.filter((q) =>
    filter === "incorrect"
      ? q.isCorrect === false
      : filter === "unanswered"
        ? q.isCorrect === null
        : filter === "correct"
          ? q.isCorrect === true
          : true,
  );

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

      <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        <Stat
          label="Score"
          value={`${a.score} / ${a.maxScore}`}
          hint={`${pct(a.score, a.maxScore)}% · +${r.marksPerCorrect} / −${r.negativeMarks}`}
        />
        <Stat label="Accuracy" value={`${a.accuracy}%`} hint={`${a.correct} correct of ${attempted} attempted`} />
        <Stat label="Time taken" value={formatDuration(a.timeTakenSec)} hint={`of ${r.durationMinutes} min`} />
        <Stat
          label="Rank"
          value={lb?.enabled && lb.viewer ? `#${lb.viewer.rank}` : "—"}
          hint={
            lb?.enabled ? `${lb.participants} participants` : a.rankable ? "" : "Not ranked (practice or re-attempt)"
          }
        />
        <Stat label="Correct" value={a.correct} />
        <Stat label="Incorrect" value={a.incorrect} />
        <Stat label="Unanswered" value={a.unanswered} />
        <Stat label="Attempted" value={attempted} hint={`of ${r.questions.length}`} />
      </div>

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
            {[
              ["", "All"],
              ["correct", "Correct"],
              ["incorrect", "Incorrect"],
              ["unanswered", "Unanswered"],
            ].map(([k, l]) => (
              <Link
                key={k}
                href={k ? `?filter=${k}` : "?"}
                className={(filter ?? "") === k ? "btn-primary btn-sm" : "btn-secondary btn-sm"}
              >
                {l}
              </Link>
            ))}
          </nav>
        </div>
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
              <div className="mt-3 rounded-md bg-slate-50 p-3 text-sm text-slate-700">
                <b>Explanation:</b> {q.explanation}
              </div>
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
