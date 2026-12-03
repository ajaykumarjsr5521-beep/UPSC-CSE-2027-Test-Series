# ADR-0011: Rate-limit with a shared PostgreSQL table

- Status: Accepted
- Date: 2026-12-02 (recorded retroactively)
- Deciders: Maintainers
- Supersedes: —
- Related: ADR-0003, SPEC-004

## Context and problem statement

Login, registration, resets, verification, attempt start and checkout need abuse protection that holds across multiple app instances. In-memory limits don't survive restarts or work across replicas. Where do rate-limit counters live?

## Decision drivers

- Correct across instances.
- No new infrastructure.

## Considered options

1. A `RateLimit` table in Postgres (`src/server/rate-limit.ts`), cleaned up by the `cleanup` job.
2. Redis.
3. Limits at the edge or proxy only.

## Decision outcome

Chosen option: **Postgres-backed counters**. Limits are listed in `docs/API.md`. Client IP comes from `X-Forwarded-For`, which the reverse proxy must set and sanitise.

### Consequences

- Good: works with any number of replicas; zero extra operations.
- Bad: extra writes on hot paths; revisit (Redis or an edge rate limit) if load testing shows contention (WI-006).
- Neutral: a misconfigured proxy makes IP limits ineffective, so this is on the deployment checklist.

### Confirmation

`tests/integration/auth.test.ts`: "rate-limits repeated login attempts per email".
