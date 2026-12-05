/**
 * Score against a cut-off on one 0…max scale (WI-035). Values are integer hundredths (ADR-0006).
 * Negative scores sit at 0 on the bar; the text beside it carries the exact numbers.
 */
export function ScoreMeter({
  scoreX100,
  maxX100,
  cutoffX100,
  cutoffLabel,
}: {
  scoreX100: number;
  maxX100: number;
  cutoffX100: number;
  cutoffLabel: string;
}) {
  const at = (v: number) => `${Math.min(100, Math.max(0, (v / maxX100) * 100))}%`;
  const above = scoreX100 >= cutoffX100;
  return (
    <figure>
      <figcaption className="mb-2 flex flex-wrap justify-between gap-2 text-xs text-slate-600">
        <span>Your score vs {cutoffLabel}</span>
        <span>0 – {(maxX100 / 100).toString()}</span>
      </figcaption>
      <div className="relative h-4 rounded-full bg-slate-100" aria-hidden="true">
        <div
          className={`h-4 rounded-full ${above ? "bg-emerald-500" : "bg-amber-400"}`}
          style={{ width: at(scoreX100) }}
        />
        <div className="absolute -top-1 h-6 w-0.5 bg-slate-900 theme-marker" style={{ left: at(cutoffX100) }} />
      </div>
      <div className="relative mt-1 h-4 text-[11px] text-slate-700" aria-hidden="true">
        <span className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: at(cutoffX100) }}>
          cut-off {(cutoffX100 / 100).toString()}
        </span>
      </div>
    </figure>
  );
}
