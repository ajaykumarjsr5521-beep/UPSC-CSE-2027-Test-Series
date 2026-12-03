# WI-015: Make the exam client React-Compiler-safe, behind component tests

- Status: Proposed
- Type: Chore
- Priority: P3
- Specs: SPEC-001
- ADRs: ADR-0010
- Created: 2026-12-02
- PR: —

## Problem / value

`src/components/exam/ExamClient.tsx` writes refs during render (`currentRef.current = current`, `phaseRef.current = phase`) and calls `Date.now()` during render (`useRef(Date.now())`, the clock-offset `useMemo`). This works today but violates the react-hooks v7 rules `react-hooks/refs` and `react-hooks/purity`, so it is exempted in `eslint.config.mjs` (WI-012). It would break under the React Compiler. The component drives timing, autosave and tab-switch termination (SPEC-001 AC-7 to AC-9), so it must not be refactored blind.

## Scope

**In:** first, component tests (jsdom + Testing Library) for countdown/deadline display, autosave cadence, answer and mark-for-review state, termination on hidden/blur in TIMED + TERMINATE (pending answers sent with `keepalive`), and no termination in PRACTICE. Then move ref writes into effects or event handlers and capture time in effects; then remove the ESLint exemption.

**Out:** behaviour changes; enabling the React Compiler (it would need its own ADR).

## Acceptance criteria

- [ ] Component tests cover the behaviours above and pass before and after the refactor.
- [ ] The `ExamClient.tsx` override is removed from `eslint.config.mjs` and `npm run lint` passes.
- [ ] Manual check in a browser: a TIMED attempt terminates on tab switch with saved answers; a PRACTICE attempt does not.

## Notes / risks / links

The integrity guard itself (`src/components/exam/integrity.ts`) already has unit tests; this item covers the component that wires it up.
