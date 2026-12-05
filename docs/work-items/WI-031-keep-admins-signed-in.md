# WI-031: Keep admins signed in

- Status: Done
- Type: Feature
- Priority: P2
- Specs: SPEC-004
- ADRs: ADR-0016
- Created: 2026-12-05
- PR: —

## Problem / value

The maintainer wants to stay signed in as an admin instead of logging in again. Also, a bug: the session row slid for 30 days on use, but the cookie expired 30 days after login regardless, so active users were signed out anyway.

## Scope

**In:** 365-day sliding sessions for staff roles; 30 days stays for students; a 400-day cookie re-issued on page visits by `src/proxy.ts`; ADR-0016 superseding ADR-0004; SPEC-004 FR-12 and AC-13.

**Out (non-goals):** a "remember me" checkbox; listing or revoking other devices from the UI; two-factor authentication.

## Acceptance criteria

- [x] SPEC-004 FR-12, AC-13.

## Tasks

- [x] `src/server/auth/cookie.ts`, `sessionTtlMs` in `session.ts`, `src/proxy.ts`, tests, ADR-0016, spec revision.

## Definition of Ready

- [x] Problem and value stated · [x] scope and non-goals · [x] small (INVEST) · [x] spec linked or not needed · [x] risks (security/money/data/privacy) noted · [x] open questions resolved

## Notes / risks / links

- Security: longer-lived staff sessions on a lost device. Logout, password change, suspension and role change still revoke at once (ADR-0016).
- Existing sessions keep their old expiry until they next slide (within an hour of use), and their cookie is refreshed on the next page visit.
