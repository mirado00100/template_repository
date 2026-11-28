@AGENTS.md

## Claude Code specifics

- Project slash commands: `/bootstrap` (first session only), `/adr`, `/task`.
- Use the `reviewer` subagent to review changes before finishing a task.
- Shared settings are in `.claude/settings.json`; personal overrides go in `.claude/settings.local.json` (git-ignored).
