# ADR-0010: Exam integrity by deterrence and termination, not invasive proctoring

- Status: Accepted
- Date: 2026-12-02 (recorded retroactively)
- Deciders: Maintainers
- Supersedes: —
- Related: SPEC-001

## Context and problem statement

Timed mocks feed leaderboards, so switching tabs to search for answers is unfair to other students. Browsers can't prevent screenshots, second devices or modified clients, and invasive proctoring (camera, microphone, screen capture) raises privacy, consent and data-protection concerns. What integrity controls do we apply?

## Decision drivers

- Fair rankings for honest students.
- Privacy and data minimisation; explicit informed consent.
- Honest communication of limits.

## Considered options

1. Deterrents plus **immediate termination and auto-submit** on `visibilitychange → hidden` or window `blur` in TIMED mode (`TabSwitchPolicy.TERMINATE`), with a configurable `LOG_ONLY` policy; all events logged; the policy shown and consented to before each exam.
2. Warnings only (N strikes).
3. Webcam or screen proctoring.

## Decision outcome

Chosen option: **deterrence with termination** for TIMED attempts; PRACTICE attempts and `LOG_ONLY` tests only log. The server enforces deadlines independently. No camera, microphone, screen capture, clipboard reading or fingerprinting. Limits are documented in `docs/SECURITY.md` and shown to students.

### Consequences

- Good: simple, private, and the same rules apply to everyone.
- Bad: false positives when OS notifications steal focus; termination relies on the client reporting the event.
- Neutral: switching to N-strike warnings or adding proctoring would need a new ADR that supersedes this one.

### Confirmation

`tests/unit/integrity.test.ts` and the "tab-switch termination" suite in `tests/integration/attempts.test.ts`.
