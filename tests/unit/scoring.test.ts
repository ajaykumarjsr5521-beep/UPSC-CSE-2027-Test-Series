import { describe, expect, it } from "vitest";
import { scoreAttempt } from "@/server/tests/scoring";
import { toPublicQuestions, type TestSnapshot } from "@/server/tests/snapshot";

function snapshot(n: number, plus = 200, minus = 66): TestSnapshot {
  return {
    schema: 1,
    testId: "t",
    version: 1,
    title: "T",
    format: "SECTIONAL",
    paper: "GS1",
    durationMinutes: 10,
    marksPerCorrectX100: plus,
    negativeMarksX100: minus,
    instructions: "",
    sections: [],
    questions: Array.from({ length: n }, (_, i) => ({
      id: `q${i}`,
      subjectId: "s",
      subjectName: "S",
      topicId: i % 2 ? "t1" : "t2",
      topicName: i % 2 ? "T1" : "T2",
      difficulty: "MEDIUM",
      stem: `Q${i}`,
      choices: ["a", "b", "c", "d"].map((c) => ({ id: `q${i}${c}`, label: c.toUpperCase(), text: c })),
      correctChoiceId: `q${i}a`,
      explanation: "because",
    })),
  };
}

describe("scoreAttempt (negative marking)", () => {
  it("awards +2 for correct, −0.66 for wrong and 0 for unanswered", () => {
    const r = scoreAttempt(snapshot(4), [
      { questionId: "q0", selectedChoiceId: "q0a" },
      { questionId: "q1", selectedChoiceId: "q1b" },
      { questionId: "q2", selectedChoiceId: null },
    ]);
    expect(r.scoreX100).toBe(200 - 66);
    expect(r.correct).toBe(1);
    expect(r.incorrect).toBe(1);
    expect(r.unanswered).toBe(2);
    expect(r.attempted).toBe(2);
    expect(r.accuracy).toBe(50);
    expect(r.maxScoreX100).toBe(800);
  });

  it("is exact for many wrong answers (no floating point drift)", () => {
    const s = snapshot(100);
    const r = scoreAttempt(
      s,
      s.questions.map((q) => ({ questionId: q.id, selectedChoiceId: `${q.id}b` })),
    );
    expect(r.scoreX100).toBe(-6600);
    expect((r.scoreX100 / 100).toFixed(2)).toBe("-66.00");
  });

  it("supports CSAT marking (+2.5 / −0.83)", () => {
    const s = snapshot(3, 250, 83);
    const r = scoreAttempt(s, [
      { questionId: "q0", selectedChoiceId: "q0a" },
      { questionId: "q1", selectedChoiceId: "q1a" },
      { questionId: "q2", selectedChoiceId: "q2c" },
    ]);
    expect(r.scoreX100).toBe(250 * 2 - 83);
  });

  it("treats choices that do not belong to the question as unanswered", () => {
    const r = scoreAttempt(snapshot(2), [{ questionId: "q0", selectedChoiceId: "q1a" }]);
    expect(r.unanswered).toBe(2);
    expect(r.scoreX100).toBe(0);
  });

  it("ignores answers for unknown questions and aggregates topic stats", () => {
    const r = scoreAttempt(snapshot(4), [
      { questionId: "zzz", selectedChoiceId: "x" },
      { questionId: "q0", selectedChoiceId: "q0a", timeSpentSec: 30 },
      { questionId: "q2", selectedChoiceId: "q2d", timeSpentSec: 20 },
    ]);
    const t2 = r.topics.find((t) => t.topicId === "t2")!;
    expect(t2).toMatchObject({ total: 2, correct: 1, incorrect: 1, unanswered: 0, scoreX100: 134, timeSec: 50 });
    const t1 = r.topics.find((t) => t.topicId === "t1")!;
    expect(t1).toMatchObject({ total: 2, correct: 0, unanswered: 2 });
  });

  it("public questions never include answer keys or explanations", () => {
    const pub = toPublicQuestions(snapshot(2));
    const json = JSON.stringify(pub);
    expect(json).not.toContain("correctChoiceId");
    expect(json).not.toContain("because");
    expect(pub[0].choices).toHaveLength(4);
  });
});
