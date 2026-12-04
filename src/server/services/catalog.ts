import type { Difficulty, Prisma, Test, TestFormat, TestSeries } from "@/generated/prisma/client";
import { prisma, type Tx } from "../db";
import type { SessionUser } from "../auth/session";
import { can } from "../auth/permissions";

export type Availability = "AVAILABLE" | "UPCOMING" | "CLOSED";

export function seriesAvailability(
  s: Pick<TestSeries, "availableFrom" | "availableUntil">,
  now = new Date(),
): Availability {
  if (s.availableFrom && s.availableFrom > now) return "UPCOMING";
  if (s.availableUntil && s.availableUntil < now) return "CLOSED";
  return "AVAILABLE";
}

/** A test is live when published, has a frozen version, its scheduled publish time has passed and it has not closed. */
export function isTestLive(
  t: Pick<Test, "status" | "publishAt" | "availableUntil" | "currentVersionId">,
  series: Pick<TestSeries, "status" | "availableFrom" | "availableUntil">,
  now = new Date(),
) {
  return (
    t.status === "PUBLISHED" &&
    !!t.currentVersionId &&
    (!t.publishAt || t.publishAt <= now) &&
    (!t.availableUntil || t.availableUntil > now) &&
    series.status === "PUBLISHED" &&
    seriesAvailability(series, now) === "AVAILABLE"
  );
}

export async function hasActiveEnrollment(tx: Tx, userId: string, productId: string, now = new Date()) {
  const e = await tx.enrollment.findUnique({ where: { userId_productId: { userId, productId } } });
  return !!e && e.status === "ACTIVE" && (!e.expiresAt || e.expiresAt > now);
}

export type AccessDecision =
  { ok: true } | { ok: false; reason: "NOT_FOUND" | "NOT_LIVE" | "SIGN_IN" | "VERIFY_EMAIL" | "ENROLL" | "ACCOUNT" };

/** Server-side authorisation for attempting a test. This is the security boundary for test content. */
export async function checkTestAccess(
  user: SessionUser | null,
  testId: string,
  now = new Date(),
): Promise<AccessDecision> {
  const test = await prisma.test.findUnique({ where: { id: testId }, include: { series: true } });
  if (!test) return { ok: false, reason: "NOT_FOUND" };
  if (!isTestLive(test, test.series, now)) return { ok: false, reason: "NOT_LIVE" };
  if (!user) return { ok: false, reason: "SIGN_IN" };
  if (user.status !== "ACTIVE" && user.status !== "DELETION_REQUESTED") return { ok: false, reason: "ACCOUNT" };
  if (!user.emailVerified) return { ok: false, reason: "VERIFY_EMAIL" };
  if (test.access === "FREE") return { ok: true };
  if (await hasActiveEnrollment(prisma, user.id, test.series.productId, now)) return { ok: true };
  return { ok: false, reason: "ENROLL" };
}

export type CatalogFilters = {
  q?: string;
  subject?: string;
  topic?: string;
  format?: TestFormat | "";
  difficulty?: Difficulty | "";
  price?: "free" | "paid" | "";
  availability?: Availability | "";
};

