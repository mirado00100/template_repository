# CSS standard: why

The reasoning behind [rules.md](rules.md), indexed by rule ID.

CSS problems come from its global nature: any rule can affect any element. These rules keep styles
local, predictable and driven by a small set of shared values.

## Organization

### CSS-001
Scoped styles cannot leak into other components, so a component can be changed or deleted without checking the rest of the app. Only truly global concerns (reset, tokens, typography) stay global.

### CSS-002
Tokens make the design consistent and changeable in one place (rebranding, dark theme). Hard-coded values multiply into dozens of near-identical colors and spacings. Custom properties work at runtime, so themes switch without a rebuild.

### CSS-003
Modern CSS now covers what Sass was mostly used for: variables (custom properties), nesting and color functions. Plain CSS removes a build step and a language to learn (GEN-002). Sass, Tailwind or a component library are valid choices, but each shapes the whole codebase, so they deserve a recorded decision.

### CSS-004
Purpose names stay correct when the design changes: `.price-total` can become green, `.red-text` would become a lie. kebab-case matches CSS's own property names and HTML attributes.

## Selectors

### CSS-005
Specificity wars are the main cause of unmaintainable CSS: each override needs a stronger selector than the last. Single classes all have the same weight, so the order of rules decides, which is easy to reason about.

### CSS-006
`!important` beats specificity, so the only way to override it is another `!important`. Third-party styles are sometimes the exception, because you do not control their selectors.

### CSS-007
Deep nesting produces long, highly specific selectors that are tied to the HTML structure, and break when the structure changes.

## Layout

### CSS-008
Flexbox and Grid were designed for layout; floats and absolute positioning were workarounds that break when content changes size.

### CSS-009
Mobile-first base styles are the simplest, and larger screens add to them. Most traffic is mobile. Container queries let a component adapt to where it is placed instead of to the whole screen, which makes it reusable.

### CSS-010
`rem` follows the user's browser font size setting, which some users increase for readability; `px` font sizes ignore it. Relative layout units adapt to every screen.

### CSS-011
Logical properties follow the writing direction, so the layout works in right-to-left languages without a separate stylesheet.

### CSS-012
Fixed heights clip or overflow text when the content is longer than expected: translations, user data, larger fonts.

## Accessibility and motion

### CSS-013
Keyboard users need to see where the focus is (HTML-006). `:focus-visible` shows the outline for keyboard users without showing it on mouse clicks, which removes the usual reason for hiding it.

### CSS-014
These are the WCAG 2.2 AA thresholds. Low contrast is the most common accessibility failure on the web.

### CSS-015
Animation can cause nausea for people with vestibular disorders; the operating system setting tells you to reduce it. Respecting the color scheme preference avoids a bright page in a dark interface.

### CSS-016
Browsers animate `transform` and `opacity` on the GPU without recalculating layout. Animating `width`, `top` or `margin` triggers layout on every frame and stutters on low-end devices.

## Clarity and testing

### CSS-017
Compensating values look arbitrary and get "cleaned up" by the next person, which reintroduces the bug they were fixing (GEN-012).

### CSS-018
320 px is the narrowest common phone width and the WCAG reflow criterion; 200 % zoom is the WCAG text resize criterion. Most layout bugs appear at these extremes.
