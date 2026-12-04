import { Badge } from "./ui";

/** Planned note formats. Display only: none of these has a page yet (WI-024). */
export const NOTE_CATEGORIES = [
  { name: "Micro notes", detail: "Topic-by-topic essentials in a few lines" },
  { name: "Single-pager notes", detail: "One page per topic for quick revision" },
  { name: "Infographic notes", detail: "Visual summaries of processes and data" },
  { name: "Mind maps", detail: "How the parts of a topic connect" },
  { name: "Map-based notes", detail: "Places, rivers and parks in the news, on the map" },
  { name: "PYQ-linked notes", detail: "Each topic with the past UPSC questions it produced" },
  { name: "Current affairs compilations", detail: "Monthly, linked to the static syllabus" },
  { name: "Last-minute revision sheets", detail: "Articles, schedules, reports and indices at a glance" },
] as const;

/** WI-024: notes are future scope. Informational only, so it has no link, price or date. */
export function NotesComingSoonCard() {
  return (
    <section className="card border-dashed" aria-labelledby="notes-h">
      <Badge color="purple">Coming soon</Badge>
      <h2 id="notes-h" className="mt-2 text-lg font-semibold text-slate-900">
        Prelims notes
      </h2>
      <p className="mt-1 text-sm text-slate-600">Revision notes for Prelims 2027, organised by format:</p>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {NOTE_CATEGORIES.map((c) => (
          <li key={c.name} className="rounded-md bg-slate-50 px-3 py-2">
            <span className="block text-sm font-medium text-slate-800">{c.name}</span>
            <span className="block text-xs text-slate-600">{c.detail}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
