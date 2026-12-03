import type { Test } from "@/generated/prisma/client";
import { ActionForm, Checkbox, Field, SubmitButton } from "@/components/form";
import type { ActionResult } from "@/lib/action";
import { PatternSelect, type PatternOption } from "../_components/pattern-select";
import { opts, toIstInput } from "../_lib/util";

type Action = (prev: ActionResult | null, fd: FormData) => Promise<ActionResult>;

export function TestForm({
  action,
  test,
  series,
  patterns,
  defaultSeriesId,
  defaultTabSwitchPolicy = "TERMINATE",
}: {
  action: Action;
  test?: Test | null;
  series: { id: string; title: string }[];
  patterns: PatternOption[];
  defaultSeriesId?: string;
  defaultTabSwitchPolicy?: "TERMINATE" | "LOG_ONLY";
}) {
  return (
    <ActionForm action={action} className="card space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          name="seriesId"
          label="Series"
          as="select"
          required
          defaultValue={test?.seriesId ?? defaultSeriesId ?? series[0]?.id}
          options={series.map((s) => ({ value: s.id, label: s.title }))}
        />
        <PatternSelect patterns={patterns} defaultValue={test?.patternId} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="title" label="Title" required defaultValue={test?.title} />
        <Field
          name="slug"
          label="URL slug"
          required
          defaultValue={test?.slug}
          hint="Unique within the series, e.g. full-mock-01."
        />
      </div>
      <Field name="description" label="Description" as="textarea" rows={3} defaultValue={test?.description} />
      <div className="grid gap-4 sm:grid-cols-3">
        <Field
          name="format"
          label="Format"
          as="select"
          defaultValue={test?.format ?? "SECTIONAL"}
          options={opts(["SECTIONAL", "HALF_LENGTH", "FULL_LENGTH"])}
        />
        <Field
          name="paper"
          label="Paper"
          as="select"
          defaultValue={test?.paper ?? "GS1"}
          options={[
            { value: "GS1", label: "GS Paper I" },
            { value: "CSAT", label: "CSAT (Paper II)" },
          ]}
        />
        <Field
          name="difficulty"
          label="Difficulty"
          as="select"
          defaultValue={test?.difficulty ?? "MEDIUM"}
          options={opts(["EASY", "MEDIUM", "HARD", "MIXED"])}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Field
          name="durationMinutes"
          label="Duration (minutes)"
          type="number"
          min={5}
          max={240}
          required
          defaultValue={test?.durationMinutes ?? 120}
        />
        <Field
          name="marksPerCorrect"
          label="Marks per correct"
          type="number"
          step="0.01"
          min={0}
          max={10}
          required
          defaultValue={test ? test.marksPerCorrect.toString() : "2.00"}
        />
        <Field
          name="negativeMarks"
          label="Negative marks per wrong"
          type="number"
          step="0.01"
          min={0}
          max={10}
          required
          defaultValue={test ? test.negativeMarks.toString() : "0.66"}
        />
      </div>
      <Field
        name="instructions"
        label="Instructions"
        as="textarea"
        rows={6}
        required
        defaultValue={test?.instructions}
        hint="Shown to students before they start."
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <Field
          name="access"
          label="Access"
          as="select"
          defaultValue={test?.access ?? "ENROLLED"}
          options={[
            { value: "ENROLLED", label: "Enrolled students only" },
            { value: "FREE", label: "Free for all signed-in students" },
          ]}
        />
        <Field
          name="tabSwitchPolicy"
          label="Tab-switch policy"
          as="select"
          defaultValue={test?.tabSwitchPolicy ?? defaultTabSwitchPolicy}
          options={[
            { value: "TERMINATE", label: "Terminate & auto-submit" },
            { value: "LOG_ONLY", label: "Log only (practice)" },
          ]}
        />
        <Field
          name="sortOrder"
          label="Sort order"
          type="number"
          min={0}
          max={10000}
          defaultValue={test?.sortOrder ?? 0}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 sm:items-end">
        <Field
          name="availableUntil"
          label="Available until (IST)"
          type="datetime-local"
          defaultValue={toIstInput(test?.availableUntil)}
          hint="Optional closing date/time."
        />
        <Checkbox
          name="allowPractice"
          label="Allow practice (untimed) attempts"
          defaultChecked={test?.allowPractice ?? true}
        />
      </div>
      <SubmitButton>{test ? "Save test details" : "Create test"}</SubmitButton>
    </ActionForm>
  );
}

export function toPatternOptions(
  patterns: {
    id: string;
    name: string;
    paper: string;
    format: string;
    questionCount: number;
    durationMinutes: number;
    marksPerCorrect: { toString(): string };
    negativeMarks: { toString(): string };
  }[],
): PatternOption[] {
  return patterns.map((p) => ({
    id: p.id,
    name: p.name,
    paper: p.paper,
    format: p.format,
    questionCount: p.questionCount,
    durationMinutes: p.durationMinutes,
    marksPerCorrect: p.marksPerCorrect.toString(),
    negativeMarks: p.negativeMarks.toString(),
  }));
}
