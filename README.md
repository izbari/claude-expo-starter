# claude-expo-starter

The Expo default template, plus what I ended up adding to every app I shipped to the App Store with Claude Code: a launch checklist that doubles as a log, App Review notes, a no-password EAS release script, a tiny type-checked i18n helper, and two Claude Code skills that use them.

It is the setup behind a handful of small iOS apps released in November 2026; one of them went from English only to 13 interface languages in its first ten days on the store. Nothing here is clever; each file exists because a submission got stuck without it.

## Start

```bash
npx degit izbari/claude-expo-starter my-app
cd my-app
npm install
npx expo start
```

Or press **Use this template** on GitHub. Do not use `create-expo-app --template <this repo>`: it skips dot-folders it does not know, so `.claude/skills` and `.env.release.example` would be missing.

Then open the project in Claude Code. `CLAUDE.md` points to `AGENTS.md`, which has Expo's own rules plus a "Shipping to the App Store" section.

## What is added to the Expo template

| File | What it is for |
|---|---|
| `docs/launch/CHECKLIST.md` | Everything between "it works" and "it is live": agreements, listing limits, App Privacy, in-app purchase review screenshots, Guideline 2.1 requests, EU trader status. Write dates next to steps and it becomes the app's release log, which the agent reads before each release. |
| `docs/launch/review-notes.txt` | The App Review Information text, in the order reviewers ask for it (purpose, how to test, account, external services, regions, regulated industry). |
| `scripts/release-ios.sh` | `eas build --auto-submit` with an App Store Connect API key from the environment or a git-ignored `.env.release`. No Apple ID password, no 2FA prompt. |
| `src/i18n.ts` | `t({ en: 'Save', tr: 'Kaydet' })`. Every language sits at the call site, so adding a language turns every missing string into a type error. `upper()` / `lower()` handle the Turkish dotted i. |
| `.claude/skills/release` | Bump the version, write What's New in every store language from the commits, run the release script after you confirm, log it. |
| `.claude/skills/add-language` | Add an interface language end to end, including permission prompts and the store listing. |
| `.claude/settings.json` | Expo's Claude Code plugin, an allow list for typecheck/lint/doctor, and a deny list so the agent never reads `.p8` keys or `.env.release`. |

## Release

```bash
cp .env.release.example .env.release   # or export the four variables yourself
scripts/release-ios.sh
```

Or ask Claude Code to "release a new version"; the `release` skill walks the checklist first.

## Web

`app.json` sets `web.output` to `single`. The interface language comes from the device, so a server-rendered page (`server` or `static`) is built in the server's language and React reports a hydration error (#418) when the browser's language differs. Switch back only if you move language detection to the client.

## Known issues from the Expo template

A fresh SDK 58 default template reports type errors until `npx expo start` has generated `expo-env.d.ts`, and `expo lint` flags `src/hooks/use-color-scheme.web.ts`. Both come from the upstream template, not from this one.

## License

MIT. Based on the Expo default template (MIT, © 650 Industries).
