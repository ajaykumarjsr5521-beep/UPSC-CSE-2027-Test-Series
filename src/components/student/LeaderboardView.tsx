import Link from "next/link";
import type { RankingRule, TieHandling } from "@/generated/prisma/client";
import { Alert, EmptyState } from "@/components/ui";
import { formatDuration } from "@/lib/time";

type Row = {
  rank: number;
  name: string;
  score: number;
  timeTakenSec: number;
  accuracy: number;
  isViewer?: boolean;
  tests?: number;
};

const RULE_TEXT: Record<RankingRule, string> = {
  SCORE_THEN_TIME:
    "Candidates are ranked by score (higher first). If scores are equal, the candidate who took less time ranks higher.",
  SCORE_THEN_ACCURACY:
    "Candidates are ranked by score (higher first). If scores are equal, the candidate with higher accuracy ranks higher.",
  SCORE_ONLY: "Candidates are ranked by score alone (higher first).",
};

const TIE_TEXT: Record<TieHandling, string> = {
  STANDARD: "Candidates still tied share the same rank, and the next rank is skipped (for example 1, 2, 2, 4).",
  DENSE: "Candidates still tied share the same rank, and the next rank is not skipped (for example 1, 2, 2, 3).",
};

export function LeaderboardView({
  kind,
  data,
}: {
  kind: "test" | "series";
  data:
    | { enabled: false }
    | {
        enabled: true;
        setting: { rankingRule: RankingRule; tieHandling: TieHandling; topN: number; minTestsForSeries: number };
        participants: number;
        top: Row[];
        viewer: Row | null;
      };
}) {
  if (!data.enabled) {
    return (
      <Alert kind="info" title="Leaderboard not available">
        Rankings are turned off for this {kind === "test" ? "test" : "series"}. Your own score and analysis are still
        available on your{" "}
        <Link className="link" href="/analytics">
          analysis page
        </Link>
        .
      </Alert>
    );
  }
  const { setting, top, viewer, participants } = data;
  const viewerInTop = top.some((r) => r.isViewer);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="card">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Your rank</p>
          {viewer ? (
            <>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                #{viewer.rank} <span className="text-base font-normal text-slate-500">of {participants}</span>
              </p>
              <p className="text-xs text-slate-500">
                Score {viewer.score}
                {kind === "series" ? ` across ${viewer.tests ?? 0} tests` : ""}
              </p>
            </>
          ) : (
            <p className="mt-1 text-sm text-slate-700">
              {kind === "test"
                ? "You're not ranked here yet. Only your first timed attempt counts."
                : `You're not ranked yet. Complete at least ${setting.minTestsForSeries} timed ${setting.minTestsForSeries === 1 ? "test" : "tests"} in this series.`}
            </p>
          )}
        </div>
        <div className="card md:col-span-2">
          <h2 className="text-sm font-semibold text-slate-900">How ranking works</h2>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-700">
            <li>{RULE_TEXT[setting.rankingRule]}</li>
            <li>{TIE_TEXT[setting.tieHandling]}</li>
            <li>
              Only each candidate&apos;s first <strong>timed</strong> attempt, scored on our server, counts. Practice
              attempts and re-attempts are never ranked.
            </li>
            {kind === "series" && (
              <li>
                Series scores add up your ranked test scores; accuracy is averaged across those tests. Time is the total
                time taken.
              </li>
            )}
          </ul>
        </div>
      </div>

      <p className="text-sm text-slate-600">
        <strong>Privacy:</strong> Your name appears only if you opt in; otherwise you are shown as an anonymous
        &ldquo;Aspirant&rdquo; ID. Change this on your{" "}
        <Link className="link" href="/profile">
          profile
        </Link>
        .
      </p>

      {top.length === 0 ? (
        <EmptyState title="No ranked attempts yet">
          Be the first — rankings appear once candidates submit timed attempts.
        </EmptyState>
      ) : (
        <div className="card overflow-x-auto p-0">
          <table className="table">
            <caption className="sr-only">
              Top {Math.min(setting.topN, participants)} of {participants} candidates
            </caption>
            <thead>
              <tr>
                <th scope="col">Rank</th>
                <th scope="col">Candidate</th>
                <th scope="col">Score</th>
                {kind === "series" && <th scope="col">Tests</th>}
                <th scope="col">Time</th>
                <th scope="col">Accuracy</th>
              </tr>
            </thead>
            <tbody>
              {top.map((r, i) => (
                <ViewerAwareRow key={`${r.rank}-${i}`} r={r} kind={kind} />
              ))}
              {viewer && !viewerInTop && (
                <>
                  <tr aria-hidden="true">
                    <td colSpan={kind === "series" ? 6 : 5} className="text-center text-slate-400">
                      ⋯
                    </td>
                  </tr>
                  <ViewerAwareRow r={{ ...viewer, isViewer: true }} kind={kind} />
                </>
              )}
            </tbody>
          </table>
        </div>
      )}
      {participants > top.length && (
        <p className="text-xs text-slate-500">
          Showing the top {top.length} of {participants} candidates
          {viewer && !viewerInTop ? ", plus your own position" : ""}.
        </p>
      )}
    </div>
  );
}

function ViewerAwareRow({ r, kind }: { r: Row; kind: "test" | "series" }) {
  return (
    <tr className={r.isViewer ? "bg-brand-50 font-medium" : undefined} aria-current={r.isViewer ? "true" : undefined}>
      <td className="whitespace-nowrap">#{r.rank}</td>
      <td>
        {r.name}
        {r.isViewer && (
          <span className="ml-2 rounded-full bg-brand-700 px-2 py-0.5 text-xs font-medium text-white">You</span>
        )}
      </td>
      <td>{r.score}</td>
      {kind === "series" && <td>{r.tests ?? "—"}</td>}
      <td className="whitespace-nowrap">{formatDuration(r.timeTakenSec)}</td>
      <td>{r.accuracy}%</td>
    </tr>
  );
}
