import type { Metadata } from "next";
import Link from "next/link";
import { requirePageUser } from "@/server/auth/current";
import { listMyAttempts } from "@/server/services/attempts";
import { Badge, EmptyState, PageHeader, StatusBadge } from "@/components/ui";
import { FORMAT_LABEL, num, pct } from "@/lib/format";
import { formatDateTime, formatDuration } from "@/lib/time";

export const metadata: Metadata = { title: "My tests" };

const REASON: Record<string, string> = {
  USER: "Submitted",
  TIME_UP: "Time up",
  TAB_SWITCH: "Ended: left exam window",
  ADMIN: "Closed by admin",
};

export default async function MyTestsPage() {
  const user = await requirePageUser("/my-tests");
  const attempts = await listMyAttempts(user.id);
  const tz = user.timezone;

  return (
    <div>
      <PageHeader
        title="My tests"
        subtitle="Your attempt history. Only the first timed attempt of each test counts towards rankings."
        actions={
          <>
            <Link className="btn-secondary" href="/analytics">
              Analysis
            </Link>
            <Link className="btn-primary" href="/series">
              Find a test
            </Link>
          </>
        }
      />
      {attempts.length === 0 ? (
        <EmptyState
          title="You haven't attempted any tests yet"
          action={
            <Link className="btn-primary" href="/series">
              Browse test series
            </Link>
          }
        >
          Start with a free sectional test to see how you score.
        </EmptyState>
      ) : (
        <div className="card overflow-x-auto p-0">
          <table className="table">
            <caption className="sr-only">Attempt history, newest first</caption>
            <thead>
              <tr>
                <th scope="col">Test</th>
                <th scope="col">Mode</th>
                <th scope="col">Status</th>
                <th scope="col">Score</th>
                <th scope="col">Time</th>
                <th scope="col">Date</th>
                <th scope="col">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {attempts.map((a) => {
                const score = num(a.score);
                const max = num(a.maxScore);
                const submitted = a.status === "SUBMITTED";
                return (
                  <tr key={a.id}>
                    <td>
                      <span className="font-medium text-slate-900">{a.test.title}</span>
                      <span className="block text-xs text-slate-500">
                        <Link className="hover:underline" href={`/series/${a.test.series.slug}`}>
                          {a.test.series.title}
                        </Link>{" "}
                        · {FORMAT_LABEL[a.test.format] ?? a.test.format}
                      </span>
                    </td>
                    <td>
                      {a.mode === "TIMED" ? <Badge color="blue">Timed</Badge> : <Badge>Practice</Badge>}
                      {a.rankable && <span className="block text-xs text-slate-500">Ranked</span>}
                    </td>
                    <td>
                      <StatusBadge status={a.status} />
                      {a.submitReason && a.submitReason !== "USER" && (
                        <span className="block text-xs text-slate-500">{REASON[a.submitReason]}</span>
                      )}
                    </td>
                    <td className="whitespace-nowrap">
                      {submitted ? (
                        <>
                          {score} / {max} <span className="text-xs text-slate-500">({pct(score, max)}%)</span>
                        </>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="whitespace-nowrap">
                      {submitted && a.timeTakenSec != null ? formatDuration(a.timeTakenSec) : "—"}
                    </td>
                    <td className="whitespace-nowrap">{formatDateTime(a.submittedAt ?? a.startedAt, tz)}</td>
                    <td>
                      {submitted ? (
                        <Link className="btn-secondary btn-sm" href={`/results/${a.id}`}>
                          View result<span className="sr-only">: {a.test.title}</span>
                        </Link>
                      ) : (
                        <Link className="btn-primary btn-sm" href={`/attempts/${a.id}`}>
                          Resume<span className="sr-only">: {a.test.title}</span>
                        </Link>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
