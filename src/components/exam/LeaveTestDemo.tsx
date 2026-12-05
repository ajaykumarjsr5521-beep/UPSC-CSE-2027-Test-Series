/**
 * Looping, GIF-like demo of what ends a TIMED attempt (SPEC-001 FR-7): switching away and minimising.
 * Pure CSS (keyframes in globals.css), so it renders on the server and needs no image asset.
 * Reduced-motion users see the end state; a CSS-only toggle pauses it (WCAG 2.2.2).
 */
function ExamScreen() {
  return (
    <div className="absolute inset-0 flex flex-col bg-white">
      <div className="flex items-center justify-between bg-brand-700 px-2 py-1 text-[9px] font-medium text-white">
        <span>Q 12 / 100</span>
        <span className="font-mono">01:42:10</span>
      </div>
      <div className="space-y-1.5 p-2">
        <div className="h-1.5 w-11/12 rounded bg-slate-300" />
        <div className="h-1.5 w-3/4 rounded bg-slate-300" />
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-1.5 pt-0.5">
            <span
              className={`h-2 w-2 rounded-full border ${i === 1 ? "border-brand-700 bg-brand-700" : "border-slate-400"}`}
            />
            <span className="h-1.5 w-1/2 rounded bg-slate-200" />
          </div>
        ))}
      </div>
      <span className="mt-auto pb-1 text-center text-[8px] text-slate-400">Full screen</span>
    </div>
  );
}

function Ended() {
  return (
    <div className="ltd-ended absolute inset-0 flex flex-col items-center justify-center bg-red-600/95 p-2 text-center text-white">
      <span className="text-lg leading-none font-bold">✕</span>
      <span className="mt-1 text-[11px] font-semibold">Test ended</span>
      <span className="text-[9px]">Submitted automatically</span>
    </div>
  );
}

function Key({ children }: { children: React.ReactNode }) {
  return (
    <span className="ltd-key absolute bottom-3 left-1/2 rounded-md border border-slate-400 border-b-4 bg-white px-2 py-0.5 font-mono text-[10px] whitespace-nowrap text-slate-800 shadow">
      {children}
    </span>
  );
}

export function LeaveTestDemo() {
  return (
    <figure
      className="ltd my-4 rounded-lg border border-slate-200 bg-slate-50 p-3"
      aria-label="Animation: in a timed test, pressing Alt+Tab to switch to another tab or window, or minimising the browser, ends the test and submits it automatically."
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3" aria-hidden="true">
        <div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-md border-4 border-slate-800 bg-slate-800">
            <ExamScreen />
            <div className="ltd-other absolute inset-0 flex flex-col bg-amber-50 p-2">
              <span className="text-[9px] font-medium text-amber-900">Another tab / app</span>
              <div className="mt-1.5 h-1.5 w-2/3 rounded bg-amber-200" />
              <div className="mt-1 h-1.5 w-1/2 rounded bg-amber-200" />
            </div>
            <Key>Alt + Tab</Key>
            <Ended />
          </div>
          <p className="mt-2 text-xs font-semibold text-slate-800">Switching tab, window or app</p>
          <p className="hidden text-xs text-slate-600 sm:block">
            Alt+Tab, clicking another window, or opening a notification.
          </p>
        </div>
        <div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-md border-4 border-slate-800 bg-sky-900">
            <div className="absolute inset-x-0 bottom-0 h-2.5 bg-slate-900/80" />
            <div className="ltd-min absolute inset-0">
              <ExamScreen />
            </div>
            <Key>Win + D</Key>
            <Ended />
          </div>
          <p className="mt-2 text-xs font-semibold text-slate-800">Minimising the browser</p>
          <p className="hidden text-xs text-slate-600 sm:block">
            The minimise button, Win+D, ⌘+M, or going to the home screen.
          </p>
        </div>
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <span>
          In a <b>timed</b> test, either of these ends your attempt at once. Answers saved so far are submitted.
        </span>
        <label className="inline-flex cursor-pointer items-center gap-1.5">
          <input type="checkbox" className="ltd-pause" /> Pause animation
        </label>
      </figcaption>
    </figure>
  );
}
