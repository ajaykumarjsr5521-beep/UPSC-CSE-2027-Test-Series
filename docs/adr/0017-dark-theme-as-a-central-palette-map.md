# ADR-0017: Dark theme as one central palette map, chosen per device

- Status: Accepted
- Date: 2026-12-05
- Deciders: Maintainers
- Related: WI-037

## Context and problem statement

Students revise late at night, and the maintainer asked for dark mode. Nearly every component already uses Tailwind colour classes (`bg-white`, `text-slate-600`, `bg-red-50` …). How do we add a dark theme without making every component carry two sets of classes, and where is the choice stored?

## Decision drivers

- Components should stay readable: one set of classes each.
- A new colour class must not silently stay light in the dark theme.
- No flash of the light theme when a dark-theme page loads.
- The choice is a display preference: it should not need sign-in or a database write.

## Considered options

1. Add `dark:` variants to every component.
2. Remap Tailwind's colour variables (`--color-slate-*`) under `.dark`.
3. One stylesheet (`src/app/theme-dark.css`) that maps each colour class in use to its dark value under `html.dark`, guarded by a test.

## Decision outcome

Chosen option: **3**.

- `theme-dark.css` is unlayered, so its `.dark .class` rules win over Tailwind's layered utilities. Hover and focus variants are mapped explicitly.
- Solid fills with white text (buttons, palette states, bars) and surfaces that are already dark stay the same in both themes.
- `tests/unit/theme-dark.test.ts` scans `src` and fails when a colour class has no mapping and isn't listed as the same in both themes.
- The choice (System, Light or Dark) is stored in `localStorage` on the device. A tiny inline script in `<head>` sets the class before first paint; "System" follows `prefers-color-scheme` and its live changes.

Option 1 doubles every className and is easy to forget on new code. Option 2 breaks wherever one shade plays two roles, for example `slate-900` as text in some places and as an overlay in others, or white as both a surface and button text.

### Consequences

- Good: components are unchanged; one file to tune; the test catches gaps.
- Bad: a new colour class needs a line in `theme-dark.css` (the test says so). Arbitrary values (`bg-[#…]`) and inline SVG colours need a class hook (the charts use `chart-*`, the score meter `theme-marker`).
- Neutral: the choice doesn't follow the student to another device.
