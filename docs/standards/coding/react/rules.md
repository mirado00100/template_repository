# React standard: rules

> Applies to: React 19.3, React Compiler 1.x, Vite, Vitest 5, Testing Library · Depends on: typescript, html, css · Last reviewed: 2026-12-16 · Reasoning: [why.md](why.md)

Rules marked **(web)** do not apply to React Native, which follows the [react-native standard](../react-native/rules.md) for them.

## Components

- **REACT-001** [Simple] Write function components only.
- **REACT-002** [Clear] Put one component per file, named in kebab-case (`order-card.tsx`), exporting a named PascalCase component (`OrderCard`).
- **REACT-003** [Clear] Type props as `interface <Component>Props` and destructure them in the signature.
- **REACT-004** [Simple] Split a component when it has more than one responsibility or grows past about 150 lines; move logic into custom hooks (`useOrderTotals`).
- **REACT-005** [Clear] Name callback props `onX` and their handlers `handleX`.

## Hooks and state

- **REACT-006** [Robust] Follow the Rules of Hooks: call hooks only at the top level of components and custom hooks.
- **REACT-007** [Simple] Enable the React Compiler; add `useMemo`, `useCallback` or `memo` only for a measured problem.
- **REACT-008** [Simple] Compute derived values during render; never copy props or other state into state.
- **REACT-009** [Robust] Use `useEffect` only to synchronize with external systems (subscriptions, browser APIs); never to transform data or respond to events.
- **REACT-010** [Robust] Fetch and cache server data with TanStack Query; never fetch by hand in `useEffect`.
- **REACT-011** [Simple] Keep state as local as possible and lift it only when shared; use Context for rarely changing app-wide values (theme, current user); add a state library only with an ADR.
- **REACT-012** [Robust] Give list items a stable unique `key` from the data (an id), never the array index for lists that change.

## Robustness

- **REACT-013** [Robust] Handle the loading, error and empty states of every view that shows async data.
- **REACT-014** [Robust] Wrap each route (or screen) in an error boundary.
- **REACT-015** [Robust] Never use `dangerouslySetInnerHTML` with content that is not sanitized (HTML-015). (web)
- **REACT-016** [Simple] Build simple forms with native form elements and React 19 actions (`useActionState`); add a form library only with an ADR.

## App setup (web)

- **REACT-017** [Simple] Create web apps with Vite (`npm create vite@latest -- --template react-ts`). (web)
- **REACT-018** [Clear] Route with React Router, one route module per feature. (web)
- **REACT-019** [Robust] Lazy-load route components with `lazy()` and `Suspense`. (web)

## Testing

- **REACT-020** [Testable] Test components with Testing Library as a user would: query by role, label or text (`getByRole`), interact with `userEvent`; never test state or internals.
- **REACT-021** [Testable] Mock the network at the HTTP level with MSW, not by mocking hooks or modules.
- **REACT-022** [Testable] Cover critical user journeys with Playwright end-to-end tests (optional per project). (web)

## Required config

- Vitest: `environment: 'jsdom'` and a setup file importing `@testing-library/jest-dom/vitest`.
- ESLint: keep `eslint-plugin-react-hooks` (recommended rules) from the Vite template; add `eslint-plugin-jsx-a11y` (recommended) and the typescript snippet.
- React Compiler: enable it in the Vite config (`babel-plugin-react-compiler`) if the template did not.
- Dev dependencies: `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom`, `msw`; dependencies: `@tanstack/react-query`, `react-router`.

## Delete with this stack

Keep it if a React Native app remains (its rules build on this one).

- `docs/standards/coding/react/`
- `.claude/rules/react.md`
- The React rows of the standards map in `AGENTS.md` and of the index in `docs/standards/README.md`
- The `[stack: playwright]` section of `.gitignore`, if no web app uses Playwright
