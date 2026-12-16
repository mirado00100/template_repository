# .NET standard: why

The reasoning behind [rules.md](rules.md), indexed by rule ID. This standard covers the platform and
frameworks; the C# language rules are in the [csharp standard](../csharp/rules.md).

## Projects

### NET-001
.NET 10 is the current Long Term Support release (supported until November 2028); STS releases are supported for two years only. `global.json` makes every machine and CI use the same SDK, while `latestFeature` still accepts security patches.

### NET-002
Nullable checks, warnings as errors and analyzers catch whole classes of bugs at build time. Disabling one project-wide hides every future occurrence, not just the one that was annoying; a local suppression with a reason keeps the rest protected.

### NET-003
With several projects, versions drift: two projects reference two versions of the same package and fail in confusing ways. Central Package Management keeps one version per package, in one file.

### NET-004
A full clean architecture split (Api, Application, Domain, Infrastructure) is heavy for most projects and spreads one feature across four projects. Separating only the domain keeps business rules framework-free and testable (STRUCT-012); data access lives with the endpoints until its size justifies its own project (GEN-001).

## API

### NET-005
Minimal APIs are Microsoft's recommended approach for new HTTP APIs: less ceremony than controllers, better performance, and full support for validation, OpenAPI and authorization. Groups per feature keep routes, tags and policies in one place, matching feature folders (STRUCT-011).

### NET-006
`TypedResults` with a `Results<…>` signature lets the compiler check every return, makes the outcomes readable in the signature, and feeds OpenAPI with exact response types.

### NET-007
Exposing entities couples the public contract to the database schema: renaming a column breaks clients, and navigation properties can leak data or cause serialization cycles. DTO records define exactly what the API promises.

### NET-008
.NET 10 validates Minimal API parameters with data annotations once `AddValidation()` is registered, and returns a standard validation response. It is built in (GEN-002); add a library such as FluentValidation only for rules annotations cannot express, through an ADR.

### NET-009
Problem Details (RFC 9457) is the standard error format for HTTP APIs, understood by clients and tools. A central exception handler keeps error mapping in one place and stops stack traces from leaking to clients.

### NET-010
OpenAPI is the contract that web and mobile clients are generated or written against. The built-in generator (OpenAPI 3.1 in .NET 10) needs no extra package; names and summaries make the generated document and clients readable.

### NET-011
Clients, especially mobile apps that users do not update, keep calling old routes for a long time. Versioning from the start makes it possible to introduce a breaking change without breaking existing clients.

### NET-012
A fallback policy means a forgotten attribute results in a locked endpoint (safe failure), not an open one. Public endpoints become an explicit, reviewable decision.

### NET-013
Load balancers, container orchestrators and monitoring need a cheap way to know whether the app and its database are working.

## Dependency injection, configuration, logging

### NET-014
A scoped service captured by a singleton lives forever: a `DbContext` shared across requests corrupts data and is not thread-safe. ASP.NET Core detects some of these mistakes in development; the rule prevents the rest.

### NET-015
`Program.cs` stays short and readable, and each feature's registrations sit next to the feature, so adding or removing a feature touches one place.

### NET-016
Options classes are typed, testable and validated. `ValidateOnStart` makes a missing or wrong setting fail at startup, not at the first request that needs it hours later (GEN-016).

### NET-017
`appsettings.json` is committed; anything in it is in git history forever (GEN-021). User secrets live outside the repository; environment variables and vaults are the standard for deployed environments.

### NET-018
Message templates produce structured logs: `OrderId` becomes a searchable field instead of text inside a string. Interpolation builds the string even when the level is disabled; `[LoggerMessage]` methods are generated at compile time with no allocation.

### NET-019
Creating `HttpClient` instances by hand exhausts sockets or ignores DNS changes. The factory manages handlers correctly, and the standard resilience handler adds timeouts, retries and a circuit breaker in one line (GEN-023).

## EF Core

### NET-020
Migrations are versioned, reviewable and reproducible in every environment. Editing an applied migration makes databases that already ran it differ from new ones, which breaks deployments silently.

### NET-021
Configuration classes keep mapping details (column types, keys, indexes) in one place per entity and out of the domain model, which stays free of persistence concerns (STRUCT-012).

### NET-022
Change tracking costs memory and CPU and is useless for reads. Projecting with `Select` loads only the needed columns and produces the DTO directly.

### NET-023
Lazy loading issues one query per accessed navigation property, often inside a loop (the N+1 problem), and hides database calls inside property getters (GEN-014).

### NET-024
An unpaginated list works in development and times out in production when the table grows. Without a stable order, pages overlap or skip rows.

### NET-025
Synchronous database calls block threads under load. The cancellation token stops abandoned queries (CS-018).

### NET-026
`DbContext` is already a unit of work and `DbSet<T>` is already a repository. Generic repositories on top of them add code and hide useful EF features (projection, `Include`) for no gain.

### NET-027
SQL injection remains one of the most common vulnerabilities. EF's interpolated-string methods turn interpolated values into SQL parameters automatically; concatenation does not.

## Testing

### NET-028
xUnit is the most widely used .NET test framework and the one Microsoft's own projects use; v3 is its current major version. Its built-in `Assert` is enough and avoids an assertion library dependency (several popular ones changed to commercial licenses).

### NET-029
The name tells what broke without opening the test (GEN-030). One test class per class keeps tests easy to find.

### NET-030
`WebApplicationFactory` runs the real app in memory, including routing, validation and serialization. The EF in-memory provider is not a relational database: it ignores constraints, transactions and SQL translation, so tests pass and production fails. Testcontainers starts a real SQL Server in Docker for each test run.

### NET-031
Fakes test outcomes and survive refactoring (GEN-031). When a fake would be heavy, NSubstitute has the simplest syntax among .NET mocking libraries.

### NET-032
`FakeTimeProvider` (package `Microsoft.Extensions.TimeProvider.Testing`) lets tests set and advance time, so expiry and scheduling logic is tested deterministically (CS-015, GEN-029).

### NET-033
These three commands are what CI would run. Running them locally before proposing a commit keeps `develop` green (WF-002, GEN-033).
