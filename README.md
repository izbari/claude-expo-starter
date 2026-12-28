# claude-expo-starter

**An Expo app that is ready to charge money and pass App Review, set up for building with Claude Code.**

It is the Expo SDK 58 default template plus the parts I ended up rewriting for every app I shipped in November 2026: RevenueCat purchases with a paywall that App Review accepts, a launch checklist that doubles as a release log, App Review notes, a no-password EAS release script, a typed i18n helper, and Claude Code skills that use all of it. One of those apps went from English only to 13 interface languages in its first ten days on the store.

Nothing here is clever. Each file exists because a submission got stuck without it.

## What you get

| | |
|---|---|
| **Purchases** | `src/native/purchases.ts`: RevenueCat set up from env keys, a `usePro()` hook that re-renders when a purchase, a restore or an expiry lands, `buy()`, `restore()`, and free-trial length. |
| **Paywall** | `src/app/paywall.tsx`, a modal with price, billing period, trial terms, Restore, Terms of Use and Privacy Policy, the parts App Review checks. Purchase events go to `track()`. |
| **Analytics seam** | `src/native/analytics.ts`: one `track()` that every event goes through. It logs in development; point it at Firebase, PostHog or Amplitude when you choose one. |
| **i18n** | `src/i18n.ts`: `t({ en: 'Save', tr: 'Kaydet' })`. Every language sits at the call site, so a new language turns each missing string into a type error. `upper()` / `lower()` handle the Turkish dotted i. |
| **Launch checklist** | `docs/launch/CHECKLIST.md`: agreements, listing limits, App Privacy, in-app purchase review screenshots, Guideline 2.1 requests, EU trader status. Write dates next to the steps and it becomes the app's release log. |
| **Review notes** | `docs/launch/review-notes.txt`, in the order reviewers ask: purpose, how to test, account, external services, regions, regulated industry. |
| **Release script** | `scripts/release-ios.sh`: `eas build --auto-submit` with an App Store Connect API key. No Apple ID password, no 2FA prompt. |
| **EAS profiles** | `eas.json` with `development`, `simulator` and `production` (remote versioning, auto-incremented builds). |
| **Claude Code** | `AGENTS.md`, one rule set from the first idea to after launch (research, code, design, paywalls, privacy, tests, store page with preview video, review, short videos), with Expo's own rules inside; skills `release` and `add-language`; `.claude/settings.json` with an allow list for typecheck, lint and doctor, and a deny list so the agent never reads `.p8` keys or env secrets. |

## Start

```bash
npx degit izbari/claude-expo-starter my-app
cd my-app
npm install
cp .env.example .env.local
npx expo start
```

Or press **Use this template** on GitHub. Do not use `create-expo-app --template <this repo>`: it skips dot-folders it does not know, so `.claude/skills` and `.env.example` would be missing.

Then set your names: `name`, `slug`, `scheme`, `ios.bundleIdentifier` and `android.package` in `app.json`.

## Set up purchases (about 20 minutes)

1. **App Store Connect:** create the app, sign the Paid Apps agreement, and add your products (for example a yearly subscription with a free trial, and a lifetime purchase).
2. **RevenueCat:** create a project and an iOS app, connect it with an App Store Connect API key, import the products, create an entitlement named `pro` with all of them, and put them in the **current** offering.
3. Copy the public SDK key (`appl_...`) to `EXPO_PUBLIC_REVENUECAT_IOS_KEY` in `.env.local`, and your privacy policy URL to `EXPO_PUBLIC_PRIVACY_URL`.
4. Build a development client once, because Expo Go cannot make real purchases:

   ```bash
   npx eas-cli@latest build --profile simulator -p ios   # or --profile development for a device
   ```

5. Open the app, tap **See Pro**, and buy with a sandbox account. `usePro()` turns true and the home screen says "Pro is active".

Gate a feature anywhere with:

```tsx
const pro = usePro();
if (!pro) return <Link href="/paywall">Unlock with Pro</Link>;
```

## Working with Claude Code

Open the project and ask for what you want. The agent reads `AGENTS.md` first. Two skills cover the repetitive parts:

- **"release a new version"**: checks the launch log, runs typecheck and lint, bumps the version, writes What's New in every store language from the commits, and runs the release script after you confirm.
- **"add German"**: adds the language to `src/i18n.ts`, lets TypeScript list every missing string, translates them, then the permission prompts and the store listing.

## Release

```bash
cp .env.release.example .env.release   # App Store Connect API key, git-ignored
scripts/release-ios.sh
```

## Web

`app.json` sets `web.output` to `single`. The interface language comes from the device, so a server-rendered page (`server` or `static`) is built in the server's language and React reports a hydration error (#418) when the browser's language differs. Switch back only if you move language detection to the client. RevenueCat does nothing on web unless you set it up for Web Billing.

## Known issue from Expo

`npx tsc --noEmit` reports a `ref` type error in `src/components/app-tabs.web.tsx`. It comes from the `TabTriggerSlotProps` type in expo-router 58.0.x and does not affect the app at runtime. Run `npx expo start` once before the first typecheck, so `expo-env.d.ts` exists.

## License

MIT. Based on the Expo default template (MIT, © 650 Industries).
