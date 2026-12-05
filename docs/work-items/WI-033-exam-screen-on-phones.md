# WI-033: Make the exam screen work on phones, with keyboard shortcuts on desktop

- Status: Done
- Type: Feature
- Priority: P1
- Specs: SPEC-001
- ADRs: —
- Created: 2026-12-05
- PR: —

## Problem / value

From the maintainer's UI review: on phones the question grid sat below the question, so jumping to Q73 of a 100-question mock meant scrolling past everything; Previous / Next scrolled out of reach; and "Clear response" sat between Previous and Mark for review, where it was easy to hit by mistake. Desktop users had no keyboard shortcuts.

## Scope

**In:**
- Phones: a one-row header (title, save dot, timer, Submit); a pinned bottom bar (← · Questions n/N · Next →); the question grid in a bottom sheet that closes on a pick, Close, backdrop tap or Escape.
- All sizes: Mark for review and a quieter Clear response sit on the left, Previous / Save & next on the right (desktop) or in the bottom bar (phones). The legend now counts "Not answered".
- Desktop shortcuts: A–D or 1–4 choose, ← → or P / N move, M marks. Ignored with Ctrl, ⌘ or Alt (so the integrity guard and OS shortcuts are untouched), off while a dialog, the sheet or the fullscreen prompt is open, and arrows keep their native job on a focused option radio.

**Out (non-goals):** timer, autosave, scoring and integrity behaviour (unchanged, SPEC-001); the React-Compiler refactor (WI-015).

## Acceptance criteria

- [x] On a 390 px screen the question, the bottom bar and the sheet are usable without sideways scrolling; the sheet jumps to a question and closes.
- [x] Shortcuts choose, move and mark on the real page; modifier combos and a focused radio's arrows are left alone (`exam-shortcuts.test.tsx`).
- [x] Existing integrity and attempt tests still pass.

## Tasks

- [x] `shortcuts.ts`, `QuestionPalette.tsx`, `ExamClient.tsx` layout, `tests/unit/exam-shortcuts.test.tsx`.

## Definition of Ready

- [x] Problem and value stated · [x] scope and non-goals · [x] small (INVEST) · [x] spec linked or not needed · [x] risks (security/money/data/privacy) noted · [x] open questions resolved

## Notes / risks / links

- UI only. Answers still go through the same `update` / `go` paths, so autosave and per-question time tracking are unchanged.
- Headless browsers have no page focus, so automated key presses must be dispatched as DOM events (noted in lessons).
