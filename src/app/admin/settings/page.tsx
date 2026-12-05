import type { Metadata } from "next";
import { requirePagePermission } from "@/server/auth/current";
import { getSetting } from "@/server/services/settings";
import { listPatterns } from "@/server/queries/admin-content";
import { ActionForm, Checkbox, Field, SubmitButton } from "@/components/form";
import { PageHeader, EmptyState } from "@/components/ui";
import { FORMAT_LABEL } from "@/lib/format";
import { formatDateTime } from "@/lib/time";
import { savePatternAction, saveExamRulesAction, saveRemindersAction, saveCutoffsAction } from "./actions";

export const metadata: Metadata = { title: "Settings — Admin" };

export default async function SettingsPage() {
  await requirePagePermission("settings.manage");
  const [reminders, rules, cutoffs, patterns] = await Promise.all([
    getSetting("reminders"),
    getSetting("examRules"),
    getSetting("cutoffs"),
    listPatterns(),
  ]);

  return (
    <div className="space-y-8">
      <PageHeader title="Settings" subtitle="Platform-wide configuration. Every change is recorded in the audit log." />
      <div className="grid gap-6 xl:grid-cols-2">
        <section aria-labelledby="reminders">
          <h2 id="reminders" className="mb-2 font-semibold">
            Test reminders
          </h2>
          <ActionForm action={saveRemindersAction} className="card space-y-4">
            <Checkbox name="enabled" label="Send reminders for scheduled tests" defaultChecked={reminders.enabled} />
            <Checkbox
              name="email"
              label="Also send reminder emails (students can opt out)"
              defaultChecked={reminders.email}
            />
            <Field
              name="defaultLeadHours"
              label="Default lead time (hours)"
              type="number"
              min={1}
              max={168}
              required
              defaultValue={reminders.defaultLeadHours}
              hint="Used when a student has not chosen their own lead time (1–168)."
            />
            <SubmitButton>Save reminders</SubmitButton>
          </ActionForm>
        </section>
        <section aria-labelledby="rules">
          <h2 id="rules" className="mb-2 font-semibold">
            Exam rules
          </h2>
          <ActionForm action={saveExamRulesAction} className="card space-y-4">
            <Field
              name="integrityNotice"
              label="Integrity notice"
              as="textarea"
              rows={6}
              defaultValue={rules.integrityNotice}
              hint="Shown on every pre-exam instructions page (max 4000 characters)."
            />
            <Field
              name="defaultTabSwitchPolicy"
              label="Default tab-switch policy for new tests"
              as="select"
              defaultValue={rules.defaultTabSwitchPolicy}
              options={[
                { value: "TERMINATE", label: "Terminate & auto-submit on first switch" },
                { value: "LOG_ONLY", label: "Log only" },
              ]}
            />
            <SubmitButton>Save exam rules</SubmitButton>
          </ActionForm>
        </section>
        <section aria-labelledby="cutoffs">
          <h2 id="cutoffs" className="mb-2 font-semibold">
            Result cut-off line
          </h2>
          <ActionForm action={saveCutoffsAction} className="card space-y-4">
            <p className="text-sm text-slate-600">
              Full-length GS Paper I results show where the student stands against this reference mark, scaled to the
              test&apos;s maximum. CSAT always shows the fixed 33% qualifying mark. Display only: scores and ranks are
              not affected.
            </p>
            <Field
              name="gs1Marks"
              label="GS Paper I reference cut-off (out of 200)"
              type="number"
              min={0}
              max={200}
              step="0.01"
              defaultValue={cutoffs.gs1Marks ?? ""}
              hint="Use the official figure from UPSC's published cut-off marks. Leave empty to hide the line."
            />
            <Field
              name="gs1Label"
              label="Label shown to students"
              defaultValue={cutoffs.gs1Label}
              hint="For example: “CSE Prelims 2025 General category cut-off”."
            />
            <SubmitButton>Save cut-off</SubmitButton>
          </ActionForm>
        </section>
      </div>

      <section aria-labelledby="patterns">
        <h2 id="patterns" className="mb-2 font-semibold">
          Exam patterns
        </h2>
        <p className="mb-3 text-sm text-slate-600">
          Blueprints offered when creating tests. Editing a pattern does not change existing tests.
        </p>
        {patterns.length === 0 ? (
          <EmptyState title="No exam patterns defined" />
        ) : (
          <div className="card overflow-x-auto p-0">
            <table className="table">
              <thead>
                <tr>
                  <th scope="col">Pattern</th>
                  <th scope="col">Paper / format</th>
                  <th scope="col">Edit</th>
                </tr>
              </thead>
              <tbody>
                {patterns.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <span className="font-medium">{p.name}</span>
                      <div className="font-mono text-xs text-slate-500">{p.key}</div>
                      <div className="mt-1 text-xs text-slate-600">
                        {p.questionCount} q · {p.durationMinutes} min · +{p.marksPerCorrect.toString()} / −
                        {p.negativeMarks.toString()}
                      </div>
                      <div className="text-xs text-slate-500">Updated {formatDateTime(p.updatedAt)}</div>
                    </td>
                    <td>
                      {p.paper} · {FORMAT_LABEL[p.format] ?? p.format}
                    </td>
                    <td className="min-w-[22rem]">
                      <details>
                        <summary className="cursor-pointer text-sm text-brand-700">Edit {p.name}</summary>
                        <ActionForm action={savePatternAction.bind(null, p.id)} className="mt-3 space-y-3">
                          <Field name="name" label="Name" required defaultValue={p.name} />
                          <div className="grid grid-cols-2 gap-3">
                            <Field
                              name="questionCount"
                              label="Questions"
                              type="number"
                              min={1}
                              max={300}
                              required
                              defaultValue={p.questionCount}
                            />
                            <Field
                              name="durationMinutes"
                              label="Minutes"
                              type="number"
                              min={5}
                              max={300}
                              required
                              defaultValue={p.durationMinutes}
                            />
                            <Field
                              name="marksPerCorrect"
                              label="Marks per correct"
                              type="number"
                              step="0.01"
                              min={0}
                              max={10}
                              required
                              defaultValue={p.marksPerCorrect.toString()}
                            />
                            <Field
                              name="negativeMarks"
                              label="Negative marks"
                              type="number"
                              step="0.01"
                              min={0}
                              max={10}
                              required
                              defaultValue={p.negativeMarks.toString()}
                            />
                          </div>
                          <SubmitButton className="btn-secondary btn-sm">Save pattern</SubmitButton>
                        </ActionForm>
                      </details>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
