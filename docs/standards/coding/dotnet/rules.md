# .NET standard: rules

> Applies to: .NET 10 (LTS), ASP.NET Core 10 Web API, EF Core 10, xUnit v3 · Depends on: csharp · Last reviewed: 2026-12-16 · Reasoning: [why.md](why.md)

## Projects

- **NET-001** [Robust] Target `net10.0` in every project, and pin the SDK with a `global.json` (`rollForward: latestFeature`).
- **NET-002** [Robust] Keep the root `Directory.Build.props` settings; suppress a warning only at the line, with a justification, never project-wide without an ADR.
- **NET-003** [Simple] Manage NuGet versions centrally in `Directory.Packages.props`.
- **NET-004** [Simple] Start with two projects, `Name.Api` (endpoints, data access, composition) and `Name.Domain` (entities and business rules, no framework dependencies); add `Name.Infrastructure` only when integrations grow.

## API

- **NET-005** [Simple] Build endpoints with Minimal APIs, one `MapGroup` per feature, registered by a `Map<Feature>Endpoints()` extension method.
  ```csharp
  var orders = app.MapGroup("/api/v1/orders").WithTags("Orders");
  orders.MapGet("/{id}", GetOrder).WithName("GetOrder");
  ```
- **NET-006** [Robust] Return `TypedResults` and declare every outcome in the signature: `Results<Ok<OrderDto>, NotFound>`.
- **NET-007** [Robust] Never expose EF Core entities in the API; use request and response records.
- **NET-008** [Robust] Validate requests at the boundary with data annotations and `builder.Services.AddValidation()`.
- **NET-009** [Robust] Return errors as Problem Details: `AddProblemDetails()`, `UseExceptionHandler()`, and an `IExceptionHandler` that maps domain exceptions to status codes.
- **NET-010** [Clear] Publish OpenAPI with the built-in `AddOpenApi()` / `MapOpenApi()`, and give every endpoint a name, a summary and its response types.
- **NET-011** [Robust] Prefix routes with `/api/v1`; create `v2` only for breaking changes.
- **NET-012** [Robust] Require authorization by default (fallback policy); mark public endpoints explicitly with `AllowAnonymous()`.
- **NET-013** [Robust] Map health checks with `AddHealthChecks()` and `MapHealthChecks("/health")`, including the database.

## Dependency injection, configuration, logging

- **NET-014** [Robust] Register each service with the right lifetime: `Scoped` for `DbContext` and per-request work, `Singleton` only for stateless thread-safe services; never inject a scoped service into a singleton.
- **NET-015** [Clear] Group registrations per feature in `IServiceCollection` extension methods (`services.AddOrders()`).
- **NET-016** [Robust] Bind configuration to options classes, validated at startup: `AddOptions<T>().BindConfiguration("Section").ValidateDataAnnotations().ValidateOnStart()`; never read `IConfiguration` in business code.
- **NET-017** [Robust] Keep secrets out of `appsettings*.json`: use user secrets in development and environment variables or a vault elsewhere.
- **NET-018** [Clear] Log through `ILogger<T>` with message templates (`"Order {OrderId} cancelled", id`), never string interpolation; use `[LoggerMessage]` methods on hot paths.
- **NET-019** [Robust] Call HTTP services through `IHttpClientFactory` typed clients with `AddStandardResilienceHandler()`.

## EF Core

- **NET-020** [Robust] Change the schema only through EF Core migrations; never edit a migration that has been applied to a shared database.
- **NET-021** [Clear] Configure each entity in its own `IEntityTypeConfiguration<T>` class; keep mapping attributes off domain entities.
- **NET-022** [Robust] Use `AsNoTracking()` for read-only queries and project to DTOs with `Select`.
- **NET-023** [Robust] Load related data with `Include` or projection; never enable lazy loading.
- **NET-024** [Robust] Paginate every list query with a stable `OrderBy`, `Skip`/`Take` and a maximum page size.
- **NET-025** [Robust] Use the async EF methods with the request's `CancellationToken` (`ToListAsync(ct)`, `SaveChangesAsync(ct)`).
- **NET-026** [Simple] Use the `DbContext` directly in feature code; add a repository only to hide a complex query that several features share.
- **NET-027** [Robust] Write raw SQL only with `FromSql($"…")` or `ExecuteSql($"…")`, which parameterize; never build SQL by concatenation.

## Testing

- **NET-028** [Testable] Write tests with xUnit v3 and its built-in `Assert`.
- **NET-029** [Testable] Name tests `Method_Scenario_ExpectedResult` (`Cancel_WhenShipped_Throws`), with one test class per class under test.
- **NET-030** [Testable] Test endpoints with `WebApplicationFactory<Program>` against a real SQL Server in Testcontainers; never use the EF Core in-memory provider.
- **NET-031** [Testable] Replace external services with hand-written fakes; use NSubstitute only when a fake is impractical.
- **NET-032** [Testable] Control time in tests with `FakeTimeProvider`.
- **NET-033** [Robust] Run `dotnet format --verify-no-changes`, `dotnet build` and `dotnet test` before proposing a commit.

## Required config

- Root `Directory.Build.props` (already in the template): nullable, warnings as errors, latest recommended analyzers, code style enforced in build.
- Pin the SDK, in the folder that holds the solution: `dotnet new globaljson --sdk-version <10.0.x> --roll-forward latestFeature`
- Central package versions, in the same folder: `dotnet new packagesprops`
- Integration tests need Docker running (Testcontainers).

## Delete with this stack

- `docs/standards/coding/dotnet/`
- `.claude/rules/dotnet.md`
- Root `Directory.Build.props`
- The `[stack: dotnet]` section of `.gitignore`
- The .NET rows of the standards map in `AGENTS.md` and of the index in `docs/standards/README.md`
- The `dotnet` entries in the `allow` list of `.claude/settings.json`
