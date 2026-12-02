# ADR-0006: Compute marks in integer hundredths and money in integer paise

- Status: Accepted
- Date: 2026-12-02 (recorded retroactively)
- Deciders: Maintainers
- Supersedes: —
- Related: SPEC-002, SPEC-003

## Context and problem statement

UPSC marking uses fractional negatives (GS: +2 / −0.66, CSAT: +2.5 / −0.83). Summing many such values in floating point drifts (for example, 100 × −0.66 ≠ −66 exactly), which can change ranks at ties. Prices have the same problem. How do we represent marks and money?

## Decision drivers

- Exact, deterministic results; ties must be real ties.
- Simple to reason about and test.

## Considered options

1. Integer hundredths for marks (`marksPerCorrectX100`, `scoreX100`) and integer paise for money (`pricePaise`, `amountPaise`); convert to `Decimal` or strings only at the storage or display edge.
2. JavaScript floats with rounding.
3. A decimal library throughout.

## Decision outcome

Chosen option: **integers in the minor unit**. `scoreAttempt` (`src/server/tests/scoring.ts`) is a pure function over hundredths. `x100ToDecimalString` writes `Decimal` columns. Money columns are `Int` paise.

### Consequences

- Good: no drift; unit tests can assert exact values.
- Bad: every boundary must convert correctly, which is a source of off-by-100 bugs.
- Neutral: marking schemes with finer than 0.01 precision would need a new ADR.

### Confirmation

`tests/unit/scoring.test.ts`: "is exact for many wrong answers (no floating point drift)" and "supports CSAT marking".
