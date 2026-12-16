# Template improvements

Features postponed for later versions of the template. Delete this file when setting up a project.

Format: `- [ ] item — reason`

## Automation

- [ ] Skill: clean up unused stacks at setup — follows `TEMPLATE.md` step 4 automatically.
- [ ] Skill: pull updated standards from the template into existing projects — the template button copies once and never syncs.
- [ ] Enforce commit message format (commit-msg hook or CI check) — documented only for now.
- [ ] Claude Code hook: auto-format files after edit — removes formatting churn from reviews.

## GitHub

- [ ] PR template and issue templates (bug, feature) — not needed while working solo.
- [ ] `CODEOWNERS` — not needed while working solo.
- [ ] CI workflows, one per stack (`dotnet.yml`, `node.yml`) — build, lint and test on push.

## AI harness

- [ ] Code-reviewer subagent (`.claude/agents/code-reviewer.md`), persona "strict but pragmatic" — checks changes against `docs/standards/**/rules.md` and cites rule IDs.

## Tooling

- [ ] SQL linter (SQLFluff, T-SQL dialect) — SQL rules are documented only for now.
