# TypeScript standard: why

The reasoning behind [rules.md](rules.md), indexed by rule ID. TypeScript is only as useful as the
types are honest: every `any`, cast or ignored error is a place where the compiler stops protecting you.

## Compiler

### TS-001
`strict` enables null checks and the other checks that catch real bugs. The extra options catch more: `noUncheckedIndexedAccess` reminds you that `array[i]` may be `undefined`, `noImplicitOverride` catches methods renamed in a base class. Weakening them in one app creates code that cannot be moved to another.

### TS-002
Types that do not compile give no guarantee at all. Some bundlers (Vite, Expo) strip types without checking them, so the app may run despite type errors; an explicit check is the only guard.

### TS-003
`@ts-ignore` silences any error on the line, including future ones. `@ts-expect-error` fails as soon as the error disappears, so stale suppressions are cleaned up, and the comment documents the reason.

## Types

### TS-004
`any` turns off type checking for the value and everything it touches, silently spreading through the code. `unknown` forces a check before use.

### TS-005
A cast tells the compiler to trust you; if you are wrong, the error appears at runtime, far away. `satisfies` checks a value against a type without changing its inferred type, and `as const` only narrows, so both are safe.

### TS-006
Inferred local types are always correct and need no maintenance. Explicit types on exported functions document the contract and keep errors at the definition rather than at every call site.

### TS-007
A consistent split makes code predictable. Interfaces give clearer error messages for object shapes and can be extended; unions and other compositions require `type`.

### TS-008
Types disappear at runtime: a response typed as `Order` can contain anything. Zod checks the data and produces the type from the same schema, so the runtime check and the static type cannot disagree. Zod is the most widely used schema library in the TypeScript ecosystem, and a single choice keeps all apps and shared packages consistent.

### TS-009
Discriminated unions make illegal states unrepresentable (GEN-018): a card payment cannot have an IBAN. The `never` check makes the compiler report every `switch` that forgets a new variant.

### TS-010
TypeScript enums generate runtime code, have surprising behaviors (numeric enums accept any number) and are not supported by type-stripping tools (Node.js type stripping, `erasableSyntaxOnly`). String literal unions are plain JavaScript values with full type safety.

### TS-011
`readonly` lets the compiler enforce immutability (GEN-019, JS-006): code that tries to mutate the data no longer compiles.

### TS-012
Derived types stay in sync with their source; copied shapes drift apart when one is updated and the other is not.

### TS-013
Advanced type-level programming is hard to read, slow to compile and produces cryptic errors. It belongs in shared libraries where its cost is paid once, not in application code.

### TS-014
Anything can be thrown in JavaScript, not only `Error` objects. With `useUnknownInCatchVariables` (part of `strict`), the compiler requires the narrowing.

## Modules

### TS-015
`import type` is erased completely at compile time, which avoids importing modules only for their types (and accidental side effects or cycles). It is required with `verbatimModuleSyntax`.

### TS-016
Namespaces are a pre-ES-modules feature that modules replace. Decorators change behavior invisibly; Angular requires them, other code does not need them.
