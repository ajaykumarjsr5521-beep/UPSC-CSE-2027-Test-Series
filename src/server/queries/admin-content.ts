import "server-only";
import type { ContentStatus, Prisma, TestFormat } from "@/generated/prisma/client";
import { prisma } from "@/server/db";

/** Read-only queries for the admin content screens (series, tests, questions, patterns). */

export async function listSeriesAdmin() {
  return prisma.testSeries.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    include: { product: { select: { pricePaise: true, currency: true } }, _count: { select: { tests: true } } },
  });
}

export async function listSeriesOptions() {
  return prisma.testSeries.findMany({
    orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
    select: { id: true, title: true, status: true },
  });
}

export async function getSeriesAdmin(id: string) {
  return prisma.testSeries.findUnique({
    where: { id },
    include: {
      product: { select: { id: true, pricePaise: true, compareAtPricePaise: true, currency: true } },
      tests: {
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
        select: {
          id: true,
          title: true,
          status: true,
          format: true,
          publishAt: true,
          _count: { select: { questions: true } },
        },
      },
    },
  });
}

export async function listTestsAdmin(f: {
  seriesId?: string;
  status?: ContentStatus;
  format?: TestFormat;
  q?: string;
  page?: number;
}) {
  const where: Prisma.TestWhereInput = {};
  if (f.seriesId) where.seriesId = f.seriesId;
  if (f.status) where.status = f.status;
  if (f.format) where.format = f.format;
  if (f.q) where.title = { contains: f.q, mode: "insensitive" };
  const page = Math.max(1, f.page ?? 1);
  const [items, total] = await Promise.all([
    prisma.test.findMany({
      where,
      orderBy: [{ updatedAt: "desc" }],
      skip: (page - 1) * 30,
      take: 30,
      include: {
        series: { select: { id: true, title: true } },
        currentVersion: { select: { version: true } },
        _count: { select: { questions: true } },
      },
    }),
    prisma.test.count({ where }),
  ]);
  return { items, total, page, pages: Math.max(1, Math.ceil(total / 30)) };
}

export async function listTestOptions() {
  return prisma.test.findMany({
    where: { status: { not: "ARCHIVED" } },
    orderBy: [{ series: { sortOrder: "asc" } }, { sortOrder: "asc" }],
    select: { id: true, title: true, status: true, series: { select: { title: true } } },
  });
}

export async function getTestEditor(id: string) {
  const test = await prisma.test.findUnique({
    where: { id },
    include: {
      series: { select: { id: true, title: true } },
      pattern: true,
      sections: { orderBy: { sortOrder: "asc" }, include: { _count: { select: { questions: true } } } },
      questions: {
        orderBy: { sortOrder: "asc" },
        include: {
          question: {
            select: {
              id: true,
              stem: true,
              status: true,
              externalKey: true,
              difficulty: true,
              updatedAt: true,
              subject: { select: { name: true } },
              topic: { select: { name: true } },
            },
          },
        },
      },
      versions: {
        orderBy: { version: "desc" },
        take: 50,
        select: {
          id: true,
          version: true,
          createdAt: true,
          publishedById: true,
          _count: { select: { attempts: true } },
        },
      },
      currentVersion: { select: { id: true, version: true, createdAt: true } },
    },
  });
  if (!test) return null;
  const publisherIds = [...new Set(test.versions.map((v) => v.publishedById).filter((x): x is string => !!x))];
  const publishers = publisherIds.length
    ? await prisma.user.findMany({ where: { id: { in: publisherIds } }, select: { id: true, email: true } })
    : [];
  const emailById = new Map(publishers.map((p) => [p.id, p.email]));

  // Publishing itself touches `updatedAt` a moment after the version row is written, so allow a small tolerance.
  const cv = test.currentVersion;
  const toleranceMs = 5000;
  const testChanged = !!cv && test.updatedAt.getTime() - cv.createdAt.getTime() > toleranceMs;
  const questionsChanged =
    !!cv && test.questions.some((tq) => tq.question.updatedAt.getTime() > cv.createdAt.getTime());
  return {
    ...test,
    versions: test.versions.map((v) => ({
      ...v,
      publishedByEmail: v.publishedById ? (emailById.get(v.publishedById) ?? null) : null,
    })),
    unpublishedChanges: testChanged || questionsChanged,
    questionsChangedSincePublish: questionsChanged,
  };
}

export async function listPatterns() {
  return prisma.examPattern.findMany({ orderBy: [{ paper: "asc" }, { format: "asc" }, { name: "asc" }] });
}

export async function getQuestionAdmin(id: string) {
  const q = await prisma.question.findUnique({
    where: { id },
    include: {
      choices: { orderBy: { sortOrder: "asc" } },
      subject: { select: { id: true, name: true } },
      topic: { select: { id: true, name: true } },
      author: { select: { name: true, email: true } },
      revisions: {
        orderBy: { version: "desc" },
        take: 50,
        select: { id: true, version: true, createdAt: true, editedById: true },
      },
      tests: { take: 20, select: { test: { select: { id: true, title: true, status: true } } } },
      _count: { select: { tests: true } },
    },
  });
  if (!q) return null;
  const editorIds = [...new Set(q.revisions.map((r) => r.editedById).filter((x): x is string => !!x))];
  const editors = editorIds.length
    ? await prisma.user.findMany({ where: { id: { in: editorIds } }, select: { id: true, email: true } })
    : [];
  const emailById = new Map(editors.map((e) => [e.id, e.email]));
  return {
    ...q,
    revisions: q.revisions.map((r) => ({
      ...r,
      editedByEmail: r.editedById ? (emailById.get(r.editedById) ?? null) : null,
    })),
  };
}

export async function questionStatusCounts() {
  const rows = await prisma.question.groupBy({ by: ["status"], _count: { _all: true } });
  const out: Record<ContentStatus, number> = { DRAFT: 0, IN_REVIEW: 0, PUBLISHED: 0, ARCHIVED: 0 };
  for (const r of rows) out[r.status] = r._count._all;
  return out;
}
