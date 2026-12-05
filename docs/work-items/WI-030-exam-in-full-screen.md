# WI-030: Run the exam in full screen

- Status: Done
- Type: Feature
- Priority: P1
- Specs: SPEC-001
- ADRs: ADR-0010
- Created: 2026-12-05
- PR: —

## Problem / value

The maintainer wants the test to fill the whole screen once it starts, so students are not tempted to jump between tabs. Tab and window switches already end a TIMED attempt (FR-7); full screen removes the visible tab bar and makes the rule obvious.

## Scope

**In:** a full-screen prompt that hides the questions until the student enters full screen and reappears if they leave it; `webkit` fallbacks; blur grace around fullscreen changes so entering or leaving can't cause a false termination; leaving full screen when the attempt ends; one line in the integrity policy; on the test page, a looping CSS animation (GIF-like, pausable, static under reduced motion) showing that switching tab/app or minimising ends a timed attempt, a calm-down / all-the-best note, and consent wording that names full screen and minimising.

**Out (non-goals):** terminating on fullscreen exit (stays log-only per FR-8 — Esc is too easy to press by accident); blocking OS shortcuts such as Alt+Tab, which browsers do not allow; any proctoring (ADR-0010).

## Acceptance criteria

- [x] SPEC-001 FR-11, AC-10.

## Tasks

- [x] `src/components/exam/fullscreen.ts`, gate in `ExamClient.tsx`, blur grace in `integrity.ts`, unit tests, policy text, spec revision.
- [x] `src/components/exam/LeaveTestDemo.tsx` + keyframes in `globals.css`, calm note and consent text on `tests/[testId]/page.tsx`.

## Definition of Ready

- [x] Problem and value stated · [x] scope and non-goals · [x] small (INVEST) · [x] spec linked or not needed · [x] risks (security/money/data/privacy) noted · [x] open questions resolved

## Notes / risks / links

- Privacy: no new data; `FULLSCREEN_EXIT` was already a logged event type.
- Browsers without page fullscreen (iPhone Safari) or that refuse it continue in the window, with a notice.
