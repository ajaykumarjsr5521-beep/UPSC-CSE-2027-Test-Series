# WI-010: Upgrade nodemailer 7 → 10 to fix high-severity advisories

- Status: Done
- Type: Chore
- Priority: P1
- Specs: SPEC-004
- ADRs: ADR-0008
- Created: 2026-12-02
- PR: —

## Problem / value

nodemailer 7.0.13 had 4 high and many moderate advisories, including addressparser denial of service and recipient-domain validation bypasses (e.g. GHSA-2x7j-588g-ccc2, GHSA-v53p-9fqp-m79j, GHSA-cc9r-2j5m-2m83). The app sends mail to user-supplied addresses (registration, reset, receipts), so these were reachable. Found by the WI-007 audit gate.

## Scope

**In:** `nodemailer@^10.6.2`, `@types/nodemailer@^8.0.2` (nodemailer ships no types).

**Out:** transport features; email templates.

## Acceptance criteria

- [x] `npm run audit:gate` reports no nodemailer advisories.
- [x] `npm run check` passes.
- [x] A real message sent through `getEmailTransport()` (SMTP) is delivered to Mailpit.

## Notes / risks / links

Our only API surface is `createTransport({ host, port, secure, auth })` + `sendMail`, which is unchanged in v10. Verified on 2026-12-02 by sending a message through the app's transport to local Mailpit (delivered, with correct recipient and subject).
