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
4. Finish `SETUP.md`: first push, then protect `main`.

### What's inside

| Path | Purpose |
|---|---|
| `AGENTS.md` | AI instructions, tool-agnostic source of truth |
| `CLAUDE.md` | Imports `AGENTS.md` and adds Claude Code specifics |
| `.claude/commands/` | `/bootstrap`, `/adr`, `/task` |
| `.claude/agents/reviewer.md` | Review subagent |
| `docs/` | Vision, architecture, conventions, glossary, ADRs, plans |
| `.github/` | Issue/PR templates, CI (stack placeholder) |
| `.github/CODEOWNERS` | Code owners (filled by `/bootstrap`; every project has owners) |
| `.template/` | Template version, changelog and design plans (removed by `/bootstrap`) |

When you change the template itself, bump `.template/VERSION`, add an entry to `.template/CHANGELOG.md`, and keep its plans in `.template/plans/`.
