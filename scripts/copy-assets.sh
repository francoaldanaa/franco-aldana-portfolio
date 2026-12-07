#!/usr/bin/env bash
# Copies recordings from ~/Desktop/portfolio into original-assets/.
# Run in Terminal (not Cursor sandbox) if Desktop access is blocked for agents.

set -euo pipefail

# Override source if videos live elsewhere, e.g.:
#   SRC="$PWD/original-assets" ./scripts/copy-assets.sh   # no-op safety
#   SRC="$HOME/Documents/Projects/portfolio-videos" ./scripts/copy-assets.sh
SRC="${SRC:-$HOME/Desktop/portfolio}"
DEST="$(cd "$(dirname "$0")/.." && pwd)/original-assets"

if [[ ! -d "$SRC" ]]; then
  echo "Source folder not found: $SRC"
  echo "Move your recordings there or set SRC=/path/to/portfolio"
  exit 1
fi

mkdir -p "$DEST/portfolio_video"

copy() {
  local file="$1"
  local sub="${2:-}"
  if [[ -n "$sub" ]]; then
    cp -f "$SRC/$sub/$file" "$DEST/$sub/"
  else
    cp -f "$SRC/$file" "$DEST/"
  fi
  echo "Copied $file"
}

for f in \
  condor_dark.mov \
  condor_light_default.MP4 \
  condor_light_expired.mov \
  profound_dark.mov \
  profound_light.MP4 \
  wetalli_onboarding.mov \
  wetalli_widgets.MP4
do
  copy "$f"
done

copy showcase_full.MP4 portfolio_video

echo "Done → $DEST"