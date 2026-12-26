#!/usr/bin/env bash
# Rebuilds the shop's image sizes for the retro template pack. Needs cwebp and ffmpeg.
set -euo pipefail
cd "$(dirname "$0")/../public"
S=media/retro-poster-templates
for w in 480 800 1280; do cwebp -quiet -q 86 -resize "$w" 0 "$S/cover.png" -o "assets/img/retro-poster-templates-$w.webp"; done
for w in 480 600; do cwebp -quiet -q 86 -resize "$w" 0 "$S/thumbnail.png" -o "assets/img/retro-poster-templates-card-$w.webp"; done
ffmpeg -v error -y -i "$S/cover.png" -frames:v 1 -q:v 2 assets/covers/retro-poster-templates.jpg
