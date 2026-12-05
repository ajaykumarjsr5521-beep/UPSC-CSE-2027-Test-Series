import Link from "next/link";
import type { ReactNode } from "react";

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-slate-600">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

const BADGE: Record<string, string> = {
  gray: "bg-slate-100 text-slate-700",
  green: "bg-emerald-100 text-emerald-800",
  red: "bg-red-100 text-red-800",
  amber: "bg-amber-100 text-amber-900",
  blue: "bg-brand-100 text-brand-800",
  purple: "bg-purple-100 text-purple-800",
};

export function Badge({ children, color = "gray" }: { children: ReactNode; color?: keyof typeof BADGE }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${BADGE[color]}`}>
      {children}
    </span>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const color: Record<string, keyof typeof BADGE> = {
    PUBLISHED: "green",
    PAID: "green",
    ACTIVE: "green",
    COMPLETED: "green",
    RESOLVED: "green",
    SUBMITTED: "green",
    PROCESSED: "green",
    CAPTURED: "green",
    DRAFT: "gray",
    CREATED: "gray",
    NOT_STARTED: "gray",
    CLOSED: "gray",
    IN_REVIEW: "amber",
    PENDING: "amber",
    IN_PROGRESS: "amber",
    OPEN: "amber",
    REFUND_PENDING: "amber",
    DELETION_REQUESTED: "amber",
    AUTHORIZED: "amber",
    ARCHIVED: "purple",
    REFUNDED: "purple",
    FAILED: "red",
    CANCELLED: "red",
    SUSPENDED: "red",
    REVOKED: "red",
    DELETED: "red",
  };
  return <Badge color={color[status] ?? "gray"}>{status.replace(/_/g, " ").toLowerCase()}</Badge>;
}

export function EmptyState({ title, children, action }: { title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center">
      <p className="font-medium text-slate-800">{title}</p>
      {children && <div className="mt-1 text-sm text-slate-600">{children}</div>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function Alert({
  kind = "info",
  children,
  title,
}: {
  kind?: "info" | "warn" | "error" | "success";
  children: ReactNode;
  title?: string;
}) {
  const cls = {
    info: "border-brand-100 bg-brand-50 text-brand-900",
    warn: "border-amber-200 bg-amber-50 text-amber-900",
    error: "border-red-200 bg-red-50 text-red-900",
    success: "border-emerald-200 bg-emerald-50 text-emerald-900",
  }[kind];
  return (
    <div role={kind === "error" ? "alert" : "note"} className={`rounded-md border px-4 py-3 text-sm ${cls}`}>
      {title && <p className="mb-1 font-semibold">{title}</p>}
      {children}
    </div>
  );
}

export function Stat({ label, value, hint }: { label: string; value: ReactNode; hint?: ReactNode }) {
  return (
    <div className="card">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}

export function ProgressBar({ value, label }: { value: number; label: string }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div>
      <div
        className="h-2 w-full overflow-hidden rounded-full bg-slate-200"
        role="progressbar"
        aria-valuenow={v}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <div className="h-full rounded-full bg-brand-600" style={{ width: `${v}%` }} />
      </div>
    </div>
  );
}

export function Pagination({ page, pages, hrefFor }: { page: number; pages: number; hrefFor: (p: number) => string }) {
  if (pages <= 1) return null;
  return (
    <nav aria-label="Pagination" className="mt-4 flex items-center gap-2 text-sm">
      {page > 1 && (
        <Link className="btn-secondary btn-sm" href={hrefFor(page - 1)}>
          Previous
        </Link>
      )}
      <span className="text-slate-600">
        Page {page} of {pages}
      </span>
      {page < pages && (
        <Link className="btn-secondary btn-sm" href={hrefFor(page + 1)}>
          Next
        </Link>
      )}
    </nav>
  );
}

/** Minimal accessible SVG line chart (no chart library). */
export function LineChart({
  points,
  label,
  yMax,
  yLabel = "",
}: {
  points: { x: string; y: number }[];
  label: string;
  yMax?: number;
  yLabel?: string;
}) {
  if (points.length === 0) return <EmptyState title="No data yet" />;
  const w = 600;
  const h = 200;
  const pad = 32;
  const max = yMax ?? Math.max(1, ...points.map((p) => p.y));
  const min = Math.min(0, ...points.map((p) => p.y));
  const sx = (i: number) => pad + (points.length === 1 ? (w - 2 * pad) / 2 : (i * (w - 2 * pad)) / (points.length - 1));
  const sy = (v: number) => h - pad - ((v - min) / (max - min || 1)) * (h - 2 * pad);
  const d = points.map((p, i) => `${i ? "L" : "M"}${sx(i).toFixed(1)},${sy(p.y).toFixed(1)}`).join(" ");
  return (
    <figure>
      <svg viewBox={`0 0 ${w} ${h}`} className="h-auto w-full" role="img" aria-label={label}>
        <line x1={pad} y1={h - pad} x2={w - pad} y2={h - pad} stroke="#cbd5e1" className="chart-axis" />
        <line x1={pad} y1={pad} x2={pad} y2={h - pad} stroke="#cbd5e1" className="chart-axis" />
        <text x={4} y={pad} fontSize="10" fill="#64748b" className="chart-label">
          {Math.round(max)}
          {yLabel}
        </text>
        <text x={4} y={h - pad} fontSize="10" fill="#64748b" className="chart-label">
          {Math.round(min)}
          {yLabel}
        </text>
        <path d={d} fill="none" stroke="#4f46e5" strokeWidth="2.5" className="chart-line" />
        {points.map((p, i) => (
          <circle key={i} cx={sx(i)} cy={sy(p.y)} r="4" fill="#4f46e5" className="chart-dot">
            <title>{`${p.x}: ${p.y}${yLabel}`}</title>
          </circle>
        ))}
      </svg>
      <figcaption className="sr-only">
        {label}: {points.map((p) => `${p.x} ${p.y}${yLabel}`).join("; ")}
      </figcaption>
    </figure>
  );
}

/** Horizontal bar list for subject/topic accuracy. */
export function BarList({
  rows,
  suffix = "%",
}: {
  rows: { label: string; value: number; sub?: string }[];
  suffix?: string;
}) {
  if (!rows.length) return <EmptyState title="No data yet" />;
  return (
    <ul className="space-y-2">
      {rows.map((r) => (
        <li key={r.label}>
          <div className="flex justify-between text-sm">
            <span className="text-slate-700">{r.label}</span>
            <span className="font-medium">
              {r.value}
              {suffix}
              {r.sub && <span className="ml-1 text-xs font-normal text-slate-500">{r.sub}</span>}
            </span>
          </div>
          <div className="mt-1 h-2 rounded-full bg-slate-200" aria-hidden="true">
            <div
              className={`h-2 rounded-full ${r.value >= 75 ? "bg-emerald-500" : r.value >= 50 ? "bg-amber-500" : "bg-red-500"}`}
              style={{ width: `${Math.max(0, Math.min(100, r.value))}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Filter (sliders) icon: three tracks with knobs at different positions. */
export function FilterIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 5h11.5M18.5 5H22M2 12h4.5M11.5 12H22M2 19h11.5M18.5 19H22" />
      <circle cx="16" cy="5" r="2.5" />
      <circle cx="9" cy="12" r="2.5" />
      <circle cx="16" cy="19" r="2.5" />
    </svg>
  );
}
