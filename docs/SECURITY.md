# Security model

## Boundaries

- **The server is the only security boundary.** Answer keys and explanations exist only in server-side test snapshots and are released by `getAttemptResult` after an attempt is submitted (owner or staff with `content.edit`/`support.manage`). The exam API returns `toPublicQuestions()` — never keys.
- **Access control** is checked server-side on every attempt start (`checkTestAccess`): published + live window + verified email + (free test or active enrollment). Attempts are bound to their owner; other users get `404`.
- **Scores and rankings** are computed only on the server (`scoreAttempt`, integer hundredths) against the immutable `TestVersion` snapshot the attempt started on. Clients never submit scores. Leaderboards use the first TIMED attempt only.
- **Paid access** is granted only in `applyProviderPayment` after (a) a valid provider signature and (b) an authoritative fetch of the payment from the provider (or an HMAC-verified webhook) with matching order, amount and currency. Order rows are locked (`SELECT … FOR UPDATE`) so duplicate/concurrent callbacks converge on one payment, one enrollment and one email.
- **Least privilege:** `src/server/auth/permissions.ts` maps roles (STUDENT, SUPPORT, EDITOR, ADMIN) to permissions; every admin page and action checks a specific permission. Sensitive actions are written to the audit log with redacted details.

## Sessions & credentials

- Passwords: argon2id (19 MiB, t=2). Login errors are generic; unknown emails run a dummy verification to reduce timing differences.
- Sessions: 256-bit random tokens; only the SHA-256 hash is stored; httpOnly, SameSite=Lax, Secure (production); 30-day sliding expiry; revoked on password reset/change, suspension and role changes.
- Email verification (24 h) and reset (1 h) tokens are single-use and stored hashed.
- Rate limits for login, registration, resets, verification, attempts and checkout (see docs/API.md).
- CSRF: SameSite cookies + Origin checks on JSON endpoints + Next.js server-action origin checks.
- Headers: CSP, HSTS, X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy (`next.config.ts`).
- CSV export neutralises spreadsheet formula injection.

## Exam integrity — what it does and does not do

Implemented **deterrents** (timed mode):

- Leaving the page (`visibilitychange → hidden`) or the window losing focus (`blur`) **immediately terminates and auto-submits** the attempt with the answers saved so far (pending answers are sent with the termination event using `keepalive`). The policy is shown before every exam and requires explicit consent.
- Text selection, copy/cut, context menu, drag, Ctrl/Cmd+C/X/A/S/U/P and printing are blocked on the exam page; print CSS hides questions; PrintScreen / OS screenshot shortcuts are detected and logged where the browser exposes them.
- Events are recorded in `AttemptEvent` (type, time, question index).

**Limitations (disclosed to students):** browsers cannot reliably prevent screenshots, screen recording, OS-level capture, a second device's camera, or a modified client that suppresses events. These measures are deterrents only. Termination depends on the client reporting the event; the server independently enforces the deadline. False positives are possible when OS notifications or browser prompts steal focus; the policy tells students to close them before starting.

**No invasive monitoring:** no camera, microphone, screen capture, location, clipboard reading or device fingerprinting.

## Personal data

Collected: name, email, optional display name, timezone, hashed password, learning data, exam events, order/payment references, truncated user-agent per session. Not collected: card/UPI/bank data (handled by the provider), government IDs, phone numbers, addresses. Leaderboard names are opt-in. Registration records when the user accepted the terms, which version and when they confirmed being 18 or older. Account deletion anonymises the user; deletes sessions, tokens, notifications and the mistake notebook; replaces the text of their support requests and replies; and removes their address from the email log. Attempts, exam events and orders stay, linked to the anonymised user; orders are retained for tax records. The `cleanup` job removes addresses from emails older than 90 days. Application logs go through a scrubber (`src/server/log.ts`) that removes passwords, tokens, signatures, email addresses and email bodies. It is pattern-based, and Next.js also prints uncaught errors itself, unscrubbed, so restrict access to raw logs and never put secrets or personal data in an `Error` message (ADR-0014).
