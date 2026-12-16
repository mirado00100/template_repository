# JavaScript standard: rules

> Applies to: ECMAScript 2025, Node.js LTS, npm, ESLint 10, Prettier · Depends on: — · Last reviewed: 2026-12-16 · Reasoning: [why.md](why.md)

These rules also apply to TypeScript, which adds the [typescript standard](../typescript/rules.md).

## Language

- **JS-001** [Robust] Declare with `const` by default and `let` only when reassigned; never `var`.
- **JS-002** [Robust] Compare with `===` and `!==`, never `==` or `!=`.
- **JS-003** [Simple] Use ES modules (`import`/`export`) with named exports; use default exports only where a framework requires them.
- **JS-004** [Clear] Name variables and functions in camelCase, classes and components in PascalCase, and module-level constants in UPPER_SNAKE_CASE.
- **JS-005** [Robust] Use `?.` and `??` for optional values; never `||` for defaults when `0`, `''` or `false` are valid values.
- **JS-006** [Robust] Never mutate arguments or shared objects; create new values with spread or copying methods (`toSorted`, `toSpliced`, `with`, `structuredClone`).
- **JS-007** [Clear] Transform collections with array methods (`map`, `filter`, `find`, `some`); use `for…of` for side effects; never `for…in` on arrays.
- **JS-008** [Simple] Pass an options object to functions that take more than two related arguments, and destructure it in the signature.
- **JS-009** [Clear] Build strings with template literals.

## Async and errors

- **JS-010** [Robust] Use `async`/`await` rather than `.then()` chains; await or return every promise (no floating promises).
- **JS-011** [Robust] Throw and reject only `Error` objects (or subclasses), never strings or plain objects.
- **JS-012** [Robust] Catch errors where you can handle them or add context; let the rest reach a global error handler.
- **JS-013** [Robust] Pass an `AbortSignal` to cancellable operations (`fetch`, long tasks) and abort them when their result is no longer needed.

## Security and data

- **JS-014** [Robust] Never use `eval`, `new Function`, or string arguments to `setTimeout`.
- **JS-015** [Robust] Treat data from the network, storage and URLs as untrusted: validate it before use (TS-008).
- **JS-016** [Clear] Format numbers, money and dates for users with `Intl` (`Intl.NumberFormat`, `Intl.DateTimeFormat`); exchange dates as ISO 8601 strings in UTC.
- **JS-017** [Robust] Never leave `console.log` in committed code; use the app's logging or error reporting.

## Dependencies and tooling

- **JS-018** [Simple] Use npm; commit `package-lock.json`, and install with `npm ci` in automation.
- **JS-019** [Robust] Pin the Node.js version per app (`engines` in `package.json` and `.nvmrc`).
- **JS-020** [Simple] Before adding a package, ask (AI-014) and check maintenance, size, license and whether the platform already provides it.

## Testing

- **JS-021** [Testable] Test with the framework's runner (Vitest for web, Jest with `jest-expo` for React Native); name tests `it('does X when Y')`.
- **JS-022** [Robust] Run `npm run lint`, `npm test` and `npx prettier --check .` before proposing a commit.

## Required config

- Prettier: root `.prettierrc.json` and `.prettierignore` (already in the template); install `prettier` in each app.
- ESLint: flat config (`eslint.config.js`) in each app, starting from the framework's generated config; for TypeScript apps add the snippet from the typescript standard.
- `package.json` scripts: `lint`, `test`, `build`, `format` (`prettier --write .`).

## Delete with this stack

Only when no JavaScript or TypeScript app remains (delete typescript, react, angular and react-native first).

- `docs/standards/coding/javascript/`
- `.claude/rules/javascript.md`
- Root `.prettierrc.json` and `.prettierignore`
- The `[stack: javascript]` and `[stack: playwright]` sections of `.gitignore`
- The JavaScript row of the standards map in `AGENTS.md` and of the index in `docs/standards/README.md`
- The `npm` and `npx` entries in the `allow` list of `.claude/settings.json`
