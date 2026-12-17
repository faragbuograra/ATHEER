#!/usr/bin/env bash
# Converts every PNG/JPEG in public/ to WebP (max 1600px wide), updates the paths in src/ and index.html,
# then deletes the original. Needs cwebp (brew install webp). Undo: git checkout -- public src index.html
set -eo pipefail
cd "$(dirname "$0")/.."
MAX=1600
Q=80

find public -type f \( -iname '*.png' -o -iname '*.jpg' -o -iname '*.jpeg' \) ! -name 'logo*.png' ! -name 'favicon.png' -print0 |
while IFS= read -r -d '' f; do
  out="${f%.*}"; out="${out%.jpg}.webp"   # "a.jpg.jpeg" -> "a.webp"
  if [ -e "$out" ]; then echo "skip $f: $out already exists"; continue; fi

  w=$(sips -g pixelWidth "$f" | awk '/pixelWidth/{print $2}')
  if [ "$w" -gt "$MAX" ]; then
    cwebp -quiet -q "$Q" -metadata none -resize "$MAX" 0 "$f" -o "$out"
  else
    cwebp -quiet -q "$Q" -metadata none "$f" -o "$out"
  fi

  old="/${f#public/}"; new="/${out#public/}"
  { grep -rlF --null -- "$old" src index.html || true; } |
    OLD="$old" NEW="$new" xargs -0 perl -pi -e 's/\Q$ENV{OLD}\E/$ENV{NEW}/g'

  echo "$(du -h "$f" | cut -f1) -> $(du -h "$out" | cut -f1)  $old -> $new"
  rm "$f"
done
