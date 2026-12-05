# WI-037: Dark mode with a System / Light / Dark switch

- Status: Done
- Type: Feature
- Priority: P3
- Specs: —
- ADRs: ADR-0017
- Created: 2026-12-05
- PR: —

## Problem / value

The last item from the maintainer's UI review. Students often revise and take tests late at night, and a white screen is harsh in a dark room.

## Scope

**In:** a dark theme for every page, including the exam screen and admin; follows the device setting by default; a System / Light / Dark switch in the site footer and the admin header; no flash of the light theme on load; the logo, charts and score-meter marker adapt.

**Out (non-goals):** saving the choice to the account (it is per device); a separate high-contrast theme.

## Acceptance criteria

- [x] Every colour class in `src` has a dark mapping or is listed as the same in both themes (`theme-dark.test.ts`).
- [x] The head script follows the stored choice, falls back to the system setting, and never throws when storage is blocked (`theme-dark.test.ts`).
- [x] Checked in the dark theme at 1280 px and 390 px: dashboard, series, test page, exam screen with the full-screen prompt, results, notifications and footer switch. The light theme is unchanged.

## Tasks

- [x] `src/app/theme-dark.css`, `src/lib/theme.ts`, `ThemeSwitch`, head script in the root layout, logo `currentColor`, chart and marker hooks, test, ADR-0017.

## Definition of Ready

- [x] Problem and value stated · [x] scope and non-goals · [x] small (INVEST) · [x] spec linked or not needed · [x] risks (security/money/data/privacy) noted · [x] open questions resolved

## Notes / risks / links

- Display only. The head script is inline, which the CSP already allows (`script-src 'self' 'unsafe-inline'`). It reads one localStorage key and nothing else.
