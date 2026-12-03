# Tasks: SPEC-007 Mistake notebook

- Plan: [plan.md](plan.md)
- Work item: WI-018

Rules: tasks are ordered, and each fits in one commit and has a done-check. Tests come first or alongside. `[P]` marks a task that can run in parallel with the previous one.

- [x] T1 — Migration for `StudentQuestion` and `Attempt.notebookSyncedAt`. Done: it applies to a fresh and a seeded database, and existing tests pass.
- [x] T2 — `syncAttempt` in `finalizeAttempt`, with tests for AC-2, AC-6, AC-8 and concurrent submits. Done: tests pass, and submit time before and after is recorded in WI-018.
- [x] T3 — `notebook-sync` job with tests for order, repeat runs and deleted users. Done: running it twice gives the same rows.
- [x] T4 — `listNotebook` with filters and paging (AC-1, AC-7, AC-9). Done: tests pass, and p95 for 100 attempts is measured.
- [x] T5 — Bookmark, retry, reveal and restore (AC-3, AC-4, AC-5, AC-10). Done: tests show no key or explanation before an answer or reveal.
- [x] T6 — Delete notebook rows in `processAccountDeletion`. Done: covered by a test.
- [x] T7 — Server actions, `/notebook` and `/notebook/[questionId]`, with a component test. Done: checked in a browser by keyboard and at phone width.
- [x] T8 — Bookmark button on results; header and dashboard links. Done: staff viewing a student's result don't see the button.
- [x] T9 — Update `docs/API.md`, `docs/DEPLOYMENT.md` (job), `docs/SECURITY.md` (data kept) and the glossary. Done: docs match the behaviour.
- [ ] T10 — Close the loop: spec → Implemented, WI-018 → In review, lessons recorded. Done: `npm run check` and the build pass.
