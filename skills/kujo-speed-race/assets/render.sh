#!/bin/bash
set -euo pipefail
seconds=$(node --input-type=module -e 'import {prepare} from "./model.mjs";import {readFileSync} from "node:fs";console.log(prepare(JSON.parse(readFileSync("race.json"))).duration)')
sound=${1:-score.flac}
args=(-an)
if [[ "$sound" != silent ]]; then
  length=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$sound")
  awk -v got="$length" -v want="$seconds" 'BEGIN{exit !(got+0.01>=want)}' || { echo "Provide $seconds seconds of music or pass silent" >&2; exit 1; }
  fade=$(awk -v end="$seconds" 'BEGIN{print end-0.6}')
  args=(-i "$sound" -map 0:v -map 1:a -af "atrim=duration=$seconds,afade=t=out:st=$fade:d=0.6" -ar 48000 -c:a aac -b:a 256k)
fi
node film.mjs | ffmpeg -v error -n -f rawvideo -pix_fmt rgba -s 1080x1200 -r 60 -i - "${args[@]}" -c:v libx264 -preset veryfast -crf 14 -pix_fmt yuv420p -movflags +faststart Speed-Race.mp4
