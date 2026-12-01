This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md

## Shipping to the App Store

This template adds a release workflow on top of the Expo defaults. Skills: `release` and `add-language` in `.claude/skills/`.

- `docs/launch/CHECKLIST.md` is the app's launch log. Read it before any release work, and add a dated line after each submission and each review result.
- `docs/launch/review-notes.txt` is pasted into App Review Information. Keep it true when the app changes (new external service, new login, new region).
- Interface text goes through `t({ en, tr, ... })` from `src/i18n.ts`, never a bare string in a screen. Case changes use `upper()` / `lower()` so Turkish "i" stays correct.
- Analytics events describe actions, never user content. Anything new the app collects must also go into App Privacy in App Store Connect and the privacy policy.
- `scripts/release-ios.sh` builds on EAS and submits to TestFlight. Run it only after the user confirms. Never read or print `.p8` keys or `.env.release`.
- Purchases go through `src/native/purchases.ts` (RevenueCat). Gate paid features with `usePro()`; never check product IDs in screens. Keys come from `EXPO_PUBLIC_REVENUECAT_*` in `.env.local`; never hard-code them.
- The paywall (`src/app/paywall.tsx`) must keep the price, the billing period, the trial terms, "Restore purchases", and the Terms of Use and Privacy Policy links. App Review rejects a paywall without them.
- Real purchases need a development build (`npx eas-cli@latest build --profile development` or `--profile simulator`). In Expo Go and on web, RevenueCat runs in browser mode and nothing is charged.
- Usage events go through `track()` in `src/native/analytics.ts`. It only logs in development until someone wires a provider there.
