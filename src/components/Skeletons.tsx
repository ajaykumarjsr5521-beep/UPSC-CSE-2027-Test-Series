/**
 * Page-shaped loading placeholders (WI-034). Shown by loading.tsx while the server fetches data,
 * so a slow database wake-up shows the page's outline instead of a blank screen.
 * The pulse is motion-safe only; screen readers hear the label once.
 */
import type { ReactNode } from "react";

const Bone = ({ className = "" }: { className?: string }) => (
  <div className={`rounded bg-slate-200 motion-safe:animate-pulse ${className}`} />
);

function Status({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div role="status" aria-live="polite" aria-busy="true" className={className}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}

/** The exam screen: header with timer, question card, options, and the question grid. */
export function ExamSkeleton() {
  return (
    <Status label="Loading your test…" className="flex min-h-screen flex-col">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <Bone className="h-5 w-40" />
          <div className="flex items-center gap-3">
            <Bone className="h-8 w-20" />
            <Bone className="h-9 w-20" />
          </div>
        </div>
      </div>
      <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 pt-4 sm:pt-6 lg:grid-cols-[1fr_300px]">
        <div className="card space-y-4 self-start">
          <Bone className="h-4 w-32" />
          <Bone className="h-5 w-full" />
          <Bone className="h-5 w-4/5" />
          <div className="space-y-2 pt-2">
            {[0, 1, 2, 3].map((i) => (
              <Bone key={i} className="h-12 w-full" />
            ))}
          </div>
          <p className="pt-2 text-center text-sm text-slate-500">Loading your test… the timer starts on the server.</p>
        </div>
        <div className="card hidden h-fit lg:block">
          <Bone className="mb-3 h-4 w-24" />
          <div className="grid grid-cols-6 gap-1.5">
            {Array.from({ length: 24 }, (_, i) => (
              <Bone key={i} className="h-9" />
            ))}
          </div>
        </div>
      </div>
    </Status>
  );
}

/** A test's instructions page: title, facts grid, instructions and rules cards. */
export function TestPageSkeleton() {
  return (
    <Status label="Loading test details…" className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-2">
        <Bone className="h-4 w-48" />
        <Bone className="h-8 w-2/3" />
        <Bone className="h-4 w-full" />
      </div>
      <div className="card grid grid-cols-2 gap-4 sm:grid-cols-4">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="space-y-2">
            <Bone className="h-3 w-16" />
            <Bone className="h-4 w-20" />
          </div>
        ))}
      </div>
      <div className="card space-y-2">
        <Bone className="mb-2 h-5 w-32" />
        {[0, 1, 2, 3].map((i) => (
          <Bone key={i} className="h-4 w-full" />
        ))}
      </div>
      <div className="card grid gap-2 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <Bone key={i} className="h-20" />
        ))}
      </div>
    </Status>
  );
}

/** A result: header with actions, score tiles, topic bar and the first answers. */
export function ResultSkeleton() {
  return (
    <Status label="Loading your result…" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-2">
          <Bone className="h-4 w-40" />
          <Bone className="h-7 w-64" />
        </div>
        <div className="flex gap-2">
          <Bone className="h-9 w-24" />
          <Bone className="h-9 w-28" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="card space-y-2">
            <Bone className="h-3 w-16" />
            <Bone className="h-6 w-24" />
          </div>
        ))}
      </div>
      <div className="card space-y-3">
        <Bone className="h-5 w-48" />
        <Bone className="h-2 w-full" />
      </div>
      {[0, 1].map((i) => (
        <div key={i} className="card space-y-2">
          <Bone className="h-4 w-1/2" />
          <Bone className="h-4 w-full" />
          {[0, 1, 2, 3].map((j) => (
            <Bone key={j} className="h-8 w-full" />
          ))}
        </div>
      ))}
    </Status>
  );
}

/** The series catalogue or one series: header, then a grid of series/test cards. */
export function CatalogueSkeleton({ label }: { label: string }) {
  return (
    <Status label={label} className="space-y-6">
      <div className="space-y-3">
        <Bone className="h-4 w-32" />
        <Bone className="h-9 w-2/3" />
        <Bone className="h-4 w-1/2" />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="card space-y-3">
            <Bone className="h-6 w-8" />
            <Bone className="h-5 w-3/4" />
            <Bone className="h-4 w-full" />
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map((j) => (
                <Bone key={j} className="h-12" />
              ))}
            </div>
            <Bone className="h-9 w-full" />
          </div>
        ))}
      </div>
    </Status>
  );
}
