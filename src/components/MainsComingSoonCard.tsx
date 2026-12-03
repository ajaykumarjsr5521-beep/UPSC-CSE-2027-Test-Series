import { Badge } from "./ui";

/** WI-019: Mains is future scope (WI-020). Informational only, so it has no link, price or date. */
export function MainsComingSoonCard() {
  return (
    <section className="card border-dashed" aria-labelledby="mains-h">
      <Badge color="purple">Coming soon</Badge>
      <h2 id="mains-h" className="mt-2 text-lg font-semibold text-slate-900">
        UPSC CSE Mains
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        Mains answer writing is planned for a future release. Right now we are focused on Prelims 2027.
      </p>
    </section>
  );
}
