# New Project Setup

Follow this once when creating a project from this template, then delete this file.
🧑 = you · 🤖 = Claude

## 1. Decide

Claude asks for these during `/bootstrap`:

- **Owner:** personal account, your organization, or a client's? Who holds the copyright?
- **Visibility:** private or public?
- **License:** MIT / Apache-2.0 / GPL / proprietary / none yet.
- **Stack:** language, framework, package manager, database, hosting. If unsure, Claude proposes options.
- **Code owners:** the GitHub users or `@org/team` who review changes (goes into `.github/CODEOWNERS`).

## 2. Create and bootstrap

- [ ] 🧑 Install `git`, Claude Code and the GitHub CLI (`brew install gh && gh auth login`).
- [ ] 🧑 Create the repo and start Claude:
  ```sh
  gh repo create <OWNER>/<REPO> --template mirado00100/template_repository --private --clone
  cd <REPO> && claude
  ```
- [ ] 🤖 Run `/bootstrap`. It fills the docs, CODEOWNERS and LICENSE, sets up the stack and CI, and checks that build/test/lint pass.
- [ ] 🧑 Check that no placeholder is left (this should print nothing):
  `grep -rn --exclude-dir=.git --exclude=SETUP.md -e "TODO(bootstrap)" -e "TODO(license)" .`

## 3. First push

Push **before** adding branch protection: rulesets block direct pushes, and a status check can only be required once CI has run.

- [ ] 🧑 `git add -A && git commit -m "chore: bootstrap project from template" && git push -u origin main`
- [ ] 🧑 `gh run watch`: CI must be green.

## 4. Protect `main`

- [ ] 🧑 Give every code owner write access (org: team access; personal repo: `gh api -X PUT repos/<OWNER>/<REPO>/collaborators/<USER> -f permission=push`).
- [ ] 🧑 *Settings → Rules → Rulesets*, targeting `main`: require a pull request with Code Owners review, require the CI check (`stack`, or the job names `/bootstrap` gave it), block force pushes and deletion.
  If you are the only code owner, set approvals to 0 and turn off Code Owners review (you can't approve your own PRs). Turn it back on when a second owner joins.
- [ ] 🧑 *Settings → Advanced Security*: turn on secret scanning and push protection where your plan allows it.
- [ ] 🧑 Delete this file: `git rm SETUP.md`. From now on, work on branches and use `/task`.
