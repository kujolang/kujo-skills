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

Use the tool's existing Kujo hero or use $generate-kujo-dither-heroes for one physical object that shows what the tool does. Replace hero.webp with the finalized 1916×821 binary print, subject on the right and left half white. Preserve the ink reveal, wave, hard wipes, black on white and Departure Mono. No color accents. Keep the story legible without narration.

## Choose the score and length

Set `kind` from the purpose of the piece. A launch that contains charts is still a release. With `music: "auto"` the renderer selects the matching cue. Explicit musical direction wins.

| Kind | Music | Sound |
| --- | --- | --- |
| release | launch | Upbeat cinema, piano and brass building to a reveal |
| demo | action | Thriller rhythm, muted guitar, strings and breakbeats |
| benchmark or article | orchestral | Moody chamber strings and piano with room to read |

Set `music` to any value in the middle column to override the default. Translate movie references into pace, instrumentation and dynamics. Use original music. All three 25.5-second cues are bundled and work offline. Only the original orchestral short uses a playback speed adjustment. Original launch and action cues were created with Sound.

For an in-depth article or release, keep the same hook, intro, branding, sources and closing. Replace demo, steps and proof with a nonempty `chapters` array. Read the whole piece, preserve its central question and check qualifications against primary sources. Give numbers a comparison and a consequence. Slow down for caveats. Each chapter is one scene. Reuse a section name for consecutive scenes to group them between wipes.

```json
{
  "section": "02 / RUNTIME",
  "title": "Why keep the VM?",
  "focus": "15%",
  "lines": ["Peak memory overhead limit", "for one generated worker"],
  "note": "Four of five hosts exceeded it.",
  "seconds": 6,
  "energy": "Drop the drums and let the cello carry the question.",
  "source": "docs/audits/native-runtime-phase-18/README.md"
}
```

Include each exact source string in the top-level sources list. Use one to four lines, optionally with a large focus label. For a chart replace both with `"bars": [["Earlier","330.57"],["Optimized","72.49"]]`. Use one to five positive decimal strings and label units and workload in the note. Give each scene 4–20 whole seconds, default 6. The 30 fps feature adds 12 seconds for hook, reveal and closing. Short films stay at 60 fps.

Run `node brief.mjs` to see timing, track name and score request. For features, use $generate-audio with the score request or an approved matching track. The brief suggests energy by scene type. Override energy with musical directions for each narrative turn. Avoid sending source text or private project details to the music provider. For scores longer than 180 seconds, divide at section boundaries and follow the audio skill's continuation guidance. Master the assembled cue at the requested length, save the WAV as timing.track and review the mix. The renderer checks the duration and never silently repeats a short cue. Rebuild the score if edit timing changes.

## Voice and copy

Write a clean marketing transcript alongside the story for each film. Default to an energetic, conversational read for Millennial and Gen X developers. Talk to one experienced colleague. Lead with the decision or everyday frustration, show the evidence, give the catch a beat, and land on one thing to try. Use dry humor when earned. Skip generational labels, forced nostalgia, slang, corporate filler and hype. Explain why the picture matters instead of reading the chart. Preserve test conditions, experimental status and tradeoffs. Keep slide counts, timers and progress rulers off screen.

Copy [voice.example.json](../assets/dither-proof/voice.example.json) to voice.json in the production copy. Rewrite every cue against the actual story. Use absolute seconds from `node brief.mjs`, typically two spoken words per second with room between thoughts. Leave a musical opening or reveal, let the track breathe after an important line and reserve the last beat for the logo. `text` is the clean transcript. Optional `spoken` handles pronunciation, numbers and subtle delivery tags without polluting captions. Audition product names and acronyms.

- Default to ElevenLabs stock Brian and `eleven_v4`. Override `voice_id`, `model_id` and provider `settings` in voice.json. Use the [voice catalog](voices.json) for alternative IDs. Check availability and rights for the intended use. Do not silently substitute another voice or model.
- `bed_db` sets music level between lines. `duck_db` is the additional reduction under speech. `attack_ms` and `release_ms` govern the lead-in and recovery. Start at −4 dB, 13 dB, 240 ms and 700 ms. Let quieter passages stay quiet. Leave space between lines for the score to rise.
- Run `node narrate.mjs --plan` to validate the script, write transcript.txt and check uncached characters offline. For instrumental delivery move voice.json to script.json after planning. Preserve the transcript.
- Only with authorized synthesis, run `node narrate.mjs --allow-tts --audition` for the first cue, listen to audition.wav, then `node narrate.mjs --allow-tts`. This sends spoken lines to ElevenLabs and consumes credits. Use ELEVENLABS_API_KEY or the macOS Keychain service kujo-videoops-elevenlabs, account videoops. The 192 kbps MP3 option requires a compatible plan. Keep credentials and raw takes out of commits.
- `bash render.sh` works offline with cached takes. Changes to timing or music reuse audio. Rewrite overlong lines and regenerate only changed takes. Review voice.wav, mix.wav, transcript.txt and captions.srt with the export. Check the ducking on headphones and at low volume. Deliver the film, transcript and sidecar captions. Keep the instrumental cut when revising an existing film.

## Render and review

```bash
npm ci
node film.mjs preview
# Inspect every frame*.png before the full render.
bash render.sh
ffprobe -v error -show_entries stream=codec_name,width,height,duration,nb_frames film.mp4
ffmpeg -v error -xerror -i film.mp4 -vf 'signalstats,metadata=print:key=lavfi.signalstats.SATMAX:file=saturation.txt' -f null -
grep -cx 'lavfi.signalstats.SATMAX=0' saturation.txt
ffmpeg -i film.mp4 -vn -af ebur128=peak=true -f null -
```

Match the frame count and both stream durations to the brief. Every frame must be monochrome. Review the actual export for clipping, timing, legibility, stray sample copy and audible resolution of the last chord. Target roughly −16 LUFS and true peak below −1 dBTP. State any review limits. Deliver film.mp4 and retain editable inputs and evidence. The renderer declines to overwrite film.mp4.
