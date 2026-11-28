---
description: Initialize a new project created from this template (run once, on the first session)
---

You are turning this generic template into a concrete project. Work interactively.

**Resumable:** every step below has a *Done when* check. Before each step, test it; if it already holds, skip the step and say so. After finishing a step, tick the matching boxes in step 3 of `SETUP.md` right away, so an interrupted run can resume where it stopped.

## 0. Resume check

Evaluate every step's *Done when* check and tell the user which steps are done and which remain. If all are done, say so and stop.

## 1. Gather information

*Done when:* `AGENTS.md` no longer contains `<PROJECT_NAME>` (the answers have been applied, so don't ask again). If a later step needs an answer you no longer have (e.g. license or code owners after an interrupted run), ask for that answer only.

Ask the user (use AskUserQuestion where it fits), unless already given in: $ARGUMENTS

- Project name and one-sentence description
- Problem solved, target users, non-goals
- Project type (web app, API, CLI, library, mobile, data/ML, other)
- Language(s), framework(s), package manager, test framework, linter/formatter
  - If the user is unsure, propose 2–3 options with trade-offs and a recommendation.
- Deployment target (if known)
- License and copyright:
  - Copyright holder: default to `git config user.name`, but ask. It may be a company or organization instead of a person.
  - Year: the current year.
  - License, for example:
    - **MIT**: permissive and short (common default for open source)
    - **Apache-2.0**: permissive, with an explicit patent grant
    - **GPL-3.0 / AGPL-3.0**: copyleft; derivatives must stay open
    - **Proprietary / All rights reserved**: private or commercial code
    - **None for now**: no LICENSE file (legally this means all rights reserved)
- Code owners: GitHub users (`@user`) or teams (`@org/team`) who review changes. Default to `@mirado00100`, but ask. Every project has at least one owner, and each owner needs write access to the repo.

## 2. Fill the docs and ownership

*Done when:* `grep -rn --exclude-dir=plans "TODO(bootstrap)" README.md AGENTS.md docs/ .github/CODEOWNERS` returns nothing (template plans are removed in step 3), `README.md` has no `## Using this template` section, **and** a `docs/adr/0002-*.md` file contains `Created from template version`.

Do these two first, so a resumed run never loses the answers or the version:

- `.github/CODEOWNERS`: replace every owner with the code owners from step 1 (per path if the user wants different owners for different areas) and remove the `TODO(bootstrap)` comment line.
- Create `docs/adr/0002-<stack-choice>.md` from `docs/adr/0000-template.md`, recording the stack decision and alternatives. In its *Context*, note: `Created from template version <VERSION>.`, where `<VERSION>` is the content of `.template/VERSION`. If that file is missing, ask the user for the version instead of guessing.

Then:

- `README.md`: replace the placeholder title/description; remove the "Using this template" section (from the `---` line above it to the end of the file).
- `AGENTS.md`: fill project name, description and the **Commands** table; remove the `TODO(bootstrap)` comment.
- `docs/vision.md`: fill from the answers.
- `docs/architecture.md`: fill the stack section; leave unknown parts as plain `TODO` (without `(bootstrap)`).
- `docs/conventions.md`: add language-specific style rules (naming, formatter, linter).
- `docs/glossary.md`: add any domain terms mentioned.
- `docs/adr/0001-record-architecture-decisions.md`: set **Date** to today and remove its TODO comment.

## 3. Reset template files

*Done when:* the `.template/` folder does not exist.

Step 2 reads `.template/VERSION`: if step 2's *Done when* check fails, run step 2 first.

- Delete everything in `docs/plans/` except `.gitkeep`. Those plans belong to the template, not this project.
- Delete the `.template/` folder.

## 4. Add the license

*Done when:* `LICENSE` exists **and** `README.md` has no `TODO(license)`, **or** the user chose "None for now" (the README License section then says so).

- Create `LICENSE` with the **exact, unmodified** official text of the chosen license, filling only the year and holder placeholders. Get it from `https://api.github.com/licenses/<spdx-id>` (the `body` field) or https://choosealicense.com.
- For proprietary code, use: `Copyright (c) <YEAR> <HOLDER>. All rights reserved.` followed by a one-line statement that no license is granted without written permission.
- Replace the README **License** placeholder with: `<SPDX-ID> © <YEAR> <HOLDER>, see [LICENSE](LICENSE).`
- Set the `license` field in the package manifest, if the stack has one (e.g. `package.json`, `pyproject.toml`, `Cargo.toml`).
- Record the choice in the stack ADR, or in its own ADR if it was not obvious.

## 5. Set up the stack

*Done when:* a package manifest (or equivalent) exists, `.github/workflows/ci.yml` has no `TODO(bootstrap)`, and the `.gitignore` stack section is filled.

- Initialize the project with the chosen tooling (package manifest, source and test folders).
- Append stack-specific entries under the `# --- Stack-specific ---` section of `.gitignore`.
- Add linter/formatter config.
- Adjust `.editorconfig` to the language's conventions, e.g. Python `indent_size = 4`, Go `indent_style = tab`, C# `indent_size = 4`. Keep `[Makefile]` as tabs.
- Add a minimal passing test, so the test command works.
- Replace the placeholder `stack` job in `.github/workflows/ci.yml` with real install/lint/test steps. **Pin every third-party action to a full commit SHA**, with the version as a comment (`uses: owner/action@<sha> # vX.Y.Z`), like the existing ones.
- Add stack-specific permission allows (e.g. test/lint commands) to `.claude/settings.json`.

## 6. Verify

*Done when:* build, test and lint have passed in this run (always run this step).

Run the build, test and lint commands from `AGENTS.md`. All must succeed. Report the results, including failures.

## 7. Clean up

*Done when:* this file (`.claude/commands/bootstrap.md`) no longer exists. While you can read it, always run this step.

- Make sure every box in step 3 of `SETUP.md` is ticked (or report the ones that are not, and why).
- Remove the `/bootstrap` mention from `CLAUDE.md`, **then** delete this file, last, so an interrupted run can still resume.
- Summarize what was created and suggest a first commit message. Do not commit unless asked.
- Tell the user to continue with step 4 of `SETUP.md`.
