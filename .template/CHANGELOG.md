# Template changelog

Changes to the template itself. Bump `.template/VERSION` with each release (SemVer).
This folder is deleted by `/bootstrap` in new projects; the version is recorded in their ADR-0002.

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
