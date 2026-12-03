# WI-006: Load-test a full-length mock start and autosave burst

- Status: Proposed
- Type: Spike
- Priority: P2
- Specs: SPEC-001
- ADRs: ADR-0003, ADR-0011
- Created: 2026-12-02
- PR: —

## Problem / value

Scheduled mocks start for every student at the same moment, and autosave fires every 5 s. Rate limits and the outbox also write to Postgres (ADR-0011), so we don't know where the system saturates.

## Scope

**In:** a reproducible load script (e.g. k6) for start → autosave × N → submit at the expected concurrency; record p95 latency, error rate and DB CPU and connections; recommend pool sizing.

**Out:** implementing optimisations. Each becomes its own work item, and an ADR if it changes ADR-0003 or ADR-0011 (for example, adding Redis).

## Acceptance criteria

- [ ] Results recorded here: max sustainable concurrent takers with p95 < 500 ms and < 0.1 % errors.
- [ ] `docs/DEPLOYMENT.md` gets the recommended `connection_limit` and instance count.

## Notes / risks / links

Run against staging, never production.
