# ADR-0014: Use scrubbed JSON logs on stdout as the observability interface

- Status: Accepted
- Date: 2026-12-03
- Deciders: Maintainers
- Supersedes: —
- Related: WI-002, ADR-0008, ADR-0009

## Context and problem statement

Failures involving money or exams must reach a person, and logs must not contain passwords, tokens, signatures or email bodies. No hosting platform or monitoring vendor has been chosen yet. How should the app report errors and alertable events?

## Decision drivers

- Student data must not leave our infrastructure by accident.
- Boring technology: a new runtime dependency needs a reason (PRINCIPLES.md §13).
- Any hosting platform or log service should work.

## Considered options

1. Scrubbed JSON lines on stdout/stderr, with log-based alerts in whichever log service the host provides
2. A vendor SDK (e.g. Sentry) inside the app
3. OpenTelemetry with a collector

## Decision outcome

Chosen option: **1**, because every platform collects stdout, it adds no dependency, and it keeps one place (`src/server/log.ts`) where data is scrubbed. A vendor can be added later behind `logEvent`, so this does not rule out option 2.

### Consequences

- Good: alerts match on stable `event` names; changing log vendor needs no code change.
- Bad: no automatic error grouping or release tracking until a tracker is connected.
- Bad: Next.js also prints uncaught errors itself, unscrubbed. For a Prisma validation error (a malformed query, so a code bug) that text includes the query arguments; Prisma database errors such as a unique-constraint failure do not. Our own lines drop the arguments, and Prisma's own printing is off in production, but Next's copy remains. Restrict access to raw logs. Never put secrets or personal data in an `Error` message.
- Bad: pattern-based scrubbing is a safety net, not a guarantee.
- Neutral: browser errors are not collected.

### Confirmation

`tests/unit/log.test.ts` (scrubber) and `tests/integration/log-events.test.ts` (event names, Prisma validation errors).

## More information

Revisit when the hosting platform is chosen, or when error volume makes grouping necessary.
