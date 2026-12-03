# ADR-0015: Store notebook state as one row per student and question

- Status: Accepted
- Date: 2026-12-03
- Deciders: Maintainers
- Supersedes: —
- Related: SPEC-007, WI-018, ADR-0005

## Context and problem statement

The mistake notebook needs each student's latest outcome for every question they have attempted, plus bookmarks and mastery. Outcomes live in attempts and answers, but skipped questions may have no `Answer` row; they exist only in the `TestVersion` snapshot JSON. Should the notebook compute outcomes on each request, or store them?

## Decision drivers

- Filtered, paginated reads must stay fast with 100 or more attempts (SPEC-007).
- Attempts and snapshots stay the source of truth (ADR-0005).
- Bookmarks and mastery need storage in any case.

## Considered options

1. Compute from attempts and snapshots on every request
2. One stored row per student and question, updated when an attempt is finalised
3. A cache or search service

## Decision outcome

Chosen option: **2**, because one indexed table serves the filters, bookmarks, mastery and the "did this student attempt it?" check. Option 1 parses every snapshot on each page view. Option 3 adds infrastructure we don't need.

### Consequences

- Good: reads are simple indexed queries; access checks use the same row.
- Bad: outcomes are duplicated, so finalising an attempt does slightly more work in its transaction.
- Neutral: a repeatable sync job fills in old attempts and repairs any that were missed. Outcome columns can be rebuilt from attempts; bookmarks and mastery can't.

### Confirmation

Integration tests for SPEC-007, including one that syncs older attempts after newer ones and expects the newest outcome to win.

## More information

Revisit if finalising an attempt becomes slow in the WI-006 load test.
