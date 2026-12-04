import { z } from "@/lib/zod";
import { parseDateInput } from "@/lib/time";
import type { ContentStatus, Prisma } from "@/generated/prisma/client";
import { prisma, type Tx } from "../db";
import { AppError, notFound, parseOrThrow } from "../errors";
import type { SessionUser } from "../auth/session";
import { assertCan, can } from "../auth/permissions";
import { audit } from "../audit";
import { toX100, type TestSnapshot } from "../tests/snapshot";
import { parseCsv, toCsv } from "@/lib/csv";

const LABELS = ["A", "B", "C", "D", "E", "F"] as const;
const decimal = (max: number) =>
  z.coerce
    .number()
    .min(0, "Must be 0 or more.")
    .max(max)
    .refine(
      (v) => Math.round(v * 100) === v * 100 || Math.abs(Math.round(v * 100) - v * 100) < 1e-6,
      "At most 2 decimals.",
    );

// ───────────────────────────── Questions ─────────────────────────────

export const questionSchema = z
  .object({
    subjectId: z.string().min(1, "Choose a subject."),
    topicId: z.string().min(1, "Choose a topic."),
    // CSV import shows this message too, so it names the allowed values.
    difficulty: z.enum(["EASY", "MEDIUM", "HARD"], "Use EASY, MEDIUM or HARD."),
    stem: z.string().trim().min(5, "Question text is too short.").max(5000),
    explanation: z.string().trim().min(5, "Add an explanation.").max(5000),
    choices: z
      .array(z.string().trim().min(1, "Choice text is required.").max(1000))
      .min(2, "At least two choices.")
      .max(6),
    correctIndex: z.coerce.number("Choose the correct answer.").int().min(0),
  })
  .refine((d) => d.correctIndex < d.choices.length, { message: "Choose the correct answer.", path: ["correctIndex"] });

export type QuestionInput = z.infer<typeof questionSchema>;

async function assertTopicInSubject(tx: Tx, subjectId: string, topicId: string) {
  const t = await tx.topic.findUnique({ where: { id: topicId } });
  if (!t || t.subjectId !== subjectId)
    throw new AppError("VALIDATION", "Topic does not belong to the subject.", {
      topicId: "Topic does not belong to the subject.",
    });
}

function questionSnapshot(q: {
  stem: string;
  explanation: string;
  difficulty: string;
  subjectId: string;
  topicId: string;
  status: string;
  choices: { label: string; text: string; isCorrect: boolean }[];
}) {
  return {
    stem: q.stem,
    explanation: q.explanation,
    difficulty: q.difficulty,
    subjectId: q.subjectId,
    topicId: q.topicId,
    status: q.status,
    choices: q.choices.map((c) => ({ label: c.label, text: c.text, isCorrect: c.isCorrect })),
  };
}

const withTx = <T>(tx: Tx | undefined, fn: (tx: Tx) => Promise<T>): Promise<T> =>
  tx ? fn(tx) : prisma.$transaction((t) => fn(t));

export async function createQuestion(actor: SessionUser, input: unknown, externalKey?: string, outerTx?: Tx) {
  assertCan(actor, "content.edit");
  const d = parseOrThrow(questionSchema, input);
  return withTx(outerTx, async (tx) => {
    await assertTopicInSubject(tx, d.subjectId, d.topicId);
    const q = await tx.question.create({
      data: {
        externalKey: externalKey ?? null,
        subjectId: d.subjectId,
        topicId: d.topicId,
        difficulty: d.difficulty,
        stem: d.stem,
        explanation: d.explanation,
        authorId: actor.id,
        choices: {
          create: d.choices.map((text, i) => ({
            label: LABELS[i],
            text,
            isCorrect: i === d.correctIndex,
            sortOrder: i,
          })),
        },
      },
    });
    await audit({ actorId: actor.id, action: "question.create", entityType: "Question", entityId: q.id }, tx);
    return q;
  });
}

