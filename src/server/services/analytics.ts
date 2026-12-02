import { prisma } from "../db";
import { num, pct } from "@/lib/format";
import { getUserRanks } from "./leaderboard";

export const WEAK_ACCURACY_THRESHOLD = 60;
const MIN_QUESTIONS_FOR_SIGNAL = 4;

/** Student analysis board, computed from server-verified attempts only. */
export async function getStudentAnalytics(userId: string) {
  const attempts = await prisma.attempt.findMany({
    where: { userId, status: "SUBMITTED" },
    orderBy: { submittedAt: "asc" },
    include: { test: { select: { id: true, title: true, format: true, durationMinutes: true } }, topicStats: true },
  });

  const trend = attempts.map((a) => ({
    attemptId: a.id,
    testId: a.testId,
    title: a.test.title,
    format: a.test.format,
    mode: a.mode,
    date: a.submittedAt,
    score: num(a.score),
    maxScore: num(a.maxScore),
    scorePct: pct(num(a.score), num(a.maxScore)),
    accuracy: num(a.accuracy),
    timeTakenSec: a.timeTakenSec ?? 0,
    timeUsedPct: pct(a.timeTakenSec ?? 0, a.test.durationMinutes * 60),
    attempted: (a.correctCount ?? 0) + (a.incorrectCount ?? 0),
    total: (a.correctCount ?? 0) + (a.incorrectCount ?? 0) + (a.unansweredCount ?? 0),
    submitReason: a.submitReason,
  }));

  // Topic aggregation
  const topicIds = [...new Set(attempts.flatMap((a) => a.topicStats.map((t) => t.topicId)))];
  const topics = await prisma.topic.findMany({ where: { id: { in: topicIds } }, include: { subject: true } });
  const topicMeta = new Map(topics.map((t) => [t.id, t]));
  const byTopic = new Map<
    string,
    { total: number; correct: number; incorrect: number; unanswered: number; timeSec: number }
  >();
  const bySubject = new Map<string, { name: string; total: number; correct: number; incorrect: number }>();
  for (const a of attempts)
    for (const t of a.topicStats) {
      const cur = byTopic.get(t.topicId) ?? { total: 0, correct: 0, incorrect: 0, unanswered: 0, timeSec: 0 };
      cur.total += t.total;
      cur.correct += t.correct;
      cur.incorrect += t.incorrect;
      cur.unanswered += t.unanswered;
      cur.timeSec += t.timeSec;
      byTopic.set(t.topicId, cur);
      const meta = topicMeta.get(t.topicId);
      if (meta) {
        const s = bySubject.get(meta.subjectId) ?? { name: meta.subject.name, total: 0, correct: 0, incorrect: 0 };
        s.total += t.total;
        s.correct += t.correct;
        s.incorrect += t.incorrect;
        bySubject.set(meta.subjectId, s);
      }
    }

  const topicRows = [...byTopic.entries()]
    .map(([topicId, v]) => {
      const meta = topicMeta.get(topicId);
      const attempted = v.correct + v.incorrect;
      return {
        topicId,
        topic: meta?.name ?? "Unknown",
        subject: meta?.subject.name ?? "",
        ...v,
        attempted,
        accuracy: pct(v.correct, attempted),
        coverage: pct(attempted, v.total),
        avgTimeSec: attempted ? Math.round(v.timeSec / attempted) : 0,
      };
    })
    .sort((a, b) => a.accuracy - b.accuracy);

  const withSignal = topicRows.filter((t) => t.attempted >= MIN_QUESTIONS_FOR_SIGNAL);
  const weaknesses = withSignal.filter((t) => t.accuracy < WEAK_ACCURACY_THRESHOLD).slice(0, 6);
  const strengths = [...withSignal]
    .sort((a, b) => b.accuracy - a.accuracy)
    .filter((t) => t.accuracy >= 75)
    .slice(0, 6);

  // Recommended revision: weak topics + a live test that covers each.
  const recTests = weaknesses.length
    ? await prisma.testTopic.findMany({
        where: {
          topicId: { in: weaknesses.map((w) => w.topicId) },
          test: { status: "PUBLISHED", format: "SECTIONAL" },
        },
        include: { test: { select: { id: true, title: true, series: { select: { slug: true } } } } },
      })
    : [];
  const recommendations = weaknesses.map((w) => ({
    ...w,
    reason:
      w.accuracy < 40
        ? "Low accuracy — revise concepts before attempting more questions."
        : "Moderate accuracy — targeted practice should lift this quickly.",
    test: recTests.find((r) => r.topicId === w.topicId)?.test ?? null,
  }));

  const ranks = await getUserRanks(userId);

  // Time management: avg time per attempted question, and guessing risk (negative-heavy attempts)
  const totalAttempted = trend.reduce((s, t) => s + t.attempted, 0);
  const totalTime = trend.reduce((s, t) => s + t.timeTakenSec, 0);
  const totals = attempts.reduce(
    (s, a) => ({
      correct: s.correct + (a.correctCount ?? 0),
      incorrect: s.incorrect + (a.incorrectCount ?? 0),
      unanswered: s.unanswered + (a.unansweredCount ?? 0),
    }),
    { correct: 0, incorrect: 0, unanswered: 0 },
  );

  // Comparison against cohort for the last 5 timed tests
  const recentTimed = attempts.filter((a) => a.rankable).slice(-5);
  const cohort = recentTimed.length
    ? await prisma.attempt.groupBy({
        by: ["testId"],
        where: { testId: { in: recentTimed.map((a) => a.testId) }, rankable: true, status: "SUBMITTED" },
        _avg: { score: true },
        _max: { score: true },
        _count: { _all: true },
      })
    : [];
  const comparisons = recentTimed.map((a) => {
    const c = cohort.find((x) => x.testId === a.testId);
    return {
      testId: a.testId,
      title: a.test.title,
      yourScore: num(a.score),
      maxScore: num(a.maxScore),
      average: Math.round(num(c?._avg.score) * 100) / 100,
      topScore: num(c?._max.score),
      participants: c?._count._all ?? 0,
    };
  });

  return {
    summary: {
      testsTaken: attempts.length,
      avgScorePct: trend.length ? Math.round((trend.reduce((s, t) => s + t.scorePct, 0) / trend.length) * 10) / 10 : 0,
      overallAccuracy: pct(totals.correct, totals.correct + totals.incorrect),
      avgSecPerQuestion: totalAttempted ? Math.round(totalTime / totalAttempted) : 0,
      ...totals,
      bestRank: ranks.length ? Math.min(...ranks.map((r) => r.rank)) : null,
      tabSwitchTerminations: trend.filter((t) => t.submitReason === "TAB_SWITCH").length,
    },
    trend,
    ranks,
    subjects: [...bySubject.values()].map((s) => ({ ...s, accuracy: pct(s.correct, s.correct + s.incorrect) })),
    topics: topicRows,
    strengths,
    weaknesses,
    recommendations,
    comparisons,
  };
}
