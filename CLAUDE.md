@AGENTS.md

## Claude Code

- Standards load automatically through `.claude/rules/`: `general` and `workflow` at session
  start, the others when you open a matching file. When a pointer tells you to read a standard,
  read it before editing.
- Path-scoped files in `.claude/rules/` must not use `@` imports: imports load at session start
  and would defeat the path scoping. Write a "read this file" sentence instead.
- Shared permissions live in `.claude/settings.json`; personal overrides go in
  `.claude/settings.local.json` (not committed).
