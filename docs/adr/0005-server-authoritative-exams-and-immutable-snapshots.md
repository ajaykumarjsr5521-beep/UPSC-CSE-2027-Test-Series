# ADR-0005: Server-authoritative exams against immutable test-version snapshots

- Status: Accepted
- Date: 2026-12-02 (recorded retroactively)
- Deciders: Maintainers
- Supersedes: —
- Related: SPEC-001, SPEC-002, ADR-0006

## Context and problem statement

Tests are competitive and ranked, and some are paid. Content is edited after publication (typo fixes, replaced questions). Two things must hold: a client must never be able to read answer keys or influence scores, and a past attempt's result must not change when content is edited. Where do keys live, and what does an attempt score against?

## Decision drivers

- Every client-side check can be bypassed.
- Results and leaderboards must be reproducible and stable.
- Editors must be able to fix content without corrupting history.

## Considered options

1. Publishing freezes a `TestVersion` with a JSON snapshot (questions, choices, keys, marking). Attempts reference the version; the client receives only `toPublicQuestions()`.
2. Attempts reference live `Question` rows, and results are recomputed on demand.
3. Score on the client and verify on the server.

## Decision outcome

Chosen option: **immutable snapshots plus server-only scoring**. `startAttempt` binds an attempt to the current `TestVersion`. The exam API returns questions without keys or explanations. `finalizeAttempt` scores against the snapshot inside a transaction claimed by `updateMany({ where: { status: "IN_PROGRESS" } })`. Results are released only after submission, to the owner or authorized staff. Snapshots carry `schema: 1`; a shape change adds `schema: 2` and keeps the v1 reader.

### Consequences

- Good: keys can't leak through the exam API; edits never alter past results; submission is idempotent.
- Bad: snapshots duplicate content; corrections reach students only after republishing.
- Neutral: other users' attempts return `404`, not `403`.

### Confirmation

`tests/integration/attempts.test.ts` ("never exposes answer keys…", "submission is idempotent under concurrency…") and `rankings-content.test.ts` ("edits don't alter published attempts until republish").