/** Edits bump the version and archive the previous content as a revision. Published tests are unaffected until republished. */
export async function updateQuestion(actor: SessionUser, questionId: string, input: unknown, outerTx?: Tx) {
  assertCan(actor, "content.edit");
  const d = parseOrThrow(questionSchema, input);
  return withTx(outerTx, async (tx) => {
    const q = await tx.question.findUnique({
      where: { id: questionId },
      include: { choices: { orderBy: { sortOrder: "asc" } } },
    });
    if (!q) throw notFound("Question not found.");
    if (q.status === "ARCHIVED") throw new AppError("CONFLICT", "Archived questions cannot be edited.");
    await assertTopicInSubject(tx, d.subjectId, d.topicId);
    await tx.questionRevision.create({
      data: {
        questionId,
        version: q.version,
        snapshot: questionSnapshot(q) as Prisma.InputJsonValue,
        editedById: actor.id,
      },
    });
    await tx.choice.deleteMany({ where: { questionId } });
    const updated = await tx.question.update({
      where: { id: questionId },
      data: {
        subjectId: d.subjectId,
        topicId: d.topicId,
        difficulty: d.difficulty,
        stem: d.stem,
        explanation: d.explanation,
        version: { increment: 1 },
        // Any content change sends an approved question back to draft for re-review.
        status: q.status === "PUBLISHED" ? "DRAFT" : q.status,
        choices: {
          create: d.choices.map((text, i) => ({
            label: LABELS[i],
            text,
            isCorrect: i === d.correctIndex,
            sortOrder: i,
          })),
        },
      },
    });
    await audit(
      {
        actorId: actor.id,
        action: "question.update",
        entityType: "Question",
        entityId: questionId,
        details: { fromVersion: q.version },
      },
      tx,
    );
    return updated;
  });
}

const TRANSITIONS: Record<
  string,
  { from: ContentStatus[]; to: ContentStatus; perm: "content.edit" | "content.review" | "content.publish" }
> = {
  submit: { from: ["DRAFT"], to: "IN_REVIEW", perm: "content.edit" },
  reject: { from: ["IN_REVIEW"], to: "DRAFT", perm: "content.review" },
  approve: { from: ["IN_REVIEW"], to: "PUBLISHED", perm: "content.review" },
  archive: { from: ["DRAFT", "IN_REVIEW", "PUBLISHED"], to: "ARCHIVED", perm: "content.publish" },
  restore: { from: ["ARCHIVED"], to: "DRAFT", perm: "content.publish" },
};

export async function transitionQuestion(actor: SessionUser, questionId: string, action: keyof typeof TRANSITIONS) {
  const t = TRANSITIONS[action];
  if (!t) throw new AppError("BAD_REQUEST", "Unknown action.");
  if (!can(actor.role, t.perm)) throw new AppError("FORBIDDEN", "You do not have permission to do that.");
  const r = await prisma.question.updateMany({
    where: { id: questionId, status: { in: t.from } },
    data: { status: t.to },
  });
  if (r.count === 0) throw new AppError("CONFLICT", `Cannot ${action} a question in its current state.`);
  await audit({ actorId: actor.id, action: `question.${action}`, entityType: "Question", entityId: questionId });
}

export async function listQuestions(filters: {
  subjectId?: string;
  topicId?: string;
  status?: string;
  q?: string;
  page?: number;
}) {
  const where: Prisma.QuestionWhereInput = {};
  if (filters.subjectId) where.subjectId = filters.subjectId;
  if (filters.topicId) where.topicId = filters.topicId;
  if (filters.status) where.status = filters.status as ContentStatus;
  if (filters.q)
    where.OR = [
      { stem: { contains: filters.q, mode: "insensitive" } },
      { externalKey: { contains: filters.q, mode: "insensitive" } },
    ];
  const page = Math.max(1, filters.page ?? 1);
  const [items, total] = await Promise.all([
    prisma.question.findMany({
      where,
      orderBy: { updatedAt: "desc" },
      skip: (page - 1) * 25,
      take: 25,
      include: {
        subject: { select: { name: true } },
        topic: { select: { name: true } },
        _count: { select: { tests: true } },
      },
    }),
    prisma.question.count({ where }),
  ]);
  return { items, total, page, pages: Math.max(1, Math.ceil(total / 25)) };
}

