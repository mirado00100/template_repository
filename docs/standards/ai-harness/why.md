# AI harness standard: why

The reasoning behind [rules.md](rules.md), indexed by rule ID.

The AI harness is everything that shapes how an AI coding agent works in this repository:
instruction files, rule loading, permissions and extensions. Its goal is for agents to produce code
that meets the standards on the first attempt, safely, while spending as little context as possible.
Claude Code is the primary tool; the harness stays readable by other agents through `AGENTS.md`.

## Instruction files

### AI-001
`AGENTS.md` is a convention read by many agents (Codex, Cursor, Copilot, and others). Claude Code reads `CLAUDE.md`, and its documentation recommends importing `AGENTS.md` from it. The import expands the file fully, so Claude loses nothing, and there is one file to maintain instead of two that drift apart.

### AI-002
Instruction files are loaded into the context of every session. Every line costs tokens and competes for the agent's attention; long files get followed less reliably. Links let the agent read details only when it needs them.

### AI-003
Agents follow concrete instructions well and interpret vague ones unpredictably. If an instruction cannot be checked, neither the agent nor a reviewer can tell whether it was followed.

### AI-004
Wrong commands are the most common reason agents fail at simple tasks: they run a test command that no longer exists, then guess. Keeping commands accurate prevents wasted runs and wrong conclusions.

## Loading standards (Claude Code)

### AI-005
Claude Code loads a path-scoped rule only when it reads, writes or edits a matching file. The C# standard is then present exactly when C# is being edited, and costs nothing otherwise. Without this, the agent would have to remember to look for the standard.

### AI-006
Tested on Claude Code 2.1.348 (2026-12-16): an `@` import inside a path-scoped rule file is expanded at session start, even though the rule itself loads later. Importing the standard would therefore load every standard into every session. A plain sentence telling the agent to read the file keeps loading on demand, at the cost of one file read.

### AI-007
`general` and `workflow` apply to every change (principles, commit messages), so they are worth their context cost at every session. Rule files without `paths:` load at start, and imports are harmless there.

### AI-008
These four places describe the same set of standards. Updating only some of them leaves pointers to missing files or standards that are never loaded. `TEMPLATE.md` step 4 relies on the same list when removing a stack.

## Settings and permissions

### AI-009
Committed settings give every developer and every session the same safety rules and allowed commands. Personal preferences (extra allowed tools, model choice) must not change the project's behavior for others.

### AI-010
Agents send what they read to a model provider, and may repeat it in output, logs or commits. A deny rule prevents secrets from leaving the machine through the agent at all. Note: deny rules on reads also block edits of the same paths, and apply to recognized shell commands such as `cat`, but not to every possible command; they reduce risk, they do not replace keeping secrets out of the repository (GEN-021).

### AI-011
Reading, building and testing are safe to repeat, and asking approval for them every time trains people to approve without reading. Actions with effects outside the repository cannot be undone with git, so they deserve a human decision every time.

## Agent behavior

### AI-012
Standards only help if they are applied while writing, not discovered in review. Rule IDs make agent explanations short and verifiable: the reviewer can check the cited rule.

### AI-013
The developer owns the history and decides what goes in it (WF-014). This also guarantees a human reviews every change before it is recorded.

### AI-014
These actions have effects beyond the task: dependencies add long-term cost (GEN-002), standards affect every future change, and deletions can lose work. They need the developer's decision.

### AI-015
An agent that reports success without running the checks, or hides a failure, costs more than one that reports problems honestly: the developer then has to re-verify everything it does.

### AI-016
Unrequested changes make diffs larger, reviews slower, and regressions harder to trace. Reporting unrelated problems keeps them visible without mixing them into the task.

## Extending the harness

### AI-017
Every skill, subagent or hook is more to maintain and more for agents to choose between. One that serves a repeated task pays for itself; one made "just in case" is GEN-001 applied to the harness. Ideas wait in `IMPROVEMENTS.md` until needed.

### AI-018
Loaded text costs context in every session that loads it. Short imperatives give the agent what it needs to act; the reasoning matters for people deciding whether a rule is right, and stays one link away.
