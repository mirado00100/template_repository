---
description: Initialize a new project created from this template (run once, on the first session)
---

You are turning this generic template into a concrete project. Work interactively.
If a previous run was interrupted, check which placeholders and files remain and continue from there; ask only for answers you no longer have.

## 1. Gather information

Ask the user (use AskUserQuestion where it fits), unless already given in: $ARGUMENTS

- Project name, one-sentence description, problem, target users, non-goals
- Project type (web app, API, CLI, library, mobile, data/ML, other)
- Language(s), framework(s), package manager, test framework, linter/formatter. If the user is unsure, propose 2–3 options with trade-offs and a recommendation.
- Deployment target (if known)
- License: MIT, Apache-2.0, GPL-3.0/AGPL-3.0, proprietary, or none for now. Copyright holder defaults to `git config user.name` but may be a company or client; year is the current year.
- Code owners: GitHub users (`@user`) or teams (`@org/team`). Default `@mirado00100`, but ask. Each owner needs write access to the repo.

## 2. Fill the docs

In each file, replace or remove its `TODO(bootstrap)` comment.

- `README.md`: replace the title, description and the Getting started placeholder (install / run / test, from the Commands table); remove everything from the `---` line before "Using this template" to the end.
- `AGENTS.md`: project name, description and the **Commands** table; remove the `TODO(bootstrap)` comment.
- `docs/vision.md`, `docs/glossary.md`: fill from the answers.
- `docs/architecture.md`: fill the stack table; leave unknown parts as plain `TODO` (without `(bootstrap)`).
- `docs/conventions.md`: add language-specific rules (naming, formatter, linter, error handling).
- `.github/CODEOWNERS`: set the owners (per path if wanted) and remove the `TODO(bootstrap)` line.
- Create `docs/adr/0001-<stack-choice>.md` from `docs/adr/0000-template.md` (Status `Accepted`, Date today): the stack decision and alternatives, and in *Context* `Created from template version <content of .template/VERSION>.`

## 3. Add the license

- Write `LICENSE` with the exact official text (e.g. the `body` of `https://api.github.com/licenses/<spdx-id>`), filling only year and holder. Proprietary: `Copyright (c) <YEAR> <HOLDER>. All rights reserved.` plus one line saying no license is granted without written permission. None: no file.
- Replace the README License placeholder with `<SPDX-ID> © <YEAR> <HOLDER>, see [LICENSE](LICENSE).` (or say there is no license yet), and set the manifest's `license` field if it has one.

## 4. Set up the stack

- Initialize the project (manifest, source and test folders) and add one minimal passing test.
- Add linter/formatter config; adapt `.editorconfig` to the language (e.g. Python/C# `indent_size = 4`, Go tabs; keep `[Makefile]` as tabs).
- Append stack entries to the `# --- Stack-specific ---` section of `.gitignore`.
- Replace the `stack` job in `.github/workflows/ci.yml` with install/lint/test steps. Pin every third-party action to a full commit SHA with the version as a comment (`uses: owner/action@<sha> # vX.Y.Z`).
- Allow the stack's test/lint commands in `.claude/settings.json`.

## 5. Verify

Run the build, test and lint commands from `AGENTS.md`. All must pass.
Then `grep -rn --exclude-dir=.git --exclude-dir=.template --exclude=SETUP.md --exclude=bootstrap.md -e "TODO(bootstrap)" -e "TODO(license)" .` must print nothing. Report the results honestly, including failures.

## 6. Clean up

- Delete `.template/` (template version, changelog and plans).
- Remove the `/bootstrap` mention from `CLAUDE.md`, then delete this file.
- Summarize what was created, suggest a first commit message (don't commit), and point the user to step 3 of `SETUP.md`.
