#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
profile="$(mktemp -d "${TMPDIR:-/tmp}/kujo-skills-XXXXXX")"
trap 'rm -rf "$profile"' EXIT
cp -R "$root/skills/kujo-release-video" "$root/skills/kujo-video-styles" "$profile/"
export PYTHONDONTWRITEBYTECODE=1
python3 "$root/scripts/validate_skills.py" "$profile/kujo-release-video" "$profile/kujo-video-styles"
python3 -c '
import hashlib,json,sys
from pathlib import Path
root,profile=map(Path,sys.argv[1:])
manifest=json.loads((root/"docs/video-skills-import.json").read_text())
checked=0
for entry in manifest["files"]:
    relative=Path(entry["path"])
    if relative.suffix==".md":continue  # Migration documentation deliberately changes.
    installed=profile/Path(*relative.parts[1:])
    expected=entry.get("installed_sha256",entry["source_sha256"])
    assert hashlib.sha256(installed.read_bytes()).hexdigest()==expected,entry["path"]
    checked+=1
assert checked>0
print(f"Imported executable/assets integrity passed: {checked} files")
' "$root" "$profile"
# Running copied tests exercises the copied skill roots, not the source checkout.
(cd "$profile" && python3 -B -m unittest discover -s kujo-release-video/scripts -p 'test_*.py')
(cd "$profile" && python3 -B -m unittest discover -s kujo-video-styles/scripts -p 'test_*.py')
node "$profile/kujo-video-styles/scripts/test_motion.cjs"
cp -R "$root/skills/kujo-grid-rush" "$profile/"
(cd "$profile/kujo-grid-rush/assets" && node verify-find.mjs && node "$root/tests/grid-rush.mjs" && node --check film.mjs && bash -n render.sh && test -s score.flac)
preset="$profile/kujo-video-styles/assets/dither-proof"
grid="$profile/kujo-grid-rush/assets"
vendor="$profile/kujo-release-video/assets/project/assets"
cmp "$grid/brand.mjs" "$preset/brand.mjs"
for dir in "$grid" "$preset"; do
  cmp "$vendor/kujo-logomark.svg" "$dir/K.svg"
  cmp "$vendor/fonts/DepartureMono-Regular.woff2" "$dir/DepartureMono-Regular.woff2"
  node --check "$dir/brand.mjs"
  grep -Fq 'import { logo } from "./brand.mjs"' "$dir/film.mjs"
  grep -Fq 'Departure Mono' "$dir/film.mjs"
  if grep -Eq 'strokeText|K[.]svg' "$dir/film.mjs"; then
    echo "Use the shared full SVG renderer and regular type in $dir" >&2
    exit 1
  fi
done
for file in K.svg DepartureMono-Regular.woff2 DepartureMono-LICENSE.txt hero.webp score.flac launch.flac action.flac timeline.mjs brief.mjs story.json package.json package-lock.json render.sh film.mjs narrate.mjs voice.example.json; do
  test -s "$preset/$file"
done
node --check "$preset/film.mjs"
(cd "$preset" && cp voice.example.json voice.json && node narrate.mjs --plan && test -s transcript.txt && test ! -e takes)
(cd "$preset" && node -e 'const v=require("./voice.json");v.cues[1].start=1;require("fs").writeFileSync("voice.json",JSON.stringify(v))')
if (cd "$preset" && node narrate.mjs --plan > cue-check.log 2>&1); then exit 1; fi
grep -q "overlapping cue" "$preset/cue-check.log"
(cd "$preset" && node brief.mjs >/dev/null && node "$root/tests/dither-timeline.mjs")
bash -n "$preset/render.sh"
printf 'Video skills temporary-profile installation and production contracts passed\n'
cp -R "$root/skills/kujo-speed-race" "$profile/"
speed="$profile/kujo-speed-race/assets"
for asset in K.svg brand.mjs DepartureMono-Regular.woff2 score.flac; do
  cmp "$grid/$asset" "$speed/$asset"
done
(cd "$speed" && node "$root/tests/speed-race.mjs" && node --check film.mjs && node --check tiles.mjs && node --check import-blood.mjs && bash -n render.sh)
cp -R "$root/skills/kujo-duel" "$profile/"
duel="$profile/kujo-duel/assets"
for asset in K.svg brand.mjs DepartureMono-Regular.woff2 score.flac; do
  cmp "$grid/$asset" "$duel/$asset"
done
(cd "$duel" && node "$root/tests/duel.mjs" && node --check film.mjs && bash -n render.sh && cp voice.example.json voice.json && node narrate.mjs --plan)
