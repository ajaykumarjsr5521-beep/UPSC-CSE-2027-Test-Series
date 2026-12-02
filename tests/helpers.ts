import type { Prisma, Role, TabSwitchPolicy, TestAccess } from "@/generated/prisma/client";
import { prisma } from "@/server/db";
import type { SessionUser } from "@/server/auth/session";
import { hashPassword } from "@/server/auth/password";
import { buildSnapshot } from "@/server/services/content";

let counter = 0;
const uid = () => `${Date.now().toString(36)}${(counter++).toString(36)}`;

let deleteOrder: string[] | null = null;

/**
 * Tables ordered so that every table comes before the tables it references (children first), computed once from
 * the catalog. Returns null if restrictive foreign keys form a cycle (self-references are fine).
 */
async function computeDeleteOrder(): Promise<string[] | null> {
  const tables = (
    await prisma.$queryRaw<
      { tablename: string }[]
    >`SELECT tablename FROM pg_tables WHERE schemaname = 'public' AND tablename <> '_prisma_migrations'`
  ).map((t) => t.tablename);
  const fks = await prisma.$queryRaw<{ child: string; parent: string }[]>`
    SELECT c.relname AS child, p.relname AS parent
    FROM pg_constraint k
    JOIN pg_class c ON c.oid = k.conrelid
    JOIN pg_class p ON p.oid = k.confrelid
    JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE k.contype = 'f' AND n.nspname = 'public' AND c.relname <> p.relname
      -- Only RESTRICT / NO ACTION keys constrain the order; CASCADE and SET NULL resolve themselves (e.g. Test ⇄ TestVersion).
      AND k.confdeltype IN ('a', 'r')`;
  const childrenOf = new Map(tables.map((t) => [t, new Set<string>()]));
  for (const { child, parent } of fks) childrenOf.get(parent)?.add(child);
  const order: string[] = [];
  const state = new Map<string, "visiting" | "done">();
  const visit = (t: string): boolean => {
    if (state.get(t) === "done") return true;
    if (state.get(t) === "visiting") return false; // cycle
    state.set(t, "visiting");
    for (const c of childrenOf.get(t) ?? []) if (!visit(c)) return false;
    state.set(t, "done");
    order.push(t); // children were pushed first
    return true;
  };
  for (const t of tables) if (!visit(t)) return null;
  return order;
}

/**
 * Remove all rows (keeps schema). DELETE in FK order instead of TRUNCATE: TRUNCATE rewrites and fsyncs every
 * table's files (`IO:DataFileImmediateSync`), which made `beforeEach` exceed its 60 s timeout under disk pressure
 * on Docker Desktop (WI-016). The test data is tiny, so DELETE is cheap and needs only one commit fsync.
 */
export async function resetDb() {
  deleteOrder ??= await computeDeleteOrder();
  if (!deleteOrder) {
    console.warn("resetDb: restrictive FK cycle found; falling back to the slow TRUNCATE reset (WI-016)");
    const tables = await prisma.$queryRaw<
      { tablename: string }[]
    >`SELECT tablename FROM pg_tables WHERE schemaname = 'public' AND tablename <> '_prisma_migrations'`;
    if (tables.length)
      await prisma.$executeRawUnsafe(`TRUNCATE ${tables.map((t) => `"${t.tablename}"`).join(", ")} CASCADE`);
    return;
  }
  await prisma.$transaction(deleteOrder.map((t) => prisma.$executeRawUnsafe(`DELETE FROM "${t}"`)));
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
