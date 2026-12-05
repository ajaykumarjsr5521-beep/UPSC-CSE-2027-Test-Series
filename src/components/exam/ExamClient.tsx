"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { attachIntegrityGuards, type IntegrityEventType } from "./integrity";
import { enterFullscreen, exitFullscreen, fullscreenSupported, isFullscreen, onFullscreenChange } from "./fullscreen";
import { QuestionPalette } from "./QuestionPalette";
import { examShortcut } from "./shortcuts";

export type ExamQuestion = {
  id: string;
  index: number;
  subjectName: string;
  topicName: string;
  stem: string;
  sectionTitle: string | null;
  choices: { id: string; label: string; text: string }[];
};

export type ExamState = {
  id: string;
  status: "IN_PROGRESS" | "SUBMITTED";
  mode: "PRACTICE" | "TIMED";
  title: string;
  durationMinutes: number;
  marksPerCorrect: number;
  negativeMarks: number;
  tabSwitchPolicy: "TERMINATE" | "LOG_ONLY";
  serverNow: string;
  deadlineAt: string | null;
  questions: ExamQuestion[];
  answers: { questionId: string; selectedChoiceId: string | null; markedForReview: boolean; timeSpentSec: number }[];
};

type AnswerState = {
  selectedChoiceId: string | null;
  markedForReview: boolean;
  timeSpentSec: number;
  visited: boolean;
};
type SaveStatus = "saved" | "saving" | "error";

const AUTOSAVE_MS = 5000;

const subscribeFullscreen = (cb: () => void) => onFullscreenChange(document, cb);
const noSubscribe = () => () => undefined;

