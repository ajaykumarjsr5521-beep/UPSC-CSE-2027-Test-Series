import type { Prisma, Role, TabSwitchPolicy, TestAccess } from "@/generated/prisma/client";
import { prisma } from "@/server/db";
import type { SessionUser } from "@/server/auth/session";
import { hashPassword } from "@/server/auth/password";
import { buildSnapshot } from "@/server/services/content";

let counter = 0;
const uid = () => `${Date.now().toString(36)}${(counter++).toString(36)}`;

/** Remove all rows (keeps schema). */
export async function resetDb() {
  const tables = await prisma.$queryRaw<
    { tablename: string }[]
  >`SELECT tablename FROM pg_tables WHERE schemaname = 'public' AND tablename <> '_prisma_migrations'`;
  if (tables.length)
    await prisma.$executeRawUnsafe(`TRUNCATE ${tables.map((t) => `"${t.tablename}"`).join(", ")} CASCADE`);
}

let cachedHash: string | null = null;
export async function createUser(
  opts: {
    role?: Role;
    verified?: boolean;
    password?: string;
    email?: string;
    timezone?: string;
    name?: string;
    showOnLeaderboard?: boolean;
  } = {},
) {
  const password = opts.password ?? "Password123!";
  const passwordHash = opts.password ? await hashPassword(password) : (cachedHash ??= await hashPassword(password));
  const user = await prisma.user.create({
    data: {
      email: opts.email ?? `u${uid()}@test.local`,
      name: opts.name ?? "Test User",
      passwordHash,
      role: opts.role ?? "STUDENT",
      emailVerifiedAt: opts.verified === false ? null : new Date(),
      timezone: opts.timezone ?? "Asia/Kolkata",
      showOnLeaderboard: opts.showOnLeaderboard ?? false,
    },
  });
  return asSession(user);
}

export function asSession(u: {
  id: string;
  email: string;
  name: string;
  displayName: string | null;
  role: Role;
  status: SessionUser["status"];
  timezone: string;
  emailVerifiedAt: Date | null;
}): SessionUser {
  return {
    id: u.id,
    email: u.email,
    name: u.name,
    displayName: u.displayName,
    role: u.role,
    status: u.status,
    timezone: u.timezone,
    emailVerified: !!u.emailVerifiedAt,
    sessionId: "test-session",
  };
}

export async function createSyllabus() {
  const s = await prisma.subject.create({ data: { slug: `polity-${uid()}`, name: "Polity" } });
  const t1 = await prisma.topic.create({ data: { subjectId: s.id, slug: "constitution", name: "Constitution" } });
  const t2 = await prisma.topic.create({ data: { subjectId: s.id, slug: "parliament", name: "Parliament" } });
  return { subject: s, topics: [t1, t2] };
}

export async function createQuestions(n: number, opts: { status?: "DRAFT" | "PUBLISHED" } = {}) {
  const { subject, topics } = await createSyllabus();
  const qs = [];
  for (let i = 0; i < n; i++) {
    qs.push(
      await prisma.question.create({
        data: {
          externalKey: `q-${uid()}`,
          subjectId: subject.id,
          topicId: topics[i % 2].id,
          stem: `Sample question ${i + 1}?`,
          explanation: `Explanation ${i + 1}`,
          status: opts.status ?? "PUBLISHED",
          isSample: true,
          choices: {
            create: ["A", "B", "C", "D"].map((label, j) => ({
              label,
              text: `Option ${label}`,
              isCorrect: j === i % 4,
              sortOrder: j,
            })),
          },
        },
        include: { choices: { orderBy: { sortOrder: "asc" } } },
      }),
    );
  }
  return { subject, topics, questions: qs };
}

/** Create a published series + test with `n` questions. */
export async function createPublishedTest(
  opts: {
    n?: number;
    access?: TestAccess;
    pricePaise?: number;
    policy?: TabSwitchPolicy;
    marks?: string;
    negative?: string;
    durationMinutes?: number;
    publishAt?: Date | null;
    allowPractice?: boolean;
  } = {},
) {
  const { questions, subject, topics } = await createQuestions(opts.n ?? 4);
  const product = await prisma.product.create({
    data: { kind: "TEST_SERIES", title: "Series", pricePaise: opts.pricePaise ?? 49900 },
  });
  const series = await prisma.testSeries.create({
    data: {
      slug: `series-${uid()}`,
      title: "Series",
      summary: "Summary text",
      description: "Description text",
      format: "SECTIONAL",
      status: "PUBLISHED",
      productId: product.id,
    },
  });
  const test = await prisma.test.create({
    data: {
      seriesId: series.id,
      slug: `test-${uid()}`,
      title: "Fixture Test",
      format: "SECTIONAL",
      durationMinutes: opts.durationMinutes ?? 30,
      marksPerCorrect: opts.marks ?? "2.00",
      negativeMarks: opts.negative ?? "0.66",
      instructions: "Instructions for the fixture test",
      access: opts.access ?? "ENROLLED",
      tabSwitchPolicy: opts.policy ?? "TERMINATE",
      allowPractice: opts.allowPractice ?? true,
      questions: { create: questions.map((q, i) => ({ questionId: q.id, sortOrder: i })) },
    },
  });
  await prisma.$transaction(async (tx) => {
    const snap = await buildSnapshot(tx, test.id, 1);
    const v = await tx.testVersion.create({
      data: { testId: test.id, version: 1, snapshot: snap as unknown as Prisma.InputJsonValue },
    });
    await tx.test.update({
      where: { id: test.id },
      data: { status: "PUBLISHED", currentVersionId: v.id, publishAt: opts.publishAt ?? null },
    });
  });
  return {
    product,
    series,
    test: await prisma.test.findUniqueOrThrow({ where: { id: test.id } }),
    questions,
    subject,
    topics,
  };
}

export async function enroll(userId: string, productId: string) {
  return prisma.enrollment.create({ data: { userId, productId, source: "ADMIN_GRANT" } });
}

export const correctChoice = (q: { choices: { id: string; isCorrect: boolean }[] }) =>
  q.choices.find((c) => c.isCorrect)!.id;
export const wrongChoice = (q: { choices: { id: string; isCorrect: boolean }[] }) =>
  q.choices.find((c) => !c.isCorrect)!.id;
