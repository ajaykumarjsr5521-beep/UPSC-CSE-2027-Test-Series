# ADR-0008: Send email through a transactional outbox

- Status: Accepted
- Date: 2026-12-02 (recorded retroactively)
- Deciders: Maintainers
- Supersedes: —
- Related: ADR-0009

## Context and problem statement

Verification, reset, receipt, refund and reminder emails must be sent reliably, exactly once, and must not be lost if SMTP is down or the request fails after commit. Sending inline from requests couples user latency and correctness to the SMTP provider. How do we send email?

## Decision drivers

- At-least-once delivery with de-duplication (effectively once per business event).
- Email enqueued atomically with the state change that caused it.
- No single-use links retained after delivery.

## Considered options

1. An `EmailOutbox` table written in the same transaction, a `dedupeKey` unique per business event, an immediate best-effort send, and a retrying `outbox` job.
2. Send SMTP inline in the request.
3. An external queue (SQS, RabbitMQ).

## Decision outcome

Chosen option: **the Postgres outbox** (`src/server/email/outbox.ts`). The job retries with exponential backoff (6 attempts) and clears delivered payloads. The transport is pluggable (`SMTP` or `console`).

### Consequences

- Good: no lost or duplicate emails; SMTP outages self-heal.
- Bad: a scheduler is required (ADR-0009); `FAILED` rows need alerting (WI-002).
- Neutral: new channels (SMS, push) follow the same outbox and `dedupeKey` pattern.

### Confirmation

The integration tests assert queued emails (registration, payments, reminders); `reminders` sends once per student.
