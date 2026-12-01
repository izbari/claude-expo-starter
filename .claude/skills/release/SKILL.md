---
name: release
description: Use when preparing an App Store release of this app - bumping the version, writing What's New, building with EAS and submitting for review.
---

# Release

1. Read `docs/launch/CHECKLIST.md`. Its log says what the last release did and what is still open. Tell the user about any unchecked item that blocks this release before going further.
2. Run `npx tsc --noEmit` and `npx expo lint`. Stop on any error.
3. Bump `version` in `app.json` (patch for fixes, minor for features). Ask if unsure.
4. Write "What's New" from the commits since the last release (`git log <last-release-commit>..HEAD --oneline`): two to four short lines a user cares about, no internal refactors. Write it in every language the store listing has, and save it under `docs/launch/listing/whats-new/<version>/<locale>.txt`.
5. If the interface gained a language, update that language's description so it no longer says the app is English only.
6. Show the user the version, the What's New text and the build command. Run `scripts/release-ios.sh` only after they confirm; it builds on EAS and submits to TestFlight.
7. Add a dated line to the CHECKLIST log: version, build number, what changed, and the review result once it comes back.

Never read or print the `.p8` key or `.env.release`; the script reads them itself.