// ───────────────────────────── Bulk import / export ─────────────────────────────

export const CSV_HEADER = [
  "externalKey",
  "subject",
  "topic",
  "difficulty",
  "stem",
  "choiceA",
  "choiceB",
  "choiceC",
  "choiceD",
  "correct",
  "explanation",
] as const;

export type ImportRowError = { row: number; field: string; message: string };

/**
 * Validate (and optionally commit) a CSV of questions. All-or-nothing: if any row has an
 * error, nothing is written and a row-level error report is returned.
 * Existing `externalKey` rows are updated (new version), others are created as DRAFT.
 */
export async function importQuestionsCsv(actor: SessionUser, csvText: string, opts: { commit: boolean }) {
  assertCan(actor, "content.edit");
  if (csvText.length > 5_000_000) throw new AppError("VALIDATION", "File is too large (max 5 MB).");
  let rows: string[][];
  try {
    rows = parseCsv(csvText);
  } catch (e) {
    return {
      ok: false,
      errors: [{ row: 0, field: "file", message: (e as Error).message }],
      created: 0,
      updated: 0,
      total: 0,
    };
  }
  if (rows.length < 2)
    return {
      ok: false,
      errors: [{ row: 0, field: "file", message: "The file has no data rows." }],
      created: 0,
      updated: 0,
      total: 0,
    };
  const header = rows[0].map((h) => h.trim());
  const missing = CSV_HEADER.filter((h) => !header.includes(h));
  if (missing.length)
    return {
      ok: false,
      errors: [{ row: 1, field: "header", message: `Missing columns: ${missing.join(", ")}` }],
      created: 0,
      updated: 0,
      total: 0,
    };
  if (rows.length - 1 > 2000)
    return {
      ok: false,
      errors: [{ row: 0, field: "file", message: "Import at most 2000 rows at a time." }],
      created: 0,
      updated: 0,
      total: 0,
    };

  const subjects = await prisma.subject.findMany({ include: { topics: true } });
  const errors: ImportRowError[] = [];
  const seenKeys = new Set<string>();
  const parsed: { rowNo: number; key: string | null; input: QuestionInput }[] = [];

  rows.slice(1).forEach((cells, i) => {
    const rowNo = i + 2; // spreadsheet row number (header = 1)
    const get = (h: (typeof CSV_HEADER)[number]) => (cells[header.indexOf(h)] ?? "").trim();
    const key = get("externalKey") || null;
    if (key) {
      if (!/^[A-Za-z0-9._-]{1,60}$/.test(key))
        errors.push({
          row: rowNo,
          field: "externalKey",
          message: "Use 1–60 letters, digits, dot, dash or underscore.",
        });
      if (seenKeys.has(key)) errors.push({ row: rowNo, field: "externalKey", message: "Duplicate key in this file." });
      seenKeys.add(key);
    }
    const subject = subjects.find((s) => s.slug === get("subject"));
    if (!subject) {
      errors.push({ row: rowNo, field: "subject", message: `Unknown subject "${get("subject")}".` });
      return;
    }
    const topic = subject.topics.find((t) => t.slug === get("topic"));
    if (!topic)
      errors.push({
        row: rowNo,
        field: "topic",
        message: `Unknown topic "${get("topic")}" for subject ${subject.slug}.`,
      });
    const choices = (["choiceA", "choiceB", "choiceC", "choiceD"] as const).map(get).filter((c) => c !== "");
    const correctLetter = get("correct").toUpperCase();
    const correctIndex = LABELS.indexOf(correctLetter as (typeof LABELS)[number]);
    if (correctIndex < 0 || correctIndex >= choices.length)
      errors.push({
        row: rowNo,
        field: "correct",
        message: "Correct must be a letter A–D matching a non-empty choice.",
      });
    const r = questionSchema.safeParse({
      subjectId: subject.id,
      topicId: topic?.id ?? "",
      difficulty: get("difficulty").toUpperCase(),
      stem: get("stem").replace(/\\n/g, "\n"),
      explanation: get("explanation"),
      choices,
      correctIndex: Math.max(0, correctIndex),
    });
    if (!r.success) {
      for (const issue of r.error.issues) {
        const f = String(issue.path[0] ?? "row");
        if (f === "correctIndex" || f === "topicId") continue; // already reported with a clearer message
        errors.push({ row: rowNo, field: f === "choices" ? "choiceA-D" : f, message: issue.message });
      }
      return;
    }
    if (topic && correctIndex >= 0) parsed.push({ rowNo, key, input: r.data });
  });

  const existing = new Map(
    (
      await prisma.question.findMany({
        where: { externalKey: { in: [...seenKeys] } },
        select: { id: true, externalKey: true, status: true },
      })
    ).map((q) => [q.externalKey!, q]),
  );
  for (const p of parsed) {
    const ex = p.key ? existing.get(p.key) : undefined;
    if (ex?.status === "ARCHIVED")
      errors.push({ row: p.rowNo, field: "externalKey", message: "Matches an archived question; restore it first." });
  }

  const total = rows.length - 1;
  const updated = parsed.filter((p) => p.key && existing.has(p.key)).length;
  const created = parsed.length - updated;
  if (errors.length || !opts.commit) {
    return {
      ok: errors.length === 0,
      errors: errors.sort((a, b) => a.row - b.row).slice(0, 500),
      created,
      updated,
      total,
      committed: false,
    };
  }
  // One transaction: the commit is all-or-nothing, like the validation.
  await prisma.$transaction(
    async (tx) => {
      for (const p of parsed) {
        const ex = p.key ? existing.get(p.key) : undefined;
        if (ex) await updateQuestion(actor, ex.id, p.input, tx);
        else await createQuestion(actor, p.input, p.key ?? undefined, tx);
      }
      await audit(
        { actorId: actor.id, action: "question.bulk_import", entityType: "Question", details: { created, updated } },
        tx,
      );
    },
    { timeout: 180_000, maxWait: 10_000 },
  );
  return { ok: true, errors: [], created, updated, total, committed: true };
}

