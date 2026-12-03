## What and why

<!-- One or two sentences. Link the work item; the "why" lives there. -->

- Work item: WI-
- Spec(s): SPEC- <!-- or "n/a: trivial change" (see docs/process/WORKFLOW.md "When to use what") -->
- ADR(s): <!-- new or affected ADRs, or "none" -->

## Acceptance criteria covered

<!-- List the AC IDs this PR satisfies and the tests that prove them. -->

- AC-1 → `tests/...: "..."`

## Definition of Done

- [ ] Every acceptance criterion in scope has a passing automated test.
- [ ] `npm run check` passes (typecheck, lint, format, docs:check, tests).
- [ ] Spec, plan and tasks reflect what was built (spec revision row added if behaviour changed).
- [ ] Significant decisions recorded as ADRs; superseded ADRs updated (latest wins, ADR-0012).
- [ ] Security, permission and privacy impact reviewed; `docs/SECURITY.md` updated if the model changed.
- [ ] Migrations are additive and backward-compatible, or the rollback is described below.
- [ ] `docs/API.md` / `docs/DEPLOYMENT.md` updated if contracts or operations changed.
- [ ] Lessons added to `docs/memory/lessons.md`; work item status and BACKLOG.md updated.

## Notes for reviewers

<!-- Risks, rollout, screenshots, anything non-obvious. -->
