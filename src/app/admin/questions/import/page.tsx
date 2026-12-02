import Link from "next/link";
import type { Metadata } from "next";
import { requirePagePermission } from "@/server/auth/current";
import { CSV_HEADER } from "@/server/services/content";
import { listSubjectsWithTopics } from "@/server/services/catalog";
import { toCsv } from "@/lib/csv";
import { PageHeader } from "@/components/ui";
import { ImportForm } from "../../_components/import-form";

export const metadata: Metadata = { title: "Import questions — Admin" };

const COLUMN_HELP: Record<(typeof CSV_HEADER)[number], string> = {
  externalKey:
    "Optional stable key (letters, digits, . _ -). Existing keys are updated as a new version; empty creates a new question.",
  subject: "Subject slug (see list below).",
  topic: "Topic slug within that subject.",
  difficulty: "EASY, MEDIUM or HARD.",
  stem: "Question text. Use \\n for line breaks.",
  choiceA: "Choice A (required).",
  choiceB: "Choice B (required).",
  choiceC: "Choice C.",
  choiceD: "Choice D.",
  correct: "Letter of the correct choice: A, B, C or D.",
  explanation: "Explanation shown after submission.",
};

export default async function ImportQuestionsPage() {
  await requirePagePermission("content.edit");
  const subjects = await listSubjectsWithTopics();
  const s0 = subjects[0];
  const t0 = s0?.topics[0];
  const sample = toCsv([
    [...CSV_HEADER],
    [
      "polity-0001",
      s0?.slug ?? "polity",
      t0?.slug ?? "fundamental-rights",
      "MEDIUM",
      "Which Article of the Constitution of India abolishes untouchability?",
      "Article 14",
      "Article 15",
      "Article 17",
      "Article 21",
      "C",
      "Article 17 abolishes untouchability and forbids its practice in any form.",
    ],
  ]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Import / export questions"
        subtitle="Bulk-create or update questions from a CSV. Imported questions are drafts and must be reviewed and approved."
        actions={
          <>
            <a href="/admin/questions/export" className="btn-secondary btn-sm" download>
              Export all as CSV
            </a>
            <Link href="/admin/questions" className="btn-ghost btn-sm">
              Question bank
            </Link>
          </>
        }
      />
      <div className="grid gap-6 xl:grid-cols-5">
        <div className="xl:col-span-3">
          <ImportForm />
        </div>
        <div className="space-y-6 xl:col-span-2">
          <section className="card" aria-labelledby="cols">
            <h2 id="cols" className="mb-2 font-semibold">
              CSV columns
            </h2>
            <p className="mb-2 text-sm text-slate-600">
              The first row must be this header (column order does not matter; extra columns such as status/version from
              an export are ignored):
            </p>
            <pre className="overflow-x-auto rounded-md bg-slate-900 p-3 text-xs text-slate-100">
              {CSV_HEADER.join(",")}
            </pre>
            <dl className="mt-3 space-y-2 text-sm">
              {CSV_HEADER.map((h) => (
                <div key={h}>
                  <dt className="font-mono text-xs font-semibold">{h}</dt>
                  <dd className="text-slate-600">{COLUMN_HELP[h]}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mb-1 mt-4 text-sm font-semibold">Sample</h3>
            <pre className="overflow-x-auto whitespace-pre rounded-md bg-slate-100 p-3 text-xs">{sample}</pre>
          </section>
          <section className="card" aria-labelledby="slugs">
            <h2 id="slugs" className="mb-2 font-semibold">
              Subject and topic slugs
            </h2>
            <div className="max-h-96 space-y-3 overflow-y-auto text-sm">
              {subjects.map((s) => (
                <div key={s.id}>
                  <p className="font-medium">
                    {s.name} <span className="font-mono text-xs text-slate-500">{s.slug}</span>
                  </p>
                  <p className="font-mono text-xs text-slate-600">{s.topics.map((t) => t.slug).join(", ") || "—"}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
