# App Store launch checklist

Work top to bottom. Each line is something that has blocked or delayed a real submission. Keep this file as the app's log: write the date and what you did next to each step, so the next release (or the next agent) knows where things stand.

## Before the first build

- [ ] Bundle identifier, app name and version set in `app.json` (`ios.bundleIdentifier`, `android.package`, `version`).
- [ ] Paid Apps agreement, bank and tax are active in App Store Connect, if anything is sold. Products cannot be submitted without them.
- [ ] App Store Connect API key created (Users and Access → Integrations). `scripts/release-ios.sh` reads it from the environment, so no Apple ID password is needed.
- [ ] Native permissions are only the ones the app uses. Drop microphone, tracking or advertising ID entries a library adds but you never call. Unused permissions are a common rejection.

## Store listing

- [ ] Name (30), subtitle (30), keywords (100, comma separated, no spaces, no words already in the name), description, promo text. Draft them in `docs/launch/listing/`.
- [ ] Owner saw one page with the name, icon, screenshots, videos, header, search asset, in-app pictures and prices, and said yes. Date: ____
- [ ] Support URL, marketing URL and privacy policy URL all load and are not the same page.
- [ ] Screenshots for the largest iPhone size (6.9"). Every other size can reuse them.
- [ ] First three screenshots explain what it is, how it works and what you get. Every main feature appears somewhere in the set.
- [ ] Paywall shows the yearly saving, worked out from the store's prices, and was seen on a small and a large phone in every language.
- [ ] App preview video, 886 × 1920, 15 to 30 s, 30 fps, with an audio track, in every store language. Only the app's own screens, no price.
- [ ] Language table printed: every launch language has app texts, permissions, notifications, product names, listing, screenshots, preview video, header and search asset.
- [ ] Product page header, 3840 × 1646, video of 5 to 30 s or a still PNG.
- [ ] Search results asset, 3:2, up to 3840 × 2560, video of 5 to 30 s or a still. Judged at 350 px wide.
- [ ] The rating card is asked for after finished work of the person's own, never after an error, and the rule has tests.
- [ ] Category, age rating, content rights, copyright.
- [ ] Price and payment model decided by the owner, with the date written here.
- [ ] Price and availability. Some regions need extra filings (for example China mainland needs an ICP filing, and AI apps more); remove them rather than waiting.

## App Privacy

- [ ] Fill in every data type the app or its SDKs collect: purchases, analytics, crash data, device ID. "Not linked to you" and "no tracking" only if that is true for every SDK.
- [ ] The privacy policy describes the same data. Reviewers compare the two.
- [ ] Analytics events carry actions, never user content (no notes, task text, photos or messages).

## In-app purchases

- [ ] Each subscription and one-time product has a review screenshot of the paywall that sells it.
- [ ] The first products are in the same review submission as the version. A product left in "Ready to Submit" is not reviewed with the app.
- [ ] Restore purchases works, and the paywall shows price, period and a way to manage the subscription.
- [ ] Server notifications (V2, production and sandbox) point to your purchase backend, if you use one.

## Submitting

- [ ] Test the Release build on TestFlight yourself, from a fresh install.
- [ ] Fill in `docs/launch/review-notes.txt` and paste it into App Review Information. A demo account if there is a login.
- [ ] App Compliance has no open question (for example the two about mainland China). An open one stops the submission with "unfulfilled compliance requirement".
- [ ] Look at the store page one last time: pictures, videos and texts lock while the version waits for review.
- [ ] Attach a 2–3 minute screen recording of the Release build on a real phone. Guideline 2.1 "information needed" requests usually ask for it, with the app's purpose, setup, external services and regions.

## Every later release

- [ ] Bump `version` (and the build number, if EAS is not set to auto-increment).
- [ ] "What's New" written for every store language, not only English.
- [ ] If the interface gained a language, update that language's description so it no longer says the app is English only.
- [ ] Log the date, build number and review result in this file.

## After approval

- [ ] EU trader status (Digital Services Act): your decision; Apple shows a trader's address and phone on EU product pages.
- [ ] Subscription promo image (1024×1024), only if you want win-back offers or App Store promotion.
