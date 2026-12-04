# Plan: SPEC-007 Mistake notebook

- Spec: [spec.md](spec.md)
- Status: Approved
- Last updated: 2026-12-03

## Approach

Store one `StudentQuestion` row for every question in a student's submitted attempts (ADR-0015). `finalizeAttempt` writes the rows in its existing transaction, and a repeatable job does the same for older attempts. A new service handles the list, bookmark and retry features. Question text and answers are read from the attempted `TestVersion` snapshot and never copied.

## Principles and ADR check (before design, then again after)

- [x] Complies with the non-negotiables N1–N8 in `docs/process/PRINCIPLES.md`.
- [x] Complies with the domain rules in `AGENTS.md`: answer keys stay on the server, and attempts still end only through `finalizeAttempt`.
- [x] Consistent with accepted ADRs: 0003, 0005, 0009, 0011. New: ADR-0015 (Proposed).
- [x] New runtime dependency? None.

## Design

**Data model (one additive migration)**

- `StudentQuestion`: primary key `(userId, questionId)`; `subjectId`, `topicId`, `testVersionId`, `lastOutcome` (CORRECT, INCORRECT, SKIPPED), `lastSubmittedAt`, `bookmarkedAt?`, `masteredAt?`. Index on `(userId, lastSubmittedAt)`.
- `Attempt.notebookSyncedAt?`: null means the attempt still has to be synced.
- Like `Answer`, `questionId` has no foreign key, because the snapshot is the source.
- **Active** = not mastered, and either the last outcome is not CORRECT or it is bookmarked. **Mastered** = `masteredAt` set, with the same second condition.

**Writing outcomes: `syncAttempt(tx, …)`**

- Called by `finalizeAttempt` with the outcomes it has just scored.
- Takes a per-user advisory transaction lock, so two attempts ending together can't deadlock.
- Inserts missing rows, then updates existing rows only where `lastSubmittedAt` is not newer. Syncing old attempts late is therefore safe.
- A wrong or skipped outcome clears `masteredAt` only if the attempt was submitted after the question was mastered (FR-7).
- Skips users whose account deletion has been processed.

**Backfill:** job `notebook-sync` in `JOBS` handles up to 200 submitted attempts per run with `notebookSyncedAt` null, oldest first. It is safe to repeat, and it also repairs attempts finalised by an old app version during a deploy.

**Service:** `src/server/services/notebook.ts`

| Function | Behaviour |
| --- | --- |
| `listNotebook(user, filters)` | Page of 10: question stem, reasons and status. No choices, key or explanation. Loads only the snapshots that page needs. |
| `getRetryQuestion(user, questionId)` | Public question shape from `toPublicQuestions()` |
| `submitRetry(user, questionId, choiceId)` | Checks on the server, sets `masteredAt` if correct, returns result, key and explanation |
| `revealAnswer(user, questionId)` | Returns key and explanation; no status change |
| `setBookmark(user, questionId, on)` | Bookmarking a mastered question makes it active again |
| `restoreQuestion(user, questionId)` | Clears `masteredAt` |

**Contracts:** server actions in `src/app/actions/notebook.ts`. Errors: `NOT_FOUND` for a question without a row for this student, `VALIDATION` for a choice not in the question, `FORBIDDEN` for an unverified email, `RATE_LIMITED` above 300 retries or reveals per hour.

**Pages:** `/notebook` (list and filters), `/notebook/[questionId]` (retry), a bookmark button on the student's own result page, and links in the header and dashboard.

**Streak:** the first retry of the day records a study day only if the day has none yet. It doesn't use `recordActivity`, which adds to the day's count on every call.

**Account deletion:** `processAccountDeletion` deletes the student's rows.

## Test strategy

| AC | Level | Test file |
| --- | --- | --- |
| AC-1 to AC-10 | integration | `tests/integration/notebook.test.ts` |
| Sync order, repeat runs, deleted users, account deletion | integration | `tests/integration/notebook.test.ts` |
| Retry page shows no answer before submitting, and works by keyboard | component (jsdom) | `tests/unit/notebook-retry.test.tsx` |

The existing attempt and scoring tests must pass unchanged.

## Risks and rollout

- **Finalising gets slower:** adds one lock, one insert and up to three updates. Measure a 100-question submit before and after, and record the result in WI-018.
- **Answers during an exam:** a student could open the notebook on another device while taking a test that reuses a question. Result pages already allow this, so it is not a new exposure. Not solved here.
- **Show answer, then retry:** a student can master a question this way. Accepted, because it affects only their own revision list.
- **Rollout:** migrate, deploy, then run `notebook-sync` until it reports 0. Students see older mistakes appear as it runs.
- **Rollback:** deploy the previous version. The new table and nullable column are ignored by old code.

## Complexity tracking (exceptions only)

None.