export async function exportQuestionsCsv(filters: { subjectId?: string; status?: ContentStatus }) {
  const qs = await prisma.question.findMany({
    where: { subjectId: filters.subjectId || undefined, status: filters.status || undefined },
    orderBy: [{ subjectId: "asc" }, { topicId: "asc" }, { createdAt: "asc" }],
    include: { subject: true, topic: true, choices: { orderBy: { sortOrder: "asc" } } },
    take: 20000,
  });
  const rows: (string | number)[][] = [[...CSV_HEADER, "status", "version"]];
  for (const q of qs) {
    const c = q.choices;
    const correct = c.findIndex((x) => x.isCorrect);
    rows.push([
      q.externalKey ?? "",
      q.subject.slug,
      q.topic.slug,
      q.difficulty,
      q.stem,
      c[0]?.text ?? "",
      c[1]?.text ?? "",
      c[2]?.text ?? "",
      c[3]?.text ?? "",
      LABELS[correct] ?? "",
      q.explanation,
      q.status,
      q.version,
    ]);
  }
  return toCsv(rows);
}

// ───────────────────────────── Tests ─────────────────────────────

export const testSchema = z.object({
  seriesId: z.string().min(1),
  title: z.string().trim().min(3).max(150),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and dashes."),
  description: z.string().max(2000).default(""),
  format: z.enum(["SECTIONAL", "HALF_LENGTH", "FULL_LENGTH"]),
  paper: z.enum(["GS1", "CSAT"]),
  difficulty: z.enum(["EASY", "MEDIUM", "HARD", "MIXED"]),
  durationMinutes: z.coerce.number().int().min(5, "At least 5 minutes.").max(240),
  marksPerCorrect: decimal(10),
  negativeMarks: decimal(10),
  instructions: z.string().trim().min(10, "Add instructions.").max(10000),
  access: z.enum(["FREE", "ENROLLED"]),
  allowPractice: z.coerce.boolean().default(false),
  tabSwitchPolicy: z.enum(["TERMINATE", "LOG_ONLY"]),
  sortOrder: z.coerce.number().int().min(0).max(10000).default(0),
  patternId: z
    .string()
    .optional()
    .transform((v) => v || null),
  availableUntil: z
    .string()
    .optional()
    .transform((v) => (v ? parseDateInput(v) : null))
    .refine((v) => v === null || !isNaN(v.getTime()), "Invalid date/time."),
});

