---
name: kujo-speed-race
description: Turn measured Kujo performance results into a video with square logo tiles, one lane per command and a suite recap. Use for benchmark races, new speedups and head-to-head Blood, Rust or GNU tool comparisons. Choose Grid Rush for a mosaic of cases.
---

# Kujo Speed Race

Example request — “Use $kujo-speed-race on this release’s raw timings. Race Kujo, Blood and upstream tools. Include the full win count and export a downloadable MP4.”

## Start from evidence

Copy the whole assets folder into a fresh production directory. Work there with Node, npm, FFmpeg and ffprobe. The bundled [race.json](assets/race.json) is a historical example. For new work, locate the latest completed evidence, inspect its command lines and recording rules, then replace the example completely.

- Compare equivalent output and workload on the same runner within each race. Match cache state, threads, data size and statistic. Separate platforms and builds. Exclude failed correctness checks and report exclusions. Label synthetic fixtures and tiny inputs.
- Keep exact source links, release, date and conditions. Name the actual tools. Kujo's CLI includes native Rust implementation code. These timings support tool comparisons, never a general claim about language runtimes.
- Use 1–8 races with 2–8 lanes each. Supply unique name, actual tool and positive numeric ms per lane. Use raw, unrounded wall medians in milliseconds. Set focus and rival to two exact lane names. Use the [official marks](assets/marks.md) on square tiles with square trails. For a new lane, verify its project SVG, record its source and terms, then register the exact lane name in tiles.mjs. Check for clipping and color in previews. Never substitute initials.
- Keep the fastest or slowest outcomes as measured. Use summary.rows for complete counts with a specific denominator and strict lower-time wins. Omit summary when unavailable. Explain selection and tradeoffs in the delivery notes. Never carry old totals into a new release.
- For a new report format write a small importer and retain it with the film. Validate against the original report independently. Use [import-blood.mjs](assets/import-blood.mjs) only for the [December 22 archive](https://github.com/kujolang/kujo/blob/4912b50864377d5169cd7be9298d668b5d385b51/docs/find/evidence/blood-1.11.0/README.md). Extract results.tar.gz to a directory containing both release-results folders and compare the output with the example.

```sh
node import-blood.mjs /path/to/extracted > checked.json
cmp checked.json race.json
```

## Render and review

```sh
npm ci
node film.mjs --preview
bash render.sh
ffprobe -v error -show_entries stream=codec_name,width,height,duration,nb_frames Speed-Race.mp4
ffmpeg -v error -xerror -i Speed-Race.mp4 -f null -
ffmpeg -i Speed-Race.mp4 -vn -af ebur128=peak=true -f null -
```

Each race and optional recap lasts 7.5 seconds. Output is 1080 × 1200 at 60 fps. The original 30-second Sound instrumental from Grid Rush is bundled. Pass a cleared track path as the first argument to render.sh for a longer edit, or pass silent. Review every preview, transitions, audio and the exported file. Render into a fresh directory if a previous export exists.

All tiles start together and travel equal lane lengths. A shared acceleration curve multiplies inverse wall time. Speed ratios are exact within each race, while absolute playback speed resets between races. Compare sustained motion and displayed times, never the position in a single frame. Verify both wins and losses. Rounded display values never drive the animation.

Use the complete [Kujo site mark](https://kujolang.ai/assets/images/kujo-logomark.svg) and [Departure Mono Regular](https://kujolang.ai/assets/sitekit/fonts/DepartureMono-Regular.woff2) supplied here. Keep the monochrome dither and original SVG geometry. No timers, slide numbers or color accents. The [reference](https://x.com/tomaxxing/status/2135860926079549757) inspired the moving lanes. No source footage is included.

Deliver the film with its dataset and evidence pointers. Keep the production copy editable. Publish externally only when authorized.
