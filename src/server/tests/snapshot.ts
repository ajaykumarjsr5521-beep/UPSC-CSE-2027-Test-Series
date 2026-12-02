import type { Difficulty, Paper, TestFormat } from "@/generated/prisma/client";

/**
 * Immutable, versioned test content captured at publish time.
 * Contains answer keys and explanations: SERVER-ONLY. Use `toPublicQuestions`
 * before sending anything to a client during an attempt.
 */
export type SnapshotChoice = { id: string; label: string; text: string };
export type SnapshotQuestion = {
  id: string;
  subjectId: string;
  subjectName: string;
  topicId: string;
  topicName: string;
  difficulty: Difficulty;
  stem: string;
  choices: SnapshotChoice[];
  correctChoiceId: string;
  explanation: string;
};
export type TestSnapshot = {
  schema: 1;
  testId: string;
  version: number;
  title: string;
  format: TestFormat;
  paper: Paper;
  durationMinutes: number;
  /** Marks are stored in hundredths (e.g. 200 = 2.00) to make scoring exact. */
  marksPerCorrectX100: number;
  negativeMarksX100: number;
  instructions: string;
  sections: { id: string; title: string; questionIds: string[] }[];
  questions: SnapshotQuestion[];
};

export type PublicQuestion = Omit<SnapshotQuestion, "correctChoiceId" | "explanation" | "subjectId" | "topicId"> & {
  index: number;
  sectionTitle: string | null;
};

/** Strip answer keys and explanations — the only shape allowed to reach the exam client. */
export function toPublicQuestions(s: TestSnapshot): PublicQuestion[] {
  const sectionOf = new Map<string, string>();
  for (const sec of s.sections) for (const q of sec.questionIds) sectionOf.set(q, sec.title);
  return s.questions.map((q, index) => ({
    id: q.id,
    index,
    subjectName: q.subjectName,
    topicName: q.topicName,
    difficulty: q.difficulty,
    stem: q.stem,
    choices: q.choices.map((c) => ({ id: c.id, label: c.label, text: c.text })),
    sectionTitle: sectionOf.get(q.id) ?? null,
  }));
}

export function toX100(v: { toString(): string } | number): number {
  return Math.round(Number(v.toString()) * 100);
}

export function parseSnapshot(json: unknown): TestSnapshot {
  const s = json as TestSnapshot;
  if (!s || s.schema !== 1 || !Array.isArray(s.questions)) throw new Error("Unsupported test snapshot");
  return s;
}
