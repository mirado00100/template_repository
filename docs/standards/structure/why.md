# Structure standard: why

The reasoning behind [rules.md](rules.md), indexed by rule ID.

Repository separation depends on the project, so this standard supports two layouts instead of
imposing one. The template ships with no app folders; the layout is chosen at setup (`TEMPLATE.md`, step 3).

## Choosing a layout

### STRUCT-001
A single app per repository is the simplest option: one build, one pipeline, one version. A monorepo pays off when apps change together (an API and the clients that use it) or share code (API types between web and mobile): one change, one branch, one review, no version juggling between repositories.

### STRUCT-002
The layout decides where commands run and where configs live. Agents and newcomers need to know it before doing anything; a monorepo is a structural decision worth an ADR.

## Single-app layout

### STRUCT-003
This is the conventional .NET layout used by `dotnet new` templates and most open-source projects. Separating `src/` from `tests/` keeps test projects out of production builds and makes the solution easy to navigate. `.slnx` is the newer, simpler XML solution format; `.sln` is fine if tooling requires it.

### STRUCT-004
Framework generators (`ng new`, `create-vite`, `create-expo-app`) produce layouts their tooling, documentation and community expect. Moving files away from these conventions breaks tooling assumptions and confuses readers for no benefit.

## Monorepo layout

### STRUCT-005
One folder per deployable app makes ownership and build scope obvious. `apps/` and `packages/` are the conventions of the JavaScript monorepo ecosystem.

### STRUCT-006
Types, API clients, validation and business rules are plain TypeScript and run identically on web and mobile; sharing them prevents the two apps from drifting apart. UI components are not portable: React DOM renders `div`, React Native renders `View`, and their styling and interaction models differ.

### STRUCT-007
npm workspaces are built into npm: no extra tool to install and learn (GEN-002). They link local packages and install all dependencies in one command. Consider a dedicated monorepo tool (Nx, Turborepo) only when build times demand it, and record that as an ADR.

### STRUCT-008
Packages that import from apps create cycles; apps that import from each other become impossible to build or deploy separately. One-way dependencies keep each part independently buildable.

## Configuration placement

### STRUCT-009
These tools search parent folders for their config, so one copy at the root applies to every app, whatever the layout.

### STRUCT-010
Lint, TypeScript and test configs depend on the framework (Angular and React Native need different ESLint plugins) and on packages installed in the app. Framework generators create correct configs for their version; each coding standard's "Required config" section lists what to add on top.

## Inside an app

### STRUCT-011
A feature is the unit of change: adding a field to orders touches its component, service and tests together. Feature folders keep those files side by side, make features easy to find, and make dead features easy to delete. Folders by type (`components/`, `services/`) scatter one change across the tree.

### STRUCT-012
Business rules are the most valuable and longest-lived code. If they do not depend on the web framework, the database or the UI, they can be tested without them (GEN-026) and survive their replacement.

### STRUCT-013
In JS/TS, a test next to its file is easy to find, and moves or gets deleted with it. .NET requires tests in separate projects (so they are not shipped); mirroring `src/` gives the same easy navigation.

### STRUCT-014
kebab-case is the convention of Angular, of most web tooling, and of URLs, and it avoids case-sensitivity problems between macOS/Windows and Linux. C# tooling expects a file to match the type it contains.

## Supporting folders

### STRUCT-015
One place for documentation means one place to look and to keep up to date. The root files are exceptions because GitHub and developers look for them there.

### STRUCT-016
Scripts scattered across the repository are hard to find and get duplicated. A single `scripts/` folder, listed in the README, documents the developer tasks the project supports.

### STRUCT-017
Generated files go stale and cause merge conflicts. If they must be committed (for example a client the build cannot regenerate), a header stops people from editing them by hand.
