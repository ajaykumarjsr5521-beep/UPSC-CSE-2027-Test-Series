export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="motion-safe:animate-pulse space-y-4">
      <span className="sr-only">Loading…</span>
      <div className="h-8 w-1/3 rounded bg-slate-200" />
      <div className="grid gap-4 md:grid-cols-3">
        <div className="h-40 rounded bg-slate-200" />
        <div className="h-40 rounded bg-slate-200" />
        <div className="h-40 rounded bg-slate-200" />
      </div>
    </div>
  );
}
