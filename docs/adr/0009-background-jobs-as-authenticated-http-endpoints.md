# ADR-0009: Run background jobs as idempotent, authenticated HTTP cron endpoints

- Status: Accepted
- Date: 2026-12-02 (recorded retroactively)
- Deciders: Maintainers
- Supersedes: —
- Related: ADR-0002, ADR-0008

## Context and problem statement

Several jobs must run periodically: `outbox`, `reminders`, `reconcile-payments`, `finalize-attempts` and `cleanup`. The app is a single stateless deployable that may run on PaaS, a VM or Kubernetes. How do we run jobs without adding a worker service?

## Decision drivers

- Works on any host with any scheduler.
- Safe when a job runs twice or two instances run it concurrently.
- No extra infrastructure.

## Considered options

1. `POST /api/cron/:job` protected by `Authorization: Bearer $CRON_SECRET`, plus `tsx scripts/run-job.ts <job>` for manual runs.
2. An in-process scheduler (node-cron) inside the web server.
3. A dedicated worker process with a queue.

## Decision outcome

Chosen option: **authenticated HTTP endpoints**, triggered by an external scheduler (platform cron, Kubernetes CronJob, or the `cron` sidecar in `docker-compose.prod.yml`). Every job must be idempotent.

### Consequences

- Good: portable; trivially triggered by hand; no duplicate scheduling across replicas.
- Bad: long jobs are bound by request timeouts, so jobs must work in batches.
- Neutral: failures must be monitored externally (WI-002).

### Confirmation

Every job has an idempotency test (e.g. "expired timed attempts are auto-submitted", "sends one reminder per student").
