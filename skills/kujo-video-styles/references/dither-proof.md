# Dither proof

Invoke with “Use $kujo-video-styles in dither-proof mode for Kennel. Show how to install ShipCheck from the README.”

Start from the [approved Kujo film](https://github.com/kujolang/kujo/tree/d489587b/media/import-film). Its typography, cadence and sound carry across the ecosystem. Its performance claims belong only to the historical module loader workload.

## Adapt the template

Copy the contents of `assets/dither-proof/` from this skill to a fresh production directory. Work there. Use Node 26, npm and FFmpeg with libx264 and AAC. The template includes the Kujo K, licensed Departure Mono, processor artwork and original Sound orchestral cue from that film.

Edit [story.json](../assets/dither-proof/story.json). Replace all sample content and source links. Inspect the tool's own README, release notes, tests and measurement artifacts. Keep supporting paths or URLs in sources, in story order. Check every claim against the underlying evidence. A nearby release date alone cannot establish which change caused a measured improvement.

- 0–3.5s. Write a short hook in three parts. Line one sets up the job. The next two strings form line two, with the last phrase reversed in black. Include the space after the lead.
- 3.5–7.5s. Set tool, category, intro and detail. Use a short display name. Keep the K as the ecosystem mark.
- 7.5–13.5s. Give demo a specific title and steps one to six short lines from a real workflow. The last line gets emphasis. The moving grid is decorative. Label simulated output as illustrative.
- 13.5–21.5s. Supply four proof rows of six strings each, in order — badge, large value, unit or short qualifier, caption, scope and right-hand annotation. Keep workload, units, statistic and dates explicit. For tools without timings use demonstrated commands, formats or states. Never make up a speedup. Shorten copy if a card needs more than two seconds to read.
- 21.5–25.5s. Set closing, action and the tool's verified URL.

Use the tool's existing Kujo hero or use $generate-kujo-dither-heroes for one physical object that shows what the tool does. Replace hero.webp with the finalized 1916×821 binary print, subject on the right and left half white. Preserve the ink reveal, wave, hard wipes, black on white and Departure Mono. No color accents. Keep the orchestral cue by default. A new score requires adjusting the audio filter in render.sh because the supplied track has a long quiet tail. Avoid chiptune, synthetic beeps and default narration.

## Render and review

```bash
npm ci
node film.mjs preview
# Inspect frame0.png through frame7.png before the full render.
bash render.sh
ffprobe -v error -show_entries stream=codec_name,width,height,duration,nb_frames film.mp4
ffmpeg -v error -xerror -i film.mp4 -vf 'signalstats,metadata=print:key=lavfi.signalstats.SATMAX:file=saturation.txt' -f null -
grep -cx 'lavfi.signalstats.SATMAX=0' saturation.txt
ffmpeg -i film.mp4 -vn -af ebur128=peak=true -f null -
```

Expect 1,530 monochrome frames at 1080p60 and matching 25.5-second streams. Review the actual export for clipping, timing, legibility, stray sample copy and audible resolution of the last chord. Target roughly −16 LUFS and true peak below −1 dBTP. State any review limits. Deliver film.mp4 and retain editable inputs and evidence. The renderer declines to overwrite film.mp4.
