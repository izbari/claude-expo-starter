#!/usr/bin/env bash
# Build the app for the App Store on EAS and send it to TestFlight.
# Uses an App Store Connect API key, so no Apple ID password is needed.
#
# Set these in your shell or a local .env.release (never commit it):
#   EXPO_ASC_API_KEY_PATH  path to the AuthKey_XXXX.p8 file
#   EXPO_ASC_KEY_ID        the key's ID
#   EXPO_ASC_ISSUER_ID     the issuer ID from App Store Connect
#   EXPO_APPLE_TEAM_ID     your Apple team ID
set -euo pipefail
cd "$(dirname "$0")/.."

[ -f .env.release ] && set -a && . ./.env.release && set +a

for v in EXPO_ASC_API_KEY_PATH EXPO_ASC_KEY_ID EXPO_ASC_ISSUER_ID EXPO_APPLE_TEAM_ID; do
  [ -n "${!v:-}" ] || { echo "Missing $v (see the top of this script)." >&2; exit 1; }
done

npx -y eas-cli@latest build -p ios --profile production --auto-submit
