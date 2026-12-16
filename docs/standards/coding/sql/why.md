# SQL standard: why

The reasoning behind [rules.md](rules.md), indexed by rule ID. SQL Server is the default database
because it pairs naturally with .NET and EF Core. Rules tagged (T-SQL) need adapting for another
database (for example PostgreSQL); the others are portable.

## Naming

### SQL-001
These are EF Core's default names (table named after the `DbSet` property, columns after properties). Matching them means no mapping configuration and no translation between code and database when reading queries or logs.

### SQL-002
A uniform key naming makes joins predictable (`o.CustomerId = c.Id`) and matches EF Core's conventions, which discover relationships from these names.

### SQL-003
EF Core generates exactly these names. A consistent pattern makes constraint violations readable in error messages: `FK_Orders_Customers_CustomerId` says which relationship failed.

### SQL-004
Uppercase keywords separate the language from the data model at a glance; one clause per line makes diffs show which clause changed. Schema qualification avoids name resolution surprises and a small lookup cost.

## Schema

### SQL-005
Hand-made changes are not versioned, not reproducible and not reviewed: environments drift apart and deployments fail. Migrations make the schema part of the code (NET-020).

### SQL-006
In SQL Server the primary key is the clustered index by default, and its value is copied into every other index. A narrow, increasing key keeps indexes small and avoids page splits; random GUIDs fragment the table.

### SQL-007
Foreign keys guarantee that references point to existing rows, which application code alone cannot guarantee under concurrency. SQL Server does not index foreign keys automatically; without an index, joins and deletes on the parent table scan the child table.

### SQL-008
Nullable columns add a third state to every comparison and every piece of code reading them. `NOT NULL` makes the schema state what is always present (GEN-018).

### SQL-009
`float` loses cents. `datetime` has a limited range and 3 ms precision; `datetime2` and `datetimeoffset` are the modern types. `nvarchar(max)` cannot be indexed and is stored off-row; a real maximum length also documents the data.

### SQL-010
The database is the last line of defense: imports, scripts, bugs and concurrent requests can bypass application validation. A unique constraint is the only reliable way to prevent duplicates under concurrency.

### SQL-011
During a deployment, the old app version runs against the new schema for a while (and during a rollback, the reverse). A rename or drop in one step breaks the running version. Expand-then-contract keeps both versions working.

### SQL-012
EF Core generates correct SQL for what the model says, but the model may say something unintended: a rename detected as drop-and-add loses a column's data. Reading the script before it runs catches this.

## Queries

### SQL-013
Concatenating values into SQL enables SQL injection. Parameters also let SQL Server reuse execution plans. `EXEC(@sql)` with concatenated values is just as dangerous as application-side concatenation.

### SQL-014
`SELECT *` returns columns the code does not need, breaks when columns are added or reordered, and prevents covering indexes from being used.

### SQL-015
A function applied to a column prevents the use of an index on it ("non-sargable"), forcing a scan of the whole table. Rewriting the condition as a range on the raw column lets the index work.

### SQL-016
Without `ORDER BY`, SQL Server returns rows in whatever order is cheapest, which can change between executions. Pagination without a stable order returns duplicate or missing rows (NET-024).

### SQL-017
Relational engines are optimized for set operations; row-by-row processing is often orders of magnitude slower and harder to read.

### SQL-018
Without a transaction, a failure halfway leaves data half-changed. In SQL Server, many errors do not abort the transaction by default; `XACT_ABORT ON` makes any error roll back the whole transaction.

### SQL-019
Old-style joins in the `WHERE` clause mix join conditions with filters and make missing conditions (accidental cross joins) easy to overlook. Qualified columns stay correct when a column with the same name is added to another table.

### SQL-020
In SQL, `NULL = NULL` is not true, it is unknown, so `= NULL` never matches anything. The bug is silent: the query just returns no rows.

### SQL-021
`NOLOCK` reads uncommitted data and can return rows twice or skip them. Read committed snapshot isolation gives readers a consistent view without blocking writers, which is what `NOLOCK` is usually used for.

### SQL-022
Every index speeds up some reads and slows down every write and uses storage. Indexes chosen from execution plans and Query Store data address real slow queries.

## Logic and security

### SQL-023
Logic in application code is versioned with the code, testable with unit tests, and visible to developers reading the feature. Triggers run invisibly as a side effect of other statements (GEN-014). Stored procedures remain a valid tool for heavy set-based processing.

### SQL-024
If the application is compromised (for example through SQL injection), its database permissions are what the attacker gets. Schema changes need elevated rights only during migrations, so the running app should not have them.

### SQL-025
Only a real database enforces constraints, transactions, collations and the actual SQL dialect. Testcontainers makes a real SQL Server cheap to start in tests (NET-030).
