#!/usr/bin/env bash
# Prints the README's download badge (shields.io endpoint format): downloads of the app's own packages, all versions.
# Leaves out latest.json, which every running app reads to look for updates, and the libmpv build dependency.
# Requirements: gh (signed in, or GH_TOKEN), jq.
set -euo pipefail
REPO="${1:-RoBuys/ondes}"
gh api --paginate "repos/$REPO/releases?per_page=100" \
  | jq -cs '[.[][].assets[] | select(.name | startswith("Ondes_")) | .download_count] | add // 0
      | {schemaVersion: 1, label: "downloads", message: tostring, color: "green"}'
