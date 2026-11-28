# Template changelog

Changes to the template itself. Bump `.template/VERSION` with each release (SemVer).
This folder is deleted by `/bootstrap` in new projects; the version is recorded in their stack ADR (0001 since v0.3.0).

## 0.3.0 (2026-11-28)

- Simplified (~850 → ~500 lines): SETUP.md reduced to create → bootstrap → first push → protect `main`;
  `/bootstrap` is linear (no Done-when/resume machinery) and deletes `.template/` at clean-up.
- Template plans moved to `.template/plans/`, so new projects start with an empty `docs/plans/`.
- Removed: ADR-0001 meta-ADR (the stack ADR is now 0001), gitleaks `secret-scan` job
  (SETUP.md points to GitHub secret scanning/push protection), `ISSUE_TEMPLATE/config.yml`,
  README "Adding other AI tools", the duplicate Documentation section in conventions.md,
  and the "Key flows"/"External dependencies" stubs in architecture.md.

## 0.2.0 (2026-11-28)

- Team-ready by default: ship `.github/CODEOWNERS`; `/bootstrap` asks for code owners and fills it.
- `/bootstrap`: fill the docs (and ADR-0002 with the template version) before deleting `.template/`,
  so an interrupted run no longer loses the version; add *Done when* checks for the README
  "Using this template" section and the clean-up step.
- SETUP.md: team section always applies (collaborators, CODEOWNERS access, single-owner approvals);
  `gh repo create` points at `mirado00100/template_repository`.
- README: remove the duplicated "Using this template" heading.

## 0.1.0 (2026-11-28)

- Initial template: AGENTS.md/CLAUDE.md, `/bootstrap`, `/adr`, `/task`, `reviewer` agent,
  docs skeleton with ADRs, GitHub issue/PR templates, CI (secret scan), SETUP.md checklist.
