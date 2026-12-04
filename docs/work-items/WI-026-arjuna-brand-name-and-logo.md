# WI-026: Rename the product to Arjuna Test Series and add its logo

- Status: In review
- Type: Chore
- Priority: P2
- Specs: —
- ADRs: —
- Created: 2026-12-04
- PR: —

## Problem / value

"UPSC Test Series" is a description, not a name, and the site had no logo. The maintainer chose the name Arjuna Test Series and the "eye" mark: Arjuna's bow and its reflection in the pool form an eye, and one arrow rises through the pupil into the fish, after the swayamvar story.

## Scope

**In:** `PRODUCT_NAME` and `TAGLINE` in `src/lib/format.ts`; the mark and wordmark in the site and admin headers (`src/components/Brand.tsx`); the app icon (`src/app/icon.svg`); fixed copies of the old name in the home page, dashboard, login, checkout, exam header, seed announcement and README. The mark is static (the maintainer asked for no motion).

**Out (non-goals):** the old name in the terms page and in the `EMAIL_FROM` and `INVOICE_SELLER_NAME` defaults in `src/server/env.ts`, which the self-managed policies work (branch `feat/wi-022-self-managed-policies`) is editing; change them when it lands. Production `.env` values are set by the operator. No change to behaviour, so no spec.

## Acceptance criteria

- [x] The site header shows the mark with "ARJUNA" and "Test Series · UPSC CSE 2027"; the admin header shows the mark with "Arjuna Test Series — Admin".
- [x] Page titles, emails (through `PRODUCT_NAME`) and the browser tab icon use the new name and mark.
- [x] The mark has no animation, and is hidden from screen readers because the name always sits beside it.
- [ ] Old name removed from the terms page and env defaults (after the policies work lands).

## Tasks

- [x] Brand component, icon, constant and copy changes.
- [ ] Follow-up after the policies work merges (last acceptance criterion).

## Definition of Ready

- [x] Problem and value stated · [x] scope and non-goals · [x] small (INVEST) · [x] spec linked or not needed · [x] risks (security/money/data/privacy) noted · [x] open questions resolved

## Notes / risks / links

- The mark is original artwork drawn as SVG; there is no third-party licence.
- `src/app/icon.svg` also exists on the `feat/wi-021-not-found-markup` branch (a placeholder icon). When both merge, keep this one.
- The Marcellus wordmark font loads through `next/font/google`, which downloads it at build time.
