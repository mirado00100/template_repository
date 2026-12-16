# General standard: why

The reasoning behind [rules.md](rules.md), indexed by rule ID.

## The four principles

- **Simple:** the least code and the fewest concepts that solve the problem. Every line is a line to read, test and maintain.
- **Clear:** a reader (human or AI agent) understands the code without asking its author.
- **Robust:** the code behaves correctly under bad input, failures and change, and fails loudly when it cannot.
- **Testable:** behavior can be checked automatically, quickly and reliably.

**Priority:** Robust comes first because incorrect software has no value. Clear comes next because code is read far more often than it is written. Simple usually follows from Clear. Testable rarely conflicts with the others; when it does (for example, adding an interface only for a test), prefer the design that stays simple and test at a higher level.

## Simple

### GEN-001
Speculative features cost twice: once to build, and again whenever they are in the way of the real requirement when it arrives, which is usually different from what was imagined. Design for change by keeping code small and well-tested, not by anticipating it.

### GEN-002
Every dependency adds updates, security advisories, licensing questions and learning cost. Built-ins are documented, maintained and known to every developer and AI agent. Add a dependency when it saves substantial, risky work (cryptography, date handling, parsing), and ask first.

### GEN-003
A function with one job has one reason to change, one name that tells the truth, and a small set of tests. "Validate and save" becomes `validate()` and `save()`, each reusable and testable alone.

### GEN-004
Short functions fit in one screen and in a reader's head. Deep nesting hides the main path; guard clauses (early returns) put exceptional cases first and leave the main path unindented. The limits are guides, not hard caps: a long `switch` mapping values can be fine.

### GEN-005
Inheritance couples a child to every detail of its parent; changes to the base class ripple unpredictably. Composition (an object holding collaborators) and plain functions keep pieces independent and replaceable. Inheritance is still fine for framework extension points (e.g. a `DbContext`, a controller base class).

### GEN-006
Abstracting on the first duplication often captures the wrong shape, because two cases rarely show what varies. By the third occurrence, the common part is visible. A wrong abstraction costs more than duplication.

### GEN-007
Dead code is read, searched, maintained and misunderstood, and it misleads AI agents into reusing it. Commented-out code is never uncommented in practice. Version control keeps everything, so delete without fear.

## Clear

### GEN-008
Names are the main documentation of code. Domain terms shared with the business (recorded in `GLOSSARY.md`) avoid translation errors between what people say and what code does. Abbreviations save typing once and cost reading forever.

### GEN-009
`if (isActive)` reads like a sentence; `if (active)` or `if (flag)` makes the reader guess whether it is a state, an action or a setting.

### GEN-010
Functions do things (`calculateTotal`), types are things (`Invoice`). This makes calls read as actions on objects and keeps responsibilities visible.

### GEN-011
`if (status == 3)` hides meaning and breaks silently when the value changes. `OrderStatus.Shipped` is searchable, type-checked and self-explaining.

### GEN-012
Code says what it does; only comments can say why: the business rule, the workaround, the rejected alternative. "What" comments duplicate the code and go stale. A better name or an extracted function usually removes the need for them.

### GEN-013
Formatting debates waste review time and create noisy diffs. Automated formatters (Prettier, `dotnet format`) make every file look the same, so diffs show only real changes.

### GEN-014
Hidden side effects cause the worst bugs: a "getter" that writes to the database runs in a loop or a retry and corrupts data. Names that reveal effects let readers predict behavior.

## Robust

### GEN-015
Boundaries are where untrusted data enters: user input, HTTP requests, files, environment variables. Validating there once means internal code can rely on valid data and stay simple, instead of re-checking defensively everywhere.

### GEN-016
An error at the point of failure is easy to diagnose. Continuing with invalid state moves the failure far from its cause, or corrupts data without any failure at all.

### GEN-017
An empty `catch` turns a visible bug into an invisible one. Catch an error only when you can do something useful: recover, retry, add context for the logs, or translate it into a domain error. Otherwise let it propagate to a global handler.

### GEN-018
If the type system cannot express an invalid state, no code can create one, and no test is needed for it. Example: an `OrderStatus` enum instead of a free string; a non-nullable `Email` value type instead of a nullable string checked everywhere.

### GEN-019
Shared mutable state is the main source of concurrency bugs and of "who changed this?" debugging. Immutable data can be shared and cached safely. Local mutation inside a function is harmless.

### GEN-020
Null references are the most common runtime error. C# nullable reference types and TypeScript `strict` mode turn them into compile-time errors.

### GEN-021
Committed secrets stay in git history forever and leak through forks, logs and AI tools. Environment variables and secret stores (user secrets, vaults, CI secrets) keep them out of the repository.

### GEN-022
Logs are only useful if they say what happened, to which entity, and how severe it is. Logging secrets or personal data creates security and privacy (GDPR) incidents.

### GEN-023
Networks, databases and third-party services fail and slow down. A call without a timeout can hang a whole request pipeline; a call without error handling turns a partial outage into a crash.

### GEN-024
Lock files make builds reproducible: the same versions on every machine and in CI. Updating one dependency at a time makes it obvious which update broke something.

## Testable

### GEN-025
Tests are the only proof that behavior works and keeps working. A failing test written before a bug fix proves the bug exists, proves the fix works, and prevents regression.

### GEN-026
Pure logic (input in, output out) is trivial to test, with no setup or mocks. Pushing I/O to the edges ("functional core, imperative shell") keeps most of the code pure.

### GEN-027
Dependencies passed in can be replaced in tests by fakes. Hidden globals and static state make tests depend on each other and on the environment.

### GEN-028
Tests bound to implementation details break on every refactoring, even when behavior is unchanged, which discourages refactoring. Tests through the public interface only break when behavior breaks.

### GEN-029
A flaky test is worse than no test: people learn to ignore failures. Inject the clock, random generator and network so tests control them.

### GEN-030
One behavior per test makes a failure point to one cause. A descriptive name tells what broke without reading the test. Arrange, Act, Assert is a structure every reader recognizes.

### GEN-031
Mocks verify calls, so they couple tests to implementation. Fakes (e.g. an in-memory repository) verify outcomes. Mocking types you do not own also mocks behavior you may have misunderstood.

### GEN-032
The test pyramid: unit tests are fast and precise, integration tests catch wiring and configuration errors, end-to-end tests are slow and brittle. Invest accordingly.

### GEN-033
A commit with failing tests breaks the branch for everyone, and makes `git bisect` useless. This applies to AI agents too: they run the checks before proposing a commit message.