export async function saveTest(actor: SessionUser, testId: string | null, input: unknown) {
  assertCan(actor, "content.edit");
  const d = parseOrThrow(testSchema, input);
  const data = { ...d, marksPerCorrect: d.marksPerCorrect.toFixed(2), negativeMarks: d.negativeMarks.toFixed(2) };
  try {
    const test = testId
      ? await prisma.test.update({ where: { id: testId }, data })
      : await prisma.test.create({ data });
    await audit({
      actorId: actor.id,
      action: testId ? "test.update" : "test.create",
      entityType: "Test",
      entityId: test.id,
      details: { title: d.title },
    });
    return test;
  } catch (e) {
    if ((e as { code?: string }).code === "P2002")
      throw new AppError("VALIDATION", "Slug already used in this series.", {
        slug: "Slug already used in this series.",
      });
    throw e;
  }
}

async function refreshTestTopics(tx: Tx, testId: string) {
  const qs = await tx.testQuestion.findMany({
    where: { testId },
    include: { question: { select: { topicId: true } } },
  });
  const topicIds = [...new Set(qs.map((q) => q.question.topicId))];
  await tx.testTopic.deleteMany({ where: { testId, topicId: { notIn: topicIds } } });
  await tx.testTopic.createMany({ data: topicIds.map((topicId) => ({ testId, topicId })), skipDuplicates: true });
}

export async function addQuestionsToTest(
  actor: SessionUser,
  testId: string,
  questionIds: string[],
  sectionId?: string | null,
) {
  assertCan(actor, "content.edit");
  if (!questionIds.length) return;
  await prisma.$transaction(async (tx) => {
    const max = await tx.testQuestion.aggregate({ where: { testId }, _max: { sortOrder: true } });
    let order = (max._max.sortOrder ?? -1) + 1;
    const valid = await tx.question.findMany({
      where: { id: { in: questionIds }, status: { not: "ARCHIVED" } },
      select: { id: true },
    });
    for (const q of valid) {
      await tx.testQuestion.upsert({
        where: { testId_questionId: { testId, questionId: q.id } },
        create: { testId, questionId: q.id, sectionId: sectionId ?? null, sortOrder: order++ },
        update: {},
      });
    }
    await refreshTestTopics(tx, testId);
    await tx.test.update({ where: { id: testId }, data: { updatedAt: new Date() } });
    await audit(
      {
        actorId: actor.id,
        action: "test.add_questions",
        entityType: "Test",
        entityId: testId,
        details: { count: valid.length },
      },
      tx,
    );
  });
}

export async function removeQuestionFromTest(actor: SessionUser, testId: string, questionId: string) {
  assertCan(actor, "content.edit");
  await prisma.$transaction(async (tx) => {
    await tx.testQuestion.deleteMany({ where: { testId, questionId } });
    await refreshTestTopics(tx, testId);
    await tx.test.update({ where: { id: testId }, data: { updatedAt: new Date() } });
    await audit(
      {
        actorId: actor.id,
        action: "test.remove_question",
        entityType: "Test",
        entityId: testId,
        details: { questionId },
      },
      tx,
    );
  });
}

export async function saveSection(actor: SessionUser, testId: string, input: unknown) {
  assertCan(actor, "content.edit");
  const d = parseOrThrow(
    z.object({ title: z.string().trim().min(2).max(100), sortOrder: z.coerce.number().int().min(0).default(0) }),
    input,
  );
  const s = await prisma.testSection.create({ data: { testId, ...d } });
  await audit({ actorId: actor.id, action: "test.add_section", entityType: "Test", entityId: testId, details: d });
  return s;
}

