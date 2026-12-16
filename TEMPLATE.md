# Template setup

This repository is a project template. Work through this checklist once, right after creating
a project with GitHub's **Use this template** button. The last step deletes this file.

## 1. Identity

- [ ] Replace the placeholders in `README.md` (project name, purpose).
- [ ] Fill in **Project overview** and **Commands** in `AGENTS.md`.
- [ ] License: MIT is the default. Update the year and holder in `LICENSE`, or replace the file
      if the project uses another license (and update the **License** section of `README.md`).

## 2. Branches

- [ ] Create `develop` from `main` and push it (see `docs/standards/workflow/rules.md`).

## 3. Layout

- [ ] Choose **single-app** or **monorepo** (see `docs/standards/structure/rules.md`).
- [ ] Create each app with its official generator (`dotnet new`, `ng new`, `create-vite`,
      `create-expo-app`, …) in the chosen location.
- [ ] For each stack used, apply its **Required config** section (`docs/standards/coding/<stack>/rules.md`).
- [ ] In `.claude/rules/*.md`, narrow the `paths:` globs to the app folders when useful
      (e.g. `apps/mobile/**/*.tsx` for React Native).

## 4. Remove unused stacks

Check the dependency table in `docs/standards/README.md` first: some stacks build on others
(e.g. `angular` needs `typescript`, which needs `javascript`).

For each stack **not** used, follow the **Delete with this stack** list at the end of its
`rules.md`, which covers:

- [ ] its folder `docs/standards/coding/<stack>/`
- [ ] its pointer `.claude/rules/<stack>.md`
- [ ] its root configs, and its marked sections in `.editorconfig` and `.gitignore`
- [ ] its rows in the standards map of `AGENTS.md` and in `docs/standards/README.md`

## 5. Finish

- [ ] Delete `IMPROVEMENTS.md`.
- [ ] Delete this file (`TEMPLATE.md`).
- [ ] Search for leftovers: `grep -rn "TEMPLATE.md\|IMPROVEMENTS.md\|<!-- TODO" .`

---

## Template changes

Changes to the template itself, newest first. Each entry matches a tag `template-vYYYY.MM.DD`.

| Version | Changes |
|---|---|
| template-v2026.12.16 | Initial skeleton: license, setup files, documentation stubs, AI harness, root configs. Standards: general, structure, workflow, documentation, ai-harness, csharp, dotnet, sql, html, css, javascript, typescript, react, angular, react-native. |
