/**
 * Development seed. Idempotent: safe to run repeatedly.
 * All questions are ORIGINAL SAMPLE content (isSample = true).
 * Demo accounts are created only outside production.
 */
import "../scripts/lib/load-env"; // must run before ../src/server/db creates the client (ADR-0013)
import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "../src/server/db";
import { hash } from "@node-rs/argon2";
import { SYLLABUS, type SeedQuestion } from "./seed-data/types";
import { humanitiesQuestions } from "./seed-data/questions-humanities";
import { gsOtherQuestions } from "./seed-data/questions-gs-other";
import { generatedQuant, generatedSeries } from "./seed-data/generated-csat";
import { CATALOG, PATTERNS } from "./seed-data/catalog";
import { buildSnapshot } from "../src/server/services/content";
import { finalizeAttempt } from "../src/server/services/attempts";
import { localDateKey, dateKeyToUtcDate, addDaysToKey } from "../src/lib/time";

const isProd = process.env.NODE_ENV === "production";
const DAY = 86400_000;
const hashPw = (p: string) => hash(p, { memoryCost: 19456, timeCost: 2, parallelism: 1, outputLen: 32 });

const GS_INSTRUCTIONS = `1. This test contains multiple-choice questions with four options each; exactly one option is correct.
2. Each correct answer earns the marks shown above. Each wrong answer deducts the negative marks shown. Unanswered questions score zero.
3. Use "Mark for review" to flag questions; flagged questions with a selected answer are still evaluated.
4. Answers are saved automatically. The test is submitted automatically when the timer reaches zero.
5. In timed mode, leaving the exam tab or window ends the attempt immediately (see the exam integrity policy).`;

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

async function upsertUser(
  email: string,
  name: string,
  role: "STUDENT" | "SUPPORT" | "EDITOR" | "ADMIN",
  password: string,
  extra: Partial<Prisma.UserCreateInput> = {},
) {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return existing;
  return prisma.user.create({
    data: { email, name, role, passwordHash: await hashPw(password), emailVerifiedAt: new Date(), ...extra },
  });
}

