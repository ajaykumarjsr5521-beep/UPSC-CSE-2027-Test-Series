"use client";

import { useId, useState } from "react";

export type PatternOption = {
  id: string;
  name: string;
  paper: string;
  format: string;
  questionCount: number;
  durationMinutes: number;
  marksPerCorrect: string;
  negativeMarks: string;
};

/** Exam pattern select that shows the chosen pattern's blueprint values as a hint. */
export function PatternSelect({ patterns, defaultValue }: { patterns: PatternOption[]; defaultValue?: string | null }) {
  const [value, setValue] = useState(defaultValue ?? "");
  const id = useId();
  const p = patterns.find((x) => x.id === value);
  return (
    <div>
      <label htmlFor={id} className="label">
        Exam pattern
      </label>
      <select
        id={id}
        name="patternId"
        className="input"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-describedby={`${id}-hint`}
      >
        <option value="">None (custom)</option>
        {patterns.map((x) => (
          <option key={x.id} value={x.id}>
            {x.name}
          </option>
        ))}
      </select>
      <p id={`${id}-hint`} className="mt-1 text-xs text-slate-500" aria-live="polite">
        {p
          ? `Pattern: ${p.paper} · ${p.format.replace(/_/g, " ").toLowerCase()} · ${p.questionCount} questions · ${p.durationMinutes} min · +${p.marksPerCorrect} / −${p.negativeMarks}. Set duration and marks below to match.`
          : "Optional. Choosing a pattern shows its recommended values; fields below are not changed automatically."}
      </p>
    </div>
  );
}
