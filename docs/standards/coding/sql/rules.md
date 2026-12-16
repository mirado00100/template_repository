# SQL standard: rules

> Applies to: SQL Server 2022+ and Azure SQL (T-SQL) · Depends on: — · Last reviewed: 2026-12-16 · Reasoning: [why.md](why.md)

Rules tagged **(T-SQL)** are specific to SQL Server; the others apply to any relational database.

## Naming

- **SQL-001** [Clear] Name tables in PascalCase plural (`Orders`), and columns in PascalCase matching the C# property (`CreatedAt`).
- **SQL-002** [Clear] Name primary keys `Id` and foreign keys `<Entity>Id` (`CustomerId`).
- **SQL-003** [Clear] Name constraints and indexes `PK_Orders`, `FK_Orders_Customers_CustomerId`, `IX_Orders_CustomerId`, `UQ_…`, `CK_…`, `DF_…`.
- **SQL-004** [Clear] Write keywords in UPPERCASE, one clause per line, and qualify objects with their schema (`dbo.Orders`).

## Schema

- **SQL-005** [Robust] Change the schema only through versioned migrations (EF Core); never by hand on a shared database.
- **SQL-006** [Robust] Give every table a primary key on a narrow, ever-increasing column (`int`/`bigint` identity, or a sequential GUID). (T-SQL)
- **SQL-007** [Robust] Declare a foreign key for every relationship, and index every foreign key column.
- **SQL-008** [Robust] Make columns `NOT NULL` unless the absence of a value has a meaning.
- **SQL-009** [Robust] Use precise types: `decimal(p,s)` for money, `datetime2` or `datetimeoffset` (never `datetime`), `nvarchar(n)` with a real maximum length, `bit` for booleans. (T-SQL)
- **SQL-010** [Robust] Enforce critical invariants in the database with `UNIQUE` and `CHECK` constraints, in addition to application validation.
- **SQL-011** [Robust] Make each migration compatible with the app version already running: expand (add nullable or defaulted column), deploy, backfill, then contract (constrain, drop) in a later migration.
- **SQL-012** [Robust] Review the SQL of every migration (`dotnet ef migrations script`) before it runs on a shared database.

## Queries

- **SQL-013** [Robust] Pass every value as a parameter; in dynamic SQL use `sp_executesql` with parameters, never concatenation. (T-SQL)
- **SQL-014** [Robust] List columns explicitly; never `SELECT *` in application code, views or procedures.
- **SQL-015** [Robust] Keep predicates index-friendly: no functions on columns in `WHERE` or `JOIN`.
  ```sql
  WHERE o.CreatedAt >= @From AND o.CreatedAt < @To   -- not YEAR(o.CreatedAt) = 2026
  ```
- **SQL-016** [Robust] Add `ORDER BY` whenever order matters, and always with `OFFSET … FETCH` pagination.
- **SQL-017** [Simple] Use set-based statements; never cursors or row-by-row loops.
- **SQL-018** [Robust] Wrap multi-statement changes in a transaction, with `SET XACT_ABORT ON` in scripts and procedures. (T-SQL)
- **SQL-019** [Clear] Use explicit `JOIN … ON` syntax, short meaningful table aliases, and alias-qualified columns in multi-table queries.
- **SQL-020** [Robust] Compare with `NULL` using `IS NULL` / `IS NOT NULL`, never `=` or `<>`.
- **SQL-021** [Robust] Never use `NOLOCK` hints; enable `READ_COMMITTED_SNAPSHOT` on the database instead. (T-SQL)
- **SQL-022** [Robust] Add indexes for measured queries (execution plans, Query Store), not speculatively.

## Logic and security

- **SQL-023** [Simple] Keep business logic in application code; use stored procedures only for proven performance needs, and no triggers, each exception recorded in an ADR.
- **SQL-024** [Robust] Give the application login least privilege (data read/write only, never `db_owner` or `sa`); run migrations with a separate account.
- **SQL-025** [Testable] Test migrations and data access against a real SQL Server (Testcontainers), never an in-memory substitute.

## Required config

- Root `.editorconfig`: keep the `[stack: sql]` section.
- No SQL linter yet (SQLFluff is listed in `IMPROVEMENTS.md` of the template).

## Delete with this stack

- `docs/standards/coding/sql/`
- `.claude/rules/sql.md`
- The `[stack: sql]` section of `.editorconfig`
- The SQL row of the standards map in `AGENTS.md` and of the index in `docs/standards/README.md`
