# C# standard: why

The reasoning behind [rules.md](rules.md), indexed by rule ID. Many rules are also enforced by the
analyzers and `.editorconfig`; the document explains them and covers what tools cannot check.

## Naming and layout

### CS-001
These are Microsoft's .NET naming conventions, used by the base class library and nearly every .NET codebase. Following them makes project code look like the framework code it calls, and the `.editorconfig` enforces the field and interface rules.

### CS-002
The suffix tells callers at a glance that the method must be awaited, which avoids forgotten `await`s. It is the framework convention (`ToListAsync`, `SaveChangesAsync`). Exception: ASP.NET Core endpoint handlers and test methods, where no caller reads the name.

### CS-003
File-scoped namespaces remove one level of indentation from every file. Matching the folder path and one type per file make any type findable from its name alone.

### CS-004
`var` removes noise when the type is visible (`var order = new Order()`), but hides information when it is not (`var result = Process()`). The rule keeps code short without making the reader guess.

### CS-005
Braceless bodies invite the classic bug of adding a second line that looks inside the `if` but is not. Braces cost nothing and make diffs cleaner.

### CS-006
Every public member is a promise to callers that is hard to change later. Narrow visibility keeps the surface small and lets you refactor freely; the compiler then tells you exactly who depends on what.

## Types

### CS-007
Nullable reference types turn null-reference bugs into compile-time warnings (errors, with warnings as errors). The `!` operator silences the check without making the value safe, so each use needs a proof.

### CS-008
Records give value equality, immutability with `init`, readable `ToString()` and `with` copies for free. `required` makes the compiler check that every property is set when the object is created.

### CS-009
Sealed classes cannot be inherited by accident, which keeps their behavior predictable (GEN-005), and they allow small runtime optimizations. Unseal a class when inheritance is actually designed for it.

### CS-010
`Transfer(Guid from, Guid to)` lets callers swap the arguments without any error. With `CustomerId` and `OrderId` types, the compiler catches it (GEN-018). A `readonly record struct` costs no allocation.

### CS-011
Primary constructors remove the boilerplate of constructor + fields for injected services. Their parameters are mutable captures, so reassigning them would silently change state used by every method.

### CS-012
An enum documents the allowed values and the compiler checks them. Throwing in the default arm makes a newly added value fail loudly instead of falling through to wrong behavior.

### CS-013
Switch expressions and patterns state all the cases in one place, return a value, and produce compiler warnings when a case is missing.

### CS-014
Read-only interfaces prevent callers from modifying an object's internal list. Never returning `null` removes a null check from every caller; `[]` is a collection expression for an empty collection.

### CS-015
Floating-point types (`double`) cannot represent amounts like 0.1 exactly, which causes rounding errors in money. `DateTime.Now` depends on the server's time zone and cannot be controlled in tests; `DateTimeOffset` keeps the offset, and `TimeProvider` (with `FakeTimeProvider` in tests) makes time injectable (GEN-029).

### CS-016
`const` values are compiled into callers, so they are only safe for values that never change. Mutable static state is shared by every request and every test, which causes concurrency and test-order bugs (GEN-027).

## Async

### CS-017
Blocking on async code wastes threads and can deadlock. It also hides the asynchrony from callers, who then cannot cancel or compose the operation.

### CS-018
Without cancellation, a request the client has abandoned keeps consuming database and network resources. Passing the token on is what makes cancellation actually reach the I/O.

### CS-019
Exceptions thrown from `async void` methods cannot be caught by the caller and crash the process. They also cannot be awaited, so callers cannot know when they finish.

### CS-020
Undisposed connections, streams and handles leak until the garbage collector runs, if ever. `using` declarations dispose at the end of the scope, even when an exception is thrown.

## Errors

### CS-021
The built-in guards are one line, consistent, and produce correct exception types and parameter names. They implement fail-fast at public boundaries (GEN-016).

### CS-022
A specific exception type tells the handler what happened and lets it react (for example, map `OrderNotFoundException` to HTTP 404). Catching `Exception` in business code also catches bugs (null references, invalid casts) and hides them (GEN-017).

### CS-023
`throw ex;` resets the stack trace to the rethrow point, losing where the error actually happened. `throw;` preserves it.

### CS-024
Exceptions are slow and invisible in method signatures; using them for normal outcomes turns control flow into hidden jumps. An expected outcome is part of the method's contract, so it belongs in the return type.

## Collections and strings

### CS-025
LINQ states what is computed (`orders.Where(o => o.IsPaid).Sum(o => o.Total)`) rather than how. Side effects inside LINQ lambdas are surprising because of deferred execution; a loop makes them explicit.

### CS-026
An `IEnumerable<T>` may be a lazy query: enumerating it twice runs the query, or the database call, twice, and may return different results.

### CS-027
Culture-sensitive comparisons give different results on different machines (the Turkish "I" problem). Identifiers, keys and protocol values must compare the same everywhere.

### CS-028
Interpolation is the most readable form and is optimized by the compiler. Repeated concatenation in a loop creates a new string each time; `StringBuilder` avoids that.
