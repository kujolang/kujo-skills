import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
const { plan } = await import(pathToFileURL(resolve("timeline.mjs")));
const short = plan({});
assert.deepEqual(short.starts, [0, 3.5, 7.5, 13.5, 15.5, 17.5, 19.5, 21.5]);
assert.equal(short.frames, 1530);
assert.equal(short.track, "score.flac");
assert.equal(plan({ kind: "release", music: "auto" }).track, "launch.flac");
assert.equal(plan({ kind: "demo" }).track, "action.flac");
assert.equal(
  plan({ kind: "release", music: "orchestral" }).track,
  "score.flac",
);
assert.throws(() => plan({ music: "unknown" }));
const row = {
  section: "A",
  title: "Question",
  source: "report",
  note: "Evidence",
  lines: ["One"],
};
const feature = {
  sources: ["report"],
  chapters: [row, { ...row, seconds: 8 }, { ...row, section: "B" }],
  music: "action",
};
const timing = plan(feature);
assert.equal(timing.track, "feature-action.wav");
assert.equal(timing.frames, 32 * 30);
assert.deepEqual(timing.cuts, [3.5, 7.5, 21.5, 27.5]);
for (const bad of [
  { seconds: 0 },
  { source: "other" },
  { lines: [] },
  { lines: undefined, bars: [["A", "NaN"]] },
  { bars: [["A", "1"]] },
]) {
  assert.throws(() => plan({ ...feature, chapters: [{ ...row, ...bad }] }));
}
