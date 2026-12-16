# React Native standard: why

The reasoning behind [rules.md](rules.md), indexed by rule ID. React Native's own documentation
recommends starting new apps with a framework, and Expo is the one it names; these rules follow the
Expo way of working, which removes most native project maintenance.

## Platform

### RN-001
With Continuous Native Generation, `ios/` and `android/` are generated from `app.config.ts` and config plugins (`npx expo prebuild`), so they are not committed and never edited by hand. Upgrading React Native then means changing the SDK version, not merging native project files. Bare React Native is only needed for native code Expo cannot host; that is an architecture decision.

### RN-002
Expo SDK modules are tested together for each SDK release and maintained by the Expo team. Recent React Native versions run on the New Architecture only, so a library that does not support it will not work.

### RN-003
Expo Router gives file-based routing with deep links and typed routes for free. Thin route files keep screens in feature folders (STRUCT-011), so routes can change without moving logic.

### RN-004
`Platform.select` keeps a small difference visible in one place. When the differences grow, separate files are clearer than branches everywhere; Metro picks the right file automatically.

## Security

### RN-005
AsyncStorage is unencrypted plain storage, readable on rooted or jailbroken devices and included in backups. Secure Store uses the iOS Keychain and Android Keystore.

### RN-006
Anyone can download the app and extract its JavaScript bundle. `EXPO_PUBLIC_*` variables are inlined into that bundle by design. Secrets must stay on the server (the .NET API), which the app calls with the user's credentials.

## UI

### RN-007
`StyleSheet.create` validates styles and keeps them out of the render code. Theme values play the role of CSS design tokens (CSS-002). Inline style objects are recreated on every render and scatter values.

### RN-008
Notches, rounded corners, status bars and home indicators cover content on modern phones. Safe area insets adapt to every device and orientation.

### RN-009
A `ScrollView` renders every child at once, which freezes the app and uses too much memory on long lists. Virtualized lists render only what is on screen. FlashList is faster for large or complex lists.

### RN-010
`Pressable` is the current, most flexible touch API; the `Touchable*` components are legacy. 44×44 points is Apple's minimum touch target (Android recommends 48 dp); smaller targets cause mis-taps.

### RN-011
VoiceOver and TalkBack read roles and labels; without them, an icon button is announced as "button" or not at all. Users who enlarge system fonts need the app to follow, which disabled font scaling prevents (WCAG applies to apps too).

### RN-012
`expo-image` caches images on disk, supports modern formats and placeholders, and performs better than the built-in `Image`. Explicit dimensions avoid layout jumps.

### RN-013
On phones, the keyboard covers half of the screen; inputs hidden behind it make forms unusable.

### RN-014
Mobile networks drop and slow down constantly (tunnels, elevators, weak signal). An app that assumes a connection shows blank screens or loses user actions. TanStack Query provides retries and cached data, as on the web.

## Release

### RN-015
EAS Build manages signing certificates and keystores securely, and builds in a clean, reproducible environment. Signing files in git would let anyone with access publish under your name.

### RN-016
EAS Update delivers JavaScript changes without a store review, which is ideal for fixes. An update that expects native code the installed binary lacks crashes the app; `runtimeVersion` prevents updates from reaching incompatible binaries.

## Testing

### RN-017
`jest-expo` configures Jest for Expo modules and both platforms. React Native Testing Library has the same user-centered API as the web Testing Library (REACT-020).

### RN-018
iOS and Android differ in rendering, permissions, keyboard behavior and performance. Simulators miss real-device issues: performance on low-end hardware, notifications, camera, biometrics.

### RN-019
`expo lint` runs the project's ESLint config; `expo-doctor` detects incompatible dependency versions and configuration problems before they become build failures (GEN-033).
