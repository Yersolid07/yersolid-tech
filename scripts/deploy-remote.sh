#!/usr/bin/env bash
# Runs on the VPS as root. Reads a tar of dist/ on stdin and swaps it in; the old folder becomes the backup.
set -euo pipefail
S=$(date +%Y%m%d-%H%M%S)
W=/www/wwwroot/shop.yersolid.web.id
N=$W.new-$S
B=/opt/hermes/backups/shop-$S
mkdir "$N" "$B"
tar xf - -C "$N"
for f in index.html about/index.html guides/index.html 404.html client-feedback-kit/demo/index.html guides/hero-section-layouts/index.html pins/hero-section-layouts.png assets/pin-fonts/figtree.woff2; do
  test -s "$N/$f" || { echo "Missing in the build: $f. Nothing was changed; delete $N." >&2; exit 1; }
done
grep -q 'p:domain_verify' "$N/index.html" || { echo "The Pinterest domain tag is missing. Nothing was changed; delete $N." >&2; exit 1; }
# The feeds are written on the server every day, so they are not in the build.
if [ -d "$W/feeds" ]; then cp -a "$W/feeds" "$N/feeds"; fi
chown -R root:root "$N"
chmod -R u=rwX,go=rX "$N"
mv "$W" "$B/site"
mv "$N" "$W"
echo "DEPLOYED backup=$B"
