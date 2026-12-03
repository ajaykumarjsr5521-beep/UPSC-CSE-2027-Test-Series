"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { importQuestionsAction, type ImportState } from "../questions/actions";

/**
 * Next.js server actions accept 1 MB request bodies unless `serverActions.bodySizeLimit`
 * is raised in next.config; the server itself accepts up to 5 MB.
 */
const CLIENT_LIMIT = 1_000_000;

function Buttons() {
  const { pending } = useFormStatus();
  return (
    <div className="flex flex-wrap gap-2">
      <button type="submit" name="intent" value="dry" className="btn-secondary" disabled={pending} aria-busy={pending}>
        {pending ? "Working…" : "Validate (dry run)"}
      </button>
      <button type="submit" name="intent" value="import" className="btn-primary" disabled={pending} aria-busy={pending}>
        {pending ? "Working…" : "Import"}
      </button>
    </div>
  );
}

export function ImportForm() {
  const [state, action] = useActionState<ImportState | null, FormData>(importQuestionsAction, null);
  const [fileError, setFileError] = useState<string | null>(null);
  return (
    <div className="space-y-6">
      <form
        action={action}
        className="card space-y-4"
        onSubmit={(e) => {
          const input = e.currentTarget.elements.namedItem("file") as HTMLInputElement | null;
          const f = input?.files?.[0];
          if (f && f.size > CLIENT_LIMIT) {
            e.preventDefault();
            setFileError(
              "This file is larger than 1 MB. Split it into smaller files (at most 2000 rows each) and import them one by one.",
            );
          } else setFileError(null);
        }}
      >
        <div>
          <label htmlFor="file" className="label">
            CSV file
          </label>
          <input
            id="file"
            name="file"
            type="file"
            accept=".csv,text/csv"
            className="input"
            aria-describedby="file-hint"
          />
          <p id="file-hint" className="mt-1 text-xs text-slate-500">
            UTF-8 CSV, up to 2000 rows per import. If a file is chosen it is used instead of the pasted text.
          </p>
          {fileError && (
            <p role="alert" className="mt-1 text-xs text-red-700">
              {fileError}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="csv" className="label">
            …or paste CSV text
          </label>
          <textarea id="csv" name="csv" rows={8} className="input font-mono text-xs" spellCheck={false} />
        </div>
        <Buttons />
        <p className="text-xs text-slate-500">Import is all-or-nothing: if any row has an error, nothing is written.</p>
      </form>

      {state && (
        <section aria-live="polite" aria-labelledby="result" className="card space-y-4">
          <h2 id="result" className="font-semibold">
            {state.committed ? "Import complete" : "Validation result"}
          </h2>
          <div
            role={state.ok ? "status" : "alert"}
            className={`rounded-md px-3 py-2 text-sm ${state.ok ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800"}`}
          >
            {state.message}
          </div>
          <dl className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-md bg-slate-50 p-3">
              <dt className="text-xs uppercase text-slate-500">Rows</dt>
              <dd className="text-xl font-bold">{state.total}</dd>
            </div>
            <div className="rounded-md bg-slate-50 p-3">
              <dt className="text-xs uppercase text-slate-500">{state.committed ? "Created" : "To create"}</dt>
              <dd className="text-xl font-bold">{state.created}</dd>
            </div>
            <div className="rounded-md bg-slate-50 p-3">
              <dt className="text-xs uppercase text-slate-500">{state.committed ? "Updated" : "To update"}</dt>
              <dd className="text-xl font-bold">{state.updated}</dd>
            </div>
          </dl>
          {state.errors.length > 0 && (
            <div className="overflow-x-auto">
              <table className="table">
                <caption className="mb-2 text-left text-sm text-slate-600">Row-level errors (first 500)</caption>
                <thead>
                  <tr>
                    <th scope="col">Row</th>
                    <th scope="col">Field</th>
                    <th scope="col">Message</th>
                  </tr>
                </thead>
                <tbody>
                  {state.errors.map((e, i) => (
                    <tr key={i}>
                      <td>{e.row || "—"}</td>
                      <td className="font-mono text-xs">{e.field}</td>
                      <td>{e.message}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
