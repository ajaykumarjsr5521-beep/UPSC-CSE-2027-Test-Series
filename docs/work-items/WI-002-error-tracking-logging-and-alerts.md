# WI-002: Error tracking, structured logs and production alerts

- Status: In progress
- Type: Ops
- Priority: P1
- Specs: —
- ADRs: ADR-0014
- Created: 2026-12-02
- PR: —

## Problem / value

The production checklist needs error tracking, log aggregation and alerts (5xx rate, failed webhooks, `FAILED` outbox rows, cron failures, `TAB_SWITCH` spikes). None are wired up, so incidents involving money or exams would go unnoticed.

## Scope

**In:** an ADR choosing the error-tracking and logging approach; structured JSON logging through `logUnexpected`; health and alert definitions; PII and secret scrubbing.

**Out:** dashboards beyond the alert list; APM tracing.

## Acceptance criteria

- [ ] Given an unexpected server error, when it occurs, then it reaches the error tracker without passwords, tokens, signatures or email bodies (checked by a unit test on the scrubber).
- [x] Alerts are defined for every item in DEPLOYMENT.md "Monitoring & logging".
- [x] A new ADR records the choice; `docs/DEPLOYMENT.md` documents the setup.

## Tasks

- [x] Scrubbing JSON logger (`src/server/log.ts`), used by `logUnexpected`, with unit tests
- [x] `src/instrumentation.ts` logs errors that escape pages, routes and actions
- [x] Alertable events for cron, webhooks, outbox, exam terminations and health, with integration tests
- [x] Alert definitions in `docs/DEPLOYMENT.md`
- [x] Maintainer accepted ADR-0014 (2026-12-03)
- [ ] Maintainer chooses the host's log service or error tracker; connect it, create the alerts and fire a test alert

## Notes / risks / links

A new runtime dependency needs justification (PRINCIPLES.md §13).
