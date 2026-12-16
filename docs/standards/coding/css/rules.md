# CSS standard: rules

> Applies to: CSS features in Baseline "widely available", Stylelint with `stylelint-config-standard` · Depends on: — · Last reviewed: 2026-12-16 · Reasoning: [why.md](why.md)

## Organization

- **CSS-001** [Simple] Scope styles to their component (Angular component styles, CSS Modules in React); keep global styles only for the reset, design tokens and base typography.
- **CSS-002** [Clear] Define design tokens (colors, spacing, font sizes, radii, shadows, z-index) as custom properties in one tokens file; never hard-code these values in components.
  ```css
  :root { --color-primary: #1d4ed8; --space-2: 0.5rem; }
  ```
- **CSS-003** [Simple] Write plain CSS, with native nesting and custom properties; use Sass, a utility framework (Tailwind) or a UI kit only with an ADR.
- **CSS-004** [Clear] Name classes in kebab-case by purpose (`.price-total`), not by appearance (`.red-text`).

## Selectors

- **CSS-005** [Simple] Keep specificity low: style with single class selectors; no ID selectors.
- **CSS-006** [Robust] Never use `!important`, except to override third-party styles, with a comment.
- **CSS-007** [Clear] Nest at most 2 levels deep.

## Layout

- **CSS-008** [Simple] Lay out with Flexbox (one dimension) and Grid (two dimensions); never with floats or absolute positioning.
- **CSS-009** [Robust] Design mobile-first: base styles for small screens, then `min-width` media queries; use container queries for components that adapt to their container.
- **CSS-010** [Robust] Use `rem` for font sizes and spacing, and `%`, `fr` or viewport units for layout; use `px` only for borders and hairlines.
- **CSS-011** [Robust] Use logical properties (`margin-inline`, `padding-block`, `inset-inline-start`) instead of left/right.
- **CSS-012** [Robust] Avoid fixed heights on elements that contain text; let content define the height.

## Accessibility and motion

- **CSS-013** [Robust] Never remove the focus outline without a visible replacement on `:focus-visible`.
- **CSS-014** [Robust] Keep text contrast at 4.5:1 or more (3:1 for large text and UI components).
- **CSS-015** [Robust] Respect `prefers-reduced-motion`; respect `prefers-color-scheme` when the app supports a dark theme.
- **CSS-016** [Robust] Animate only `transform` and `opacity`.

## Clarity and testing

- **CSS-017** [Clear] Comment every value that compensates for something (`top: 1px; /* align with icon baseline */`).
- **CSS-018** [Testable] Check every new layout at 320 px wide and at 200 % zoom.

## Required config

- Install `stylelint` and `stylelint-config-standard` in each web app; copy [`config/stylelintrc.json`](config/stylelintrc.json) to the app folder as `.stylelintrc.json`.
- Add a `lint:css` script (`stylelint "src/**/*.css"`) and call it from `npm run lint`.

## Delete with this stack

Only when no web app remains (React Native does not use CSS).

- `docs/standards/coding/css/`
- `.claude/rules/css.md`
- The CSS row of the standards map in `AGENTS.md` and of the index in `docs/standards/README.md`
