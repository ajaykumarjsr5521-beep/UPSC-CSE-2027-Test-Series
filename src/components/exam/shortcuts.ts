/**
 * Keyboard shortcuts for the exam screen (WI-033): A–D or 1–4 choose an option, ← → (or P / N) move,
 * M toggles mark for review. Arrows are skipped while an option radio has focus. Keys with Ctrl, ⌘ or Alt are left alone, so the integrity guard's
 * copy/print blocking and OS shortcuts are unaffected.
 */
export type ExamShortcut = { type: "choose"; index: number } | { type: "prev" } | { type: "next" } | { type: "mark" };

export function examShortcut(
  e: Pick<KeyboardEvent, "key" | "ctrlKey" | "metaKey" | "altKey" | "target">,
  choiceCount: number,
): ExamShortcut | null {
  if (e.ctrlKey || e.metaKey || e.altKey) return null;
  const t = e.target as HTMLElement | null;
  if (t && typeof t.closest === "function" && t.closest("input[type=text],textarea,select,[contenteditable=true]")) {
    return null;
  }
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  const letter = "abcdefgh".indexOf(k);
  if (letter >= 0 && letter < choiceCount) return { type: "choose", index: letter };
  const digit = "12345678".indexOf(k);
  if (digit >= 0 && digit < choiceCount) return { type: "choose", index: digit };
  // On a focused radio, arrows keep their native job (moving between options) for keyboard and screen-reader users.
  const onRadio = Boolean(t && typeof t.closest === "function" && t.closest("input[type=radio]"));
  if ((k === "ArrowRight" && !onRadio) || k === "n") return { type: "next" };
  if ((k === "ArrowLeft" && !onRadio) || k === "p") return { type: "prev" };
  if (k === "m") return { type: "mark" };
  return null;
}
