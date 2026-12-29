# Rules for building and shipping an app with this template

Every rule here comes from a real app: a rejected submission, a crash, a wrong number or a store page that sold nothing. Read the whole file once, then go back to the part you are working on.

Contents: 1 Working with the owner · 2 Before any code · 3 Expo and code · 4 Design · 5 Purchases and paywalls · 6 Data and privacy · 7 Tests · 8 Store page · 9 Sending for review · 10 After launch · 11 Short videos · 12 Done means

## 1. Working with the owner

- Answer first, then the reason. Short, plain words, in the owner's language.
- Do the work instead of listing it. Hand over a step only when it needs the owner: a password, a key file, a legal declaration, a payment, a real phone.
- Settle publishing once, on the same page as the approval below: "when it passes, may I send it?" Do not ask again at the end.
- **Price and payment model are the owner's decision, always.** Subscription or one-time purchase, paid download, trial, discounts, amounts, countries: ask, bring one recommendation with its reason, and put nothing in a store or in code before they say yes. A draft price counts too.
- **Show it, then ask. Nothing below goes into a store or a release before the owner has seen it and said yes:** app name and subtitle, icon, screenshots, preview video, header, search asset, feature graphic, promo film, pictures inside the app, and every price. Being asked to "publish it" does not replace this.
- Show them together on one page, once: the real files at phone size, every language side by side, the price table per plan, and next to each choice your recommendation. One page, one answer. If something changes after the yes, show only that part again.
- Write the answer and its date in the launch log. No line in the log means there is no approval.
- These also need the owner's own yes: store submissions and releases, ad spending, messages to people, new accounts, permanent deletions. A yes for one app is not a yes for the next one.
- Never type, print or commit passwords, API keys, `.p8` files or `.env` secrets. Open the page, fill in the rest, and give the owner the file path.
- Say what was not tested. "Works in the simulator" is not "works on a phone".
- Several agents at once: one owner per task and per file, commit before publishing, and one heavy build at a time on the same computer.

## 2. Before any code

Write one page and decide: separate app, small feature in an app that exists, or no.

- Who uses it, who pays, how often does the problem come up, what do they use today, and why would they pay?
- One real example from input to result, with the time or money it saves.
- Rivals on the App Store, Google Play and the web, free ones included, with links and today's prices. Do not call a feature missing if you have not tried the app.
- Where the first customers come from: the exact words they type, per country and language. The number of search results is not search volume.
- **Languages, decided here and written down.** List the countries where this problem exists and the languages people search in there, then name the launch languages. An app for one country's rule needs that country's languages only; an app for everyone starts with more. English alone is a decision, never something that was forgotten.
  - An app for everyone launches in at least these 14: English, German, French, Spanish, Italian, Brazilian Portuguese, Dutch, Polish, Turkish, Japanese, Korean, Simplified Chinese, Traditional Chinese and Hindi. Then add the language of every country where the owner's other apps already sell.
  - Write the Spanish so it works in Spain and in Latin America, and the English so it works in the United States first. Check the fonts for Chinese, Japanese, Korean and Hindi in the app, the pictures and the videos.
  - Fewer than 14 is the owner's choice, with the reason written next to it.
- What counts as success, in numbers and with a date, and what makes you stop.
- Mark every number as measured, from a source, or a guess.

## 3. Expo and code

This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

### Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

### Commands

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

### Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

### Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

### Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md

### House rules

- Smallest code that does the job. No new package when Expo or a few lines will do.
- Interface text goes through `t({ en, tr, ... })` from `src/i18n.ts`, never a bare string in a screen. Case changes use `upper()` / `lower()` so Turkish "i" stays correct.
- Keep the splash screen until the first real screen is drawn. An empty page at start looks like a crash.
- Every network call has a time limit, a visible error and a retry. On Android a dead IPv6 route can hang a request that works on an iPhone.
- Never lose what the user made. If saved data cannot be read, keep the unreadable copy and say so.
- Ask for a permission at the moment it is needed, after one sentence that says why. The app must work after a "no".
- Remove permissions and ad code that a library adds and the app does not use.

## 4. Design

- The first screen shows the result the app gives, not a tour. Let people try it before the first question.
- One strong idea per app (a shape, an object, a motion) that also carries the icon, the store pictures and the video.
- No template look: no stock gradients, no glow, no three equal cards, no emoji as icons.
- Every screen has its empty, loading, error and success state. Every sheet has a visible close button.
- Check dark mode, large text, a small phone, the longest language and a slow start.
- Motion explains something or it goes. Respect "Reduce Motion".

## 5. Purchases and paywalls

- Purchases go through `src/native/purchases.ts` (RevenueCat). Gate features with `usePro()`; never check product IDs in screens. Keys come from `EXPO_PUBLIC_REVENUECAT_*` in `.env.local`.
- What to recommend to the owner: used every week, a subscription; used once in a while, a one-time purchase. Avoid a paid download: nobody can try it first. Free to install, first result free, then pay.
- Paywall order to start with. It is a default to test, not a proven winner:
  1. Give one real result for free.
  2. Then the main paywall, which can be closed: yearly selected, monthly next to it, lifetime if it makes sense. If there is a trial, offer it here. Most people who start a trial do so on the first day, so do not keep it for last.
  3. Closed? Leave them alone. Show it again only when they reach a limit or tap a locked feature.
  4. Cancelled the purchase sheet, or closed the paywall a second time: one real discount, once.
