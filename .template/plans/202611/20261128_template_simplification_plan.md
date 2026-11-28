# Template simplification (v0.3.0)

Date: 2026-11-28

## Goal

Keep the core idea (AGENTS.md entry point, docs-as-memory, explicit feedback loop, /bootstrap, /task,
reviewer, ADRs, CODEOWNERS) and remove overreach. Target: ~850 → ~500 lines; a new project receives ~400.

## Decisions (agreed area by area)

| Area | Decision |
|---|---|
| SETUP.md | Shrink to ~30 lines: decide → create → /bootstrap → first push → branch protection (stack check), CODEOWNERS access, secret scanning/push protection. Drop generic steps 5–10. |
| Template upkeep | `.template/` keeps VERSION, CHANGELOG **and the template's plans** (moved from `docs/plans/`). /bootstrap notes the version and deletes the folder at clean-up. |
| /bootstrap | Linear, no Done-when/resume machinery ("if interrupted, rerun and continue from what's left"). Still sets up everything; shorter wording. |
| AI workflow | Keep AGENTS/CLAUDE.md, /task, reviewer, /adr + ADR template, glossary, "Where things live". Drop ADR-0001; the stack ADR becomes 0001. |
| GitHub hygiene | Drop `ISSUE_TEMPLATE/config.yml` and the gitleaks `secret-scan` job. Keep bug/feature templates, PR template, dotfiles, secret deny list. |
| README / docs | Drop "Adding other AI tools"; drop the "Documentation" section of conventions.md (duplicates AGENTS.md); drop "Key flows" and "External dependencies" stubs from architecture.md. |

## Steps

1. [x] Move `docs/plans/202611/*` to `.template/plans/202611/`; keep `docs/plans/.gitkeep`.
2. [x] Rewrite `SETUP.md` (essentials only).
3. [x] Rewrite `.claude/commands/bootstrap.md` (linear, ADR 0001 = stack, delete `.template/` at clean-up).
4. [x] Delete `docs/adr/0001-record-architecture-decisions.md`, `.github/ISSUE_TEMPLATE/config.yml`; remove the `secret-scan` job from CI.
5. [x] Trim `README.md`, `docs/conventions.md`, `docs/architecture.md`; check `AGENTS.md`/`CLAUDE.md` references.
6. [x] Bump `.template/VERSION` to 0.3.0; CHANGELOG entry.

## Verification

- `grep -rn` for stale references: `0001-record`, `secret-scan`, `gitleaks`, `config.yml`, `Done when`, `docs/plans/2026`.
- Dry run of /bootstrap steps on a scratchpad copy; the SETUP placeholder grep prints nothing afterwards.
- `reviewer` subagent on the diff. No commit.
