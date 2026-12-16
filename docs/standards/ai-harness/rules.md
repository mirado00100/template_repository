# AI harness standard: rules

> Applies to: `AGENTS.md`, Claude Code (`CLAUDE.md`, `.claude/`), any AI coding agent · Last reviewed: 2026-12-16 · Reasoning: [why.md](why.md)

## Instruction files

- **AI-001** [Simple] Keep `AGENTS.md` as the single source of instructions for all AI tools; `CLAUDE.md` starts with `@AGENTS.md` and adds only Claude-specific content.
- **AI-002** [Simple] Keep `AGENTS.md` short (aim for 150 lines or fewer): project overview, commands, standards map, working rules. Link to documents instead of copying them.
- **AI-003** [Clear] Write every instruction as a concrete, checkable action ("Run `npm test` before proposing a commit"), never as a vague wish ("write good code").
- **AI-004** [Robust] Update the Commands section of `AGENTS.md` in the same change that changes a build, test or lint command.

## Loading standards (Claude Code)

- **AI-005** [Robust] Give each standard one pointer file `.claude/rules/<name>.md`, scoped with `paths:` globs matching the files it governs.
- **AI-006** [Robust] Never use `@` imports in a path-scoped rule file; write "read `docs/standards/<name>/rules.md`" instead.
- **AI-007** [Simple] Load only `general` and `workflow` at every session, through `.claude/rules/general.md` (no `paths:`, imports allowed).
- **AI-008** [Robust] When adding or removing a standard, update together: its folder, its `.claude/rules/` pointer, the standards map in `AGENTS.md`, and the index in `docs/standards/README.md`.

## Settings and permissions

- **AI-009** [Clear] Put shared permissions in `.claude/settings.json` (committed) and personal ones in `.claude/settings.local.json` (git-ignored).
- **AI-010** [Robust] Deny reading secrets in `.claude/settings.json` (`.env*` files, keys, certificates, `secrets/`); never remove or weaken a deny rule.
- **AI-011** [Robust] Pre-allow only read-only, build, test, lint and format commands; anything that changes state outside the repository (push, deploy, publish, shared databases) needs approval each time.

## Agent behavior

- **AI-012** [Robust] Read the standards for a file before editing it, and cite rule IDs when explaining or reviewing a change.
- **AI-013** [Robust] Never commit, stage, push or merge; propose a commit message instead (WF-014).
- **AI-014** [Robust] Ask before adding a dependency, changing a standard, or deleting files outside the task.
- **AI-015** [Robust] Run the relevant tests and linters before declaring a task done, and report failures as they are.
- **AI-016** [Simple] Keep changes minimal and on task; report unrelated problems instead of fixing them.

## Extending the harness

- **AI-017** [Simple] Add a skill, subagent, command or hook only for a task that repeats; list it in `AGENTS.md` or `CLAUDE.md` with when to use it.
- **AI-018** [Clear] Write text that agents load (rules, pointers, skills) as short imperatives; put explanations in `why.md` files, which agents do not load by default.
