"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import type { RetryAnswer, RetryResult } from "@/app/actions/notebook";

type Choice = { id: string; label: string; text: string };

/** Retry one notebook question. The answer key arrives only in the action's response (SPEC-007 FR-5). */
export function RetryQuestion({
  questionId,
  stem,
  choices,
  retry,
  reveal,
}: {
  questionId: string;
  stem: string;
  choices: Choice[];
  retry: (questionId: string, choiceId: string) => Promise<RetryResult>;
  reveal: (questionId: string) => Promise<RetryResult>;
}) {
  const [selected, setSelected] = useState("");
  const [answer, setAnswer] = useState<RetryAnswer | null>(null);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();
  const resultRef = useRef<HTMLDivElement>(null);

  // The submit button disappears, so move focus to the result for keyboard and screen-reader users.
  useEffect(() => {
    if (answer) resultRef.current?.focus();
  }, [answer]);

  const run = (call: () => Promise<RetryResult>) => {
    setError("");
    startTransition(async () => {
      try {
        const r = await call();
        if (r.ok) setAnswer(r.answer);
        else setError(r.error);
      } catch {
        setError("Could not reach the server. Check your connection and try again.");
      }
    });
  };

  const again = () => {
    setAnswer(null);
    setSelected("");
  };

  return (
    <form
      className="card space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        if (!selected) setError("Choose an answer.");
        else run(() => retry(questionId, selected));
      }}
    >
      <fieldset disabled={pending || !!answer}>
        <legend className="whitespace-pre-line text-slate-900">{stem}</legend>
        <div className="mt-4 space-y-2">
          {choices.map((c) => {
            const correct = answer?.correctChoiceId === c.id;
            const chosen = answer?.choiceId === c.id;
            return (
              <label
                key={c.id}
                className={`flex items-start gap-3 rounded-md border px-3 py-2 text-sm ${
                  correct
                    ? "border-emerald-600 bg-emerald-50 text-emerald-900"
                    : chosen
                      ? "border-red-600 bg-red-50 text-red-900"
                      : "border-slate-200"
                }`}
              >
                <input
                  type="radio"
                  name="choice"
                  value={c.id}
                  checked={selected === c.id}
                  onChange={() => setSelected(c.id)}
                  className="mt-0.5 h-4 w-4"
                />
                <span>
                  ({c.label}) {c.text}
                  {correct && <b> — correct answer</b>}
                  {chosen && <b> — your answer</b>}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
      {error && (
        <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-800">
          {error}
        </p>
      )}
      {answer ? (
        <>
          <div
            ref={resultRef}
            tabIndex={-1}
            role="status"
            className="rounded-md bg-slate-50 p-3 text-sm text-slate-700"
          >
            <p className="font-semibold text-slate-900">
              {answer.correct === undefined
                ? "Answer shown. This question stays as it was in your notebook."
                : answer.correct
                  ? "Correct! Moved to Mastered."
                  : "Not quite. This question stays in your notebook."}
            </p>
            <p className="mt-2 whitespace-pre-line">
              <b>Explanation:</b> {answer.explanation}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link className="btn-primary" href="/notebook">
              Back to notebook
            </Link>
            <button type="button" className="btn-secondary" onClick={again}>
              Try again
            </button>
          </div>
        </>
      ) : (
        <div className="flex flex-wrap gap-2">
          <button type="submit" className="btn-primary" disabled={pending} aria-busy={pending}>
            {pending ? "Checking…" : "Check answer"}
          </button>
          <button
            type="button"
            className="btn-secondary"
            disabled={pending}
            onClick={() => run(() => reveal(questionId))}
          >
            Show answer
          </button>
        </div>
      )}
    </form>
  );
}
