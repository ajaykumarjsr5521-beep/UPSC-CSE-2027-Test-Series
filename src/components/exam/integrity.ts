/**
 * Browser-side exam integrity DETERRENTS. These raise the effort required to copy content
 * and detect leaving the exam page; they cannot prevent screenshots, external cameras or
 * screen recording, and the server — not this code — is the security boundary for answer keys.
 */
import { isFullscreen, onFullscreenChange } from "./fullscreen";

export type IntegrityEventType =
  | "VISIBILITY_HIDDEN"
  | "WINDOW_BLUR"
  | "COPY_BLOCKED"
  | "CONTEXT_MENU_BLOCKED"
  | "PRINT_BLOCKED"
  | "SCREENSHOT_KEY"
  | "FULLSCREEN_EXIT";

export const VIOLATIONS: IntegrityEventType[] = ["VISIBILITY_HIDDEN", "WINDOW_BLUR"];

export type IntegrityOptions = {
  /** Called once for the first hidden-page / window-switch event. */
  onViolation: (type: IntegrityEventType) => void;
  /** Called for every deterrent event (throttled per type). */
  onEvent: (type: IntegrityEventType) => void;
  /** Ignore blur for this long after mount (e.g. browser permission prompts at load). */
  blurGraceMs?: number;
  /** Ignore blur for this long after entering or leaving fullscreen (some browsers blur briefly). */
  fullscreenBlurGraceMs?: number;
  throttleMs?: number;
  now?: () => number;
};

export function attachIntegrityGuards(win: Window, doc: Document, opts: IntegrityOptions) {
  const now = opts.now ?? (() => Date.now());
  const mountedAt = now();
  const last = new Map<IntegrityEventType, number>();
  let violated = false;
  let lastFullscreenChange = -Infinity;
  const throttleMs = opts.throttleMs ?? 3000;

  const emit = (type: IntegrityEventType) => {
    const t = now();
    if ((last.get(type) ?? -Infinity) + throttleMs > t) return;
    last.set(type, t);
    opts.onEvent(type);
  };
  const violate = (type: IntegrityEventType) => {
    if (violated) return;
    violated = true;
    opts.onViolation(type);
  };

  const onVisibility = () => {
    if (doc.visibilityState === "hidden") violate("VISIBILITY_HIDDEN");
  };
  const onBlur = () => {
    if (now() - mountedAt < (opts.blurGraceMs ?? 1500)) return;
    if (now() - lastFullscreenChange < (opts.fullscreenBlurGraceMs ?? 1000)) return;
    // A blur while the document is still visible means focus moved to another window/app.
    violate("WINDOW_BLUR");
  };
  const block = (type: IntegrityEventType) => (e: Event) => {
    e.preventDefault();
    emit(type);
  };
  const onCopy = block("COPY_BLOCKED");
  const onContext = block("CONTEXT_MENU_BLOCKED");
  const onSelectStart = (e: Event) => {
    const el = e.target as HTMLElement | null;
    if (el && typeof el.closest === "function" && el.closest("input,textarea")) return;
    e.preventDefault();
  };
  const onDragStart = (e: Event) => e.preventDefault();
  const onKeyDown = (e: KeyboardEvent) => {
    const k = e.key?.toLowerCase();
    const mod = e.ctrlKey || e.metaKey;
    if (k === "printscreen") {
      emit("SCREENSHOT_KEY");
      // Best effort: overwrite the clipboard; does not stop OS-level capture.
      win.navigator.clipboard?.writeText?.("").catch(() => undefined);
      return;
    }
    if (mod && ["c", "x", "a", "s", "u"].includes(k)) {
      e.preventDefault();
      emit("COPY_BLOCKED");
    }
    if (mod && k === "p") {
      e.preventDefault();
      emit("PRINT_BLOCKED");
    }
    if (mod && e.shiftKey && ["s", "3", "4", "5"].includes(k)) emit("SCREENSHOT_KEY");
  };
  const onBeforePrint = () => emit("PRINT_BLOCKED");
  const onFullscreen = () => {
    lastFullscreenChange = now();
    if (!isFullscreen(doc)) emit("FULLSCREEN_EXIT");
  };

  doc.addEventListener("visibilitychange", onVisibility);
  win.addEventListener("blur", onBlur);
  doc.addEventListener("copy", onCopy);
  doc.addEventListener("cut", onCopy);
  doc.addEventListener("contextmenu", onContext);
  doc.addEventListener("selectstart", onSelectStart);
  doc.addEventListener("dragstart", onDragStart);
  doc.addEventListener("keydown", onKeyDown, true);
  win.addEventListener("beforeprint", onBeforePrint);
  const offFullscreen = onFullscreenChange(doc, onFullscreen);

  return () => {
    doc.removeEventListener("visibilitychange", onVisibility);
    win.removeEventListener("blur", onBlur);
    doc.removeEventListener("copy", onCopy);
    doc.removeEventListener("cut", onCopy);
    doc.removeEventListener("contextmenu", onContext);
    doc.removeEventListener("selectstart", onSelectStart);
    doc.removeEventListener("dragstart", onDragStart);
    doc.removeEventListener("keydown", onKeyDown, true);
    win.removeEventListener("beforeprint", onBeforePrint);
    offFullscreen();
  };
}
