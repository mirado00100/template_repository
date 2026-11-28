# Template Repository Plan

Date: 2026-11-28

## Goal

A technology- and language-agnostic GitHub template repository for new, mainly AI-assisted projects.

## Decisions

| Question | Answer | Consequence |
|---|---|---|
| AI tools | Claude first, others later | `AGENTS.md` is the source of truth; `CLAUDE.md` imports it with `@AGENTS.md` and adds Claude-specific notes only |
| Hosting | GitHub for now | Ship `.github/` (issue/PR templates, generic CI) |
| Template updates | New projects only | Plain GitHub "template repository"; no Copier/cruft |
| Team size | Me + clients/collaborators; always team (v0.2.0) | `.github/CODEOWNERS` shipped and filled by `/bootstrap`; light PR template, simple branching |
| License / copyright | Chosen per project | No LICENSE in the template; `/bootstrap` asks for the license, holder and year and writes `LICENSE` |

## Principles

1. **Keep the AI entry point short.** `AGENTS.md` stays around 60 lines and points to `docs/` for details.
2. **Use placeholders, not guesses.** Unknowns are marked `<!-- TODO -->` so the AI can find and fill them.
3. **Bootstrap the specifics.** The `/bootstrap` command turns the generic template into a concrete project (stack, tooling, commands) on the first session.
4. **Keep the feedback loop explicit.** Every project must define `build`, `test` and `lint` commands in `AGENTS.md`.
5. **Treat decisions as memory.** ADRs in `docs/adr/` record settled choices.
6. **Keep personal rules separate.** Personal preferences stay in `~/.claude/CLAUDE.md`; the template holds project rules only.

## Structure

```
.
├── README.md                      # Project placeholder + "using this template"
├── SETUP.md                       # One-time checklist: template → usable project (deleted at the end)
├── .template/                     # Template-only: VERSION + CHANGELOG (deleted by /bootstrap)
├── AGENTS.md                      # AI instructions (tool-agnostic source of truth)
├── CLAUDE.md                      # @AGENTS.md + Claude-specific notes
├── .claude/
│   ├── settings.json              # Shared permissions (deny secrets)
│   ├── commands/
│   │   ├── bootstrap.md           # /bootstrap: initialize a new project
│   │   ├── adr.md                 # /adr: create a decision record
│   │   └── task.md                # /task: plan then implement a task
│   └── agents/
│       └── reviewer.md            # Reviews changes against docs/conventions.md
├── docs/
│   ├── vision.md
│   ├── architecture.md
│   ├── conventions.md
│   ├── glossary.md
│   ├── adr/
│   │   ├── 0000-template.md
│   │   └── 0001-record-architecture-decisions.md
│   └── plans/                     # docs/plans/yyyymm/yyyymmdd_name_plan.md
├── .github/
│   ├── ISSUE_TEMPLATE/{feature.md,bug.md,config.yml}
│   ├── pull_request_template.md
│   ├── CODEOWNERS                 # Code owners, filled by /bootstrap
│   └── workflows/ci.yml           # Secret scan + stack placeholder job
├── .editorconfig
├── .gitattributes
├── .gitignore                     # OS/editor/secrets only
└── .env.example
```

## Steps

1. [x] Write this plan.
2. [x] Create AI entry points (`AGENTS.md`, `CLAUDE.md`).
3. [x] Create `.claude/` settings, commands and agent.
4. [x] Create `docs/` skeleton and ADRs.
5. [x] Create `.github/` templates and CI.
6. [x] Create generic dotfiles.
7. [ ] User: review, commit, push, then enable **Settings → Template repository** on GitHub.
8. [ ] User: test by creating a throwaway project from the template and running `/bootstrap`.

## Review fixes (2026-11-28)

1. [x] Secret deny rules list real secret files instead of `.env.*`, so `.env.example` stays readable.
2. [x] Template-only content: `/bootstrap` empties `docs/plans/` (keeps `.gitkeep`) and deletes `.template/`, so there is no date-based `rm`.
3. [x] `/bootstrap` adapts `.editorconfig` to the language.
4. [x] Template versioning: `.template/VERSION` + `CHANGELOG.md`; version recorded in each project's ADR-0002.
5. [x] ADR-0001 date is a `TODO(bootstrap)` placeholder, set at bootstrap.
6. [x] CI actions pinned to commit SHAs (checkout v7.0.1, gitleaks-action v3.0.0); `/bootstrap` pins new ones the same way.
7. [x] `reviewer` agent runs with `permissionMode: plan` and is limited to read-only git commands.
8. [x] `/bootstrap` is resumable: each step has a *Done when* check, and it ticks SETUP.md as it goes.

Still to do: an end-to-end dry run on a throwaway project.

## Later / out of scope

- Multi-tool support beyond AGENTS.md (Cursor rules, Copilot instructions): add thin files that point to `AGENTS.md`.
- Team mode extras: stricter PR template, CONTRIBUTING.md, dependabot (still SETUP.md steps). See `20261128_template_review_fixes_plan.md`.
- Template sync to existing projects (Copier), if needed.
