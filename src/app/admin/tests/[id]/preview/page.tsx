import Link from "next/link";
import type { Metadata } from "next";
import { requirePagePermission } from "@/server/auth/current";
import { previewTest } from "@/server/services/content";
import { PageHeader, Alert, Badge, StatusBadge, EmptyState } from "@/components/ui";
import { label, orNotFound } from "../../../_lib/util";

export const metadata: Metadata = { title: "Test preview — Admin" };

type PreviewQuestion = {
  id: string;
  stem: string;
  subject: string;
  topic: string;
  difficulty: string;
  section: string | null;
  status?: string;
  explanation: string;
  choices: { id: string; label: string; text: string; correct: boolean }[];
};

export default async function TestPreviewPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requirePagePermission("content.edit");
  const { id } = await params;
  const r = await orNotFound(previewTest(user, id));

  let title: string;
  let durationMinutes: number;
  let marks: string;
  let instructions: string;
  let problems: string | null = null;
  let questions: PreviewQuestion[];

  if ("problems" in r) {
    const t = r.test;
    problems = r.problems;
    title = t.title;
    durationMinutes = t.durationMinutes;
    marks = `+${t.marksPerCorrect.toString()} / −${t.negativeMarks.toString()}`;
    instructions = t.instructions;
    questions = t.questions.map((tq) => ({
      id: tq.question.id,
      stem: tq.question.stem,
      subject: tq.question.subject.name,
      topic: tq.question.topic.name,
      difficulty: tq.question.difficulty,
      section: null,
      status: tq.question.status,
      explanation: tq.question.explanation,
      choices: tq.question.choices.map((c) => ({ id: c.id, label: c.label, text: c.text, correct: c.isCorrect })),
    }));
  } else {
    title = r.title;
    durationMinutes = r.durationMinutes;
    marks = `+${(r.marksPerCorrectX100 / 100).toFixed(2)} / −${(r.negativeMarksX100 / 100).toFixed(2)}`;
    instructions = r.instructions;
    const sectionOf = new Map<string, string>();
    for (const s of r.sections) for (const qid of s.questionIds) sectionOf.set(qid, s.title);
    questions = r.questions.map((q) => ({
      id: q.id,
      stem: q.stem,
      subject: q.subjectName,
      topic: q.topicName,
      difficulty: q.difficulty,
      section: sectionOf.get(q.id) ?? null,
      explanation: q.explanation,
      choices: q.choices.map((c) => ({ ...c, correct: c.id === q.correctChoiceId })),
    }));
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Preview: ${title}`}
        subtitle={`${questions.length} questions · ${durationMinutes} minutes · marks ${marks}. Answer key and explanations are visible to staff only.`}
        actions={
          <Link href={`/admin/tests/${id}`} className="btn-secondary btn-sm">
            Back to editor
          </Link>
        }
      />
      {problems ? (
        <Alert kind="warn" title="Not publishable yet">
          {problems}
        </Alert>
      ) : (
        <Alert kind="success">This test passes all publish checks.</Alert>
      )}
      <section className="card" aria-labelledby="instr">
        <h2 id="instr" className="mb-2 font-semibold">
          Instructions
        </h2>
        <p className="whitespace-pre-wrap text-sm text-slate-700">{instructions}</p>
      </section>
      {questions.length === 0 ? (
        <EmptyState title="No questions in this test" />
      ) : (
        <ol className="space-y-4">
          {questions.map((q, i) => (
            <li key={q.id} className="card">
              <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-slate-700">Q{i + 1}</span>
                {q.section && <Badge color="blue">{q.section}</Badge>}
                <span>
                  {q.subject} · {q.topic} · {label(q.difficulty)}
                </span>
                {q.status && <StatusBadge status={q.status} />}
                <Link href={`/admin/questions/${q.id}`} className="link">
                  Edit
                </Link>
              </div>
              <p className="whitespace-pre-wrap text-slate-900">{q.stem}</p>
              <ul className="mt-3 space-y-1">
                {q.choices.map((c) => (
                  <li
                    key={c.id}
                    className={`rounded-md border px-3 py-2 text-sm ${c.correct ? "border-emerald-300 bg-emerald-50 font-medium text-emerald-900" : "border-slate-200"}`}
                  >
                    <span className="mr-2 font-semibold">{c.label}.</span>
                    {c.text}
                    {c.correct && <span className="ml-2 text-xs">(correct answer)</span>}
                  </li>
                ))}
              </ul>
              {!q.choices.some((c) => c.correct) && (
                <p className="mt-2 text-sm text-red-700">No correct answer is marked.</p>
              )}
              <div className="mt-3 rounded-md bg-slate-50 p-3 text-sm">
                <p className="font-medium text-slate-700">Explanation</p>
                <p className="mt-1 whitespace-pre-wrap text-slate-700">{q.explanation}</p>
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
