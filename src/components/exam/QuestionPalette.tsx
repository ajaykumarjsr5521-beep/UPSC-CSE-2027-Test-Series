/** The numbered question grid and its legend, shared by the desktop sidebar and the phone sheet (WI-033). */
export type PaletteAnswer = { selectedChoiceId: string | null; markedForReview: boolean; visited: boolean };
export type PaletteCounts = { answered: number; notAnswered: number; notVisited: number; marked: number };

export function paletteState(s: PaletteAnswer) {
  if (s.selectedChoiceId && s.markedForReview)
    return { cls: "bg-purple-600 text-white", text: "answered, marked for review" };
  if (s.markedForReview) return { cls: "bg-purple-200 text-purple-900", text: "not answered, marked for review" };
  if (s.selectedChoiceId) return { cls: "bg-emerald-600 text-white", text: "answered" };
  if (s.visited) return { cls: "bg-red-100 text-red-800", text: "not answered" };
  return { cls: "bg-slate-100 text-slate-700", text: "not visited" };
}

export function QuestionPalette({
  ids,
  answers,
  current,
  counts,
  onGo,
  columns = "grid-cols-6",
}: {
  ids: string[];
  answers: Record<string, PaletteAnswer>;
  current: number;
  counts: PaletteCounts;
  onGo: (i: number) => void;
  columns?: string;
}) {
  return (
    <>
      <div className={`grid ${columns} gap-1.5`}>
        {ids.map((id, i) => {
          const st = paletteState(answers[id]);
          return (
            <button
              key={id}
              type="button"
              onClick={() => onGo(i)}
              className={`h-9 rounded text-xs font-semibold ${st.cls} ${i === current ? "ring-2 ring-brand-700 ring-offset-1" : ""}`}
              aria-label={`Question ${i + 1}: ${st.text}`}
              aria-current={i === current ? "step" : undefined}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-slate-600 lg:grid-cols-1">
        <li>
          <span className="mr-1 inline-block h-3 w-3 rounded bg-emerald-600 align-middle" /> Answered ({counts.answered}
          )
        </li>
        <li>
          <span className="mr-1 inline-block h-3 w-3 rounded bg-red-100 align-middle" /> Not answered (
          {counts.notAnswered})
        </li>
        <li>
          <span className="mr-1 inline-block h-3 w-3 rounded bg-slate-100 align-middle" /> Not visited (
          {counts.notVisited})
        </li>
        <li>
          <span className="mr-1 inline-block h-3 w-3 rounded bg-purple-200 align-middle" /> Marked for review (
          {counts.marked})
        </li>
        <li className="col-span-2 lg:col-span-1">
          <span className="mr-1 inline-block h-3 w-3 rounded bg-purple-600 align-middle" /> Answered &amp; marked
          (evaluated)
        </li>
      </ul>
    </>
  );
}
