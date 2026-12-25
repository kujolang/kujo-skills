---
name: kujo-duel
description: Make a square narrated Kujo tournament film. Compare two bots or competing strategies, replay paired games, pull back to the full board wall, and tally verified results. Use for a Kujo head-to-head showdown with a recorded move log.
---

# Kujo Duel

Use a concrete question that two programs can settle. Let the viewer watch the same situation play out twice before revealing the aggregate. Use Speed Race for elapsed-time comparisons and Grid Rush for inventories.

## Run the example

Copy the entire assets folder to a fresh production directory. Use Kujo, Node 26, npm and FFmpeg. The [Kujo program](assets/duel.kujo) runs two deterministic four-in-a-row strategies on 1,000 opening sequences with seats reversed. Compare its output with the supplied [log](assets/matches.json).

```sh
npm ci
kujo run duel.kujo > fresh.json
cmp fresh.json matches.json
node audit.mjs
node film.mjs --preview
```

## Change the contest

- Edit the actual policy and opening generator in duel.kujo. For the full-size example use 1,000 pairs. The renderer uses a 50 by 40 board wall and 80 by 25 tally for 2,000 games. Keep the same openings for both seats. Generate matches.json from the new run. Retain the exact source and log with the film. Do not choose a seed after seeing the winner.
- In [story.json](assets/story.json) set names, two factor labels, their relative weights for each bot, tie-breaking or priority rule, title, source and destination. Check the weights against the code. The chart represents policy, never measured speed. The example uses 3 to 1 attack versus block and the reverse. An immediate win takes priority, then an immediate block.
- The supplied replay expects 16–2,000 games in adjacent pairs. Each game contains first (1 or 2), moves (zero-based columns on a seven-column, six-row board) and winner (0 draw, 1 or 2). The first four drops form the opening. Run audit.mjs to reconstruct every board, detect illegal drops and early endings, verify winners, and check pair order and opening uniqueness.
- For a different contest replace the simulator, rules check and boards drawing together. Preserve the matchup, fair setup, two close views, animated pullback, one mark per result, and score. Recheck every reported total. Identify draws. Never generalize one fixed sample into a ranking.
- The format is 1080 × 1080 at 30 fps. Open on the game title with smaller bot names, show weights at 2.72s, play two games at 6s, pull back from 9.2s, tally at 13s and hold the result at 18–21.5s. Use the original site K with its white backing and the verified Departure Mono font. Solid, hollow and dash marks distinguish results without color. Preserve the monochrome dither. No timers or page numbers.
- The [reference](https://x.com/farilyaz/status/2135832865787326742) informs pacing. No original footage, audio or game assets are bundled.

## Sound and export

The bundled Sound instrumental is from Kujo Grid Rush. The first drop lands on the paired replay. For a narrated cut copy voice.example.json to voice.json and rewrite every line against the actual totals. Use a conversational challenge, the difference in strategy, the paired conditions, the scale and the margin. Brian on ElevenLabs v4 is the example. Leave space around the score reveal.

Run `node narrate.mjs --plan` offline. With authorized synthesis use `node narrate.mjs --allow-tts --audition`, review audition.wav, then `node narrate.mjs --allow-tts`. Keep credentials and cached takes private. Without voice.json the renderer makes an instrumental cut.

Review every preview, run `bash render.sh`, then decode the complete Kujo-Duel.mp4 with `ffmpeg -v error -xerror -i Kujo-Duel.mp4 -f null -`. Check 645 frames, 21.5 seconds, board legibility, correct tally and speech timing. Deliver the MP4, captions for speech, source and evidence. Publish only with authorization.
