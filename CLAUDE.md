# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

AGENTS.md (imported above) holds the core rules: fetch versioned Expo docs before touching any Expo/RN API, use `npx expo install` for dependencies, Expo Router conventions, and EAS/CNG rules. Don't duplicate them here.

## Project state

- Freshly created from `create-expo-app` (default template) and reset with `reset-project`: the starter code now lives in `example/` for reference only. It is not part of the app — don't import from it.
- The app itself is just `src/app/_layout.tsx` (a bare `Stack`) and a placeholder `src/app/index.tsx`. All "todo" functionality is still to be built.
- `npm run reset-project` is now broken (its script moved to `example/scripts/`); don't run it.
- Package manager is **npm** (`package-lock.json`), so use `npx`, not `bunx`.

## Versions (check before writing code)

Expo SDK **58** (`expo ~58.1.1`) → docs at `https://docs.expo.dev/versions/v58.0.0/`. React Native 0.88, React 19.3, TypeScript 6, Reanimated 4 (+ `react-native-worklets`), `@expo/ui` installed.

## Commands

```bash
npm start                 # expo start (also: npm run ios / android / web)
npx expo lint             # ESLint (eslint-config-expo, flat config)
npx tsc --noEmit          # typecheck
npx @react-native-reusables/cli@latest add <component> # add a UI component into src/components/ui/
npx @react-native-reusables/cli@latest doctor # verify the Reusables setup
```

`example/` is excluded from both tsc and ESLint.

There is no test runner configured yet (no Jest). If tests are needed, set up `jest-expo` per the Expo unit-testing guide.

## Styling

- **NativeWind v4** (Tailwind CSS **v3**, not v4) — style with `className`, not `StyleSheet`. Wiring: `metro.config.js` (`withNativeWind`, `inlineRem: 16`), `babel.config.js` (`jsxImportSource: "nativewind"`), `tailwind.config.js` (content glob `./src/**`), `global.css` imported once in `src/app/_layout.tsx`.
- **React Native Reusables** (shadcn/ui-style components for RN) — components are copied into `src/components/ui/` and owned by us; `components.json` configures the CLI. Use `cn()` from `@/lib/utils` to merge classes.
- Theme colors are semantic tokens (`bg-background`, `text-foreground`, `bg-primary`, `text-muted-foreground`, …) defined as CSS variables in `global.css` (light in `:root`, dark in `.dark:root`). The same values are duplicated as JS in `src/lib/theme.ts` (`THEME`, `NAV_THEME` for the navigation `ThemeProvider`) — change both together.
- On SDK 58 import `ThemeProvider`, `DarkTheme`, `DefaultTheme`, `Theme` from `expo-router` (the `expo-router/react-navigation` path used in Reusables docs is deprecated).
- The root layout must keep `<PortalHost />` as the last child, or Reusables dialogs/popovers won't render.

## Configuration notes

- `app.json` enables `experiments.typedRoutes` (route types are generated into `.expo/types/` when the dev server runs — start it if `tsc` complains about `href` types) and `experiments.reactCompiler` (avoid manual `useMemo`/`useCallback` unless profiling shows a need; keep components compiler-friendly).
- `web.output` is `"server"`, so the web build supports API routes (`+api.ts` files in `src/app/`).
- URL scheme is still the template default `myapp`.
- Path aliases (tsconfig): `@/*` → `src/*`, `@/assets/*` → `assets/*`.
- The `example/` code shows the template's patterns for platform-specific files (`*.web.tsx`), theming via `use-color-scheme`/`use-theme`, and native tabs — use it as a reference when building equivalents in `src/`.
