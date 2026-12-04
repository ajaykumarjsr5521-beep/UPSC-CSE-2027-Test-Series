# WI-024: Show a "coming soon" card for Prelims notes

- Status: In review
- Type: Feature
- Priority: P2
- Specs: —
- ADRs: —
- Created: 2026-12-04
- PR: —

## Problem / value

Notes are planned as future scope. Visitors should see which kinds of notes are coming, without being offered anything they can't use yet.

## Scope

**In:** an informational card next to the Mains card (top-aligned, two columns on wide screens), on the home page and in the unfiltered series list. It lists the planned categories: micro notes, single-pager notes and infographic notes (asked for by the maintainer), plus mind maps, map-based notes, PYQ-linked notes, current affairs compilations and last-minute revision sheets (proposed).

**Out (non-goals):** note pages, uploads, downloads, prices or a launch date. Building notes needs its own work item and spec.

## Acceptance criteria

- [x] Given the home page or the series list without filters, when it loads, then a "Prelims notes — Coming soon" card lists every category.
- [x] Given active filters, when the series list loads, then the card is hidden, like the Mains card.
- [x] The card has no link, button or price (`notes-coming-soon.test.tsx`).

## Notes / risks / links

No spec: the maintainer asked for this static card directly on 2026-12-04, as with WI-019. The categories are a single list in `NotesComingSoonCard.tsx`, easy to change.

Verified on 2026-12-04 in Edge against a production build at 1280 px and 375 px: no sideways scrolling and no console errors. The card shows on the home page and on the unfiltered series page, and is hidden when filters are on.
