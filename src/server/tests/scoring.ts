import type { TestSnapshot } from "./snapshot";

export type AnswerInput = { questionId: string; selectedChoiceId: string | null; timeSpentSec?: number };

export type QuestionOutcome = {
  questionId: string;
  selectedChoiceId: string | null;
  isCorrect: boolean | null; // null = unanswered
  marksX100: number;
};

export type TopicOutcome = {
  subjectId: string;
  topicId: string;
  total: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  scoreX100: number;
  timeSec: number;
};

export type ScoreResult = {
  scoreX100: number;
  maxScoreX100: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  attempted: number;
  /** Percentage of attempted questions answered correctly, 2 decimals. */
  accuracy: number;
  outcomes: QuestionOutcome[];
  topics: TopicOutcome[];
};

/**
 * Deterministic server-side scoring. Uses integer hundredths so negative marking
 * (e.g. 2.00 / -0.66) never accumulates floating-point error. Choices that do not
 * belong to the question are treated as unanswered (defence in depth).
 */
export function scoreAttempt(snapshot: TestSnapshot, answers: AnswerInput[]): ScoreResult {
  const byQ = new Map(answers.map((a) => [a.questionId, a]));
  const plus = snapshot.marksPerCorrectX100;
  const minus = snapshot.negativeMarksX100;
  const topics = new Map<string, TopicOutcome>();
  const outcomes: QuestionOutcome[] = [];
  let scoreX100 = 0;
  let correct = 0;
  let incorrect = 0;
  let unanswered = 0;

  for (const q of snapshot.questions) {
    const a = byQ.get(q.id);
    const valid = a?.selectedChoiceId && q.choices.some((c) => c.id === a.selectedChoiceId) ? a.selectedChoiceId : null;
    let isCorrect: boolean | null = null;
    let marks = 0;
    if (valid) {
      isCorrect = valid === q.correctChoiceId;
      marks = isCorrect ? plus : -minus;
    }
    if (isCorrect === true) correct++;
    else if (isCorrect === false) incorrect++;
    else unanswered++;
    scoreX100 += marks;
    outcomes.push({ questionId: q.id, selectedChoiceId: valid, isCorrect, marksX100: marks });

    const t = topics.get(q.topicId) ?? {
      subjectId: q.subjectId,
      topicId: q.topicId,
      total: 0,
      correct: 0,
      incorrect: 0,
      unanswered: 0,
      scoreX100: 0,
      timeSec: 0,
    };
    t.total++;
    if (isCorrect === true) t.correct++;
    else if (isCorrect === false) t.incorrect++;
    else t.unanswered++;
    t.scoreX100 += marks;
    t.timeSec += Math.max(0, Math.round(a?.timeSpentSec ?? 0));
    topics.set(q.topicId, t);
  }

  const attempted = correct + incorrect;
  return {
    scoreX100,
    maxScoreX100: plus * snapshot.questions.length,
    correct,
    incorrect,
    unanswered,
    attempted,
    accuracy: attempted ? Math.round((correct / attempted) * 10000) / 100 : 0,
    outcomes,
    topics: [...topics.values()],
  };
}

export const x100ToDecimalString = (v: number) => (v / 100).toFixed(2);
