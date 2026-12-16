# TypeScript standard: rules

> Applies to: TypeScript 6.0 (required by Angular 22) to 7.x, typescript-eslint 8 · Depends on: javascript · Last reviewed: 2026-12-16 · Reasoning: [why.md](why.md)

## Compiler

- **TS-001** [Robust] Compile with `strict` plus the extra checks of [`config/tsconfig.snippet.jsonc`](config/tsconfig.snippet.jsonc); never weaken them in an app.
- **TS-002** [Robust] Keep type checking at zero errors; run `tsc --noEmit` (or the framework build) before proposing a commit.
- **TS-003** [Robust] Never use `@ts-ignore`; use `@ts-expect-error` with a comment explaining why, only when no typed solution exists.

## Types

- **TS-004** [Robust] Never use `any`; use `unknown` and narrow it.
- **TS-005** [Robust] Avoid `as` casts and the `!` non-null assertion, except right after a runtime check the compiler cannot follow, with a comment; `as const` and `satisfies` are allowed.
- **TS-006** [Clear] Let TypeScript infer local variables; annotate exported functions' parameters and return types.
- **TS-007** [Clear] Use `interface` for object shapes and `type` for unions, intersections and aliases.
- **TS-008** [Robust] Validate external data (API responses, storage, URL and form input) with a Zod schema at the boundary, and derive the type from it (`z.infer`).
- **TS-009** [Robust] Model variants as discriminated unions with a `kind` field, and check exhaustiveness with `never`.
  ```ts
  type Payment = { kind: 'card'; last4: string } | { kind: 'transfer'; iban: string };
  default: { const unhandled: never = payment; throw new Error(`Unhandled: ${unhandled}`); }
  ```
- **TS-010** [Simple] Use unions of string literals (or `as const` objects) instead of `enum`.
- **TS-011** [Robust] Mark data that must not change as `readonly` (`readonly` properties, `ReadonlyArray<T>`).
- **TS-012** [Clear] Derive related types with utility types (`Pick`, `Omit`, `Partial`, `Readonly`) instead of copying shapes.
- **TS-013** [Simple] Keep types simple in app code: no complex conditional or mapped types outside shared packages.
- **TS-014** [Robust] Treat caught errors as `unknown` and narrow them (`if (error instanceof Error)`).

## Modules

- **TS-015** [Clear] Import types with `import type`.
- **TS-016** [Simple] Never use `namespace`; use decorators only where the framework requires them (Angular).

## Required config

- `tsconfig.json` of each app: merge the `compilerOptions` from [`config/tsconfig.snippet.jsonc`](config/tsconfig.snippet.jsonc) into the generated file.
- ESLint: add `typescript-eslint` and merge [`config/eslint.snippet.js`](config/eslint.snippet.js) into the app's `eslint.config.js`.
- Zod: add it to an app when it first reads external data (`npm install zod`).

## Delete with this stack

Only when no TypeScript app remains (delete react, angular and react-native first).

- `docs/standards/coding/typescript/`
- `.claude/rules/typescript.md`
- The TypeScript row of the standards map in `AGENTS.md` and of the index in `docs/standards/README.md`
- The `npx tsc` entry in the `allow` list of `.claude/settings.json`
