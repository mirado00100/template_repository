---
description: Initialize a new project created from this template (run once, on the first session)
---

You are turning this generic template into a concrete project. Work interactively.

## 1. Gather information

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

## 2. Fill the docs

- `README.md`: replace the placeholder title/description; remove the "Using this template" section.
- `AGENTS.md`: fill project name, description and the **Commands** table; remove the `TODO(bootstrap)` comment.
- `docs/vision.md`: fill from the answers.
- `docs/architecture.md`: fill the stack section; leave unknown parts as TODO.
- `docs/conventions.md`: add language-specific style rules (naming, formatter, linter).
- `docs/glossary.md`: add any domain terms mentioned.
- Create `docs/adr/0002-<stack-choice>.md` from `docs/adr/0000-template.md`, recording the stack decision and alternatives.

## 3. Add the license

- Create `LICENSE` with the **exact, unmodified** official text of the chosen license (from https://choosealicense.com or `gh api /licenses/<spdx-id> --jq .body`), filling only the year and holder placeholders.
- For proprietary code, use: `Copyright (c) <YEAR> <HOLDER>. All rights reserved.` followed by a one-line statement that no license is granted without written permission.
- Add a **License** section to `README.md`: `<SPDX-ID> © <YEAR> <HOLDER>, see [LICENSE](LICENSE).`
- Set the `license` field in the package manifest, if the stack has one (e.g. `package.json`, `pyproject.toml`, `Cargo.toml`).
- Record the choice in the stack ADR, or in its own ADR if it was not obvious.

## 4. Set up the stack

- Initialize the project with the chosen tooling (package manifest, source and test folders).
- Append stack-specific entries to `.gitignore`.
- Add linter/formatter config.
- Add a minimal passing test, so the test command works.
- Replace the placeholder `stack` job in `.github/workflows/ci.yml` with real install/lint/test steps.
- Add stack-specific permission allows (e.g. test/lint commands) to `.claude/settings.json`.

## 5. Verify

Run the build, test and lint commands from `AGENTS.md`. All must succeed. Report the results.

## 6. Clean up

- Delete this file (`.claude/commands/bootstrap.md`) and its mention in `CLAUDE.md`.
- Tick the completed boxes in step 3 of `SETUP.md`.
- Summarize what was created and suggest a first commit message. Do not commit unless asked.
- Tell the user to continue with step 4 of `SETUP.md`.