- Judge a paywall by money per install after 30 to 60 days, not by how many people start a trial. Change one thing at a time.
- Apple allows one introductory offer per customer and subscription group: a trial or a first-time discount, not both. A discount for new customers usually needs its own product.
- The paywall (`src/app/paywall.tsx`) keeps the billed price as the largest price, the billing period, the trial terms, "Restore purchases", and the Terms of Use and Privacy Policy links. No fake timers, no invented "was" price, no trial switch that hides the price.
- **The paywall sells, and it looks like it.** It is the most polished screen of the app, not a list of prices:
  - The yearly plan is selected and says what it saves, in a loud badge ("Save 58%"), with the price per month and what twelve monthly payments would cost. All of it is worked out from the store's own prices at run time, in the buyer's currency, rounded down. No saving worth showing (under 10%), no badge.
  - The top half is a moving picture made from the app's one strong shape. It shows what the person gets, and it changes when they tap another plan.
  - The old price crossed out next to the new one, for example ~~$35.88~~ $14.99. The crossed-out number has to be real and labelled: twelve monthly payments, or a price that was charged before. Never an invented one.
  - Every feature of the app in one clear list, with "Unlimited" in the title wherever it is true. Say honestly what stays free.
  - One button, always in view, with the billed price on it.
  - Look at it on the smallest and the largest phone, in every language, in dark mode, with Reduce Motion on, and show it to the owner before release.
- Paid features stay open offline and when the price list does not load.
- Try buying, cancelling, pending, failing, offline and restoring. Real purchases need a development build; in Expo Go and on the web nothing is charged.
- After typing a price in a store console, read the country table again. A console in another language can turn `2.99` into `299`.

### Notifications

- Useful ones only: a reminder the person asked for, a result that is ready, a real change that concerns them. Say what they will get, then ask the system for permission.
- Each kind has its own switch in the app, in every language, and a tap opens the right screen.
- No sales messages unless the person said yes to those, and nothing private on the lock screen.
- Test on a real phone before launch: permission given, permission refused, app closed, tap.

### Asking for a rating

Every app asks for a rating, and only at a happy moment.

- **Use the store's own card only** (`expo-store-review`, StoreKit, Play In-App Review). No "do you like the app?" question first, no stars of your own, no reward, no button that opens the card. Both stores forbid sorting out unhappy people.
- **A happy moment is finished work of the person's own:** an export saved, a report sent, a goal reached. A sample file, onboarding and a purchase do not count.
- Ask on a calm screen, after the person has come back to it and the transition is over. Never on top of a sheet, a keyboard or unfinished work.
- Conditions: a second day of use, no error in this session, at least 60 seconds since a paywall closed, at least 120 days since the last request. Never after a failure, a low score or sad news.
- Keep the decision in one pure function with tests.
- Settings has a "Rate the app" row that opens the store's review page. Hide it while the store page is not open yet.
- Count `review_prompt` with the moment and the day of use. The stores never say whether the card was shown or a rating was left, so report requests and ratings as two numbers.

## 6. Data and privacy

- Usage events go through `track()` in `src/native/analytics.ts`. They describe actions, never what the user wrote, photographed or opened.
- Ask before the first event. The off switch stops analytics and crash reports at once, not after a restart.
- No session recording in apps that hold health, money, benefits or children's data.
- The app, App Privacy, Google's Data safety form and the privacy policy say the same thing. Change all four together.
- If the app talks about government rules, say in the app and on the store page that it is not a government app, link the official source and date the information.

## 7. Tests

- Typecheck, lint and tests pass before every commit you hand over.
- Test the release build, not the development one: fresh install, update over the old version, airplane mode, permission refused, every language.
- Start it cold at least 8 times on Android and look for an empty page.
- Look at the finished files the app makes (PDF, spreadsheet, image) in another app.
- Use the simulator first. Install on the owner's phone only when they ask.

## 8. Store page

The store page is part of the product. **A new app is not ready until all of these exist in every store language:**

- [ ] Name (30) and subtitle (30) made of words people search. Keywords (100) with no spaces and no word used twice.
- [ ] An icon that is readable at 60 px, chosen from at least three different ideas.
- [ ] 6 screenshots, 6.9 inch. The first shows the most valuable result, the second a different strong benefit. Real screens, large words, never a bare simulator picture.
- [ ] **App preview video**: 886 × 1920, 15 to 30 s, 30 fps, with an audio track. Real app footage with zooms and short captions. It has to make sense with no sound, and the best moment comes in the first second.
- [ ] **Product page header**: 3840 × 1646, a video of 5 to 30 s or a still PNG.
- [ ] **Search results asset**: 3:2, up to 3840 × 2560, a video of 5 to 30 s or a still. Judge it at 350 px wide.
- [ ] Google Play: feature graphic 1024 × 500, phone screenshots, and a promo video. Play takes a YouTube link, not a file: a landscape film of its own on the owner's channel, public or unlisted, ads off, no age limit.
- [ ] Description, promotional text, support page, marketing page and privacy page, all of them live.

