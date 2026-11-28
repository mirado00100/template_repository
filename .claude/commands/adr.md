---
description: Create a new Architecture Decision Record
argument-hint: <short decision title>
---

Create a new ADR for: $ARGUMENTS

1. List `docs/adr/` and pick the next number (4 digits, zero-padded).
2. Copy `docs/adr/0000-template.md` to `docs/adr/NNNN-<kebab-case-title>.md`.
3. Fill it with the context, options considered (at least 2), the decision and its consequences. Ask the user for anything you cannot infer.
4. Status starts as `Proposed` unless the user confirms it is `Accepted`.
5. If it supersedes an older ADR, update the older one's status to `Superseded by NNNN`.
