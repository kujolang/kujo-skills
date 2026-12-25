#!/bin/bash
set -euo pipefail
node audit.mjs
ffmpeg -v error -y -ss 1.5 -t 21.5 -i score.flac -af 'afade=t=in:d=0.14,afade=t=out:st=20.45:d=1.05' -ar 48000 -c:a pcm_s24le bed.wav
track=bed.wav
if [[ -f voice.json ]]; then
  node narrate.mjs --mix
  track=mix.wav
fi
node film.mjs | ffmpeg -v error -n -f rawvideo -pix_fmt rgba -s 1080x1080 -r 30 -i - -i "$track" -c:v libx264 -preset veryfast -crf 14 -pix_fmt yuv420p -c:a aac -b:a 256k -movflags +faststart Kujo-Duel.mp4
