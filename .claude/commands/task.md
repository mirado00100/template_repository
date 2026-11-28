---
description: Plan and implement a task end-to-end (plan → implement → verify → review)
argument-hint: <task description or GitHub issue number>
---

Task: $ARGUMENTS

If this is a GitHub issue number, fetch it with `gh issue view`.

1. **Understand.** Read `AGENTS.md`, the relevant `docs/` files and ADRs, and the code involved. Ask clarifying questions only if the answer changes the approach.
2. **Plan.** For non-trivial work, write `docs/plans/<yyyymm>/<yyyymmdd>_<task_name>_plan.md` with: goal, approach, files to touch, test strategy, out of scope. Wait for user approval.
3. **Implement.** Make small, focused changes. Follow `docs/conventions.md`.
4. **Verify.** Run the test and lint commands from `AGENTS.md`. Fix failures.
5. **Review.** Run the `reviewer` subagent on the changes and address real issues.
6. **Document.** Update docs/ADRs if behavior or structure changed. Tick off the plan steps.
7. **Report.** Summarize what changed, verification results, and any follow-ups. Do not commit unless asked.
