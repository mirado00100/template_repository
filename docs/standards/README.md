# Standards

How code, workflow, documentation and AI assistance are done in this project.

All standards serve four principles, defined in [general](general/rules.md):
**Simple · Clear · Robust · Testable**.

## Index

| Standard | Prefix | Covers |
|---|---|---|
| [general](general/rules.md) | `GEN` | The four principles, applied to all code |
| [structure](structure/rules.md) | `STRUCT` | Repository layouts (single-app, monorepo) |
| [workflow](workflow/rules.md) | `WF` | Branches, commit messages, releases, updating standards |
| [documentation](documentation/rules.md) | `DOC` | README, changelog, ADRs, docs folders, code comments |
| [ai-harness](ai-harness/rules.md) | `AI` | `AGENTS.md`, `CLAUDE.md`, `.claude/` |
| [coding/csharp](coding/csharp/rules.md) | `CS` | C# language |
| [coding/dotnet](coding/dotnet/rules.md) | `NET` | ASP.NET Core Web API, EF Core, xUnit |
| [coding/sql](coding/sql/rules.md) | `SQL` | SQL Server (T-SQL) |
| [coding/html](coding/html/rules.md) | `HTML` | Markup, semantics, accessibility |
| [coding/css](coding/css/rules.md) | `CSS` | Styles, Stylelint |
| [coding/javascript](coding/javascript/rules.md) | `JS` | JavaScript language, ESLint, Prettier |
| [coding/typescript](coding/typescript/rules.md) | `TS` | TypeScript typing |
| [coding/react](coding/react/rules.md) | `REACT` | React (web), Vitest, Testing Library |
| [coding/angular](coding/angular/rules.md) | `NG` | Angular |
| [coding/react-native](coding/react-native/rules.md) | `RN` | React Native with Expo, Jest |

## Stack dependencies

A stack's rules build on the stacks it depends on. Do not delete a stack that a kept stack depends on.
If react is kept only for react-native, html and css can still be deleted.

| Stack | Depends on |
|---|---|
| csharp | — |
| dotnet | csharp |
| sql | — |
| html | — |
| css | — |
| javascript | — |
| typescript | javascript |
| react | typescript, html, css |
| angular | typescript, html, css |
| react-native | react, typescript (not html or css) |

## How a standard is written

Each standard is a folder with two files that share rule IDs:

- `rules.md`: the rules, short, for people and AI agents. Agents load only this file.
- `why.md`: the reasoning, exceptions and longer examples, under the same IDs.

Format of `rules.md`:

- Header: `Applies to:` (versions), `Depends on:` (coding standards only) and `Last reviewed:` (date).
- One line per rule, imperative, tagged with the principle it serves (`[Simple]`, `[Clear]`, `[Robust]` or `[Testable]`):
  `- **CS-012** [Robust] Use async all the way down; never call .Result or .Wait().`
- Optionally, an indented example of at most 3 lines under a rule.
- `why.md` explains each rule under a `### CS-012` heading.
- Soft cap: about 40 rules or 200 lines. Above it, split the file or move rules into tool configs.
- IDs are never reused. A deprecated rule is struck through (`~~CS-007: …~~`), not renumbered.
- Coding standards end with two sections: **Required config** and **Delete with this stack**.

How to change a standard: see the workflow standard.
