# Angular standard: why

The reasoning behind [rules.md](rules.md), indexed by rule ID. Modern Angular (standalone, signals,
zoneless, built-in control flow) is simpler than the NgModule and Zone.js era; these rules keep
projects on the modern model that the Angular team documents and builds new features for.

## Components

### NG-001
Standalone components declare their own dependencies, so each component is self-contained and readable alone. NgModules add an indirection layer that is no longer needed; standalone is the default for new code.

### NG-002
Zone.js patches every browser API to guess when to re-render, which costs performance and makes change detection hard to reason about. With signals, Angular knows exactly what changed. `OnPush` limits checks to components whose inputs or signals changed, and is the natural partner of zoneless.

### NG-003
The CLI and the official style guide define the naming conventions; recent versions removed the `.component` / `.service` suffixes from generated file names. Following the CLI avoids fighting the tooling and keeps every Angular project in the same shape.

### NG-004
Signal inputs are read-only, typed and reactive: `computed` values derived from them update automatically, with no `ngOnChanges`. `model()` replaces the input + output pair for two-way binding.

### NG-005
`inject()` works in functions (guards, interceptors, resolvers) as well as classes, keeps constructors empty, and avoids issues with class inheritance and parameter decorators.

### NG-006
The `host` metadata keeps all host bindings in one declarative place and is the style guide's recommendation over the decorators.

## State and reactivity

### NG-007
Signals are synchronous, simple and integrated with change detection; most component state needs nothing more. RxJS remains the best tool for streams over time (typeahead, websockets, combining requests), and `toSignal` brings its results into templates.

### NG-008
A forgotten subscription keeps running after the component is destroyed: memory leaks, duplicate requests and updates to a destroyed view. `toSignal` and the `async` pipe unsubscribe automatically.

### NG-009
Signals notify on new values. Mutating the held object leaves the reference unchanged, so nothing that depends on it updates (JS-006).

## Templates

### NG-010
The built-in control flow is part of the template compiler: no imports needed, better type narrowing, faster rendering. `@let` declares template variables without workarounds.

### NG-011
`track` tells Angular which DOM element corresponds to which item, so updates move elements instead of recreating them (and keep focus and input state). `@empty` makes the empty state explicit (REACT-013 applies here too).

### NG-012
Method calls in templates run on every change detection pass and hide logic in markup. `computed` values are memoized and testable in TypeScript.

### NG-013
`@defer` splits code automatically and loads it when the content is needed (on viewport, interaction or idle), which reduces the initial bundle without manual lazy loading.

### NG-014
`NgOptimizedImage` enforces dimensions (no layout shift, HTML-014), sets lazy loading and priority hints, and warns about common performance mistakes.

## Data and routing

### NG-015
Services isolate API details from views: the component asks for "orders", not for a URL. They are also the natural place to test the HTTP layer once.

### NG-016
The fetch backend uses the browser's modern API and works with server rendering. Functional interceptors and guards are plain functions using `inject()`: simpler to write and to test than classes.

### NG-017
Lazy routes load a feature's code only when visited, which keeps the initial bundle small. A routes file per feature keeps routing next to the feature (STRUCT-011).

### NG-018
Typed reactive forms catch mistakes in form models at compile time; the non-nullable builder avoids `null` on reset. Signal Forms are Angular's next forms API and will replace them once stable.

### NG-019
Angular sanitizes values bound into the DOM; `bypassSecurityTrust*` disables that protection for one value. It is only safe for content you fully control (HTML-015).

## Testing

### NG-020
The CLI's runner (Vitest for new projects in recent versions) is maintained with the framework. Testing through the DOM checks what users see and survives refactoring (GEN-028).

### NG-021
Angular's HTTP testing utilities intercept requests at the `HttpClient` level, so the service is tested without a server and without mocking the service itself.

### NG-022
See REACT-022: the same reasoning applies to any web app.

### NG-023
These are the checks CI would run; `ng build` also runs the template type checker (GEN-033).
