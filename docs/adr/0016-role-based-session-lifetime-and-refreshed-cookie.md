# ADR-0016: Role-based sliding session lifetime with a refreshed session cookie

- Status: Accepted
- Date: 2026-12-05
- Deciders: Maintainers
- Supersedes: ADR-0004
- Related: SPEC-004, WI-031

## Context and problem statement

ADR-0004 chose custom database sessions with a 30-day sliding expiry. Two problems showed up. First, only the database row slid: the cookie's `Max-Age` was set once at login, so even an active user was signed out 30 days after logging in. Second, the maintainer wants admins to stay signed in and not keep logging in again. How long should sessions live, and how do we keep the cookie alive?

## Decision drivers

- Staff (one maintainer today) use the admin pages often and asked to "always stay signed in".
- Revocation must stay immediate and server-side (password change, suspension, role change, logout).
- Students share devices more often (cafés, family PCs), so their lifetime stays short.

## Considered options

1. Keep 30 days for everyone, and only fix the cookie refresh.
2. Role-based sliding lifetime (students 30 days, staff 365 days) with a cookie that always outlives the row and is refreshed on visits.
3. Never-expiring sessions for staff.

## Decision outcome

Chosen option: **2**. Everything else in ADR-0004 stands and is restated here: opaque 256-bit tokens, only their SHA-256 hash stored in Postgres; cookies httpOnly, SameSite=Lax, Secure in production; argon2id passwords (19 MiB, t=2); single-use, hashed verification and reset tokens; implemented in `src/server/auth/*`.

What changes:

- The **database session decides validity**, with a sliding expiry of **30 days for `STUDENT`** and **365 days for `SUPPORT`, `EDITOR` and `ADMIN`** (`sessionTtlMs` in `src/server/auth/session.ts`). It slides forward at most once an hour, on use.
- The **cookie is only a carrier**: `Max-Age` is 400 days (the browser maximum), and `src/proxy.ts` re-issues it on every page `GET`, so an active user's cookie never lapses. The proxy does not read the database and never grants access. It ignores non-GET requests, so it cannot undo a logout or a login.

### Consequences

- Good: an admin who uses the site at least once a year is never asked to sign in again.
- Good: revocation is unchanged: deleting the row signs the device out at once, whatever the cookie says.
- Bad: a lost or shared staff device stays signed in for up to a year. Mitigations: logout, password change (revokes other sessions), and suspension or role change by an admin.
- Neutral: every page response carries a `Set-Cookie` header for signed-in users. Pages are dynamic and are not cached, so nothing is lost.

### Confirmation

`tests/integration/auth.test.ts: "staff sessions slide for a year, student sessions for 30 days"` and `tests/unit/session-cookie-proxy.test.ts`, alongside the existing hashing, generic-error, rate-limit, token and revocation tests.
