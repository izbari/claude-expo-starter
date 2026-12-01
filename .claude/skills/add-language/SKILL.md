---
name: add-language
description: Use when adding a new interface language to this app, or translating the app into another language.
---

# Add a language

The app keeps every language at the call site: `t({ en: '...', tr: '...' })` in `src/i18n.ts`. There are no key files.

1. In `src/i18n.ts`, add the language code to `Lang` and `LANGS`, and its BCP 47 tag to `LOCALE` (pick the region carefully: `es` may need `es-ES` vs `es-MX`, `pt` needs `pt-BR` vs `pt-PT`).
2. Run `npx tsc --noEmit`. Every `t()` call missing the new language is now a type error; that list is the work.
3. Translate each string in place. Keep the length close to English so buttons do not wrap; check units and spacing (Japanese and Korean put no space before "分" / "분").
4. Translate the permission prompts in `app.json` (`ios.infoPlist` usage strings) with the `expo-localization` config plugin's `locales` option, and any native widget or notification text.
5. Open the app with the phone set to the new language (`npx expo start`, then change the simulator's language) and look at every screen for clipped or overflowing text.
6. Store side: add the locale's listing under `docs/launch/listing/`, and screenshots with translated captions if you have them. The release skill writes What's New for it from now on.
