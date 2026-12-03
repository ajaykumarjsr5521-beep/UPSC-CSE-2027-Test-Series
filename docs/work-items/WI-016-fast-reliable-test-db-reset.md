# WI-016: Make the test database reset fast and reliable

- Status: Done
- Type: Bug
- Priority: P2
- Specs: —
- ADRs: —
- Created: 2026-12-02
- PR: —

## Problem / value

Twice on 2026-12-02 a full `npm run check` failed because `beforeEach(resetDb)` exceeded its 60 s timeout. The first time was recorded in lessons.md as an unexplained flake. A lock monitor on `upsc_test` showed the cause was not lock contention: `resetDb`'s `TRUNCATE … CASCADE` over 39 tables was itself active, waiting on `IO:DataFileImmediateSync`. TRUNCATE gives every table and index a new file and fsyncs each one, which on Docker Desktop for Windows took 3–6 s per test normally and more than 60 s under disk pressure (both failures followed a fresh `npm ci`).

## Scope

**In:** `tests/helpers.ts` `resetDb`.

**Out:** Postgres durability settings (`fsync=off`). That would also affect the local dev database, so it's deliberately not changed.

## Acceptance criteria

- [x] `resetDb` deletes rows with `DELETE` in foreign-key order computed from the catalog, considering only RESTRICT/NO ACTION keys (CASCADE and SET NULL keys, such as the `Test ⇄ TestVersion` cycle, need no ordering). The order is computed once per test file.
- [x] If a restrictive FK cycle ever appears, it falls back to TRUNCATE **and logs a warning**. The first attempt fell back silently because of `Test ⇄ TestVersion`; only the lock monitor revealed it.
- [x] The full suite passes, with no fallback warning and no TRUNCATE seen by the monitor. Test time went from about 27 s to about 10.5 s.

## Notes / risks / links

Runs on Prisma 7 (WI-013) and is independent of it. DELETE doesn't reset sequences; all ids are cuids, so nothing depends on them.
