# Architecture Decision Records

Why the system is built the way it is. Process: [ADR-0001](0001-record-architecture-decisions.md) · template: [0000-template.md](0000-template.md) · precedence rules: [ADR-0012](0012-spec-driven-development-and-latest-wins-precedence.md).

**Rules:** accepted ADRs are immutable. To change a decision, add a new ADR with `Supersedes: ADR-NNNN` and change only the old ADR's `Status` to `Superseded by ADR-MMMM`. The newest accepted ADR on a topic wins. Add every ADR to this index in the same PR (`npm run docs:check` enforces this).

| ADR | Title | Status | Date |
| --- | --- | --- | --- |
| [0001](0001-record-architecture-decisions.md) | Record architecture decisions as MADR-style ADRs | Accepted | 2026-12-02 |
| [0002](0002-single-nextjs-deployable.md) | Ship one Next.js App Router deployable (modular monolith) | Accepted | 2026-12-02 |
| [0003](0003-postgresql-and-prisma.md) | Use PostgreSQL 16 with Prisma as the only datastore | Accepted | 2026-12-02 |
| [0004](0004-database-sessions-and-argon2id.md) | Custom database-backed sessions with argon2id passwords | Superseded by ADR-0016 | 2026-12-02 |
| [0005](0005-server-authoritative-exams-and-immutable-snapshots.md) | Server-authoritative exams against immutable test-version snapshots | Accepted | 2026-12-02 |
| [0006](0006-integer-hundredths-for-marks.md) | Compute marks in integer hundredths and money in integer paise | Accepted | 2026-12-02 |
| [0007](0007-pluggable-payment-provider-with-server-verification.md) | Pluggable payment provider, server-verified, with a signed sandbox | Accepted | 2026-12-02 |
| [0008](0008-transactional-email-outbox.md) | Send email through a transactional outbox | Accepted | 2026-12-02 |
| [0009](0009-background-jobs-as-authenticated-http-endpoints.md) | Run background jobs as idempotent, authenticated HTTP cron endpoints | Accepted | 2026-12-02 |
| [0010](0010-exam-integrity-deterrence-not-proctoring.md) | Exam integrity by deterrence and termination, not invasive proctoring | Accepted | 2026-12-02 |
| [0011](0011-postgres-backed-rate-limiting.md) | Rate-limit with a shared PostgreSQL table | Accepted | 2026-12-02 |
| [0012](0012-spec-driven-development-and-latest-wins-precedence.md) | Adopt spec-driven development, with "latest wins" conflict resolution | Accepted | 2026-12-02 |
| [0013](0013-prisma-7-with-node-postgres-driver-adapter.md) | Connect through Prisma 7's node-postgres driver adapter, with an in-repo generated client | Accepted | 2026-12-02 |
| [0014](0014-scrubbed-json-logs-as-the-observability-interface.md) | Use scrubbed JSON logs on stdout as the observability interface | Accepted | 2026-12-03 |
| [0015](0015-store-notebook-state-per-student-question.md) | Store notebook state as one row per student and question | Accepted | 2026-12-03 |
| [0016](0016-role-based-session-lifetime-and-refreshed-cookie.md) | Role-based sliding session lifetime with a refreshed session cookie | Accepted | 2026-12-05 |
| [0017](0017-dark-theme-as-a-central-palette-map.md) | Dark theme as one central palette map, chosen per device | Accepted | 2026-12-05 |

ADRs 0002–0011 were recorded retroactively: they document decisions already embodied in the code when the process was adopted.
