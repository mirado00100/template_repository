# Documentation standard: rules

> Applies to: Markdown documentation, code documentation comments · Last reviewed: 2026-12-16 · Reasoning: [why.md](why.md)

## Project documents

- **DOC-001** [Clear] Make `README.md` answer what the project is, how to start it and how to use it; update it in the same change as the feature.
- **DOC-002** [Clear] Add every user-visible change to `CHANGELOG.md` under `[Unreleased]`, in the same branch, using Keep a Changelog groups (Added, Changed, Deprecated, Removed, Fixed, Security).
- **DOC-003** [Clear] At release, rename `[Unreleased]` to `[X.Y.Z] - YYYY-MM-DD` and start a new empty `[Unreleased]`.
- **DOC-004** [Robust] Write an ADR in `docs/adr/` for any decision that is hard to reverse, affects several parts of the system, or deviates from a standard.
- **DOC-005** [Robust] Never change the decision of an accepted ADR; write a new ADR that supersedes it.
- **DOC-006** [Clear] Add a domain term to `GLOSSARY.md` the first time it appears in code or documentation, and use exactly that term in code.
- **DOC-007** [Clear] Give each page in `docs/` one Diátaxis type (tutorial, how-to, reference or explanation) and put it in that folder; never mix types on one page.

## Writing

- **DOC-008** [Clear] Write in English: plain words, short sentences, active voice, present tense.
- **DOC-009** [Clear] Lead with the point; one idea per paragraph; use numbered lists for steps and tables for comparisons.
- **DOC-010** [Simple] Link to the source of truth instead of copying it; use relative links inside the repository.
- **DOC-011** [Clear] Give every code block a language tag, and make commands copy-pasteable (no prompts like `$`, no placeholders without explanation).
- **DOC-012** [Clear] Use one `#` title per file, sentence-case headings, and no skipped heading levels.
- **DOC-013** [Clear] Mark unwritten content with `<!-- TODO: what is missing -->` so it can be found with a search.

## Code documentation

- **DOC-014** [Clear] Document every public API (C# `///` XML comments, TSDoc `/** */`): purpose, parameters, return value, errors thrown; never restate the name.
  ```
  /// <summary>Cancels the order and refunds any captured payment.</summary>
  /// <exception cref="OrderShippedException">The order has already shipped.</exception>
  ```
- **DOC-015** [Clear] Write `TODO` comments with a reason and a reference: `// TODO(#123): remove after the v2 API migration`.
- **DOC-016** [Robust] Treat outdated documentation as a bug: fix it in the same change that made it outdated.

## Standards

- **DOC-017** [Clear] Write standards in the format defined in `docs/standards/README.md`: `rules.md` and `why.md`, rule IDs, header, soft cap.
- **DOC-018** [Robust] Give every rule in `rules.md` an entry with the same ID in `why.md`.
