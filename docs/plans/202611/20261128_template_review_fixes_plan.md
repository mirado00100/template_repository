# Template repository: review fixes + team-ready CODEOWNERS (v0.2.0)

## Context

The repo is a stack-agnostic GitHub template for AI-assisted projects (Claude Code first).
`/bootstrap` turns it into a concrete project, `SETUP.md` covers the rest of the setup, and
`/task`, `/adr` and `reviewer` drive day-to-day work. The current version is 0.1.0, in draft on `develop`.

What we agreed:
- **Audience:** me plus clients and collaborators. The template stays under `mirado00100`. Projects
  can be personal, for a client org, or have a few collaborators.
- **Always team:** every project gets code ownership. No solo mode.
- **In scope:** fix the review issues and ship `.github/CODEOWNERS`. The stricter PR template,
  dependabot and CONTRIBUTING.md stay as SETUP.md "ask Claude" steps.
- **Out of scope:** git and GitHub actions. The user merges `develop`→`main`, pushes, and turns on
  "Template repository". No commits from Claude.

## Steps

0. Save this plan to `docs/plans/202611/20261128_template_review_fixes_plan.md` (global rule).
1. **README duplicate** (`README.md:386-390`): remove the duplicated `## Using this template` heading and the stray `---`. Add `.github/CODEOWNERS` to the "What's inside" table.
2. **`/bootstrap` resume gap** (`.claude/commands/bootstrap.md`): the current step 2 deletes `.template/VERSION` before step 3 reads it. Reorder so "Reset template files" runs **after** "Fill the docs" (which writes ADR-0002 with the version). Renumber the steps and update the cross-references ("remember it for step 3").
3. **Missing Done-when checks** in `/bootstrap`:
   - The fill-docs step also checks that `README.md` has no "Using this template" section.
   - The cleanup step gets *Done when:* `.claude/commands/bootstrap.md` is gone and `CLAUDE.md` doesn't mention `/bootstrap`. This is mostly a reminder, since the file deletes itself.
4. **CODEOWNERS (new, `.github/CODEOWNERS`)**:
   ```
   # TODO(bootstrap): replace with this project's owners: GitHub users (@user) or teams (@org/team).
   # Owners need write access to the repo.
   *           @mirado00100
   /docs/adr/  @mirado00100
   /.github/   @mirado00100
   /.claude/   @mirado00100
   ```
   (Using a real handle keeps the file valid in the template repo itself.)
   - `/bootstrap` step 1 asks **"Code owners: GitHub users or @org/team"** (default `@mirado00100`).
   - The fill-docs step writes the owners into CODEOWNERS and removes the TODO line. Its *Done when* grep also covers `.github/CODEOWNERS`.
5. **SETUP.md**:
   - Step 1 "People": point out that the answer feeds CODEOWNERS.
   - Step 3 checklist: add "CODEOWNERS lists the right owners".
   - Step 7: drop "skip if solo" from the heading. Keep "Teams" as ⏭️ (only for org projects). Replace the 🤖 "create CODEOWNERS" item with 🧑 "make sure every code owner has write access". Branch protection stays the same (it already requires CODEOWNERS review).
   - Add `<TEMPLATE_OWNER>` to the "Replace in commands" line, or hardcode `mirado00100` in the `gh repo create` command (preferred, since the template lives there).
6. **Template plan** (`docs/plans/202611/20261128_template_repository_plan.md`): change the "Team size" row to *Me + clients/collaborators; always team → CODEOWNERS shipped, filled by /bootstrap*. Move "CODEOWNERS" out of "Later / out of scope". Add the new tree entry.
7. **Version:** bump `.template/VERSION` to `0.2.0`. Add a `0.2.0 (2026-11-28)` entry to `.template/CHANGELOG.md` listing the changes above.
8. **CLAUDE.md / AGENTS.md:** nothing changes.

Noted, not changed:
- `gh` isn't installed locally (`brew install gh && gh auth login`). SETUP.md and `/task` need it.
- The draft commit messages on `develop` don't follow Conventional Commits. Consider squashing on merge.
- `.claude/settings.json` lists the `.env.*` variants one by one, so an unlisted one like `.env.dev` stays readable. This is a deliberate trade-off that keeps `.env.example` readable.

## Critical files

`README.md`, `SETUP.md`, `.claude/commands/bootstrap.md`, `.github/CODEOWNERS` (new),
`.template/VERSION`, `.template/CHANGELOG.md`, `docs/plans/202611/20261128_template_repository_plan.md`.

## Verification

- `grep -n "Using this template" README.md`: exactly one heading.
- `grep -rn --exclude-dir=.git -e "TODO(bootstrap)" .`: the expected placeholders, now including CODEOWNERS.
- Read `bootstrap.md` top to bottom: every step has a *Done when*, nothing reads `.template/` after it's deleted, and the step references are consistent.
- Dry run in the scratchpad: copy the repo and follow the reordered `/bootstrap` steps by hand (fake answers, no real stack). Check that the `.template/VERSION` value ends up in ADR-0002 and that the SETUP grep then prints nothing.
- Check the pinned SHAs read-only: `git ls-remote https://github.com/actions/checkout refs/tags/v7.0.1` and the same for `gitleaks/gitleaks-action v3.0.0`.
- Run the `reviewer` subagent on the diff (project rule) and fix real findings.
- No commit. Report the diff summary so the user can merge and push.
