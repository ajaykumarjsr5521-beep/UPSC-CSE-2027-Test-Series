# SPEC-004: Accounts and sessions

- Status: Implemented
- Owner: Maintainers
- Work items: WI-000, WI-014, WI-022, WI-031, WI-038
- ADRs: ADR-0016, ADR-0008, ADR-0011
- Last updated: 2026-12-06 (rev 4)

## Summary

Email and password accounts with verification, password reset, revocable database sessions, role-based least privilege for staff, suspension, and privacy-respecting account deletion.

## Scope

**In scope:** registration, login, logout, email verification, password reset and change, sessions, rate limits, roles and permissions, suspension, account deletion.

**Out of scope:** social login and SSO (these would need a new ADR), and two-factor authentication (not yet specified).

## Functional requirements

- FR-1: Registration MUST store only an argon2id hash, create a session, and queue a verification email. It requires terms consent, confirmation that the user is 18 or older, a unique email and a strong password, and returns field errors otherwise.
- FR-2: Login failures MUST return the same generic error for a wrong password or an unknown email, with timing equalised.
- FR-3: Login MUST be rate-limited per IP and per email (limits in `docs/API.md`).
- FR-4: Verification tokens (5 min) and reset tokens (1 h) MUST be single-use, stored hashed, and valid only for their own purpose.
- FR-5: Password reset or change, suspension and role change MUST revoke all of the user's sessions.
- FR-6: Only admins may change roles, and the last admin MUST NOT be demoted.
- FR-7: Permissions follow the role matrix in `src/server/auth/permissions.ts`. Students have no admin permissions; support can't edit content, refund or manage users; editors manage content but not money or users.
- FR-8: Account deletion: the user requests it (password-confirmed) and may cancel; an admin processes it, which anonymises the user; deletes sessions, tokens, notifications, schedule subscriptions and the mistake notebook; replaces the text of the user's support requests and of every reply in them; and removes the user's address and message data from the email log, stopping unsent emails. The deletion confirmation is still sent. Orders are retained for tax records.
- FR-10: Registration MUST store when the user accepted the terms, which terms version (`TERMS_VERSION` in `src/lib/legal.ts`) and when they confirmed their age.
- FR-11: The daily `cleanup` job MUST remove recipient addresses and message data from sent or failed emails older than 90 days (`EMAIL_LOG_DAYS`), leaving unsent emails alone.
- FR-12: Sessions MUST slide on use for 30 days for students and 365 days for staff (support, editor, admin). The session cookie MUST outlive the database session and be re-issued on page GETs, so an active user is never signed out by the cookie expiring; the database session alone decides validity.
- FR-9: Field errors, on these and all other forms, MUST use plain language. They MUST NOT show type names, "nan", "enum" or other developer wording. What counts as valid is unchanged.

## Acceptance criteria

| ID | Given | When | Then | Test |
| --- | --- | --- | --- | --- |
| AC-1 | valid registration input | the user registers | only a hash is stored, a session is created and a verification email is queued | `auth.test.ts: "registers, stores only a password hash…"` |
| AC-2 | a duplicate email, weak password, or missing terms consent or age confirmation | the user registers | field errors are returned | `auth.test.ts: "rejects duplicate emails, weak passwords and missing consent…"` |
| AC-3 | a wrong password or unknown email | the user logs in | the same generic error is returned | `auth.test.ts: "login uses a generic error…"` |
| AC-4 | repeated failed logins for one email | the limit is exceeded | further attempts are rate-limited | `auth.test.ts: "rate-limits repeated login attempts per email"` |
| AC-5 | a used, expired or wrong-purpose token | it is redeemed | it is rejected | `auth.test.ts: "email verification tokens are single-use and expire"`, `"password reset … reset tokens cannot verify email"` |
| AC-6 | active sessions | the password is reset, or the user is suspended or changes role | all of the user's sessions are revoked, and suspended users can't log in | `auth.test.ts: "password reset changes the password and revokes all sessions…"`, `"suspended users lose sessions…"`, `"only admins can change roles…"` |
| AC-7 | each role | permissions are checked | the least-privilege matrix holds | `misc.test.ts: "permission matrix (least privilege)"` suite |
| AC-8 | a deletion request | request → cancel → request → admin processes | the user is anonymised and their sessions and tokens are deleted | `auth.test.ts: "account deletion: request (password-confirmed) → cancel → request → admin processing anonymises"` |
| AC-10 | valid registration input | the user registers | the acceptance time, terms version and age-confirmation time are stored | `auth.test.ts: "registers, stores only a password hash…"` |
| AC-11 | a user with support requests (and another user's request with similar text) | their deletion is processed | their support subject, message and replies read `[removed]`, no email-log row keeps their address except the queued confirmation, and other users' requests are unchanged | `auth.test.ts: "account deletion removes support text and the email log…"` |
| AC-12 | sent, recent and unsent emails | the cleanup job runs twice | only finished emails older than 90 days lose their address, and the second run changes nothing | `auth.test.ts: "the cleanup job removes addresses from old finished emails only"` |
| AC-13 | an admin and a student log in | the admin returns after 200 idle days; the student's session has passed its expiry; any signed-in page GET is served | the admin is still signed in and the expiry slides to 365 days, the student is signed out, and the cookie is re-issued with a 400-day max-age (never on POST) | `auth.test.ts: "staff sessions slide for a year, student sessions for 30 days"`, `session-cookie-proxy.test.ts` |
| AC-9 | missing, mistyped, too short, too long or unknown values | any form schema is validated | every field error is in plain language | `validation-messages.test.ts`, `validation-contract.test.ts` |

## Non-functional requirements

- Sessions: 256-bit tokens, SHA-256 hashed at rest, httpOnly, SameSite=Lax, Secure in production; sliding expiry of 30 days (students) or 365 days (staff), cookie refreshed on visits (ADR-0016).
- CSRF: SameSite cookies, Origin checks on JSON endpoints, and Next.js server-action origin checks.
- Privacy: data minimisation per `docs/SECURITY.md`; logs never contain passwords or tokens.

## Open questions

None.

## Revision history

| Date | Change | By |
| --- | --- | --- |
| 2026-12-02 | Baseline spec written from existing code and tests | Maintainers |
| 2026-12-03 | Added FR-9 and AC-9: plain-language field errors (WI-014) | Maintainers |
| 2026-12-03 | Rev 3: 18+ confirmation and proof of consent (FR-1, FR-10, AC-2, AC-10); fuller deletion (FR-8, AC-11); email-log pruning (FR-11, AC-12) (WI-022) | Maintainers |
| 2026-12-05 | Rev 4: role-based session lifetime and refreshed cookie (FR-12, AC-13); ADR-0016 supersedes ADR-0004 (WI-031) | Maintainers |
| 2026-12-06 | FR-4: email verification links last 5 minutes, not 24 hours (WI-038) | Maintainers |