Languages:

- A launch language is complete only when all of it exists: the app's texts, permission questions, notifications, emails and exported files, the paywall, product names in the store, the listing, keywords researched in that language (not translated), screenshots, preview video, header and search asset.
- Record the footage again with the app running in that language, with names, dates, units and currency from that country. A translated caption over an English screen is not localized. The same goes for part names, labels and the closing card inside a video.
- Before sending, print one table: language by item. An empty cell means not ready.

What the screenshots say:

- The first three answer, with no thinking needed: what is this, how does it work, what do I get. Input on one side, result on the other. Someone who sees only those three must be able to explain the app to a friend.
- One idea per screenshot and one line of at most five words. By the last one every main feature has been shown. Write the list of features first and tick them off against the set.
- Loud colours and big type are welcome, but they carry the message. If the effect is noticed before the use, change it.

The look of the store files:

- Premium first impression. Everything is made from the app's own screens, but nothing may look like a plain screenshot: a modern iPhone with the Dynamic Island, confident zooms into the real screen, depth, large type, movement.
- The style comes from the app itself: its icon, its colours, its one strong shape. A tool for builders and an app for singers must not share a template.
- Screenshots, preview video, header, search asset and icon are one family. Someone who saw the search result recognises the page, and then the app.
- The first thing people see (search asset, first screenshot, first second of the video) shows the most valuable moment, readable at thumb size with no sound.

The name:

- The name comes from search and nothing else: list the real queries per country, look at who ranks for them, then build name and subtitle from the words people type. A brand word only if it costs no search word.
- Check how the name reads next to the icon in search results, whether it is cut off, and whether another app could be confused with it.
- Do the same for Google Play, for the web page title and for questions people ask AI assistants.

Rules for these files:

- App previews show only the app's own screens, with zooms and captions: no hands, no phone frame, no price. Phone bodies belong in the screenshots, the header and the search asset.
- No prices, no "free" and no "#1" in names, pictures or videos.
- Do not present made-up data or a drawing as a real customer's work.
- `asc asset-library specs` prints Apple's current sizes. Check them before you render.
- For a first version, send the header and search assets together with it. Later they can be reviewed on their own.
- Look at everything next to the three strongest rivals, on a phone-sized screen.

## 9. Sending for review

- `docs/launch/CHECKLIST.md` is the launch log. Read it first, and add a dated line after each submission and each result.
- **No new app is sent without a screen recording from a real phone**: first start, permissions, main flow, paywall without confirming a purchase. App Review asks for it (Guideline 2.1), and a missing one costs days. Attach it and say so in the review note. Never pass off a simulator recording as a phone.
- `docs/launch/review-notes.txt` goes into App Review Information. Follow its steps yourself in the build you send.
- First check the launch log for the owner's yes on the name, icon, pictures, videos and prices (part 1). No yes, no submission.
- Order: build uploaded and valid, texts, all store files from part 8, privacy answers, age rating, content rights, then products, then submit.
- The first subscriptions and purchases must be in the same submission as the version, each with a review screenshot.
- "Unfulfilled compliance requirement" means an open question on the App Compliance page, for example the two about mainland China. Answer truthfully and write down what you answered.
- Pictures, videos and texts lock once the version is waiting for review. Look at the page one last time before you send it.
- Choose automatic or manual release on purpose.
- Google Play: countries, every form, the listing in every language, one tester who really installs the app, then production.
- `scripts/release-ios.sh` builds on EAS and submits to TestFlight. Run it only after the owner confirms.
- Tag the commit that was sent and keep the build and its symbol files, so you can go back and read crashes.

## 10. After launch

- Hour 1: install from the store, open it, load the paywall, send one support message.
- Days 1 to 3: crashes, people who paid, people who cancelled, support messages. Fix start-up crashes before anything else.
- Keep installs, users, trials, purchases and money apart, and take out your own test purchases.
- Answer customers in their language and write to them again when their problem is fixed.
- Next step per country comes from first purchases, not from downloads.

## 11. Short videos

- Pick ideas that people already know and that still make them ask "wait, how?".
- The first frame makes sense with no sound. Strongest moment first, explanation after. No dead seconds.
- One recognisable format per channel, a new idea every time.
- Look after 6 and 24 hours. A video at three times the channel's median gets three follow-ups. After 20 to 30 tries without one, change the recipe, not the hour.
- No bought views and no copies of the same video.

## 12. Done means

- The result was looked at, not just produced.
- Typecheck, lint and tests pass, and the change is committed.
- The launch log says what was done, what was not, and what the owner still has to do.
