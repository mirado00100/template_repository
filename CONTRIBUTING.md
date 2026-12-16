# Contributing

## Before you start

Read the standards that apply to your change:

- [General principles](docs/standards/general/rules.md): simple, clear, robust, testable
- [Workflow](docs/standards/workflow/rules.md): branches, commit messages, releases
- [Project structure](docs/standards/structure/rules.md)
- [Documentation](docs/standards/documentation/rules.md)
- [Coding standards](docs/standards/README.md), one per language or framework

## Making a change

<!-- TODO: Project-specific steps (setup, running tests, local services). -->

1. Branch from `develop`: `feature/<short-name>` or `fix/<short-name>`.
2. Follow the standards; run the linters and tests.
3. Update `CHANGELOG.md` under `[Unreleased]` when the change is user-visible.
4. Record significant design decisions as an ADR in `docs/adr/`.
5. Write commit messages as `type: summary` (see the workflow standard).
