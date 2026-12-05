# SPEC-001: Exam attempts

- Status: Implemented
- Owner: Maintainers
- Work items: WI-000, WI-030, WI-033
- ADRs: ADR-0005, ADR-0009, ADR-0010
- Last updated: 2026-12-05

## Summary

A student starts a test in TIMED or PRACTICE mode, answers questions with autosave, and submits, or the system submits for them on time-up or (TIMED only) on leaving the page. The server owns access, the deadline, answer validation and finalisation, so a modified client cannot see keys or extend time.

## Users and scenarios

- As a student, I want my answers saved continuously, so that a refresh or a flaky network doesn't lose work.
- As a student in a ranked mock, I want everyone held to the same rules, so that rankings are fair.
- As an operator, I want expired attempts finalised automatically, so that results and leaderboards are complete.

## Scope

**In scope:** access checks, consent, start, exam state API, autosave, integrity events and termination, manual submit, time-up finalisation, result release.

**Out of scope:** scoring rules and rankings (SPEC-002), test authoring and publishing, descriptive (Mains) questions.

## Functional requirements

- FR-1: Starting an attempt MUST require a signed-in user with a verified email, a published test inside its live window, and either a free test or an active enrollment.
- FR-2: Starting MUST require explicit integrity-policy consent (`consent: true`).
- FR-3: An attempt MUST be bound to the test's current `TestVersion`, and its deadline MUST be computed on the server.
- FR-4: The exam state API MUST NOT include answer keys or explanations; only the owner may read it, and other users get `404`.
- FR-5: Autosave MUST be idempotent and MUST reject questions or choices outside the attempt's version. Saves after the deadline plus 15 s of grace MUST be rejected.
- FR-6: Submission MUST be idempotent: concurrent submits score exactly once, and later autosaves are ignored.
- FR-7: In TIMED mode with `TabSwitchPolicy.TERMINATE`, `VISIBILITY_HIDDEN` or `WINDOW_BLUR` MUST finalise the attempt with reason `TAB_SWITCH`, keeping answers saved so far (including those sent with the event).
- FR-8: Other integrity events (copy, context menu, print, screenshot key, fullscreen exit) MUST only be logged. PRACTICE attempts and `LOG_ONLY` tests MUST never terminate.
- FR-9: The `finalize-attempts` job MUST auto-submit expired TIMED attempts with reason `TIME_UP`.
- FR-10: Results, keys and explanations MUST be released only after submission, to the owner or staff with `content.edit` or `support.manage`.
- FR-11: While an attempt is in progress and the browser supports the Fullscreen API, the exam client MUST hide the questions behind a full-screen prompt until the student enters full screen, and MUST show the prompt again whenever they leave it. Leaving full screen is logged (`FULLSCREEN_EXIT`, FR-8) and does not terminate; the timer keeps running. If the browser lacks or refuses fullscreen, the exam MUST continue in the window. Blur within 1 s of a fullscreen change MUST NOT count as `WINDOW_BLUR`. The client MUST leave full screen when the attempt ends.

## Acceptance criteria

| ID | Given | When | Then | Test |
| --- | --- | --- | --- | --- |
| AC-1 | a paid test and a student without enrollment | they start it | access is denied; a free test starts fine | `attempts.test.ts: "paid tests require an active enrollment; free tests do not"` |
| AC-2 | a signed-out user, an unverified user, or an unpublished or future test | an attempt is started | it is refused | `attempts.test.ts: "blocks signed-out, unverified users, unpublished and scheduled-future tests"` |
| AC-3 | a student who has not consented | they start an attempt | it is refused | `attempts.test.ts: "requires explicit integrity consent"` |
| AC-4 | an in-progress attempt | the owner or another user reads its state | the owner gets no keys or explanations; the other user gets 404 | `attempts.test.ts: "never exposes answer keys or explanations before submission…"` |
| AC-5 | an in-progress attempt | answers are autosaved twice, including an invalid choice | saves are idempotent and invalid choices are rejected | `attempts.test.ts: "autosaves idempotently, validates choices…"` |
| AC-6 | an in-progress attempt | it is submitted concurrently, then autosaved | it is scored once and the late save is ignored | `attempts.test.ts: "submission is idempotent under concurrency…"` |
| AC-7 | an expired TIMED attempt | `finalize-attempts` runs | it is submitted with `TIME_UP` | `attempts.test.ts: "expired timed attempts are auto-submitted with TIME_UP"` |
| AC-8 | a TIMED attempt under `TERMINATE` | the page becomes hidden or the window blurs | the attempt is finalised with `TAB_SWITCH`, keeping saved answers | `attempts.test.ts: "terminates and auto-submits a TIMED attempt…"`, `"window blur also terminates…"` |
| AC-9 | a PRACTICE attempt or a `LOG_ONLY` test | a hidden or blur event arrives, or an unknown event type | it is logged only, and unknown types are rejected | `attempts.test.ts: "does not terminate PRACTICE attempts or LOG_ONLY tests…"` |
| AC-10 | an in-progress attempt in a browser with fullscreen | the student leaves full screen, then a blur follows within 1 s | `FULLSCREEN_EXIT` is logged, the blur is ignored, and a later blur still counts; entering fullscreen reports success or a refusal without throwing | `integrity.test.ts: "logs leaving fullscreen and ignores the brief blur…"`, `"fullscreen helpers (SPEC-001 FR-11)"` |

## Non-functional requirements

- Security: the server is the only boundary (ADR-0005). Events are rate-limited (300/hour/attempt); attempt starts are limited to 30/hour/user.
- Resilience: autosave every 5 s; `keepalive` on the termination request; deadline from `serverNow` and `deadlineAt`.
- Privacy: no invasive monitoring (ADR-0010).
- Performance: a full-length mock start and autosave burst at expected concurrency is not yet load-tested (WI-006).

## Open questions

None.

## Revision history

| Date | Change | By |
| --- | --- | --- |
| 2026-12-02 | Baseline spec written from existing code and tests | Maintainers |
| 2026-12-05 | FR-11, AC-10: exam runs in full screen; questions hidden outside it (WI-030) | Maintainers |
