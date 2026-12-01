#!/usr/bin/env bash
# Build an App Store IPA for Hello,China.
# Run this on macOS with Xcode, CocoaPods and an Apple Developer team installed.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TEAM_ID="${TEAM_ID:-}"
if [[ -z "$TEAM_ID" ]]; then
  echo "Set TEAM_ID to your Apple Developer Team ID: TEAM_ID=XXXXXXXXXX $0" >&2
  exit 1
fi

cd "$ROOT"
node tools/build-web.mjs
npx cap sync ios
cd ios/App
pod install

BUILD="$ROOT/build/ios"
mkdir -p "$BUILD"
cp ExportOptions.plist "$BUILD/ExportOptions.plist"
/usr/libexec/PlistBuddy -c "Set :teamID $TEAM_ID" "$BUILD/ExportOptions.plist"

xcodebuild \
  -workspace App.xcworkspace \
  -scheme App \
  -configuration Release \
  -destination 'generic/platform=iOS' \
  -archivePath "$BUILD/HelloChina.xcarchive" \
  DEVELOPMENT_TEAM="$TEAM_ID" \
  CODE_SIGN_STYLE=Automatic \
  -allowProvisioningUpdates \
  archive

xcodebuild \
  -exportArchive \
  -archivePath "$BUILD/HelloChina.xcarchive" \
  -exportOptionsPlist "$BUILD/ExportOptions.plist" \
  -exportPath "$BUILD/ipa" \
  -allowProvisioningUpdates

echo "IPA output: $BUILD/ipa"
ls -lh "$BUILD/ipa"
