# HTML standard: rules

> Applies to: HTML Living Standard, WCAG 2.2 level AA · Depends on: — · Last reviewed: 2026-12-16 · Reasoning: [why.md](why.md)

These rules apply to `.html` files and to templates (Angular templates, JSX).

## Semantics

- **HTML-001** [Clear] Use elements for their meaning (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `ul`, `table`); use `div` and `span` only when no element has the right meaning.
- **HTML-002** [Robust] Use `<button>` for actions and `<a href>` for navigation; never make a `div` or `span` clickable.
- **HTML-003** [Clear] Give each page one `<h1>`, and use heading levels in order without skipping.
- **HTML-004** [Clear] Use `<table>` only for tabular data, with `<th scope>` headers and a `<caption>`.
- **HTML-005** [Clear] Set `lang` on `<html>`, `<meta charset="utf-8">` and the viewport meta tag on every page.

## Accessibility

- **HTML-006** [Robust] Meet WCAG 2.2 AA: contrast of 4.5:1 for text, everything usable with the keyboard alone, and focus always visible.
- **HTML-007** [Robust] Give every form control a visible `<label>`; a placeholder is not a label.
- **HTML-008** [Robust] Give every meaningful image an `alt` text describing its content; use `alt=""` for decorative images.
- **HTML-009** [Robust] Use ARIA only when no native element provides the behavior, and never to override native semantics.
- **HTML-010** [Robust] Keep the focus order equal to the visual order; never use a positive `tabindex`.
- **HTML-011** [Clear] Write link and button text that makes sense out of context ("Download invoice", not "Click here").
- **HTML-012** [Robust] Announce dynamic messages (errors, confirmations) with a live region (`role="status"` or `role="alert"`).

## Forms and media

- **HTML-013** [Robust] Use the right input `type` and attributes: `type="email"`, `autocomplete`, `inputmode`, `required`, `min`/`max`.
- **HTML-014** [Robust] Give images `width` and `height` attributes, and `loading="lazy"` when below the fold.

## Security and style

- **HTML-015** [Robust] Never insert untrusted content as HTML (`innerHTML`, `[innerHTML]`, `dangerouslySetInnerHTML`) without sanitizing it.
- **HTML-016** [Simple] Never write inline styles (`style="…"`) or inline event handlers (`onclick="…"`).
- **HTML-017** [Clear] Let Prettier format markup (lowercase names, double-quoted attributes).

## Testing

- **HTML-018** [Testable] Check every new screen with automated accessibility tests (axe) and once with the keyboard alone.

## Required config

- None beyond Prettier (root `.prettierrc.json`); frameworks lint their templates (angular-eslint, eslint-plugin-jsx-a11y).

## Delete with this stack

Only when no web app remains (keep it for Angular and React; React Native does not use HTML).

- `docs/standards/coding/html/`
- `.claude/rules/html.md`
- The HTML row of the standards map in `AGENTS.md` and of the index in `docs/standards/README.md`
