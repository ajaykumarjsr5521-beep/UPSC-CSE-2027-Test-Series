# Tasks: SPEC-NNN <feature name>

- Plan: [plan.md](plan.md)
- Work item: WI-NNN

Rules: tasks are ordered, and each fits in one commit and has a done-check. Tests come first or alongside. `[P]` marks a task that can run in parallel with the previous one.

- [ ] T1 — Write the failing integration test for AC-1 (`tests/integration/….test.ts`). Done: the test fails for the right reason.
- [ ] T2 — Add the migration for … Done: `npm run db:migrate` applies cleanly; `prisma validate` passes.
- [ ] T3 — Implement the service function … Done: the T1 test passes.
- [ ] T4 [P] — UI for … Done: keyboard-navigable, works at phone width.
- [ ] T5 — Update `docs/API.md` / `docs/SECURITY.md`. Done: docs match the behaviour.
- [ ] T6 — Close the loop: spec status → Implemented, WI → Done, lessons recorded. Done: `npm run check && npm run docs:check` are green.
