# WI-032: Phone navigation, current-page highlight and a shorter test page

- Status: Done
- Type: Feature
- Priority: P1
- Specs: —
- ADRs: —
- Created: 2026-12-05
- PR: —

## Problem / value

From the maintainer's UI review: on phones, the eight header links wrapped onto three rows before any content; no link showed which page you were on; the test page put the Start button about 2,500 px down, after a wall of policy text; and several pages scrolled sideways on phones.

## Scope

**In:**
- `SiteNav` (client): desktop section links with `aria-current`; a five-tab bottom bar on phones (Home, Tests, Plan, Notebook, Analysis); a bell with an unread count; an account menu (Profile, My tests, Orders, Support, Admin for staff, Sign out).
- Test page: "Exam rules at a glance" (three rules) above the animation; the full integrity policy folded into a `<details>`; a phone-only "Ready? Start test" bar that scrolls to the start form (it never starts the test).
- Phone layout guards in `globals.css`: grid children may shrink (`min-width: 0`), and scroll boxes are `position: relative`, so `.sr-only` labels in wide tables no longer stretch the page. All 14 student pages measured at 390 px with no sideways scroll.

**Out (non-goals):** exam-screen changes (next group); dashboard and results redesign; dark mode. Duplicate instruction #5 is test content stored per test, so it is edited in the admin, not here.

## Acceptance criteria

- [x] On a phone the header is one row and the five sections are in a bottom tab bar; on desktop they are in the header. Both mark the current section with `aria-current="page"`.
- [x] Account links sit in a menu that closes on Escape, an outside click or navigation; Admin shows only for staff.
- [x] The test page shows the three key rules first and the full policy on demand; consent text and server-side consent are unchanged.
- [x] No student page scrolls sideways at 390 px.

## Tasks

- [x] `src/components/nav/*`, `src/app/(site)/layout.tsx`, `KeyRules.tsx`, `StartJumpBar.tsx`, `globals.css`, `tests/unit/site-nav.test.tsx`.

## Definition of Ready

- [x] Problem and value stated · [x] scope and non-goals · [x] small (INVEST) · [x] spec linked or not needed · [x] risks (security/money/data/privacy) noted · [x] open questions resolved

## Notes / risks / links

- UI only: no new data, permissions or behaviour. The Admin link still depends on `can(role, "admin.access")`, and admin pages still check permissions on the server.
