# WI-038: Verification banner goes away after verifying; email shows only the button

- Status: Done
- Type: Bug
- Priority: P2
- Specs: SPEC-004
- ADRs: —
- Created: 2026-12-06
- PR: —

## Problem / value

Reported by the maintainer on the live site: after verifying by the emailed link, the page said "Your email is already verified" while the banner above still said "Please verify your email to attempt tests and enroll". Next.js keeps the shared layout, which renders the banner, across in-app navigation, so a tab opened before verifying kept the old banner. The verification page also verified inside the same render as the layout, and left the one-time token in the address bar.

The maintainer also asked to drop the "Or paste this link: …" and "This link expires in 24 hours." lines from the verification email, and to make verification links last 5 minutes instead of 24 hours.

## Scope

**In:** `/verify-email?token=…` verifies and then redirects to `/verify-email?verified=1`, so the whole page renders again from fresh data and the token leaves the address bar; when the signed-in user is already verified, the page refreshes the layout once (`RefreshLayoutOnce`) and offers "Go to dashboard"; the HTML email shows only the button, while the plain-text part keeps the full link; verification links expire after 5 minutes; resending is allowed 6 times an hour (was 3), since short links may need a few tries.

**Out (non-goals):** password-reset links (still 1 hour).

## Acceptance criteria

- [x] Checked locally: with the banner showing, opening a valid link verifies the account, redirects, and the page shows the success message with no banner; opening the same link again says it is invalid or expired, plus "already verified".
- [x] The verify-email HTML has the link only in the button and no expiry line; the text part keeps the link and says 5 minutes (`verify-email-template.test.ts`).

## Tasks

- [x] Verify page redirect and refresh, `RefreshLayoutOnce`, email button, test.

## Definition of Ready

- [x] Problem and value stated · [x] scope and non-goals · [x] small (INVEST) · [x] spec linked or not needed · [x] risks (security/money/data/privacy) noted · [x] open questions resolved

## Notes / risks / links

- `RefreshLayoutOnce` re-renders the page, so it is only rendered on paths with no side effects (never while a token is in the URL).
