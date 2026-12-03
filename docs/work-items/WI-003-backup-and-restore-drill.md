# WI-003: Backups, point-in-time recovery and a documented restore drill

- Status: Proposed
- Type: Ops
- Priority: P1
- Specs: —
- ADRs: ADR-0003
- Created: 2026-12-02
- PR: —

## Problem / value

All state (orders, attempts, sessions, outbox) is in one Postgres database (ADR-0003). Without tested backups, a bad migration or a provider incident could lose payments and results.

## Scope

**In:** managed Postgres with PITR (≥ 14 days); an encrypted off-account copy; a restore drill against staging; runbooks (failed migration, provider outage, email outage).

**Out:** multi-region active-active.

## Acceptance criteria

- [ ] A restore drill to staging is performed and timed, and meets RPO ≤ 15 min and RTO ≤ 1 h.
- [ ] `docs/DEPLOYMENT.md` contains the restore runbook, with the date of the last drill.

## Notes / risks / links

See DEPLOYMENT.md "Backups & recovery".
