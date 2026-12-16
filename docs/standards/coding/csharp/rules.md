# C# standard: rules

> Applies to: C# 14, .NET 10 (LTS) · Depends on: — · Last reviewed: 2026-12-16 · Reasoning: [why.md](why.md)

## Naming and layout

- **CS-001** [Clear] Use .NET naming: PascalCase for types, methods, properties and constants; camelCase for locals and parameters; `_camelCase` for private fields; `I` prefix for interfaces.
- **CS-002** [Clear] Suffix methods that return `Task` or `ValueTask` with `Async`.
- **CS-003** [Simple] Use file-scoped namespaces that match the folder path, and one public type per file.
- **CS-004** [Clear] Use `var` when the type is obvious from the right-hand side; write the type otherwise.
- **CS-005** [Robust] Always use braces, even for single-statement bodies.
- **CS-006** [Clear] Keep members `private` and types `internal` by default; widen visibility only when another type or project needs it.

## Types

- **CS-007** [Robust] Keep nullable reference types enabled; never use the `!` operator except in tests, or with a comment proving the value is not null.
- **CS-008** [Robust] Use `record` types for immutable data (DTOs, value objects, messages), with `required` and `init` properties.
- **CS-009** [Robust] Mark classes `sealed` unless they are designed for inheritance.
- **CS-010** [Robust] Wrap primitives in small value types when two values of the same type could be swapped: `OrderId`, `CustomerId`, `Email`.
  ```csharp
  public readonly record struct OrderId(Guid Value);
  ```
- **CS-011** [Simple] Use primary constructors for dependency injection; never reassign their parameters.
- **CS-012** [Robust] Use enums for closed sets of values; in a `switch` over one, handle every value and throw in the default arm.
- **CS-013** [Clear] Prefer `switch` expressions and pattern matching over `if`/`else` chains on a value or type.
- **CS-014** [Robust] Expose collections as `IReadOnlyList<T>` or `IReadOnlyCollection<T>`; return an empty collection (`[]`), never `null`.
- **CS-015** [Robust] Use `decimal` for money and `DateTimeOffset` for points in time; get the current time from an injected `TimeProvider`, never `DateTime.Now`.
- **CS-016** [Clear] Use `const` for compile-time constants and `static readonly` for other constants; keep no mutable static state.

## Async

- **CS-017** [Robust] Use async all the way down; never call `.Result`, `.Wait()` or `.GetAwaiter().GetResult()`.
- **CS-018** [Robust] Accept a `CancellationToken` as the last parameter of every async method that does I/O, and pass it on.
- **CS-019** [Robust] Never write `async void`, except for event handlers.
- **CS-020** [Robust] Dispose every `IDisposable` and `IAsyncDisposable` with a `using` or `await using` declaration.

## Errors

- **CS-021** [Robust] Validate public method arguments with the built-in guards: `ArgumentNullException.ThrowIfNull`, `ArgumentException.ThrowIfNullOrWhiteSpace`, `ArgumentOutOfRangeException.ThrowIfNegative`.
- **CS-022** [Robust] Throw specific exceptions (built-in or domain-specific); never throw `Exception`, and catch `Exception` only in a top-level handler.
- **CS-023** [Robust] Rethrow with `throw;`, never `throw ex;`.
- **CS-024** [Clear] Use exceptions for unexpected failures only; return a value (`null`, `bool` with `TryX`, or a result type) for expected outcomes such as "not found".

## Collections and strings

- **CS-025** [Clear] Use LINQ to query and transform collections; use a loop when the body has side effects.
- **CS-026** [Robust] Materialize (`ToList()`) an `IEnumerable<T>` before enumerating it more than once.
- **CS-027** [Robust] Compare strings with an explicit `StringComparison` (`Ordinal` or `OrdinalIgnoreCase` for identifiers).
- **CS-028** [Clear] Build strings with interpolation (`$"…"`); use `StringBuilder` only in loops.

## Required config

- Root `.editorconfig`: keep the `[stack: csharp]` section (naming and style rules, read by the IDE and by `dotnet format`).
- Root `Directory.Build.props`: see the dotnet standard.
- Check formatting with `dotnet format --verify-no-changes`.

## Delete with this stack

Also delete the **dotnet** stack, which depends on this one.

- `docs/standards/coding/csharp/`
- `.claude/rules/csharp.md`
- The `[stack: csharp]` section of `.editorconfig`
- The C# row of the standards map in `AGENTS.md` and of the index in `docs/standards/README.md`
