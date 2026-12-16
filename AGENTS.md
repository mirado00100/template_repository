# AGENTS.md

Instructions for AI coding agents working in this repository.

## Project overview

<!-- TODO: What the project is, its apps (api, web, mobile), and where each lives. -->

## Commands

<!-- TODO: Replace with the project's real commands. -->

| Task | Command |
|---|---|
| Build | |
| Test | |
| Lint / format | |
| Run locally | |

## Standards map

Always follow [general](docs/standards/general/rules.md) and [workflow](docs/standards/workflow/rules.md).
Before working on a file, read the standards for its type:

| Files | Read |
|---|---|
| `*.cs`, `*.csproj`, `*.sln`, `*.slnx` | `docs/standards/coding/csharp/rules.md`, `docs/standards/coding/dotnet/rules.md` |
| `*.sql`, EF Core migrations | `docs/standards/coding/sql/rules.md` |
| `*.html` | `docs/standards/coding/html/rules.md` |
| `*.css`, `*.scss` | `docs/standards/coding/css/rules.md` |
| `*.js`, `*.mjs`, `*.cjs`, `*.jsx` | `docs/standards/coding/javascript/rules.md` |
| `*.ts`, `*.tsx` | `docs/standards/coding/javascript/rules.md`, `docs/standards/coding/typescript/rules.md` |
| React web components (`*.jsx`, `*.tsx`) | `docs/standards/coding/react/rules.md` |
| Angular files (`*.component.*`, `*.service.ts`, …) | `docs/standards/coding/angular/rules.md` |
| React Native / Expo app | `docs/standards/coding/react/rules.md`, `docs/standards/coding/react-native/rules.md` |
| New app, folder or project file | `docs/standards/structure/rules.md` |
| `*.md`, `docs/**` | `docs/standards/documentation/rules.md` |
| `AGENTS.md`, `CLAUDE.md`, `.claude/**` | `docs/standards/ai-harness/rules.md` |

When a rule applies to your change, cite its ID (e.g. `CS-012`) in explanations and reviews.

## Working rules

- Never run `git commit`, and never stage files (`git add`, `git rm`, `git mv`). The developer commits.
- End each task with a proposed commit message in the format `type: summary` (see workflow standard).
- Ask before adding a dependency (package, library, tool).
- Ask before changing a standard in `docs/standards/`; change `rules.md` and `why.md` together.
- Never read or print secrets (`.env*`, keys, certificates, `secrets/`).
- Prefer the simplest change that solves the problem; do not refactor unrelated code.
