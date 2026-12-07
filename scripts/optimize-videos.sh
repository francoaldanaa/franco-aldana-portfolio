#!/usr/bin/env bash
# Produces web-friendly MP4s + poster JPGs into web/public/videos/
# Requires: ffmpeg (brew install ffmpeg)

set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/original-assets"
OUT="$ROOT/web/public/videos"
POSTERS="$OUT/posters"

mkdir -p "$POSTERS"

if ! command -v ffmpeg >/dev/null; then
  echo "ffmpeg not found. Install with: brew install ffmpeg"
  exit 1
fi

optimize() {
  local rel="$1"
  local in="$SRC/$rel"
  local base
  base="$(basename "$rel")"
  base="${base%.*}"
  base="$(echo "$base" | tr '[:upper:]' '[:lower:]' | tr '.' '-')"
  local out="$OUT/${base}.mp4"
  local poster="$POSTERS/${base}.jpg"

  if [[ ! -f "$in" ]]; then
    echo "Skip (missing): $in"
    return 0
  fi

  echo "Encoding $rel → ${base}.mp4"
  ffmpeg -y -i "$in" \
    -vf "scale='min(1080,iw)':-2" \
    -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p \
    -movflags +faststart \
    -an \
    "$out"

  ffmpeg -y -i "$out" -vframes 1 -q:v 2 "$poster"
}

optimize "condor_dark.mov"
optimize "condor_light_default.MP4"
optimize "condor_light_expired.mov"
optimize "profound_dark.mov"
optimize "profound_light.MP4"
optimize "wetalli_onboarding.mov"
optimize "wetalli_widgets.MP4"
optimize "reddit_trends.mov"
optimize "mercadopago.mov"

echo "Done → $OUT"