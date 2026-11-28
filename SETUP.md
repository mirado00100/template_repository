# New Project Setup

Follow this once, top to bottom, when creating a project from this template.
Tick each box as you go. When everything is done, delete this file (last box of step 10).

**Legend:** 🧑 = you (manual) · 🤖 = Claude (ask it, or it's done by a command) · ⏭️ = skip if not applicable

Replace in commands: `<OWNER>` (user or org), `<REPO>`, `<ORG>`, `<TEAM>`, `<USER>`.

---

## 1. Decide before you start

Write the answers down; Claude will ask for them in step 3.

- [ ] 🧑 **Owner:** personal account or organization? Who owns the copyright: you, a company, a client?
- [ ] 🧑 **Visibility:** private or public?
- [ ] 🧑 **License:** MIT / Apache-2.0 / GPL / proprietary / none yet.
- [ ] 🧑 **Stack:** language, framework, package manager, database, hosting. If unsure, Claude will propose options.
- [ ] 🧑 **People:** which devs/teams (yours, a client's, collaborators), and who reviews what? This becomes `.github/CODEOWNERS`.

## 2. Create the repository

- [ ] 🧑 Prerequisites: `git`, Claude Code, and the GitHub CLI, authenticated (`brew install gh && gh auth login`).
- [ ] 🧑 Create from the template and clone:
  ```sh
  gh repo create <OWNER>/<REPO> --template mirado00100/template_repository --private --clone
  cd <REPO>
  ```
  (or GitHub UI: **Use this template → Create a new repository**)
- [ ] 🧑 Start Claude Code in the folder: `claude`

## 3. Bootstrap (identity, license, stack)

- [ ] 🤖 Run `/bootstrap` and answer the questions from step 1.
  It ticks the boxes below as it goes. If it gets interrupted, run `/bootstrap` again: it skips finished steps and resumes.
- [ ] 🧑 Check that it produced:
  - [ ] Template files reset: `.template/` removed, template plans removed from `docs/plans/`
  - [ ] `README.md`, `AGENTS.md`, `docs/vision.md`, `docs/glossary.md` filled in. No placeholder left, so this prints nothing:
    `grep -rn --exclude-dir=.git --exclude=SETUP.md --exclude=bootstrap.md -e "TODO(bootstrap)" -e "TODO(license)" .`
  - [ ] `LICENSE` with the right holder and year
  - [ ] `.github/CODEOWNERS` lists the right owners (users or `@org/team`)
  - [ ] `docs/adr/0001-*.md` dated today; `docs/adr/0002-*.md` recording the stack choice and template version
  - [ ] Project scaffold, one passing test, linter/formatter config, `.editorconfig` adapted to the language
  - [ ] Real steps in `.github/workflows/ci.yml`, with actions pinned to commit SHAs
  - [ ] Build, test and lint commands all pass

## 4. First commit & push

Do this **before** any branch protection (step 7): rulesets would block direct pushes to `main`, and required status checks can only be selected after CI has run once.

- [ ] 🧑 Commit and push the bootstrapped project:
  ```sh
  git add -A
  git commit -m "chore: bootstrap project from template"
  git push -u origin main
  ```
- [ ] 🧑 Confirm CI is green: `gh run watch` (or the repo's **Actions** tab). Fix failures before continuing.
- [ ] 🧑 From now on, work on branches and open PRs (see `docs/conventions.md`).

## 5. Developer environment

Ask Claude for each of these: *"Add … for our stack."*

- [ ] 🤖 **Pin the runtime version**: `.nvmrc`, `.python-version`, `.tool-versions`, `rust-toolchain.toml`, `global.json`…
- [ ] 🤖 **Task runner**: `Makefile` / `justfile` / package scripts with `install`, `build`, `test`, `lint`, `run`, and update the `AGENTS.md` commands table to use it.
- [ ] 🤖 **Local services** ⏭️: `docker-compose.yml` for the database/cache, and document it in the README.
- [ ] 🤖 **Devcontainer** ⏭️: `.devcontainer/devcontainer.json`, if you want one-click environments or Codespaces.
- [ ] 🤖 **Config & secrets**: list every variable in `.env.example`, and document how config is loaded in `docs/architecture.md`.
- [ ] 🤖 **Auto-format hook**: add a `PostToolUse` hook in `.claude/settings.json` that runs the formatter after edits.

## 6. Architecture

- [ ] 🤖 Complete `docs/architecture.md`: components, diagram, directory layout, key flows, external services.
- [ ] 🤖 One ADR per non-obvious choice (`/adr <title>`): database, auth, hosting, API style…

## 7. Team & organization

- [ ] 🧑 **Teams** ⏭️ (organization repos only): create them and grant repo access:
  ```sh
  gh api orgs/<ORG>/teams -f name=<TEAM> -f privacy=closed
  gh api -X PUT orgs/<ORG>/teams/<TEAM>/repos/<ORG>/<REPO> -f permission=push
  ```
- [ ] 🧑 **Collaborators** ⏭️ (personal repos): `gh api -X PUT repos/<OWNER>/<REPO>/collaborators/<USER> -f permission=push`
- [ ] 🧑 **CODEOWNERS access**: every owner in `.github/CODEOWNERS` has write access. GitHub ignores owners without it; check for errors on the file's page on GitHub.
- [ ] 🤖 **CONTRIBUTING.md**: local setup, branch naming, PR flow, review expectations (from `docs/conventions.md`).
- [ ] 🤖 **PR template**: add sections for risk, rollback and screenshots to `.github/pull_request_template.md`.
- [ ] 🧑 **Branch protection**: *Settings → Rules → Rulesets → New branch ruleset* targeting `main`:
  - [ ] Require a pull request (1+ approval, CODEOWNERS review). If you are the only code owner, set approvals to 0 **and** turn off *Require review from Code Owners* (or add yourself to the bypass list), since you can't approve your own PRs. Turn it back on when a second owner joins.
  - [ ] Require status checks: `secret-scan`, `stack` (or your renamed CI jobs). They only appear in the list once CI has run (step 4).
  - [ ] Block force pushes and deletion
- [ ] 🧑 **Repo settings**: *Settings → General*: allow squash merge only (optional), auto-delete head branches.
- [ ] 🧑 **Labels / board** ⏭️: `gh label create <name> --color <hex>`, plus a GitHub Project for tracking.
- [ ] 🤖 **Shared AI settings**: agree which permissions/hooks go in `.claude/settings.json` (committed) vs `settings.local.json` (personal).
- [ ] 🧑 **Public projects only** ⏭️: add `SECURITY.md` and `CODE_OF_CONDUCT.md` (*Insights → Community Standards* suggests them).

## 8. CI/CD & quality

- [ ] 🤖 **Dependency updates**: `.github/dependabot.yml` for the package ecosystem **and** `github-actions`.
- [ ] 🧑 **Security features**: *Settings → Advanced Security*: enable Dependabot alerts, secret scanning, code scanning (CodeQL) where available.
- [ ] 🧑 **Gitleaks** ⏭️: if the repo is in an organization, add the `GITLEAKS_LICENSE` secret or remove that job.
- [ ] 🤖 **CI extras**: dependency caching, coverage report, build artifact upload.
- [ ] 🧑 **Environments** ⏭️: create `staging` / `production` with secrets and required reviewers:
  ```sh
  gh api -X PUT repos/<OWNER>/<REPO>/environments/production
  gh secret set <NAME> --env production
  ```
- [ ] 🤖 **Deploy workflow** ⏭️: `.github/workflows/deploy.yml` for the chosen hosting.
- [ ] 🤖 **Releases** ⏭️: SemVer + changelog, e.g. release-please (works with Conventional Commits).

## 9. Operations ⏭️ (once something runs somewhere)

- [ ] 🧑 Hosting account, domain/DNS, monitoring and error tracking. Note each in `docs/architecture.md` → *External dependencies*.
- [ ] 🤖 `docs/runbook.md`: how to deploy, roll back, read logs, and handle common incidents.

## 10. Verify & go

- [ ] 🧑 Fresh-clone test: clone into a temp folder and follow only the README. Does it build, test and run?
- [ ] 🧑 Push the setup changes through a PR and confirm CI is green and branch protection behaves as expected.
- [ ] 🧑 Open a first real issue (Feature template) and run `/task #<number>` end to end, including the `reviewer` agent.
- [ ] 🧑 Delete this file: `git rm SETUP.md`, and remove its mention from `README.md`.
