import { ActionForm, Field, SubmitButton } from "@/components/form";
import type { ActionResult } from "@/lib/action";
import { SubjectTopicFields, type SubjectOption } from "../_components/subject-topic";

type Action = (prev: ActionResult | null, fd: FormData) => Promise<ActionResult>;
const LABELS = ["A", "B", "C", "D", "E", "F"];

export function QuestionForm({
  action,
  subjects,
  question,
}: {
  action: Action;
  subjects: SubjectOption[];
  question?: {
    subjectId: string;
    topicId: string;
    difficulty: string;
    stem: string;
    explanation: string;
    choices: { text: string; isCorrect: boolean }[];
  } | null;
}) {
  const correct = question ? question.choices.findIndex((c) => c.isCorrect) : -1;
  return (
    <ActionForm action={action} className="card space-y-4">
      <SubjectTopicFields subjects={subjects} subjectId={question?.subjectId} topicId={question?.topicId} />
      <Field
        name="difficulty"
        label="Difficulty"
        as="select"
        defaultValue={question?.difficulty === "MIXED" ? "MEDIUM" : (question?.difficulty ?? "MEDIUM")}
        options={[
          { value: "EASY", label: "Easy" },
          { value: "MEDIUM", label: "Moderate" },
          { value: "HARD", label: "Hard" },
        ]}
      />
      <Field
        name="stem"
        label="Question text"
        as="textarea"
        rows={6}
        required
        defaultValue={question?.stem}
        hint="Statements can be on separate lines."
      />
      <fieldset className="space-y-2">
        <legend className="label">
          Choices and correct answer<span className="text-red-600"> *</span>
        </legend>
        <p className="text-xs text-slate-500">
          Fill A–D (UPSC format). E and F are optional; empty choices are removed. Select the radio button next to the
          correct answer.
        </p>
        {LABELS.map((l, i) => {
          const text = question?.choices[i]?.text ?? "";
          return (
            <div key={l} className="flex items-start gap-2">
              <input
                type="radio"
                name="correctIndex"
                value={i}
                id={`correct-${l}`}
                defaultChecked={i === correct}
                className="mt-3 h-4 w-4"
                aria-label={`Choice ${l} is correct`}
              />
              <label htmlFor={`choice-${l}`} className="mt-2 w-5 text-sm font-semibold text-slate-700">
                {l}
                <span className="sr-only"> choice text</span>
              </label>
              <textarea
                id={`choice-${l}`}
                name="choices[]"
                rows={1}
                className="input"
                defaultValue={text}
                placeholder={i < 4 ? `Choice ${l}` : `Choice ${l} (optional)`}
              />
            </div>
          );
        })}
      </fieldset>
      <Field
        name="explanation"
        label="Explanation"
        as="textarea"
        rows={5}
        required
        defaultValue={question?.explanation}
        hint="Shown to students after they submit."
      />
      <SubmitButton>{question ? "Save new version" : "Create question"}</SubmitButton>
    </ActionForm>
  );
}
