# Documentation standard: why

The reasoning behind [rules.md](rules.md), indexed by rule ID.

Documentation is written for three readers: the developer joining the project, the developer
(often yourself) returning months later, and AI agents that read the repository to do their work.
All three need short, accurate, findable text.

## Project documents

### DOC-001
The README is the entry point for every reader. A README that is out of date is worse than a short one: readers follow it, fail, and stop trusting the documentation.

### DOC-002
Writing the changelog entry while the change is fresh, in the same branch, costs a minute; reconstructing it from commits at release time costs much more and misses things. Keep a Changelog groups tell readers what matters to them (Security, Removed) first.

### DOC-003
The changelog then reflects exactly what each tagged version contains (WF-005).

### DOC-004
Code shows what was decided, never why, nor which alternatives were rejected. Without ADRs, decisions are re-discussed endlessly or reversed by someone who did not know the reason. Deviations from standards (WF-019) are recorded the same way.

### DOC-005
An ADR is a historical record: it shows what was known and decided at the time. Superseding instead of editing keeps the reasoning trail intact.

### DOC-006
A single agreed term per concept removes ambiguity between business, documentation and code (GEN-008). AI agents use the glossary to name things the same way the team does.

### DOC-007
[Diátaxis](https://diataxis.fr) separates documentation by the reader's need: learning (tutorials), doing a task (how-to), looking something up (reference), understanding (explanation). A page that mixes them serves none of these needs well. The folders exist from the start, empty, and are filled as the project grows.

## Writing

### DOC-008
Plain English is readable by every developer, translation tool and AI agent. Short active sentences are faster to read and harder to misunderstand.

### DOC-009
Readers scan. Putting the conclusion first lets them stop early; lists and tables make structure visible.

### DOC-010
Copied text drifts: one copy gets updated, the other does not. A link always shows the current version. Relative links keep working in forks, branches and local clones.

### DOC-011
Language tags enable syntax highlighting. Commands that can be pasted directly avoid errors from copying a `$` prompt or an unexplained `<placeholder>`.

### DOC-012
A consistent heading structure produces a correct table of contents, is navigable by screen readers, and helps AI agents split documents into sections.

### DOC-013
A visible, searchable marker separates "not written yet" from "nothing to say". The template's stubs use this marker, and `TEMPLATE.md` searches for leftovers.

## Code documentation

### DOC-014
Public APIs are used by people who do not read the implementation. Documentation comments appear in IDE tooltips and generated reference docs. Restating the name ("Gets the order") adds nothing; the purpose, the edge cases and the errors are what a caller needs.

### DOC-015
A bare `TODO` is never done: nobody knows why it exists or when it can be removed. A reason and a reference (issue number, condition) make it actionable.

### DOC-016
Documentation is part of the change, like tests. Updating it in the same change is the only reliable moment, because the author knows exactly what changed.

## Standards

### DOC-017
A single format makes every standard predictable to read, and cheap to load for AI agents: they read only `rules.md`, while people read `why.md` when they want the reasoning.

### DOC-018
A rule without a reason cannot be judged, challenged or applied correctly to edge cases. Matching IDs make a missing explanation easy to spot.