function fmtClock(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return `${h ? `${h}:` : ""}${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

export default function ExamClient({ initial }: { initial: ExamState }) {
  const router = useRouter();
  const qs = initial.questions;
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AnswerState>>(() => {
    const map: Record<string, AnswerState> = {};
    for (const q of qs) map[q.id] = { selectedChoiceId: null, markedForReview: false, timeSpentSec: 0, visited: false };
    for (const a of initial.answers)
      map[a.questionId] = {
        selectedChoiceId: a.selectedChoiceId,
        markedForReview: a.markedForReview,
        timeSpentSec: a.timeSpentSec,
        visited: true,
      };
    if (qs[0]) map[qs[0].id] = { ...map[qs[0].id], visited: true };
    return map;
  });
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("saved");
  const [phase, setPhase] = useState<"active" | "submitting" | "terminated" | "done">("active");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [remaining, setRemaining] = useState<number | null>(null);
  // Fullscreen gate (SPEC-001 FR-11). Both snapshots are false on the server, so the gate appears after hydration.
  const fsSupported = useSyncExternalStore(
    noSubscribe,
    () => fullscreenSupported(document),
    () => false,
  );
  const inFullscreen = useSyncExternalStore(
    subscribeFullscreen,
    () => isFullscreen(document),
    () => false,
  );
  const [fsFailed, setFsFailed] = useState(false);
  const [fsEnteredOnce, setFsEnteredOnce] = useState(false);

  // The ref is the source of truth (includes per-question time); state mirrors it for rendering.
  const answersRef = useRef(answers);
  const dirty = useRef(new Set<string>());
  const currentRef = useRef(0);
  currentRef.current = current;
  const lastTick = useRef(Date.now());
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const clockOffset = useMemo(() => new Date(initial.serverNow).getTime() - Date.now(), [initial.serverNow]);
  const deadline = initial.deadlineAt ? new Date(initial.deadlineAt).getTime() : null;
  const enforce = initial.mode === "TIMED" && initial.tabSwitchPolicy === "TERMINATE";

  /** Accumulate active time on the current question. */
  const tickTime = useCallback(() => {
    const q = qs[currentRef.current];
    const now = Date.now();
    const delta = Math.round((now - lastTick.current) / 1000);
    if (q && delta > 0) {
      lastTick.current += delta * 1000;
      const a = answersRef.current[q.id];
      answersRef.current = { ...answersRef.current, [q.id]: { ...a, timeSpentSec: a.timeSpentSec + delta } };
      dirty.current.add(q.id);
    }
  }, [qs]);

  const pendingPayload = useCallback(() => {
    tickTime();
    const ids = [...dirty.current];
    return ids.map((id) => {
      const a = answersRef.current[id];
      return {
        questionId: id,
        selectedChoiceId: a.selectedChoiceId,
        markedForReview: a.markedForReview,
        timeSpentSec: a.timeSpentSec,
      };
    });
  }, [tickTime]);

  const goToResult = useCallback(() => {
    setPhase((p) => (p === "terminated" ? p : "done"));
    exitFullscreen(document);
    router.replace(`/results/${initial.id}`);
  }, [router, initial.id]);

  const flush = useCallback(async () => {
    if (phaseRef.current !== "active") return;
    const payload = pendingPayload();
    if (!payload.length) return;
    payload.forEach((p) => dirty.current.delete(p.questionId));
    setSaveStatus("saving");
    try {
      const res = await fetch(`/api/attempts/${initial.id}/answers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: payload }),
        keepalive: true,
      });
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as { status: string };
      setSaveStatus("saved");
      if (data.status === "SUBMITTED") goToResult();
    } catch {
      payload.forEach((p) => dirty.current.add(p.questionId));
      setSaveStatus("error");
    }
  }, [initial.id, pendingPayload, goToResult]);

  const submit = useCallback(
    async (why: "user" | "time") => {
      if (phaseRef.current !== "active") return;
      setPhase("submitting");
      setConfirmOpen(false);
      const payload = pendingPayload();
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const res = await fetch(`/api/attempts/${initial.id}/submit`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ answers: payload }),
            keepalive: true,
          });
          if (res.ok) {
            dirty.current.clear();
            goToResult();
            return;
          }
        } catch {
          /* retry */
        }
        await new Promise((r) => setTimeout(r, 1000 * (attempt + 1)));
      }
      setPhase("active");
      setNotice(
        why === "time"
          ? "Time is up. We could not reach the server — your saved answers will be submitted automatically."
          : "Submission failed. Check your connection and try again.",
      );
    },
    [initial.id, pendingPayload, goToResult],
  );

  const sendEvent = useCallback(
    (type: IntegrityEventType, terminating: boolean) => {
      const body = JSON.stringify({
        type,
        meta: { questionIndex: currentRef.current },
        answers: terminating ? pendingPayload() : undefined,
      });
      // keepalive lets the request finish even if the page is being hidden or unloaded.
      return fetch(`/api/attempts/${initial.id}/events`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
      })
        .then((r) => (r.ok ? (r.json() as Promise<{ status: string; terminated: boolean }>) : null))
        .catch(() => null);
    },
    [initial.id, pendingPayload],
  );

  // Integrity guards
  useEffect(() => {
    if (initial.status !== "IN_PROGRESS") return;
    const cleanup = attachIntegrityGuards(window, document, {
      onEvent: (t) => {
        void sendEvent(t, false);
        if (t === "COPY_BLOCKED" || t === "CONTEXT_MENU_BLOCKED")
          setNotice("Copying question content is disabled during the exam.");
        if (t === "PRINT_BLOCKED") setNotice("Printing is disabled during the exam.");
        if (t === "SCREENSHOT_KEY") setNotice("Screenshots are not permitted. This event has been recorded.");
      },
      onViolation: (t) => {
        if (!enforce) {
          void sendEvent(t, false);
          setNotice("You left the exam page. In timed mode this would end your attempt.");
          return;
        }
        if (phaseRef.current !== "active") return;
        setPhase("terminated");
        exitFullscreen(document);
        dirty.current.clear();
        void sendEvent(t, true).then(() => {
          setTimeout(() => router.replace(`/results/${initial.id}`), 4000);
        });
      },
    });
    return cleanup;
  }, [enforce, initial.id, initial.status, router, sendEvent]);

  // Timer
  useEffect(() => {
    if (!deadline) return;
    const t = setInterval(() => {
      const left = deadline - (Date.now() + clockOffset);
      setRemaining(left);
      if (left <= 0) void submit("time");
    }, 500);
    return () => clearInterval(t);
  }, [deadline, clockOffset, submit]);

  // Autosave
  useEffect(() => {
    const t = setInterval(() => void flush(), AUTOSAVE_MS);
    const onUnload = () => void flush();
    window.addEventListener("pagehide", onUnload);
    return () => {
      clearInterval(t);
      window.removeEventListener("pagehide", onUnload);
    };
  }, [flush]);

  const requestFullscreen = async () => {
    const ok = await enterFullscreen(document.documentElement);
    if (ok) setFsEnteredOnce(true);
    else {
      setFsFailed(true);
      setNotice("Your browser did not allow full screen, so the test continues in this window.");
    }
  };
  const fsGate = initial.status === "IN_PROGRESS" && phase === "active" && fsSupported && !inFullscreen && !fsFailed;

  const update = (qid: string, patch: Partial<AnswerState>) => {
    tickTime();
    const next = { ...answersRef.current, [qid]: { ...answersRef.current[qid], ...patch } };
    answersRef.current = next;
    setAnswers(next);
    dirty.current.add(qid);
  };

  const go = (i: number) => {
    if (i < 0 || i >= qs.length) return;
    tickTime();
    answersRef.current = { ...answersRef.current, [qs[i].id]: { ...answersRef.current[qs[i].id], visited: true } };
    setAnswers(answersRef.current);
    setCurrent(i);
    void flush();
  };

  const counts = useMemo(() => {
    let answered = 0;
    let marked = 0;
    let visited = 0;
    let notAnswered = 0;
    for (const q of qs) {
      const a = answers[q.id];
      if (a.selectedChoiceId) answered++;
      if (a.markedForReview) marked++;
      if (a.visited) visited++;
      if (a.visited && !a.selectedChoiceId && !a.markedForReview) notAnswered++;
    }
    return { answered, marked, notAnswered, unanswered: qs.length - answered, notVisited: qs.length - visited };
  }, [answers, qs]);

  const toggleMark = () => {
    const qid = qs[current].id;
    const wasMarked = answersRef.current[qid].markedForReview;
    update(qid, { markedForReview: !wasMarked });
    if (!wasMarked) go(current + 1);
  };

  // Desktop keyboard shortcuts (WI-033). Off while a dialog, the sheet or the fullscreen prompt is open.
  const shortcutsOn = phase === "active" && !confirmOpen && !paletteOpen && !fsGate;
  useEffect(() => {
    if (!shortcutsOn) return;
    const onKey = (e: KeyboardEvent) => {
      const q = qs[current];
      const sc = examShortcut(e, q.choices.length);
      if (!sc) return;
      e.preventDefault();
      if (sc.type === "choose") update(q.id, { selectedChoiceId: q.choices[sc.index].id });
      else if (sc.type === "next") go(current + 1);
      else if (sc.type === "prev") go(current - 1);
      else toggleMark();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    if (!paletteOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPaletteOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paletteOpen]);

  if (phase === "terminated") {
    return (
      <div className="mx-auto max-w-xl p-8" role="alert">
        <h1 className="text-2xl font-bold text-red-700">Attempt ended</h1>
        <p className="mt-3 text-slate-700">
          You left the exam page (switched tab, window or app). As explained in the exam integrity policy, your attempt
          has been terminated and your saved answers were submitted automatically. This event has been recorded.
        </p>
        <button className="btn-primary mt-6" onClick={() => router.replace(`/results/${initial.id}`)}>
          View result
        </button>
      </div>
    );
  }

  const q = qs[current];
  const a = answers[q.id];
  const low = remaining !== null && remaining < 5 * 60 * 1000;

  return (
    <div className="flex min-h-screen flex-col">
      <div className="exam-print-notice p-8 text-center">Printing exam content is not permitted.</div>
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2">
          <div className="min-w-0">
            <p className="hidden text-xs font-medium text-brand-700 sm:block">
              Arjuna Test Series · {initial.mode === "TIMED" ? "Timed exam" : "Practice mode"}
            </p>
            <h1 className="truncate text-sm font-semibold sm:text-base">{initial.title}</h1>
          </div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <span
              className={`h-2 w-2 rounded-full sm:hidden ${saveStatus === "error" ? "bg-amber-500" : saveStatus === "saving" ? "bg-slate-400" : "bg-emerald-500"}`}
              aria-hidden="true"
            />
            <span className="sr-only text-xs text-slate-500 sm:not-sr-only" aria-live="polite">
              {saveStatus === "saving"
                ? "Saving…"
                : saveStatus === "error"
                  ? "Offline — will retry"
                  : "All answers saved"}
            </span>
            {deadline && (
              <div
                className={`rounded-md px-2 py-1 font-mono text-base font-bold sm:px-3 sm:text-lg ${low ? "bg-red-100 text-red-700" : "bg-slate-100"}`}
                role="timer"
                aria-label="Time remaining"
              >
                {remaining === null ? "--:--" : fmtClock(remaining)}
              </div>
            )}
            <button className="btn-primary px-3" onClick={() => setConfirmOpen(true)} disabled={phase !== "active"}>
              {phase === "submitting" ? (
                "Submitting…"
              ) : (
                <>
                  <span className="sm:hidden">Submit</span>
                  <span className="hidden sm:inline">Submit test</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {notice && (
        <div className="bg-amber-50 px-4 py-2 text-center text-sm text-amber-900" role="status">
          {notice}{" "}
          <button className="link ml-2" onClick={() => setNotice(null)}>
            Dismiss
          </button>
        </div>
      )}

      <div className="mx-auto grid w-full max-w-7xl flex-1 gap-6 px-4 pt-4 pb-28 sm:pt-6 lg:grid-cols-[1fr_300px] lg:pb-6">
        <section aria-labelledby="qhead" className="exam-protected card self-start" onCopy={(e) => e.preventDefault()}>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span id="qhead" className="text-sm font-semibold text-slate-800">
              Question {current + 1} of {qs.length}
            </span>
            <span>
              {q.sectionTitle ? `${q.sectionTitle} · ` : ""}
              {q.topicName} · +{initial.marksPerCorrect} / −{initial.negativeMarks}
            </span>
          </div>
          <p className="whitespace-pre-line text-base leading-relaxed text-slate-900">{q.stem}</p>
          <fieldset className="mt-5 space-y-2">
            <legend className="sr-only">Answer choices for question {current + 1}</legend>
            {q.choices.map((c) => {
              const checked = a.selectedChoiceId === c.id;
              return (
                <label
                  key={c.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-md border p-3 ${checked ? "border-brand-600 bg-brand-50" : "border-slate-200 hover:bg-slate-50"}`}
                >
                  <input
                    type="radio"
                    name={`q-${q.id}`}
                    className="mt-1 h-4 w-4"
                    checked={checked}
                    onChange={() => update(q.id, { selectedChoiceId: c.id })}
                    disabled={phase !== "active"}
                  />
                  <span>
                    <span className="font-semibold">({c.label})</span> {c.text}
                  </span>
                </label>
              );
            })}
          </fieldset>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <button className="btn-secondary" onClick={toggleMark} aria-pressed={a.markedForReview}>
              {a.markedForReview ? "Unmark review" : "Mark for review & next"}
            </button>
            <button
              className="btn-ghost text-slate-600"
              onClick={() => update(q.id, { selectedChoiceId: null })}
              disabled={!a.selectedChoiceId}
            >
              Clear response
            </button>
            <div className="ml-auto hidden gap-2 lg:flex">
              <button className="btn-secondary" onClick={() => go(current - 1)} disabled={current === 0}>
                ← Previous
              </button>
              <button className="btn-primary" onClick={() => go(current + 1)} disabled={current === qs.length - 1}>
                Save &amp; next →
              </button>
            </div>
          </div>
          <p className="mt-4 hidden text-xs text-slate-500 lg:block">
            Shortcuts: <kbd>A</kbd>–<kbd>D</kbd> choose · <kbd>←</kbd> <kbd>→</kbd> move · <kbd>M</kbd> mark for review
          </p>
        </section>

        <aside aria-label="Question navigation" className="card hidden h-fit lg:block">
          <p className="mb-2 text-sm font-semibold">Questions</p>
          <QuestionPalette ids={qs.map((qq) => qq.id)} answers={answers} current={current} counts={counts} onGo={go} />
          {enforce && (
            <p className="mt-4 rounded bg-red-50 p-2 text-xs text-red-800">
              Leaving this page or window ends the test immediately.
            </p>
          )}
        </aside>
      </div>

      <nav
        aria-label="Question navigation"
        className="fixed inset-x-0 bottom-0 z-10 border-t border-slate-200 bg-white px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] lg:hidden"
      >
        <div className="mx-auto flex max-w-xl items-center gap-2">
          <button
            className="btn-secondary px-3 py-3"
            onClick={() => go(current - 1)}
            disabled={current === 0}
            aria-label="Previous question"
          >
            ←
          </button>
          <button
            className="btn-secondary flex-1 py-3"
            onClick={() => setPaletteOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={paletteOpen}
          >
            Questions {current + 1}/{qs.length} ▴
          </button>
          <button
            className="btn-primary px-4 py-3"
            onClick={() => go(current + 1)}
            disabled={current === qs.length - 1}
          >
            Next →
          </button>
        </div>
      </nav>

      {paletteOpen && (
        <div className="fixed inset-0 z-20 lg:hidden" role="dialog" aria-modal="true" aria-labelledby="palette-title">
          <button
            className="absolute inset-0 h-full w-full bg-slate-900/40"
            aria-label="Close question list"
            tabIndex={-1}
            onClick={() => setPaletteOpen(false)}
          />
          <div className="absolute inset-x-0 bottom-0 max-h-[75vh] overflow-y-auto rounded-t-2xl bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <h2 id="palette-title" className="text-base font-semibold">
                Questions · {counts.answered} of {qs.length} answered
              </h2>
              <button className="btn-ghost px-3" onClick={() => setPaletteOpen(false)} autoFocus>
                Close
              </button>
            </div>
            <QuestionPalette
              ids={qs.map((qq) => qq.id)}
              answers={answers}
              current={current}
              counts={counts}
              columns="grid-cols-7 sm:grid-cols-10"
              onGo={(i) => {
                go(i);
                setPaletteOpen(false);
              }}
            />
            {enforce && (
              <p className="mt-4 rounded bg-red-50 p-2 text-xs text-red-800">
                Leaving this page or minimising ends the test immediately.
              </p>
            )}
          </div>
        </div>
      )}

      {fsGate && (
        <div
          className="fixed inset-0 z-30 flex items-center justify-center bg-slate-50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="fs-title"
        >
          <div className="card w-full max-w-md text-center">
            <h2 id="fs-title" className="text-lg font-semibold">
              {fsEnteredOnce ? "You left full screen" : "This test runs in full screen"}
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              {fsEnteredOnce
                ? "Questions are hidden until you return to full screen. Your answers are saved and the timer is still running."
                : "The test fills your whole screen so you can focus. Questions appear once you enter full screen."}
            </p>
            {!fsEnteredOnce && (
              <p className="mt-3 text-sm font-medium text-emerald-800">Take a deep breath and relax. All the best!</p>
            )}
            {enforce && (
              <p className="mt-3 rounded bg-red-50 p-2 text-xs text-red-800">
                Switching to another tab, window or app, or minimising the browser, ends the test immediately.
              </p>
            )}
            {deadline && remaining !== null && (
              <p className="mt-3 font-mono text-sm text-slate-700">Time remaining {fmtClock(remaining)}</p>
            )}
            <button className="btn-primary mt-5" onClick={() => void requestFullscreen()} autoFocus>
              {fsEnteredOnce ? "Return to full screen" : "Enter full screen and start"}
            </button>
          </div>
        </div>
      )}

      {confirmOpen && (
        <div
          className="fixed inset-0 z-20 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-title"
        >
          <div className="card w-full max-w-md">
            <h2 id="confirm-title" className="text-lg font-semibold">
              Submit test?
            </h2>
            <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
              <dt>Answered</dt>
              <dd className="font-semibold">{counts.answered}</dd>
              <dt>Unanswered</dt>
              <dd className="font-semibold">{counts.unanswered}</dd>
              <dt>Marked for review</dt>
              <dd className="font-semibold">{counts.marked}</dd>
            </dl>
            <p className="mt-3 text-sm text-slate-600">You cannot change answers after submitting.</p>
            <div className="mt-5 flex justify-end gap-2">
              <button className="btn-secondary" onClick={() => setConfirmOpen(false)} autoFocus>
                Keep working
              </button>
              <button className="btn-primary" onClick={() => void submit("user")}>
                Yes, submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