export async function assignQuestionSection(
  actor: SessionUser,
  testId: string,
  questionId: string,
  sectionId: string | null,
) {
  assertCan(actor, "content.edit");
  if (sectionId) {
    const s = await prisma.testSection.findUnique({ where: { id: sectionId } });
    if (!s || s.testId !== testId) throw new AppError("VALIDATION", "Section does not belong to this test.");
  }
  await prisma.testQuestion.updateMany({ where: { testId, questionId }, data: { sectionId } });
  await audit({
    actorId: actor.id,
    action: "test.assign_section",
    entityType: "Test",
    entityId: testId,
    details: { questionId, sectionId },
  });
}

/** Build the immutable snapshot and validate the test is publishable. */
export async function buildSnapshot(tx: Tx, testId: string, version: number): Promise<TestSnapshot> {
  const test = await tx.test.findUnique({
    where: { id: testId },
    include: {
      sections: { orderBy: { sortOrder: "asc" } },
      questions: {
        orderBy: { sortOrder: "asc" },
        include: { question: { include: { choices: { orderBy: { sortOrder: "asc" } }, subject: true, topic: true } } },
      },
    },
  });
  if (!test) throw notFound("Test not found.");
  const problems: string[] = [];
  if (test.questions.length === 0) problems.push("Add at least one question.");
  for (const [i, tq] of test.questions.entries()) {
    const q = tq.question;
    if (q.status !== "PUBLISHED") problems.push(`Q${i + 1} is not approved (status ${q.status}).`);
    if (q.choices.filter((c) => c.isCorrect).length !== 1)
      problems.push(`Q${i + 1} must have exactly one correct answer.`);
    if (q.choices.length < 2) problems.push(`Q${i + 1} needs at least two choices.`);
  }
  if (problems.length)
    throw new AppError(
      "VALIDATION",
      `Cannot publish: ${problems.slice(0, 5).join(" ")}${problems.length > 5 ? ` (+${problems.length - 5} more)` : ""}`,
    );

  const sectioned = test.sections.map((s) => ({
    id: s.id,
    title: s.title,
    questionIds: test.questions.filter((q) => q.sectionId === s.id).map((q) => q.questionId),
  }));
  // Questions are ordered by section, then sort order, so navigation follows sections.
  const orderedQs = [
    ...test.sections.flatMap((s) => test.questions.filter((q) => q.sectionId === s.id)),
    ...test.questions.filter((q) => !q.sectionId || !test.sections.some((s) => s.id === q.sectionId)),
  ];
  return {
    schema: 1,
    testId: test.id,
    version,
    title: test.title,
    format: test.format,
    paper: test.paper,
    durationMinutes: test.durationMinutes,
    marksPerCorrectX100: toX100(test.marksPerCorrect),
    negativeMarksX100: toX100(test.negativeMarks),
    instructions: test.instructions,
    sections: sectioned.filter((s) => s.questionIds.length),
    questions: orderedQs.map(({ question: q }) => ({
      id: q.id,
      subjectId: q.subjectId,
      subjectName: q.subject.name,
      topicId: q.topicId,
      topicName: q.topic.name,
      difficulty: q.difficulty,
      stem: q.stem,
      choices: q.choices.map((c) => ({ id: c.id, label: c.label, text: c.text })),
      correctChoiceId: q.choices.find((c) => c.isCorrect)!.id,
      explanation: q.explanation,
    })),
  };
}

/**
 * Editorial workflow for tests:
 *   DRAFT → submit → IN_REVIEW → approve/publish → PUBLISHED (new immutable version)
 *   IN_REVIEW → reject → DRAFT;  PUBLISHED → unpublish → DRAFT;  any → archive → ARCHIVED
 * Publishing with `publishAt` in the future schedules the release.
 */