/** Public catalogue of published series with card data. Never includes question content. */
export async function listCatalog(filters: CatalogFilters, user: SessionUser | null, now = new Date()) {
  const where: Prisma.TestSeriesWhereInput = { status: "PUBLISHED", stage: "PRELIMS" };
  const and: Prisma.TestSeriesWhereInput[] = [];
  if (filters.q?.trim()) {
    const q = filters.q.trim().slice(0, 100);
    and.push({
      OR: [
        { title: { contains: q, mode: "insensitive" } },
        { summary: { contains: q, mode: "insensitive" } },
        { tests: { some: { title: { contains: q, mode: "insensitive" }, status: "PUBLISHED" } } },
      ],
    });
  }
  if (filters.format) and.push({ tests: { some: { format: filters.format, status: "PUBLISHED" } } });
  if (filters.difficulty)
    and.push({
      OR: [
        { difficulty: filters.difficulty },
        { tests: { some: { difficulty: filters.difficulty, status: "PUBLISHED" } } },
      ],
    });
  if (filters.price === "free")
    and.push({ OR: [{ product: { pricePaise: 0 } }, { tests: { some: { access: "FREE", status: "PUBLISHED" } } }] });
  if (filters.price === "paid") and.push({ product: { pricePaise: { gt: 0 } } });
  if (filters.subject)
    and.push({
      tests: { some: { status: "PUBLISHED", topics: { some: { topic: { subject: { slug: filters.subject } } } } } },
    });
  if (filters.topic)
    and.push({ tests: { some: { status: "PUBLISHED", topics: { some: { topic: { slug: filters.topic } } } } } });
  if (filters.availability === "UPCOMING") and.push({ availableFrom: { gt: now } });
  if (filters.availability === "CLOSED") and.push({ availableUntil: { lt: now } });
  if (filters.availability === "AVAILABLE")
    and.push({
      AND: [
        { OR: [{ availableFrom: null }, { availableFrom: { lte: now } }] },
        { OR: [{ availableUntil: null }, { availableUntil: { gte: now } }] },
      ],
    });
  if (and.length) where.AND = and;

  const series = await prisma.testSeries.findMany({
    where,
    orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
    include: {
      product: true,
      tests: {
        where: { status: "PUBLISHED" },
        orderBy: [{ sortOrder: "asc" }],
        select: {
          id: true,
          title: true,
          format: true,
          difficulty: true,
          durationMinutes: true,
          access: true,
          status: true,
          publishAt: true,
          availableUntil: true,
          currentVersionId: true,
          _count: { select: { questions: true } },
          topics: {
            select: { topic: { select: { name: true, slug: true, subject: { select: { name: true, slug: true } } } } },
          },
        },
      },
    },
  });

  const enrolled = user
    ? new Set(
        (
          await prisma.enrollment.findMany({
            where: { userId: user.id, status: "ACTIVE", OR: [{ expiresAt: null }, { expiresAt: { gt: now } }] },
            select: { productId: true },
          })
        ).map((e) => e.productId),
      )
    : new Set<string>();

  return series.map((s) => {
    const subjects = new Map<string, string>();
    const topics = new Map<string, string>();
    for (const t of s.tests)
      for (const tt of t.topics) {
        subjects.set(tt.topic.subject.slug, tt.topic.subject.name);
        topics.set(tt.topic.slug, tt.topic.name);
      }
    const durations = s.tests.map((t) => t.durationMinutes);
    return {
      id: s.id,
      slug: s.slug,
      title: s.title,
      summary: s.summary,
      format: s.format,
      paper: s.paper,
      difficulty: s.difficulty,
      features: s.features,
      availability: seriesAvailability(s, now),
      availableFrom: s.availableFrom,
      pricePaise: s.product.pricePaise,
      compareAtPricePaise: s.product.compareAtPricePaise,
      currency: s.product.currency,
      testCount: s.tests.length,
      liveTestCount: s.tests.filter((t) => !t.publishAt || t.publishAt <= now).length,
      freeTestCount: s.tests.filter((t) => t.access === "FREE").length,
      minDuration: durations.length ? Math.min(...durations) : 0,
      maxDuration: durations.length ? Math.max(...durations) : 0,
      subjects: [...subjects.values()],
      topics: [...topics.values()],
      enrolled: enrolled.has(s.productId),
      isFree: s.product.pricePaise === 0,
      /** WI-027: per-test rows for the catalogue. Titles and counts only, never question content. */
      tests: s.tests.map((t) => ({
        id: t.id,
        title: t.title,
        difficulty: t.difficulty,
        durationMinutes: t.durationMinutes,
        questionCount: t._count.questions,
        free: t.access === "FREE",
        publishAt: t.publishAt,
        live: isTestLive(t, s, now),
      })),
    };
  });
}

export type CatalogSeries = Awaited<ReturnType<typeof listCatalog>>[number];

/** WI-027: how many of the given tests the student has attempted at least once. */
export async function countAttemptedTests(userId: string, testIds: string[]) {
  if (!testIds.length) return 0;
  const rows = await prisma.attempt.findMany({
    where: { userId, testId: { in: testIds } },
    distinct: ["testId"],
    select: { testId: true },
  });
  return rows.length;
}

/** WI-027: exam patterns for the "Exam pattern" tab, with marks as plain numbers. */
export async function listExamPatterns() {
  const rows = await prisma.examPattern.findMany({ orderBy: [{ paper: "asc" }, { questionCount: "desc" }] });
  return rows.map((r) => ({
    key: r.key,
    name: r.name,
    paper: r.paper,
    format: r.format,
    questionCount: r.questionCount,
    durationMinutes: r.durationMinutes,
    marksPerCorrect: Number(r.marksPerCorrect),
    negativeMarks: Number(r.negativeMarks),
  }));
}

export async function getSeriesDetail(slug: string, user: SessionUser | null, now = new Date()) {
  const series = await prisma.testSeries.findUnique({
    where: { slug },
    include: {
      product: true,
      tests: {
        where: user && can(user.role, "content.edit") ? {} : { status: "PUBLISHED" },
        orderBy: [{ sortOrder: "asc" }],
        include: {
          topics: { include: { topic: { include: { subject: true } } } },
          _count: { select: { questions: true } },
        },
      },
    },
  });
  if (!series || (series.status !== "PUBLISHED" && !(user && can(user.role, "content.edit")))) return null;
  const enrolled = user ? await hasActiveEnrollment(prisma, user.id, series.productId, now) : false;
  const attempts = user
    ? await prisma.attempt.findMany({
        where: { userId: user.id, testId: { in: series.tests.map((t) => t.id) } },
        orderBy: { startedAt: "desc" },
        select: { id: true, testId: true, status: true, score: true, maxScore: true, mode: true },
      })
    : [];
  return {
    series,
    enrolled,
    availability: seriesAvailability(series, now),
    tests: series.tests.map((t) => {
      const versionQuestions = t._count.questions;
      return {
        ...t,
        questionCount: versionQuestions,
        live: isTestLive(t, series, now),
        upcoming: t.status === "PUBLISHED" && !!t.publishAt && t.publishAt > now,
        canAttempt: isTestLive(t, series, now) && (t.access === "FREE" || enrolled),
        attempts: attempts.filter((a) => a.testId === t.id),
      };
    }),
  };
}

export async function listSubjectsWithTopics() {
  return prisma.subject.findMany({
    orderBy: { sortOrder: "asc" },
    include: { topics: { orderBy: { sortOrder: "asc" } } },
  });
}
