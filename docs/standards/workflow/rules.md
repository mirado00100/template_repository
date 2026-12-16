# Workflow standard: rules

> Applies to: git, GitHub, Semantic Versioning 2.0.0 · Last reviewed: 2026-12-16 · Reasoning: [why.md](why.md)

## Branches

- **WF-001** [Robust] Keep `main` for released code only; tag every merge into `main` as `vX.Y.Z`.
- **WF-002** [Robust] Keep `develop` as the integration branch; it must always build and pass its tests.
- **WF-003** [Simple] Do the work on a short-lived branch created from `develop`: `feature/<kebab-name>` or `fix/<kebab-name>`.
- **WF-004** [Robust] Fix urgent issues in released code on `hotfix/<kebab-name>` from `main`; merge it into `main` (tag a patch) and into `develop`.
- **WF-005** [Simple] Release by merging `develop` into `main` and tagging `vX.Y.Z`, after moving `[Unreleased]` in `CHANGELOG.md` to the new version.
- **WF-006** [Robust] Keep branches short (days, not weeks) and merge `develop` into them regularly.
- **WF-007** [Simple] Delete a branch once it is merged.

## Commit messages

- **WF-008** [Clear] Write the first line as `type: summary` or `type(scope): summary`; add `!` after the type for a breaking change.
  ```
  feat(orders): add cancellation endpoint
  fix!: reject orders without a customer
  ```
- **WF-009** [Clear] Use only these types:
  `feat` (new feature) · `fix` (bug fix) · `docs` (documentation) · `refactor` (no behavior change) ·
  `test` (tests only) · `chore` (maintenance, dependencies) · `ci` (pipelines) · `perf` (performance) · `style` (formatting only).
- **WF-010** [Clear] Write the summary in the imperative mood, starting lowercase, with no final period, and keep the whole first line to 72 characters or fewer.
- **WF-011** [Clear] If a body is needed, add it after a blank line to explain why, wrapped at 72 characters.
- **WF-012** [Robust] Make each commit one logical change that builds and passes its tests.
- **WF-013** [Robust] Never commit secrets, build output or commented-out code.
- **WF-014** [Clear] AI agents never commit or stage; they end each task with a proposed commit message in this format.

## Versioning

- **WF-015** [Clear] Version with SemVer: MAJOR for breaking changes, MINOR for features (`feat`), PATCH for fixes (`fix`).

## Standards maintenance

- **WF-016** [Robust] Change a standard by editing its `rules.md` and `why.md` together under the same ID, and update the `Applies to` and `Last reviewed` header.
- **WF-017** [Clear] In the template repository, log every change in the "Template changes" table of `TEMPLATE.md` and tag it `template-vYYYY.MM.DD`.
- **WF-018** [Robust] Review each coding standard at every major release of its language or framework, and at least once a year.
- **WF-019** [Clear] Record any project-level deviation from a standard as an ADR in `docs/adr/`.
