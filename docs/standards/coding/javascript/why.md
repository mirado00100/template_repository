# JavaScript standard: why

The reasoning behind [rules.md](rules.md), indexed by rule ID. Many rules are enforced by ESLint;
this document explains them and covers what linters cannot check.

## Language

### JS-001
`const` tells the reader a binding never changes, which removes a whole category of questions when reading. `var` is function-scoped and hoisted, which causes bugs that `let` and `const` make impossible.

### JS-002
`==` converts types with surprising rules (`'' == 0` is true, `null == undefined` is true). `===` compares what you see.

### JS-003
ES modules are the standard module system of browsers, Node.js and every bundler. Named exports keep one name per thing across the codebase, which makes renaming and searching reliable; default exports can be imported under any name. Some frameworks require default exports (Expo Router routes, lazy React components).

### JS-004
These are the conventions of the JavaScript ecosystem and its standard library. PascalCase also signals to React that a function is a component.

### JS-005
`count || 10` replaces a legitimate `0` with `10`. `??` only replaces `null` and `undefined`, and `?.` stops at a missing value instead of throwing.

### JS-006
Mutating an object that other code holds causes changes at a distance (GEN-019). Frameworks also rely on new references to detect changes: React and Angular signals do not re-render when an object is mutated in place.

### JS-007
Array methods say what is computed and return new arrays (JS-006). `for…in` iterates over keys as strings, including inherited ones, which is wrong for arrays.

### JS-008
`createUser('Ana', true, false, 3)` is unreadable at the call site; `createUser({ name: 'Ana', isAdmin: true })` names every argument and allows adding options without breaking callers.

### JS-009
Template literals are more readable than concatenation and handle multi-line strings.

## Async and errors

### JS-010
`async`/`await` reads like synchronous code and works with `try`/`catch`. A promise that is neither awaited nor returned fails silently: its errors become unhandled rejections and its timing is unknown.

### JS-011
Only `Error` objects carry a stack trace and a standard `message`. Code that catches errors (and error reporting tools) can rely on that shape.

### JS-012
Catching everywhere hides errors or duplicates handling (GEN-017). A global handler (framework error handler, error boundary, process handler) is the single place for logging and generic recovery.

### JS-013
Without cancellation, a slow response for an old request can overwrite a newer one (race conditions in search boxes, navigation). `AbortController` is the platform standard, supported by `fetch` and most libraries.

## Security and data

### JS-014
These functions execute strings as code; with any untrusted input this is code injection. They also block a strict Content Security Policy.

### JS-015
A response that does not match the expected shape causes errors far from where it entered, or wrong behavior. Validating at the boundary (GEN-015) turns that into one clear error at the edge.

### JS-016
`Intl` formats numbers, currencies and dates according to the user's locale, built into every browser and Node.js. ISO 8601 in UTC is unambiguous between systems and time zones.

### JS-017
Console output leaks internal data in production browsers and clutters test output. Real logging has levels and can be turned off or sent to a monitoring service.

## Dependencies and tooling

### JS-018
One package manager per repository avoids conflicting lock files. npm is installed with Node.js, so there is nothing extra to set up (GEN-002). `npm ci` installs exactly the locked versions and fails if the lock file is out of date.

### JS-019
Different Node.js versions behave differently (and some packages only support some versions). Pinning the version makes local, CI and production runs identical.

### JS-020
Each npm package brings transitive dependencies, each one a maintenance and supply-chain risk. Many small packages duplicate what the platform now provides (`structuredClone`, `Intl`, `fetch`).

## Testing

### JS-021
Each framework works best with its own runner: Vitest integrates with Vite and is the runner of modern web projects, while React Native's tooling is built around Jest. A sentence-like test name describes the behavior (GEN-030).

### JS-022
These are the checks CI would run. Running them before proposing a commit keeps `develop` green (GEN-033).
