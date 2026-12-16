# React Native standard: rules

> Applies to: Expo SDK 58, React Native 0.88, React 19.3 · Depends on: react, typescript · Last reviewed: 2026-12-16 · Reasoning: [why.md](why.md)

The [react standard](../react/rules.md) applies too, except the rules it marks **(web)**.

## Platform

- **RN-001** [Simple] Build with Expo and Continuous Native Generation: never edit `ios/` or `android/`; configure native code through `app.config.ts` and config plugins. Use bare React Native only with an ADR.
- **RN-002** [Simple] Prefer Expo SDK modules (`expo-image`, `expo-secure-store`, …); before adding another native library, check that it supports the New Architecture (React Native Directory).
- **RN-003** [Clear] Route with Expo Router; keep route files thin, composing screens from feature folders.
- **RN-004** [Clear] Handle small platform differences with `Platform.select`, and large ones with `.ios.tsx` / `.android.tsx` files.

## Security

- **RN-005** [Robust] Store tokens and other sensitive values in `expo-secure-store`, never in AsyncStorage.
- **RN-006** [Robust] Never put secrets in app code or `EXPO_PUBLIC_*` variables; everything in the app bundle is public.

## UI

- **RN-007** [Clear] Style with `StyleSheet.create` at the end of the file, using values from the shared theme; use inline styles only for values computed at runtime.
- **RN-008** [Robust] Respect safe areas with `react-native-safe-area-context` on every screen.
- **RN-009** [Robust] Render long or unbounded lists with `FlatList` or `FlashList` and a `keyExtractor`; never `map` inside a `ScrollView`.
- **RN-010** [Robust] Use `Pressable` for touchable elements, with a touch target of at least 44×44 points (`hitSlop` if needed).
- **RN-011** [Robust] Give every interactive element `accessibilityRole` and an `accessibilityLabel` (unless its text says it all); never disable font scaling.
- **RN-012** [Robust] Display images with `expo-image`, with explicit dimensions.
- **RN-013** [Robust] Keep form inputs visible above the keyboard (`KeyboardAvoidingView` or a keyboard-aware scroll view).
- **RN-014** [Robust] Handle offline and slow networks: show loading, error and retry states (REACT-010, REACT-013).

## Release

- **RN-015** [Robust] Build and sign with EAS Build; never commit signing credentials.
- **RN-016** [Robust] Ship JavaScript-only fixes with EAS Update; when native code or config changes, bump the `runtimeVersion` and publish a store build.

## Testing

- **RN-017** [Testable] Test components with Jest (`jest-expo` preset) and React Native Testing Library, querying by role, label or text.
- **RN-018** [Testable] Before each release, test on both iOS and Android, including one real device per platform.
- **RN-019** [Robust] Run `npx expo lint`, `npm test` and `npx expo-doctor` before proposing a commit.

## Required config

- Create the app with `npx create-expo-app@latest` (TypeScript template).
- ESLint: `npx expo lint` (sets up `eslint-config-expo`), then add the typescript snippet.
- `tsconfig.json`: keep `extends: "expo/tsconfig.base"`, and merge the typescript standard's [`tsconfig.snippet.jsonc`](../typescript/config/tsconfig.snippet.jsonc).
- Jest: `jest-expo` preset, `@testing-library/react-native`.
- React Compiler: check it is enabled in the app config (`experiments.reactCompiler`) if not by default.
- In `.claude/rules/react-native.md` and `react.md`, narrow the `paths:` globs to the app folder (e.g. `apps/mobile/**/*.tsx`).

## Delete with this stack

- `docs/standards/coding/react-native/`
- `.claude/rules/react-native.md`
- The `[stack: react-native]` section of `.gitignore`
- The React Native row of the standards map in `AGENTS.md` and of the index in `docs/standards/README.md`
- The React Native sentence at the end of `.claude/rules/react.md`
