#!/usr/bin/env bash
# Renders the redesigned app screens (design/screens/*.html) to the landing's images in public/screens/.
# Phone screens (u*) are 390x844 CSS px, shop-panel screens (c*) 1280x720, the hero pictures (h-*) the phones
# in bezels on a transparent ground. Each is shot at 3x (phones) or
# 2x (desktop) with headless Chrome, then cut to three widths as WebP. Needs google-chrome and ImageMagick.
# Usage: bash design/capture.sh [screen-name ...]   (no name: every screen)
set -euo pipefail
cd "$(dirname "$0")/.."
CHROME="${CHROME:-google-chrome-stable}"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
mkdir -p public/screens

names=("$@")
if [ ${#names[@]} -eq 0 ]; then
  # the phone and panel screens first: the hero pictures (h-*) are made of the phone captures
  for f in design/screens/[uc]*.html design/screens/h-*.html; do names+=("$(basename "$f" .html)"); done
fi

for name in "${names[@]}"; do
  case "$name" in
    u*) w=390; h=844; dpr=3; widths=(360 720 1080) ;;
    c*) w=1280; h=720; dpr=2; widths=(960 1440 1920) ;;
    h-trio) w=880; h=580; dpr=2; widths=(880 1320 1760) ;;
    *) echo "skip $name"; continue ;;
  esac
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --no-first-run --user-data-dir="$TMP/profile" \
    --force-device-scale-factor="$dpr" --default-background-color=00000000 --window-size="$w,$h" --virtual-time-budget=4000 \
    --screenshot="$TMP/$name.png" "file://$PWD/design/screens/$name.html" >/dev/null 2>&1
  for width in "${widths[@]}"; do
    magick "$TMP/$name.png" -resize "${width}x" -strip -quality 86 "public/screens/$name-$width.webp"
  done
  echo "$name: ${widths[*]}"
done