async function main() {
  console.info("Seeding syllabus…");
  const topicId = new Map<string, string>();
  const subjectId = new Map<string, string>();
  for (const [si, s] of SYLLABUS.entries()) {
    const subj = await prisma.subject.upsert({
      where: { slug: s.slug },
      create: { slug: s.slug, name: s.name, paper: s.paper, sortOrder: si },
      update: { name: s.name, paper: s.paper, sortOrder: si },
    });
    subjectId.set(s.slug, subj.id);
    for (const [ti, t] of s.topics.entries()) {
      const top = await prisma.topic.upsert({
        where: { subjectId_slug: { subjectId: subj.id, slug: t.slug } },
        create: { subjectId: subj.id, slug: t.slug, name: t.name, sortOrder: ti },
        update: { name: t.name, sortOrder: ti },
      });
      topicId.set(`${s.slug}/${t.slug}`, top.id);
    }
  }

  console.info("Seeding users…");
  const adminEmail = (process.env.SEED_ADMIN_EMAIL || "admin@example.com").toLowerCase();
  const adminPw = process.env.SEED_ADMIN_PASSWORD;
  if (isProd && (!adminPw || adminPw.length < 12))
    throw new Error("Set a strong SEED_ADMIN_PASSWORD (12+ chars) for production seeding");
  const admin = await upsertUser(adminEmail, "Platform Admin", "ADMIN", adminPw || "ChangeMe!Admin2027");

  console.info("Seeding question bank (original sample questions)…");
  const bank: SeedQuestion[] = [...humanitiesQuestions, ...gsOtherQuestions, ...generatedQuant, ...generatedSeries];
  const qIdByKey = new Map<string, string>();
  for (const q of bank) {
    const sId = subjectId.get(q.subject);
    const tId = topicId.get(`${q.subject}/${q.topic}`);
    if (!sId || !tId) throw new Error(`Unknown subject/topic for ${q.key}: ${q.subject}/${q.topic}`);
    const existing = await prisma.question.findUnique({ where: { externalKey: q.key } });
    if (existing) {
      qIdByKey.set(q.key, existing.id);
      continue;
    }
    const created = await prisma.question.create({
      data: {
        externalKey: q.key,
        subjectId: sId,
        topicId: tId,
        difficulty: q.difficulty,
        stem: q.stem,
        explanation: q.explanation,
        status: "PUBLISHED",
        isSample: true,
        authorId: admin.id,
        choices: {
          create: q.choices.map((text, i) => ({ label: "ABCD"[i], text, isCorrect: i === q.correct, sortOrder: i })),
        },
      },
    });
    qIdByKey.set(q.key, created.id);
  }
  const poolFor = (subject: string, topic: string) =>
    bank.filter((q) => q.subject === subject && (topic === "*" || q.topic === topic)).map((q) => q.key);

  console.info("Seeding exam patterns…");
  const patternId = new Map<string, string>();
  for (const p of PATTERNS) {
    const row = await prisma.examPattern.upsert({ where: { key: p.key }, create: { ...p }, update: {} });
    patternId.set(p.key, row.id);
  }

  console.info("Seeding catalogue…");
  const now = Date.now();
  let testCount = 0;
  for (const [si, s] of CATALOG.entries()) {
    let series = await prisma.testSeries.findUnique({ where: { slug: s.slug } });
    if (!series) {
      const product = await prisma.product.create({
        data: {
          kind: "TEST_SERIES",
          title: s.title,
          pricePaise: s.samplePriceRupees * 100,
          compareAtPricePaise: s.sampleCompareAtRupees ? s.sampleCompareAtRupees * 100 : null,
        },
      });
      series = await prisma.testSeries.create({
        data: {
          slug: s.slug,
          title: s.title,
          summary: s.summary,
          description: s.description,
          format: s.format,
          paper: s.paper,
          difficulty: s.difficulty,
          features: s.features,
          status: "PUBLISHED",
          sortOrder: si,
          availableFrom: s.availableInDays ? new Date(now + s.availableInDays * DAY) : null,
          productId: product.id,
        },
      });
    }
    for (const [ti, t] of s.tests.entries()) {
      testCount++;
      const existing = await prisma.test.findUnique({
        where: { seriesId_slug: { seriesId: series.id, slug: t.slug } },
      });
      if (existing) continue;
      const isCsat = t.paper === "CSAT";
      const test = await prisma.test.create({
        data: {
          seriesId: series.id,
          slug: t.slug,
          title: t.title,
          description: `${t.title} — ${s.title}. Original sample questions for practice.`,
          format: t.format,
          paper: t.paper,
          difficulty: t.difficulty,
          durationMinutes: t.durationMinutes,
          marksPerCorrect: isCsat ? "2.50" : "2.00",
          negativeMarks: isCsat ? "0.83" : "0.66",
          instructions: GS_INSTRUCTIONS,
          access: t.free || s.samplePriceRupees === 0 ? "FREE" : "ENROLLED",
          allowPractice: t.format !== "FULL_LENGTH",
          tabSwitchPolicy: "TERMINATE",
          sortOrder: ti,
          patternId: t.pattern ? patternId.get(t.pattern) : null,
        },
      });
      // Deterministic, rotating selection so mocks get different mixes.
      const r = rng(si * 1000 + ti + 7);
      const chosen: string[] = [];
      for (const [subj, topic, n] of t.pick) {
        const pool = poolFor(subj, topic).filter((k) => !chosen.includes(k));
        const shuffled = [...pool].sort(() => r() - 0.5);
        if (shuffled.length < n)
          throw new Error(`Pool too small for ${t.slug}: ${subj}/${topic} needs ${n}, has ${shuffled.length}`);
        chosen.push(...shuffled.slice(0, n));
      }
      // Sections for multi-subject tests
      const sectionBySubject = new Map<string, string>();
      if (t.pick.length > 1 || t.format !== "SECTIONAL") {
        const subjectsInTest = [...new Set(t.pick.map((p) => p[0]))];
        for (const [i, subj] of subjectsInTest.entries()) {
          const name = SYLLABUS.find((x) => x.slug === subj)!.name;
          const sec = await prisma.testSection.create({ data: { testId: test.id, title: name, sortOrder: i } });
          sectionBySubject.set(subj, sec.id);
        }
      }
      await prisma.testQuestion.createMany({
        data: chosen.map((k, i) => ({
          testId: test.id,
          questionId: qIdByKey.get(k)!,
          sortOrder: i,
          sectionId: sectionBySubject.get(bank.find((q) => q.key === k)!.subject) ?? null,
        })),
      });
      const topicIds = [
        ...new Set(
          chosen.map((k) => {
            const q = bank.find((x) => x.key === k)!;
            return topicId.get(`${q.subject}/${q.topic}`)!;
          }),
        ),
      ];
      await prisma.testTopic.createMany({ data: topicIds.map((tid) => ({ testId: test.id, topicId: tid })) });
      await prisma.$transaction(async (tx) => {
        const snapshot = await buildSnapshot(tx, test.id, 1);
        const v = await tx.testVersion.create({
          data: {
            testId: test.id,
            version: 1,
            snapshot: snapshot as unknown as Prisma.InputJsonValue,
            publishedById: admin.id,
          },
        });
        await tx.test.update({
          where: { id: test.id },
          data: {
            status: "PUBLISHED",
            currentVersionId: v.id,
            publishAt: t.publishInDays ? new Date(now + t.publishInDays * DAY) : null,
          },
        });
      });
    }
  }
  console.info(`Catalogue has ${testCount} tests in ${CATALOG.length} series.`);

  console.info("Seeding settings, leaderboard defaults and announcements…");
  await prisma.systemSetting.upsert({
    where: { key: "reminders" },
    create: { key: "reminders", value: { enabled: true, email: true, defaultLeadHours: 24 } },
    update: {},
  });
  await prisma.systemSetting.upsert({
    where: { key: "examRules" },
    create: { key: "examRules", value: { integrityNotice: "", defaultTabSwitchPolicy: "TERMINATE" } },
    update: {},
  });
  if (!(await prisma.leaderboardSetting.findFirst({ where: { isDefault: true } }))) {
    await prisma.leaderboardSetting.create({
      data: {
        isDefault: true,
        rankingRule: "SCORE_THEN_TIME",
        tieHandling: "STANDARD",
        minTestsForSeries: 1,
        topN: 100,
      },
    });
  }
  if ((await prisma.announcement.count()) === 0) {
    await prisma.announcement.create({
      data: {
        title: "Welcome to Arjuna Test Series",
        body: "Start with the free tests in every series, follow the Prelims 2027 Foundation Plan, and track your progress on the analysis board.",
        publishedAt: new Date(),
        createdById: admin.id,
      },
    });
  }

  console.info("Seeding study schedule…");
  let schedule = await prisma.studySchedule.findFirst({ where: { title: "Prelims 2027 Foundation Plan" } });
  if (!schedule) {
    const startKey = localDateKey(new Date(now - 14 * DAY), "Asia/Kolkata");
    const fullSeries = await prisma.testSeries.findUniqueOrThrow({ where: { slug: "gs-full-length-mocks" } });
    schedule = await prisma.studySchedule.create({
      data: {
        title: "Prelims 2027 Foundation Plan",
        description:
          "A week-by-week syllabus timeline from December 2026 to Prelims 2027, pairing each topic with a section-wise test.",
        status: "PUBLISHED",
        publishedAt: new Date(),
        startDate: dateKeyToUtcDate(startKey),
        endDate: dateKeyToUtcDate(addDaysToKey(startKey, 7 * 30)),
        seriesId: fullSeries.id,
      },
    });
    const sectionalTests = await prisma.test.findMany({
      where: { format: "SECTIONAL", series: { slug: { not: "csat-sectional" } } },
      include: { topics: true, series: true },
      orderBy: [{ series: { sortOrder: "asc" } }, { sortOrder: "asc" }],
    });
    const topicOrder = SYLLABUS.filter((s) => s.paper === "GS1").flatMap((s) =>
      s.topics.map((t) => ({ subject: s.slug, ...t })),
    );
    for (const [i, t] of topicOrder.entries()) {
      const tid = topicId.get(`${t.subject}/${t.slug}`)!;
      const rec = sectionalTests.find((x) => x.slug === t.slug && x.topics.some((tt) => tt.topicId === tid));
      const studyStart = addDaysToKey(startKey, i * 7);
      const testDay = addDaysToKey(studyStart, 6);
      await prisma.scheduleItem.create({
        data: {
          scheduleId: schedule.id,
          topicId: tid,
          title: t.name,
          notes: "Read the core concepts, revise notes, then attempt the recommended test on the test date.",
          studyStart: dateKeyToUtcDate(studyStart),
          studyEnd: dateKeyToUtcDate(addDaysToKey(studyStart, 5)),
          recommendedTestId: rec?.id ?? null,
          // 10:00 IST on the test day
          testAt: new Date(`${testDay}T04:30:00.000Z`),
          sortOrder: i,
        },
      });
    }
  }

  if (!isProd) {
    console.info("Seeding demo accounts and activity (development only)…");
    await upsertUser("editor@example.com", "Content Editor", "EDITOR", "Editor@2027demo");
    await upsertUser("support@example.com", "Support Staff", "SUPPORT", "Support@2027demo");
    const student = await upsertUser("student@example.com", "Demo Aspirant", "STUDENT", "Student@2027demo", {
      displayName: "Demo Aspirant",
      showOnLeaderboard: true,
    });
    const peers = [];
    for (let i = 1; i <= 8; i++) {
      peers.push(
        await upsertUser(`peer${i}@example.com`, `Peer Aspirant ${i}`, "STUDENT", `Peer${i}@2027demo`, {
          displayName: i % 2 ? `Aspirant ${i}` : null,
          showOnLeaderboard: i % 2 === 1,
        }),
      );
    }
    const freeSeries = await prisma.testSeries.findUniqueOrThrow({ where: { slug: "current-affairs-static" } });
    const fullSeries = await prisma.testSeries.findUniqueOrThrow({ where: { slug: "gs-full-length-mocks" } });
    for (const u of [student, ...peers]) {
      for (const s of [freeSeries, fullSeries]) {
        await prisma.enrollment.upsert({
          where: { userId_productId: { userId: u.id, productId: s.productId } },
          create: { userId: u.id, productId: s.productId, source: s.id === freeSeries.id ? "FREE" : "ADMIN_GRANT" },
          update: {},
        });
      }
      await prisma.scheduleSubscription.upsert({
        where: { userId_scheduleId: { userId: u.id, scheduleId: schedule.id } },
        create: { userId: u.id, scheduleId: schedule.id },
        update: {},
      });
    }

    if ((await prisma.attempt.count({ where: { userId: student.id } })) === 0) {
      const demoTests = await prisma.test.findMany({
        where: {
          slug: {
            in: [
              "full-mock-1",
              "full-mock-2",
              "national-schemes",
              "international-relations",
              "ancient-india",
              "constitution-framework",
            ],
          },
          status: "PUBLISHED",
        },
        include: { currentVersion: true },
      });
      const r = rng(42);
      const users = [student, ...peers];
      for (const [ui, u] of users.entries()) {
        const skill = 0.45 + (ui === 0 ? 0.15 : r() * 0.35);
        for (const t of demoTests) {
          const snap = t.currentVersion!.snapshot as unknown as {
            questions: { id: string; choices: { id: string }[]; correctChoiceId: string }[];
          };
          const startedAt = new Date(now - (2 + Math.floor(r() * 10)) * DAY);
          const attempt = await prisma.attempt.create({
            data: {
              userId: u.id,
              testId: t.id,
              testVersionId: t.currentVersionId!,
              mode: "TIMED",
              integrityConsentAt: startedAt,
              startedAt,
              deadlineAt: new Date(startedAt.getTime() + t.durationMinutes * 60_000),
              rankable: true,
            },
          });
          await prisma.answer.createMany({
            data: snap.questions
              .filter(() => r() < 0.85)
              .map((q) => ({
                attemptId: attempt.id,
                questionId: q.id,
                selectedChoiceId: r() < skill ? q.correctChoiceId : q.choices[Math.floor(r() * q.choices.length)].id,
                timeSpentSec: 30 + Math.floor(r() * 60),
              })),
          });
          await finalizeAttempt(attempt.id, "USER");
          // Realistic historical timing for demo data.
          const taken = Math.floor(t.durationMinutes * 60 * (0.6 + r() * 0.35));
          await prisma.attempt.update({
            where: { id: attempt.id },
            data: { timeTakenSec: taken, submittedAt: new Date(startedAt.getTime() + taken * 1000) },
          });
        }
      }
      // Rebuild activity days from the (backdated) demo attempts so streak calendars match results.
      for (const u of users) {
        await prisma.activityDay.deleteMany({ where: { userId: u.id } });
        const done = await prisma.attempt.findMany({
          where: { userId: u.id, status: "SUBMITTED" },
          select: { submittedAt: true },
        });
        for (const a of done) {
          const day = dateKeyToUtcDate(localDateKey(a.submittedAt!, u.timezone));
          await prisma.activityDay.upsert({
            where: { userId_day: { userId: u.id, day } },
            create: { userId: u.id, day, studyCount: 1, testCount: 1 },
            update: { studyCount: { increment: 1 }, testCount: { increment: 1 } },
          });
        }
      }
      for (let d = 1; d <= 5; d++) {
        const day = dateKeyToUtcDate(addDaysToKey(localDateKey(new Date(), student.timezone), -d));
        await prisma.activityDay.upsert({
          where: { userId_day: { userId: student.id, day } },
          create: { userId: student.id, day, studyCount: 1, testCount: d % 2 },
          update: {},
        });
      }
      const firstItems = await prisma.scheduleItem.findMany({
        where: { scheduleId: schedule.id },
        orderBy: { sortOrder: "asc" },
        take: 2,
      });
      for (const it of firstItems) {
        await prisma.studentTopicProgress.upsert({
          where: { userId_scheduleItemId: { userId: student.id, scheduleItemId: it.id } },
          create: { userId: student.id, scheduleItemId: it.id, status: "COMPLETED", completedAt: new Date() },
          update: {},
        });
      }
    }
  }
  console.info("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
