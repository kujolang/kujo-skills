---
name: kujo-grid-rush
description: Make a fast 30-second Kujo film where one item becomes a wall of moving tiles that sort into measured groups. Use for counts, benchmark sweeps, package catalogs, test results or a high-energy many-box reveal. Choose Dither Proof for slower article-led stories.
---

# Kujo Grid Rush

For Kujo branding use the complete [site SVG](https://kujolang.ai/assets/images/kujo-logomark.svg) on white, with its square, transparent K and original proportions intact. Add a thin white margin on dark backgrounds. Never extract paths, invert, crop, redraw or generate the mark. Set all authored text, including captions and code, in [Departure Mono Regular](https://kujolang.ai/assets/sitekit/fonts/DepartureMono-Regular.woff2) at weight 400 without synthetic strokes. Preserve original product captures. Check a rendered logo frame and confirm the font loaded before delivery.

Start with one object, show the complete population, then follow one tile into its evidence. The rhythm comes from changes of scale and the moment hundreds of moving items snap into place. Keep it black and white with Departure Mono, the Kujo SVG K and a moving dither field. Leave out timers, slide numbers, rulers and color accents.

Example request — “Use $kujo-grid-rush for the latest Kennel registry snapshot. Give each package one tile, group by a verified property and show one package in detail.”

## Prepare a production

Copy the contents of this skill's assets directory into a new folder. Work in that copy. Use Node with npm and FFmpeg with ffprobe, libx264 and AAC. The default film is instrumental and works independently. No factory, hosted API or account is needed to render with installed dependencies.

Edit [story.json](assets/story.json) from actual source data. Keep a local evidence snapshot and stable source pointers. Verify that the selected product, date, scope, labels, chart and command all belong together. Replace the sample files and verification logic for new data. A tiny input should get a different treatment or a supported subset with explicit scope. Never repeat real items to inflate a count.

- Set product, two short hook lines, unit, scope and total. The unit is what **one** tile represents. Name the reference population and comparison in scope.
- Use 2–4 disjoint groups with positive counts adding to 12–800. The total shown in the summary is the sum of highlighted groups. Set summary to the corresponding noun phrase and detail to a meaningful qualification. All groups stay on screen, including losses.
- Choose one real item via zero-based focus.group and focus.offset in the group's source order. Supply 2–4 [label, positive decimal string] rows in comparable units. State the workload in context and the unit in axis. For a nonbenchmark film, use a real breakdown such as counts of files by type within the featured package. Never use arbitrary bars. Change the folder silhouette in film.mjs to fit the product if appropriate, preserving its contrasting fill patterns.
- Finish with one short command, an invitation and verified URL. Keep all on-screen text readable without sound.

## Beat sheet

| Seconds | Picture and sound |
| --- | --- |
| 0–3.75 | One stamped item multiplies under a two-line challenge. Plucked notes and mechanical ticks. |
| 3.75–7.5 | Count up to the population. Hold the scope through the pickup. |
| 7.5–11.25 | First bass hit. Pull back from a tight crop. A diagonal scan rolls through the field. |
| 11.25–15 | Release into curved paths, sort by outcome, lock under totals and dive into the chosen tile. |
| 15–18.75 | Reveal the measured example with a common zero baseline. |
| 18.75–23.4375 | Put the aggregate back in context. Make the limitation legible. |
| 23.4375–26.25 | Invert to black and type the command. |
| 26.25–30 | Land on the mark. Hold the URL through the decay. |

The bundled original Sound instrumental uses a 128 BPM half-time beat. For a new score use $generate-audio with a 30-second cue, sparse ticks, deep kick, rapid hats, staccato low strings and brass accents. Align the drop and closing hit to the sheet. Replace score.flac in the working copy and check the actual timing.

For requested narration, write direct, conversational lines for experienced developers. Give the first drop uninterrupted space. Copy narrate.mjs alone from the [Dither Proof helper](https://github.com/kujolang/kujo-skills/blob/dd2a4bbb5653533b81c083f1044c6aade134b087/skills/kujo-video-styles/assets/dither-proof/narrate.mjs) or its installed equivalent. Keep this folder’s timeline.mjs. Adapt voice.example.json as voice.json. Run `node narrate.mjs --plan` offline. With approved ElevenLabs generation, use `node narrate.mjs --allow-tts --audition` then `node narrate.mjs --allow-tts`. Default to Brian on Eleven v4, with clean text and optional spoken pronunciation. Preserve the transcript, SRT and cached takes locally. Never include credentials in the story or outputs.

## Verify and deliver

Run in the production directory.

```sh
npm ci
node verify-find.mjs
node film.mjs --preview
bash render.sh
ffprobe -v error -show_entries stream=codec_name,width,height,duration,nb_frames Grid-Rush.mp4
ffmpeg -v error -xerror -i Grid-Rush.mp4 -f null -
ffmpeg -i Grid-Rush.mp4 -vn -af ebur128=peak=true -f null -
```

The example verifier reads the retained [Find score table](assets/window-scores.md) in command order, then row order. Its two commands across 168 rows give 336 comparisons. It checks the grouped counts and the exact selected row. Replace it with equivalent checks for a new dataset. Review all 11 previews and the actual film for group legibility, honest scales, clean audio and timing. Expect 900 frames at 1080p30 and matching 30-second streams. Target around −16 LUFS with true peak below −1 dBTP. Deliver the MP4 and retain the editable inputs and evidence. No automatic publishing.

The [reference film](https://x.com/phucledien/status/2135713820316512726) informed the pacing and scale changes around 8–14 seconds. No source footage or music is included. Kujo’s SVG and licensed Departure Mono come from the existing Dither Proof assets.
