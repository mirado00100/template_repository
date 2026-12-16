# Template improvements

Features postponed for later versions of the template. Delete this file when setting up a project.

Format: `- [ ] item — reason`

Planned order for the next version: AI harness hooks, then MCP servers, then the standards
consistency check, then the setup skill, then the rest.

## Automation

- [ ] Skill `/setup-template`: clean up unused stacks at setup — follows `TEMPLATE.md` step 4 automatically; the step is mechanical and error-prone.
- [ ] Skill: pull updated standards from the template into existing projects — the template button copies once and never syncs.
- [ ] Skill `/release`: move `[Unreleased]` in `CHANGELOG.md`, propose the SemVer bump from commit types and print the tag command — automates WF-005, WF-015 and DOC-003.
- [ ] Skill `/adr`: create the next numbered ADR from `docs/adr/template.md` — keeps numbering and format consistent (DOC-004).
- [ ] Enforce commit message format with a `commit-msg` hook — documented only for now (WF-008 to WF-010). Prefer a dependency-free shell hook in `.githooks/` enabled with `git config core.hooksPath .githooks` (GEN-002); use Lefthook with commitlint only if Node is always present.

## AI harness

- [ ] Claude Code PreToolUse hook: block `git commit`, `git add`, `git rm`, `git mv` and `git push` — turns WF-014 and AI-013 from an instruction into an enforced rule.
- [ ] Claude Code PostToolUse hook: auto-format files after edit (Prettier for web files, `dotnet format --include <file>` for `.cs`) — removes formatting churn from reviews (GEN-013).
- [ ] Claude Code Stop hook: remind the agent to report test results and propose a commit message — supports AI-015 and WF-014.
- [ ] Shared `.mcp.json` with documentation servers — agents read current library docs instead of writing from memory:
  - Context7 (`npx -y @upstash/context7-mcp`) for all JS/TS stacks; pass any API key as `${CONTEXT7_API_KEY}` (GEN-021).
  - Microsoft Learn (HTTP `https://learn.microsoft.com/api/mcp`, no auth) for C#, .NET, EF Core, SQL Server.
  - Angular CLI (`npx -y @angular/cli mcp --read-only`), listed in the Angular "Delete with this stack" section.
  - Expo (HTTP `https://mcp.expo.dev/mcp`, OAuth), listed in the React Native "Delete with this stack" section; check plan requirements first.
  - Add a checkable rule to `AGENTS.md`: look up an unfamiliar library API with these servers before using it (AI-003).
- [ ] Recommended plugins in `.claude/settings.json` `enabledPlugins` — every clone gets the same tooling: `security-guidance`, `typescript-lsp`, a C# LSP plugin if one exists (check `/plugin`), or the Microsoft Learn plugin instead of its `.mcp.json` entry.
- [ ] Code-reviewer subagent (`.claude/agents/code-reviewer.md`), persona "strict but pragmatic" — checks changes against `docs/standards/**/rules.md` and cites rule IDs. Try the existing `mattpocock-skills:code-review` skill (Standards axis) first; a thin project wrapper may be enough.

## GitHub

- [ ] CI check: standards consistency script — verifies unique rule IDs, matching IDs in `rules.md` and `why.md` (WF-016, DOC-018), a `.claude/rules/` pointer plus `AGENTS.md` and `docs/standards/README.md` rows for each standard (AI-008), no `@` imports in path-scoped pointers (AI-006), and `Last reviewed` under 12 months old (WF-018).
- [ ] CI check: markdownlint and a link checker on `docs/` and root Markdown files — catches broken relative links (DOC-010, DOC-016).
- [ ] CI check: commit message format on pull requests — backs up the local hook, which can be skipped.
- [ ] Dependabot config — deliberate, one-at-a-time dependency updates (GEN-024).
- [ ] CI workflows, one per stack (`dotnet.yml`, `node.yml`) — build, lint and test on push; wait until a real app exists.
- [ ] PR template and issue templates (bug, feature) — not needed while working solo.
- [ ] `CODEOWNERS` — not needed while working solo.

## Tooling

- [ ] SQL linter (SQLFluff, T-SQL dialect) — SQL rules are documented only for now.
