# HTML standard: why

The reasoning behind [rules.md](rules.md), indexed by rule ID.

Semantic, accessible markup is the foundation of every web interface: it is what browsers, screen
readers, search engines, testing tools and AI agents read. Accessibility is also a legal requirement
in many markets (the European Accessibility Act applies since June 2025).

## Semantics

### HTML-001
Semantic elements give structure for free: screen readers offer navigation by landmarks and lists, search engines understand the content, and the markup documents itself. A page made of `div`s has none of this.

### HTML-002
A native button is focusable, activates with Enter and Space, and is announced as a button. A clickable `div` has none of these behaviors and must re-implement all of them, usually incompletely. Links and buttons also differ for users: links can be opened in a new tab, buttons cannot.

### HTML-003
Screen reader users navigate by headings the way sighted users scan a page. Skipped levels make the outline look broken and suggest missing content.

### HTML-004
Tables used for layout are read cell by cell and confuse assistive technologies. Header cells with `scope` let screen readers announce which column and row a value belongs to.

### HTML-005
`lang` selects the pronunciation of screen readers and spell checkers. A missing charset garbles accented characters; a missing viewport makes mobile browsers render a zoomed-out desktop page.

## Accessibility

### HTML-006
WCAG 2.2 AA is the reference level in accessibility law and procurement. Contrast, keyboard access and visible focus are the criteria most often failed and the ones that block users completely.

### HTML-007
Labels are read by screen readers and enlarge the click target. Placeholders disappear as soon as the user types and usually fail contrast requirements.

### HTML-008
Alt text is the only content a blind user gets from an image. Decorative images need an empty `alt` so screen readers skip them instead of reading the file name.

### HTML-009
ARIA changes only what is announced, not behavior. Incorrect ARIA is worse than none: a `div` with `role="button"` announces a button that does not respond to the keyboard.

### HTML-010
Keyboard users follow the focus order; if it jumps around the screen, they get lost. Positive `tabindex` values override the natural order and are almost impossible to maintain.

### HTML-011
Screen reader users often list all the links of a page; a list of "Click here" entries is useless. Descriptive text also helps sighted users scanning the page.

### HTML-012
Content that appears without a page load is invisible to screen reader users unless it is announced. Live regions announce it without moving the focus.

## Forms and media

### HTML-013
The right input type shows the right mobile keyboard, enables built-in validation, and lets browsers autofill. Autofill is also an accessibility requirement (WCAG 1.3.5).

### HTML-014
Dimensions let the browser reserve space before the image loads, which avoids content jumping (layout shift). Lazy loading saves bandwidth on long pages.

## Security and style

### HTML-015
Inserting untrusted HTML is the main source of cross-site scripting (XSS). Frameworks escape content by default; these properties bypass that protection.

### HTML-016
Inline styles cannot be overridden cleanly, bypass the design tokens, and block a strict Content Security Policy, as do inline handlers. Styles belong in stylesheets, behavior in code.

### HTML-017
Automatic formatting removes style discussions (GEN-013).

## Testing

### HTML-018
Automated checks (axe, integrated into Testing Library or Playwright) catch around a third of accessibility issues cheaply. A short keyboard-only pass catches most of the rest that matter: unreachable controls, focus traps, invisible focus.
