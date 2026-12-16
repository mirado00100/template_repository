# General standard: rules

> Applies to: all code, all languages · Last reviewed: 2026-12-16 · Reasoning: [why.md](why.md)

Four principles, in priority order when they conflict: **Robust**, then **Clear**, then **Simple**, then **Testable**.
Every other standard builds on these rules.

## Simple

- **GEN-001** [Simple] Solve the current requirement only; do not build for hypothetical future needs.
- **GEN-002** [Simple] Use the language's standard library and the framework's built-ins before adding a dependency.
- **GEN-003** [Simple] Give each function one job; if describing it needs "and", split it.
- **GEN-004** [Simple] Keep functions short (aim for 30 lines or fewer) and nesting shallow (3 levels or fewer); use early returns.
  ```
  if (order is null) return NotFound();   // guard first, main path unindented
  ```
- **GEN-005** [Simple] Prefer composition and plain functions over inheritance hierarchies.
- **GEN-006** [Simple] Tolerate duplication twice; extract a shared abstraction on the third occurrence.
- **GEN-007** [Simple] Delete dead code, commented-out code and unused dependencies; git keeps the history.

## Clear

- **GEN-008** [Clear] Name things by intent, using the domain terms from `GLOSSARY.md`; no abbreviations except universal ones (`id`, `url`, `http`).
- **GEN-009** [Clear] Name booleans as questions: `isActive`, `hasAccess`, `canEdit`.
- **GEN-010** [Clear] Name functions with verbs and types with nouns.
- **GEN-011** [Clear] Replace magic numbers and strings with named constants or enums.
- **GEN-012** [Clear] Write comments that explain why, not what; if code needs a "what" comment, rename or extract instead.
- **GEN-013** [Clear] Let formatters and linters decide layout; never hand-format against them.
- **GEN-014** [Clear] Make side effects visible in names: `saveOrder()` writes, `getOrder()` never does.

## Robust

- **GEN-015** [Robust] Validate all input at system boundaries (API, UI forms, files, environment); trust it inside.
- **GEN-016** [Robust] Fail fast on invalid state with an explicit error; never continue silently.
- **GEN-017** [Robust] Never swallow errors; catch only to handle, add context, or translate them.
- **GEN-018** [Robust] Make illegal states unrepresentable with types, enums and non-nullable values.
- **GEN-019** [Robust] Prefer immutable data; mutate only local state.
- **GEN-020** [Robust] Turn on the compiler's strictest null checks and handle absent values explicitly.
- **GEN-021** [Robust] Never put secrets in code, committed config or logs; read them from environment variables or a secret store.
- **GEN-022** [Robust] Log with context (operation, ids) at the right level; never log secrets or personal data.
- **GEN-023** [Robust] Treat every external call as fallible: set timeouts, support cancellation, handle failures.
- **GEN-024** [Robust] Commit lock files and update dependencies deliberately, one change at a time.

## Testable

- **GEN-025** [Testable] Test every behavior change; start every bug fix with a failing test that reproduces it.
- **GEN-026** [Testable] Keep business logic pure and separate from I/O (database, HTTP, UI, clock, randomness).
- **GEN-027** [Testable] Pass dependencies in (constructor or parameters); no hidden globals or stateful singletons.
- **GEN-028** [Testable] Test behavior through public interfaces, not private members or implementation details.
- **GEN-029** [Testable] Make tests deterministic: no real clock, network, randomness or dependence on test order.
- **GEN-030** [Testable] Test one behavior per test, named after it (`returns_404_when_order_missing`), structured Arrange, Act, Assert.
- **GEN-031** [Testable] Prefer fakes and in-memory implementations to mocks; mock only boundaries you do not own.
- **GEN-032** [Testable] Write many fast unit tests for logic, fewer integration tests for wiring, and end-to-end tests only for critical paths.
- **GEN-033** [Testable] Make sure tests and linters pass before proposing a commit.
