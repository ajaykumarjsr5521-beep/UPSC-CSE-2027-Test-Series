# WI-036: UI polish: whole-rupee prices, consistent names, readable grey text, smaller Notes card

- Status: Done
- Type: Chore
- Priority: P3
- Specs: —
- ADRs: —
- Created: 2026-12-05
- PR: —

## Problem / value

The last group from the maintainer's UI review. Prices read "₹499.00", which looks like an invoice rather than a price tag. The Analysis tab opened a page titled "Performance analysis". Some small text used `slate-400` on white, about 2.6:1 contrast, below WCAG AA (4.5:1). The Notes "coming soon" card took up as much room as a real product.

## Scope

**In:** `formatPaise` drops `.00` for whole rupees and keeps two decimals when there are paise (partial refunds); the analysis page title matches its tab ("Analysis"); readable text moves from `slate-400` to `slate-500` (input placeholders, the test-page footnote, the exam footnote, a struck-through original price, an empty leaderboard row); Notes formats shown as compact chips; the signed-out phone header keeps only Sign in and Join free (the Test series link was pushing Join free off the screen at 390 px).

**Out (non-goals):** dark mode (later); icons and decorative separators stay `slate-400`, as they are not text.

## Acceptance criteria

- [x] ₹499, ₹1,299 and ₹249.50 render as written; 0 is "Free" (`format-paise.test.ts`).
- [x] The Notes card still lists every format and offers nothing to click or buy (`notes-coming-soon.test.tsx`).
- [x] Checked at 390 px and 1280 px.

## Tasks

- [x] Format, title, contrast and card changes; unit test.

## Definition of Ready

- [x] Problem and value stated · [x] scope and non-goals · [x] small (INVEST) · [x] spec linked or not needed · [x] risks (security/money/data/privacy) noted · [x] open questions resolved

## Notes / risks / links

- Display only: amounts stay integer paise (ADR-0006); receipts still show paise when an amount has them.
