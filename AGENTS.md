# AGENTS.md

Instructions for AI coding agents working in this repository. Keep this file short; details live in `docs/`.

<!-- TODO(bootstrap): run /bootstrap to fill the placeholders below, then delete this comment. -->

## Project

**<PROJECT_NAME>**: <one-sentence description>.
See [docs/vision.md](docs/vision.md) for the problem, users and non-goals.

## Commands

The feedback loop. Run these before declaring a task done.

| Purpose | Command |
|---|---|
| Install | `<TODO>` |
| Build | `<TODO>` |
| Test | `<TODO>` |
| Lint / format | `<TODO>` |
| Run locally | `<TODO>` |

## Where things live

| Path | Content |
|---|---|
| `docs/vision.md` | What and why |
| `docs/architecture.md` | Stack, components, data flow |
| `docs/conventions.md` | Code style, naming, git workflow |
| `docs/glossary.md` | Domain terms, so use them consistently |
| `docs/adr/` | Architecture decisions. Read before proposing to change a settled choice |
| `docs/plans/yyyymm/` | Implementation plans (`yyyymmdd_name_plan.md`) |

## Rules

1. **Read before writing.** Check `docs/architecture.md` and relevant ADRs before structural changes.
2. **Plan non-trivial work.** For anything beyond a small fix, write a plan in `docs/plans/` first.
3. **Record decisions.** New dependency, pattern or architectural choice → new ADR (`/adr`).
4. **Verify.** Run test and lint; never claim success without running them. Report failures honestly.
5. **Stay in scope.** Do what the task asks; note other improvements instead of doing them.
6. **No secrets.** Never read, print or commit `.env*` files or credentials. Use `.env.example`.
7. **Small, reviewable changes.** Prefer several focused changes over one large one.
8. **Keep docs in sync.** If behavior, commands or structure change, update the matching doc in the same change.
