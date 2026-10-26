#!/bin/bash
set -euo pipefail

# Simulator builds do not require a device identity. Never ad-hoc sign a device build.
[[ "${PLATFORM_NAME:-}" == "iphoneos" ]] || exit 0
if [[ "${CODE_SIGNING_ALLOWED:-YES}" == "NO" || -z "${EXPANDED_CODE_SIGN_IDENTITY:-}" || "${EXPANDED_CODE_SIGN_IDENTITY:-}" == "-" ]]; then
  echo 'error: A physical-device build requires an Apple Development signing identity.' >&2
  exit 1
fi
frameworks="${TARGET_BUILD_DIR:?}/${FRAMEWORKS_FOLDER_PATH:?}"
[[ -d "$frameworks" ]] || exit 0
while IFS= read -r -d '' framework; do
  /usr/bin/codesign --force --sign "$EXPANDED_CODE_SIGN_IDENTITY" --preserve-metadata=identifier,entitlements "$framework"
  /usr/bin/codesign --verify --strict "$framework"
done < <(/usr/bin/find "$frameworks" -depth -type d -name '*.framework' -print0)
