# React standard: why

The reasoning behind [rules.md](rules.md), indexed by rule ID. These rules follow the React team's
own guidance (react.dev), in particular "You Might Not Need an Effect" and the React Compiler documentation.

## Components

### REACT-001
Function components with hooks are the only model that new React features (and the React Compiler) are designed for. Class components remain supported but are legacy.

### REACT-002
One component per file makes components easy to find, review and delete. File names follow STRUCT-014; component names must be PascalCase for JSX to treat them as components.

### REACT-003
A named props type documents the component's interface and appears in editor tooltips. Destructuring in the signature shows at a glance which props are used.

### REACT-004
Large components mix rendering, state and effects, and are hard to test. Custom hooks extract the logic into units that can be tested and reused without the markup (GEN-003).

### REACT-005
This is the convention of React's own documentation: `onX` for what a component exposes, `handleX` for the function that responds. Readers then know immediately which side of the contract they are looking at.

## Hooks and state

### REACT-006
React identifies hooks by their call order. A hook inside a condition or loop changes that order between renders and corrupts state. The `react-hooks` ESLint rules enforce this.

### REACT-007
The React Compiler (stable since version 1.0, October 2025) memoizes components and values automatically. The React team recommends relying on it instead of manual memoization, which is verbose and easy to get wrong (missing dependencies, stale values).

### REACT-008
State copied from props or other state goes out of sync when the source changes. A value computed during render is always correct, and the compiler avoids recomputing it needlessly.

### REACT-009
Effects that transform data or respond to events cause extra renders, cascading updates and bugs that depend on timing. Event logic belongs in event handlers; derived data in render (REACT-008). Effects are an escape hatch for systems outside React.

### REACT-010
Hand-written fetching in effects must handle caching, deduplication, race conditions, retries, cancellation and refetching on focus, and usually handles them incompletely. TanStack Query is the most widely used library for server state and works identically in React and React Native, so web and mobile share one approach.

### REACT-011
Global state makes every component depend on everything. Local state keeps components independent. Context covers rare app-wide values; server data is already handled by TanStack Query (REACT-010), which removes most needs for a state library.

### REACT-012
React uses keys to match list items between renders. Index keys break when items are inserted, removed or reordered: state and input values attach to the wrong item.

## Robustness

### REACT-013
Data from the network is slow, fails, or comes back empty. A view that only handles success shows a blank screen or crashes in all the other cases.

### REACT-014
Without error boundaries, an error in any component unmounts the whole app and leaves a blank page. Boundaries per route contain the failure to one screen and show a recovery UI.

### REACT-015
It bypasses React's automatic escaping, the main protection against XSS. The name is deliberately alarming.

### REACT-016
React 19 actions handle pending state, errors and form submission with built-in APIs. Most forms do not need a library (GEN-002); a complex form (many fields, dynamic validation) may justify one, recorded in an ADR.

## App setup (web)

### REACT-017
Vite is the standard build tool for client-side React apps: fast, simple, and the base of Vitest. React's documentation recommends a framework for new apps; for an SPA backed by a separate .NET API, Vite with a router is the simplest fit. Choosing a full-stack framework (Next.js, React Router framework mode) is an architecture decision for an ADR.

### REACT-018
React Router is the most widely used router for React, maintained for many years. One route module per feature matches feature folders (STRUCT-011).

### REACT-019
Loading each route's code only when the route is visited keeps the initial bundle small and the first load fast.

## Testing

### REACT-020
Tests that interact like a user keep passing when the implementation is refactored, and fail when the user-visible behavior breaks (GEN-028). Querying by role also checks that elements are accessible.

### REACT-021
MSW intercepts real HTTP requests, so the component, TanStack Query and the API client are all tested together, and the same mocks work in tests, Storybook and development (GEN-031).

### REACT-022
End-to-end tests are slow and brittle, so they are reserved for the few paths that must never break: sign-in, checkout, critical forms (GEN-032). Playwright runs on all major browser engines.
