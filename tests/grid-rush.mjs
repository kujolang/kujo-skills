import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { readFileSync } from "node:fs";
const { layout } = await import(pathToFileURL(resolve("layout.mjs")));
const story = JSON.parse(readFileSync("story.json"));
assert.equal(layout(story).wins, 298);
for (const counts of [
  [6, 6],
  [1, 2, 9],
  [2, 8, 1, 789],
  [176, 122, 38],
]) {
  const sample = {
    ...story,
    total: counts.reduce((a, b) => a + b),
    groups: counts.map((count, i) => ({
      label: String(i),
      count,
      highlight: i === 0,
    })),
    focus: { ...story.focus, offset: 0 },
  };
  const scene = layout(sample);
  assert.deepEqual(scene, layout(sample));
  assert.equal(scene.tiles.length, sample.total);
  assert.equal(scene.tiles.filter((t) => t.focus).length, 1);
  assert.equal(
    new Set(scene.tiles.map((t) => t.tx + "," + t.ty)).size,
    sample.total,
  );
  for (const tile of scene.tiles) {
    assert.ok(tile.tx > 0 && tile.tx < 1920 && tile.ty > 360 && tile.ty < 918);
  }
}
for (const change of [
  { total: 335 },
  { groups: [] },
  { focus: { ...story.focus, offset: 176 } },
  { sources: [] },
]) {
  assert.throws(() => layout({ ...story, ...change }));
}
