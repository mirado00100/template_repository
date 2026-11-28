# 0001. Record architecture decisions

- **Status:** Accepted
- **Date:** YYYY-MM-DD <!-- TODO(bootstrap): project creation date -->

## Context

This project is mainly built with AI assistance. Chat sessions are ephemeral, so the reasons behind choices get lost, and an AI agent may re-propose alternatives that were already rejected.

## Options considered

1. **No formal record**: zero overhead, but the reasoning is lost.
2. **Architecture Decision Records in `docs/adr/`**: lightweight Markdown in the repo, readable by humans and AI.

## Decision

Use ADRs in `docs/adr/`, one file per decision, numbered sequentially, from `0000-template.md`. Create them with `/adr`.

## Consequences

- AI agents must check ADRs before proposing structural changes.
- Changing a decision means writing a new ADR that supersedes the old one, not editing history.
