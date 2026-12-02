# ADR-0003: Use PostgreSQL 16 with Prisma as the only datastore

- Status: Accepted
- Date: 2026-12-02 (recorded retroactively)
- Deciders: Maintainers
- Supersedes: —
- Related: ADR-0002, ADR-0008, ADR-0011

## Context and problem statement

The domain is highly relational (users, enrollments, orders, payments, tests, versions, attempts, answers) and correctness-critical (money, marks). We also need sessions, rate limits, webhook de-duplication and an email queue. Which datastore(s), and how do we access them?

## Decision drivers

- Transactions and row locks for payments and attempt submission.
- Versioned, reviewable schema migrations.
- Minimal infrastructure: no Redis or broker unless proven necessary.

## Considered options

1. PostgreSQL + Prisma ORM, with Postgres also holding sessions, rate limits, outbox and webhook events.
2. PostgreSQL + Redis (sessions, rate limits, queue).
3. A document database.

## Decision outcome

Chosen option: **PostgreSQL 16 + Prisma 6 for everything**. Migrations live in `prisma/migrations` and are applied with `prisma migrate deploy`. Money is stored as integer paise; marks are `Decimal` values written from integer hundredths (ADR-0006).

### Consequences

- Good: one system to back up, secure and monitor; ACID guarantees where they matter.
- Good: multiple app instances share all state, so horizontal scaling is safe.
- Bad: rate-limit and queue tables add write load; revisit with Redis if the database becomes the bottleneck (load test: WI-006).
- Neutral: applied migrations are never edited; schema changes go through new migrations (expand → migrate → contract).

### Confirmation

CI runs `prisma validate`, applies migrations to a fresh database and runs the seed smoke test.