export async function transitionTest(
  actor: SessionUser,
  testId: string,
  action: "submit" | "reject" | "publish" | "unpublish" | "archive" | "restore",
  opts: { publishAt?: Date | null } = {},
) {
  const perm = action === "submit" ? "content.edit" : action === "reject" ? "content.review" : "content.publish";
  if (!can(actor.role, perm)) throw new AppError("FORBIDDEN", "You do not have permission to do that.");
  return prisma.$transaction(async (tx) => {
    const test = await tx.test.findUnique({ where: { id: testId } });
    if (!test) throw notFound("Test not found.");
    const fail = () => {
      throw new AppError("CONFLICT", `Cannot ${action} a test that is ${test.status.replace("_", " ").toLowerCase()}.`);
    };
    switch (action) {
      case "submit":
        if (test.status !== "DRAFT") fail();
        await buildSnapshot(tx, testId, 0); // validate early
        await tx.test.update({ where: { id: testId }, data: { status: "IN_REVIEW" } });
        break;
      case "reject":
        if (test.status !== "IN_REVIEW") fail();
        await tx.test.update({ where: { id: testId }, data: { status: "DRAFT" } });
        break;
      case "publish": {
        if (test.status === "ARCHIVED") fail();
        const last = await tx.testVersion.aggregate({ where: { testId }, _max: { version: true } });
        const version = (last._max.version ?? 0) + 1;
        const snapshot = await buildSnapshot(tx, testId, version);
        const v = await tx.testVersion.create({
          data: { testId, version, snapshot: snapshot as unknown as Prisma.InputJsonValue, publishedById: actor.id },
        });
        await tx.test.update({
          where: { id: testId },
          data: { status: "PUBLISHED", currentVersionId: v.id, publishAt: opts.publishAt ?? null },
        });
        break;
      }
      case "unpublish":
        if (test.status !== "PUBLISHED") fail();
        await tx.test.update({ where: { id: testId }, data: { status: "DRAFT" } });
        break;
      case "archive":
        if (test.status === "ARCHIVED") fail();
        await tx.test.update({ where: { id: testId }, data: { status: "ARCHIVED" } });
        break;
      case "restore":
        if (test.status !== "ARCHIVED") fail();
        await tx.test.update({ where: { id: testId }, data: { status: "DRAFT" } });
        break;
    }
    await audit(
      {
        actorId: actor.id,
        action: `test.${action}`,
        entityType: "Test",
        entityId: testId,
        details: opts.publishAt ? { publishAt: opts.publishAt } : undefined,
      },
      tx,
    );
  });
}

/** Admin preview (includes answer key) — staff with content.edit only. */
export async function previewTest(actor: SessionUser, testId: string) {
  if (!can(actor.role, "content.edit")) throw new AppError("FORBIDDEN", "You do not have permission to do that.");
  return prisma
    .$transaction((tx) => buildSnapshot(tx, testId, 0))
    .catch(async (e) => {
      if (e instanceof AppError && e.code === "VALIDATION") {
        // Preview still renders drafts that are not yet publishable.
        const t = await prisma.test.findUniqueOrThrow({
          where: { id: testId },
          include: {
            questions: {
              orderBy: { sortOrder: "asc" },
              include: {
                question: { include: { choices: { orderBy: { sortOrder: "asc" } }, subject: true, topic: true } },
              },
            },
          },
        });
        return { problems: e.message, test: t };
      }
      throw e;
    });
}

// ───────────────────────────── Series & pricing ─────────────────────────────

export const seriesSchema = z.object({
  title: z.string().trim().min(3).max(150),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and dashes."),
  summary: z.string().trim().min(10).max(300),
  description: z.string().trim().min(10).max(5000),
  format: z.enum(["SECTIONAL", "HALF_LENGTH", "FULL_LENGTH", "MIXED"]),
  paper: z.enum(["GS1", "CSAT"]),
  difficulty: z.enum(["EASY", "MEDIUM", "HARD", "MIXED"]),
  features: z
    .string()
    .default("")
    .transform((v) =>
      v
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 12),
    ),
  priceRupees: z.coerce.number().min(0, "Price cannot be negative.").max(100000),
  compareAtRupees: z
    .union([z.literal(""), z.coerce.number().min(0, "Price cannot be negative.").max(100000)])
    .optional()
    .transform((v) => (v === "" || v === undefined || v === 0 ? null : v)),
  availableFrom: z
    .string()
    .optional()
    .transform((v) => (v ? parseDateInput(v) : null))
    .refine((v) => v === null || !isNaN(v.getTime()), "Invalid date/time."),
  availableUntil: z
    .string()
    .optional()
    .transform((v) => (v ? parseDateInput(v) : null))
    .refine((v) => v === null || !isNaN(v.getTime()), "Invalid date/time."),
  sortOrder: z.coerce.number().int().min(0).default(0),
});

