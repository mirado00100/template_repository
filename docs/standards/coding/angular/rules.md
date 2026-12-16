# Angular standard: rules

> Applies to: Angular 22, TypeScript 6.0 · Depends on: typescript, html, css · Last reviewed: 2026-12-16 · Reasoning: [why.md](why.md)

## Components

- **NG-001** [Simple] Write standalone components, directives and pipes only; never NgModules.
- **NG-002** [Robust] Use zoneless change detection (`provideZonelessChangeDetection()`) and `ChangeDetectionStrategy.OnPush` on every component.
- **NG-003** [Clear] Name files the way the CLI generates them, following the current Angular style guide; one concept per file.
- **NG-004** [Clear] Use the signal-based APIs: `input()`, `output()`, `model()`, `viewChild()`, `contentChild()`; not the `@Input`/`@Output`/`@ViewChild` decorators.
- **NG-005** [Clear] Inject dependencies with `inject()`, not constructor parameters.
- **NG-006** [Clear] Bind host properties and events in the `host` metadata, not with `@HostBinding`/`@HostListener`.

## State and reactivity

- **NG-007** [Simple] Hold component and service state in signals (`signal`, `computed`, `linkedSignal`); use RxJS only for event streams and async composition, converting at the edge with `toSignal`.
- **NG-008** [Robust] Never subscribe without teardown: prefer `toSignal` or the `async` pipe; otherwise use `takeUntilDestroyed()`.
- **NG-009** [Robust] Update signals with `set` or `update` and new values; never mutate the object a signal holds.

## Templates

- **NG-010** [Clear] Use the built-in control flow (`@if`, `@for`, `@switch`, `@let`), not `*ngIf`/`*ngFor`.
- **NG-011** [Robust] In `@for`, always `track` a unique id, and provide an `@empty` block for lists that can be empty.
- **NG-012** [Simple] Keep logic out of templates: no method calls except signal reads; compute values in `computed`.
- **NG-013** [Robust] Defer heavy, non-critical parts of a page with `@defer`.
- **NG-014** [Robust] Use `NgOptimizedImage` (`ngSrc` with `width` and `height`) for images.

## Data and routing

- **NG-015** [Clear] Put HTTP calls in a service per feature; components never use `HttpClient` directly.
- **NG-016** [Robust] Configure `provideHttpClient(withFetch(), withInterceptors([…]))` with functional interceptors; write guards and resolvers as functions.
- **NG-017** [Robust] Lazy-load each feature's routes with `loadComponent` or `loadChildren`, defined in the feature's `routes` file.
- **NG-018** [Robust] Build forms with typed reactive forms (`NonNullableFormBuilder`); adopt Signal Forms once they are stable.
- **NG-019** [Robust] Never call `bypassSecurityTrust*` on content that is not fully under your control, and comment every use.

## Testing

- **NG-020** [Testable] Unit test with the CLI's test runner and `TestBed`; test components through their rendered DOM (role, label, text), not their properties.
- **NG-021** [Testable] Mock HTTP with `provideHttpClientTesting()` and `HttpTestingController`.
- **NG-022** [Testable] Cover critical user journeys with Playwright end-to-end tests (optional per project).
- **NG-023** [Robust] Run `ng lint`, `ng test` and `ng build` before proposing a commit.

## Required config

- Create the app with `npx @angular/cli@22 new <name> --style=css` (CSS-003); keep the generated strict `tsconfig.json` and `angularCompilerOptions` (`strictTemplates: true`).
- Merge the typescript standard's [`tsconfig.snippet.jsonc`](../typescript/config/tsconfig.snippet.jsonc) into `tsconfig.json`.
- ESLint: `ng add angular-eslint`, then add the typescript snippet and the template accessibility rules (`angular.configs.templateAccessibility`).
- Stylelint: see the css standard.
- In `.claude/rules/angular.md`, narrow the `paths:` globs to the app folder if another app also has a `src/app/` folder.

## Delete with this stack

- `docs/standards/coding/angular/`
- `.claude/rules/angular.md`
- The `[stack: angular]` section of `.gitignore`
- The Angular row of the standards map in `AGENTS.md` and of the index in `docs/standards/README.md`
