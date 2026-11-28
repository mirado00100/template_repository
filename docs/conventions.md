# Conventions

## General

- Prefer clarity over cleverness; optimize for the next reader (human or AI).
- One concept per file/module where practical.
- No dead code, commented-out code, or unexplained TODOs. Write `TODO(<context>): <what>`.
- Tests live next to the code or in a mirrored `tests/` tree (decided at bootstrap).

## Language-specific

<!-- TODO(bootstrap): naming, formatter, linter, error handling, logging -->

## Git

- Default branch: `main`.
- Work on short-lived branches: `feat/<topic>`, `fix/<topic>`, `chore/<topic>`, `docs/<topic>`.
- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/):
  `type(scope): summary` with types such as `feat`, `fix`, `docs`, `refactor`, `test`, `chore`.
- Keep commits focused; one logical change per commit.

## Documentation

- Structural or behavioral changes update `docs/` in the same change.
- New dependency or architectural choice → ADR in `docs/adr/`.
- Plans go in `docs/plans/yyyymm/yyyymmdd_<name>_plan.md`.