export async function saveSeries(actor: SessionUser, seriesId: string | null, input: unknown) {
  assertCan(actor, "content.edit");
  const d = parseOrThrow(seriesSchema, input);
  const pricePaise = Math.round(d.priceRupees * 100);
  const compareAtPricePaise = d.compareAtRupees === null ? null : Math.round(d.compareAtRupees * 100);
  if (compareAtPricePaise !== null && compareAtPricePaise <= pricePaise) {
    const msg = "The original price must be higher than the price, or left empty.";
    throw new AppError("VALIDATION", msg, { compareAtRupees: msg });
  }
  const { priceRupees: _p, compareAtRupees: _c, ...fields } = d;
  try {
    return await prisma.$transaction(async (tx) => {
      if (seriesId) {
        const before = await tx.testSeries.findUniqueOrThrow({ where: { id: seriesId }, include: { product: true } });
        const s = await tx.testSeries.update({ where: { id: seriesId }, data: fields });
        await tx.product.update({
          where: { id: before.productId },
          data: { pricePaise, compareAtPricePaise, title: d.title },
        });
        await audit(
          {
            actorId: actor.id,
            action: "series.update",
            entityType: "TestSeries",
            entityId: s.id,
            details: {
              priceFrom: before.product.pricePaise,
              priceTo: pricePaise,
              compareAtFrom: before.product.compareAtPricePaise,
              compareAtTo: compareAtPricePaise,
            },
          },
          tx,
        );
        return s;
      }
      const product = await tx.product.create({
        data: { kind: "TEST_SERIES", title: d.title, pricePaise, compareAtPricePaise },
      });
      const s = await tx.testSeries.create({ data: { ...fields, productId: product.id } });
      await audit(
        {
          actorId: actor.id,
          action: "series.create",
          entityType: "TestSeries",
          entityId: s.id,
          details: { pricePaise, compareAtPricePaise },
        },
        tx,
      );
      return s;
    });
  } catch (e) {
    if ((e as { code?: string }).code === "P2002")
      throw new AppError("VALIDATION", "Slug already in use.", { slug: "Slug already in use." });
    throw e;
  }
}

export async function setSeriesStatus(actor: SessionUser, seriesId: string, status: ContentStatus) {
  if (!can(actor.role, "content.publish")) throw new AppError("FORBIDDEN", "You do not have permission to do that.");
  await prisma.testSeries.update({ where: { id: seriesId }, data: { status } });
  await audit({
    actorId: actor.id,
    action: `series.${status.toLowerCase()}`,
    entityType: "TestSeries",
    entityId: seriesId,
  });
}

export const patternSchema = z.object({
  name: z.string().trim().min(3).max(100),
  questionCount: z.coerce.number().int().min(1).max(300),
  durationMinutes: z.coerce.number().int().min(5).max(300),
  marksPerCorrect: decimal(10),
  negativeMarks: decimal(10),
});

export async function savePattern(actor: SessionUser, patternId: string, input: unknown) {
  assertCan(actor, "settings.manage");
  const d = parseOrThrow(patternSchema, input);
  await prisma.examPattern.update({
    where: { id: patternId },
    data: { ...d, marksPerCorrect: d.marksPerCorrect.toFixed(2), negativeMarks: d.negativeMarks.toFixed(2) },
  });
  await audit({
    actorId: actor.id,
    action: "pattern.update",
    entityType: "ExamPattern",
    entityId: patternId,
    details: d,
  });
}
