# Workflow standard: why

The reasoning behind [rules.md](rules.md), indexed by rule ID.

The model is a simplified Git Flow: `main` + `develop` + short-lived branches, without `release/*`
branches. It keeps a stable released line and an integration line, which fits projects with planned
releases (mobile store submissions, versioned APIs). Projects that deploy continuously could move to
trunk-based development later; record that as an ADR.

## Branches

### WF-001
`main` must be safe to deploy or roll back to at any time. A tag on every merge gives each release an exact, immutable reference for deployments, changelogs and bug reports ("broken since v1.4.0").

### WF-002
If `develop` is broken, every branch created from it starts broken and nobody can tell whose change failed. Keeping it green makes it the reliable base for all work.

### WF-003
Short-lived branches isolate unfinished work without diverging much from `develop`. The `feature/` and `fix/` prefixes show the purpose of each branch at a glance and group branches in tools.

### WF-004
A fix for production cannot wait for unreleased features on `develop`. Branching from `main` ships only the fix. Merging it back into `develop` prevents the bug from returning in the next release.

### WF-005
Without `release/*` branches, a release is a single merge plus a tag. Updating the changelog first means the tagged commit contains its own release notes.

### WF-006
The longer a branch lives, the larger and riskier its merge. Merging `develop` in regularly surfaces conflicts while they are small.

### WF-007
Stale branches clutter the list and hide which work is still active. The history is kept by the merge, so the branch name has no further use.

## Commit messages

### WF-008
A fixed prefix makes history scannable (`git log --oneline`), groups changes for release notes, and makes automation possible later (changelog generation, version bumps). The scope is optional; use it when the repository has several apps or modules. `!` makes breaking changes impossible to miss.

### WF-009
A short closed list is easy to remember and to apply consistently. `feat` and `fix` map directly to MINOR and PATCH versions (WF-015). When unsure: if users see a difference it is `feat` or `fix`, otherwise it is one of the others.

### WF-010
The imperative mood matches git's own messages ("Merge branch…") and reads as "this commit will…". 72 characters fit in every tool without truncation.

### WF-011
The diff shows what changed; only the message can say why: the reason, the alternative rejected, the issue fixed. That is what a future reader of `git blame` needs.

### WF-012
Small, coherent commits are easy to review, revert and bisect. A commit that breaks the build makes `git bisect` stop on false failures.

### WF-013
Secrets in history leak forever, even after deletion (GEN-021). Build output bloats the repository and causes conflicts. Commented-out code is dead code (GEN-007).

### WF-014
The developer stays in control of history: they review the change, stage it and commit it themselves. A proposed message in the agreed format saves time without giving that control away.

## Versioning

### WF-015
SemVer tells consumers what an upgrade risks: PATCH is safe, MINOR adds features, MAJOR may break. Combined with commit types, the next version number can be read from the history.

## Standards maintenance

### WF-016
`rules.md` and `why.md` share IDs; editing one without the other makes them contradict each other. The header tells readers and AI agents which versions a standard targets and how recent it is.

### WF-017
Projects are created from the template once and are not synchronized automatically. The log and tags let a project (or a future update skill) see exactly what changed in the template since the project was created.

### WF-018
Languages and frameworks change their recommended practices with each major version (.NET each November, Angular twice a year). A standard that targets an old version pushes everyone, including AI agents, toward outdated code.

### WF-019
Standards are defaults, not laws. A project may have good reasons to deviate, but the reason must be written down so it is not mistaken for a mistake or silently copied elsewhere.
