import type { LeaderboardSetting } from "@/generated/prisma/client";
import { prisma } from "../db";
import { assignRanks, publicName } from "../tests/ranking";
import { num } from "@/lib/format";

const DEFAULTS: Pick<LeaderboardSetting, "enabled" | "rankingRule" | "tieHandling" | "minTestsForSeries" | "topN"> = {
  enabled: true,
  rankingRule: "SCORE_THEN_TIME",
  tieHandling: "STANDARD",
  minTestsForSeries: 1,
  topN: 100,
};

/** Resolve settings: test-specific → series-specific → global default → built-in default. */
export async function resolveLeaderboardSetting(opts: { testId?: string; seriesId?: string }) {
  if (opts.testId) {
    const t = await prisma.leaderboardSetting.findUnique({ where: { testId: opts.testId } });
    if (t) return t;
    const test = await prisma.test.findUnique({ where: { id: opts.testId }, select: { seriesId: true } });
    if (test) opts.seriesId = test.seriesId;
  }
  if (opts.seriesId) {
    const s = await prisma.leaderboardSetting.findUnique({ where: { seriesId: opts.seriesId } });
    if (s) return s;
  }
  const d = await prisma.leaderboardSetting.findFirst({ where: { isDefault: true } });
  return d ?? DEFAULTS;
}

/** The viewer's own row, without internal user ids. */
function viewerRow<T extends { userId: string }>(ranked: T[], viewerId?: string) {
  const r = viewerId ? ranked.find((x) => x.userId === viewerId) : undefined;
  if (!r) return null;
  const { userId: _omit, ...rest } = r;
  return rest;
}

type Row = { userId: string; score: number; timeTakenSec: number; accuracy: number; name: string };

/** Rankings use only server-scored, first TIMED attempts ("rankable"). */
async function rankableAttempts(testIds: string[]) {
  return prisma.attempt.findMany({
    where: { testId: { in: testIds }, rankable: true, status: "SUBMITTED", user: { status: { not: "DELETED" } } },
    select: {
      testId: true,
      userId: true,
      score: true,
      timeTakenSec: true,
      accuracy: true,
      user: { select: { id: true, name: true, displayName: true, showOnLeaderboard: true } },
    },
  });
}

export async function getTestLeaderboard(testId: string, viewerId?: string) {
  const setting = await resolveLeaderboardSetting({ testId });
  if (!setting.enabled) return { enabled: false as const };
  const attempts = await rankableAttempts([testId]);
  const rows: Row[] = attempts.map((a) => ({
    userId: a.userId,
    score: num(a.score),
    timeTakenSec: a.timeTakenSec ?? 0,
    accuracy: num(a.accuracy),
    name: publicName(a.user),
  }));
  const ranked = assignRanks(rows, setting.rankingRule, setting.tieHandling);
  return {
    enabled: true as const,
    setting,
    participants: ranked.length,
    top: ranked.slice(0, setting.topN).map((r) => ({ ...r, isViewer: r.userId === viewerId, userId: undefined })),
    viewer: viewerRow(ranked, viewerId),
  };
}

export async function getSeriesLeaderboard(seriesId: string, viewerId?: string) {
  const setting = await resolveLeaderboardSetting({ seriesId });
  if (!setting.enabled) return { enabled: false as const };
  const tests = await prisma.test.findMany({ where: { seriesId, status: "PUBLISHED" }, select: { id: true } });
  const attempts = await rankableAttempts(tests.map((t) => t.id));
  const agg = new Map<string, Row & { tests: number; correct: number; attempted: number }>();
  for (const a of attempts) {
    const cur = agg.get(a.userId) ?? {
      userId: a.userId,
      score: 0,
      timeTakenSec: 0,
      accuracy: 0,
      name: publicName(a.user),
      tests: 0,
      correct: 0,
      attempted: 0,
    };
    cur.score = Math.round((cur.score + num(a.score)) * 100) / 100;
    cur.timeTakenSec += a.timeTakenSec ?? 0;
    cur.accuracy += num(a.accuracy);
    cur.tests++;
    agg.set(a.userId, cur);
  }
  const rows = [...agg.values()]
    .filter((r) => r.tests >= setting.minTestsForSeries)
    .map((r) => ({ ...r, accuracy: Math.round((r.accuracy / r.tests) * 100) / 100 }));
  const ranked = assignRanks(rows, setting.rankingRule, setting.tieHandling);
  return {
    enabled: true as const,
    setting,
    participants: ranked.length,
    top: ranked.slice(0, setting.topN).map((r) => ({ ...r, isViewer: r.userId === viewerId, userId: undefined })),
    viewer: viewerRow(ranked, viewerId),
  };
}

/** Rank of a user in each test they attempted (for rank trends). */
export async function getUserRanks(userId: string) {
  const mine = await prisma.attempt.findMany({
    where: { userId, rankable: true, status: "SUBMITTED" },
    select: { testId: true, submittedAt: true, test: { select: { title: true } } },
    orderBy: { submittedAt: "asc" },
  });
  if (!mine.length) return [];
  const all = await rankableAttempts(mine.map((m) => m.testId));
  const out: {
    testId: string;
    title: string;
    submittedAt: Date | null;
    rank: number;
    participants: number;
    percentile: number;
  }[] = [];
  for (const m of mine) {
    const setting = await resolveLeaderboardSetting({ testId: m.testId });
    const rows = all
      .filter((a) => a.testId === m.testId)
      .map((a) => ({
        userId: a.userId,
        score: num(a.score),
        timeTakenSec: a.timeTakenSec ?? 0,
        accuracy: num(a.accuracy),
      }));
    const ranked = assignRanks(rows, setting.rankingRule, setting.tieHandling);
    const me = ranked.find((r) => r.userId === userId);
    if (!me) continue;
    const below = ranked.filter((r) => r.rank > me.rank).length;
    out.push({
      testId: m.testId,
      title: m.test.title,
      submittedAt: m.submittedAt,
      rank: me.rank,
      participants: ranked.length,
      percentile: ranked.length > 1 ? Math.round((below / (ranked.length - 1)) * 1000) / 10 : 100,
    });
  }
  return out;
}
