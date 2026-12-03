# Plan: SPEC-NNN <feature name>

- Spec: [spec.md](spec.md)
- Status: Draft <!-- Draft | Approved -->
- Last updated: YYYY-MM-DD

## Approach

Two to five sentences on the shape of the solution.

## Principles and ADR check (before design, then again after)

- [ ] Complies with the non-negotiables N1–N8 in `docs/process/PRINCIPLES.md`.
- [ ] Complies with the domain rules in `AGENTS.md`.
- [ ] Consistent with accepted ADRs: <list the relevant ones>. Any conflict means a new ADR that supersedes the old one, or a changed plan.
- [ ] New runtime dependency? <none / name and justification>

## Design

- Modules touched: `src/server/services/…`, `src/app/…`
- Data model and migration: <tables or columns; expand → migrate → contract steps; backfill>
- Contracts: <server actions, route handlers, request and response shapes, error codes>
- Permissions: <the permission each action checks>
- Failure modes: <retries, idempotency keys, locks>

## Test strategy

| AC | Level (unit/integration) | Test file |
| --- | --- | --- |
| AC-1 | integration | `tests/integration/….test.ts` |

## Risks and rollout

- Risks: …
- Rollout: feature flag / setting, migration order, rollback plan.

## Complexity tracking (exceptions only)

| Deviation from principles | Why it is needed | Simpler alternative rejected because |
| --- | --- | --- |
