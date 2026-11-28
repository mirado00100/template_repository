# <PROJECT_NAME>

<One-sentence description of the project.>

## Getting started

<!-- TODO(bootstrap): install / run / test instructions -->

See [AGENTS.md](AGENTS.md) for commands and [docs/](docs/) for vision, architecture and decisions.

## License

<!-- TODO(license): <SPDX-ID> © <YEAR> <HOLDER>, see [LICENSE](LICENSE). -->

---

## Using this template

> Remove this section once the project is bootstrapped.

A technology-agnostic starter for AI-assisted projects.

**Follow [SETUP.md](SETUP.md)**: the full step-by-step checklist. In short:

1. On GitHub, click **Use this template** → **Create a new repository**.
2. Clone it and open Claude Code in the folder.
3. Run `/bootstrap`. Claude will ask about the project and stack, fill in the docs, set up tooling and CI, and verify that build/test/lint work.
4. Continue with the rest of `SETUP.md` (dev environment, team, CI/CD, operations).

### What's inside

| Path | Purpose |
|---|---|
| `AGENTS.md` | AI instructions, tool-agnostic source of truth |
| `CLAUDE.md` | Imports `AGENTS.md` and adds Claude Code specifics |
| `.claude/commands/` | `/bootstrap`, `/adr`, `/task` |
| `.claude/agents/reviewer.md` | Review subagent |
| `docs/` | Vision, architecture, conventions, glossary, ADRs, plans |
| `.github/` | Issue/PR templates, CI (secret scan + stack placeholder) |
| `.github/CODEOWNERS` | Code owners (filled by `/bootstrap`; every project has owners) |
| `.template/` | Template version and changelog (removed by `/bootstrap`) |

When you change the template itself, bump `.template/VERSION` and add an entry to `.template/CHANGELOG.md`.

### Adding other AI tools later

Keep `AGENTS.md` as the single source of truth and add thin pointer files, for example `.github/copilot-instructions.md` or `.cursor/rules/`, that reference it.
