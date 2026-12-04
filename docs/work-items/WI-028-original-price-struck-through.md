# WI-028: Show an original price struck through beside the price

- Status: Done
- Type: Feature
- Priority: P2
- Specs: —
- ADRs: —
- Created: 2026-12-04
- PR: —

## Problem / value

The maintainer wants each paid series to show its original price struck through beside the selling price, with the saving, as other test-series sites do.

## Scope

**In:** optional `Product.compareAtPricePaise` (migration `product_compare_at_price`); an "Original price" field in the admin series form, validated to be higher than the price and recorded in the audit log; a shared `Price` component used on series cards, the course catalogue (unit cards and subject rows) and the series page; sample original prices in the seed data.

**Out (non-goals):** the amount charged is still `pricePaise` only. Checkout, orders, invoices and payment verification are unchanged, so no spec.

## Acceptance criteria

- [x] With an original price set above the price, cards and the series page show the price, the original price struck through, and "N% off".
- [x] With no original price, or one not above the price, or a free series, only the price shows.
- [x] Saving an original price at or below the price is refused with a field error.
- [x] Screen readers hear "Original price" before the struck amount.

## Tasks

- [x] Schema and migration, service validation and audit, admin field, `Price` component, seed, unit test (`tests/unit/price.test.ts`).

## Definition of Ready

- [x] Problem and value stated · [x] scope and non-goals · [x] small (INVEST) · [x] spec linked or not needed · [x] risks (security/money/data/privacy) noted · [x] open questions resolved

## Notes / risks / links

- Money risk: none to the charged amount; the original price is display only and never read by payments.
- Consumer-law risk: a struck-through price must be a genuine earlier or list price. Showing an invented "original" price is a misleading price claim under the Consumer Protection Act, 2019 and the CCPA's 2023 dark-pattern guidelines. The admin hint says so; the seed values are sample data for development only.
