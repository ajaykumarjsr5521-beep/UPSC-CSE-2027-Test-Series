# ADR-0004: Custom database-backed sessions with argon2id passwords

- Status: Superseded by ADR-0016
- Date: 2026-12-02 (recorded retroactively)
- Deciders: Maintainers
- Supersedes: —
- Related: SPEC-004

## Context and problem statement

Students and staff need email/password accounts with verification, reset, suspension, role changes and account deletion. Sessions must be revocable immediately (on password change, suspension or role change). Should we use an auth library or provider, stateless JWTs, or our own sessions?

## Decision drivers

- Immediate, server-side revocation.
- No third-party dependency holding user credentials.
- Full control of the verification, reset and deletion flows (data-protection obligations).

## Considered options

1. Opaque random session tokens stored hashed in Postgres; argon2id password hashes.
2. Stateless JWT sessions.
3. A hosted identity provider (Auth0, Clerk, Cognito) or an auth library.

## Decision outcome

Chosen option: **custom DB sessions**. Tokens are 256-bit random values; only their SHA-256 hash is stored. Cookies are httpOnly, SameSite=Lax and Secure in production, with a 30-day sliding expiry. Passwords use argon2id (19 MiB, t=2). Verification and reset tokens are single-use and stored hashed. Implemented in `src/server/auth/*`.

### Consequences

- Good: revocation is a row delete; rotating `SESSION_SECRET` doesn't log anyone out.
- Good: no external identity vendor in the trust chain.
- Bad: we own the security of the auth flows, including rate limiting, timing equalisation and token handling.
- Neutral: adding social login or SSO later needs a new ADR.

### Confirmation

`tests/integration/auth.test.ts` covers hashing, generic errors, rate limits, single-use tokens and revocation.
