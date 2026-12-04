# WI-019: Show a "coming soon" card for Mains

- Status: In review
- Type: Feature
- Priority: P2
- Specs: —
- ADRs: —
- Created: 2026-12-03
- PR: —

## Problem / value

The product covers Prelims 2027 only. Visitors should see that Mains is planned, without being offered anything they can't use yet.

## Scope

**In:** an informational card on the home page and in the unfiltered series list.

**Out (non-goals):** a Mains page, waitlist, price or launch date; any Mains functionality (WI-020).

## Acceptance criteria

- [x] Given the home page or the series list without filters, when it loads, then a "UPSC CSE Mains — Coming soon" card is shown.
- [x] Given active filters, when the series list loads, then the card is hidden, so it doesn't look like a search result.
- [x] The card has no link, button or price (`mains-coming-soon.test.tsx`).

## Notes / risks / links

No spec: the maintainer asked for this static card directly on 2026-12-03, and it has no logic beyond the criteria above.
