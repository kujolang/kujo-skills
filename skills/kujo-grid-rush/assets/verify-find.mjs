import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const s = JSON.parse(readFileSync("story.json"));
const rows = readFileSync("window-scores.md", "utf8")
  .trim()
  .split("\n")
  .slice(12)
  .map((line) => line.split("|").map((x) => x.trim()));
const groups = [[], [], []];
for (const col of [5, 6])
  for (const row of rows) {
    const win = Number(row[col]) < Number(row[9]);
    const warm = row[1].endsWith("warm");
    assert.ok(!warm || win);
    groups[warm ? 0 : win ? 1 : 2].push(row);
  }
assert.deepEqual(
  groups.map((g) => g.length),
  s.groups.map((g) => g.count),
);
assert.deepEqual(
  s.groups.map((g) => g.highlight),
  [true, true, false],
);
const r = groups[s.focus.group][s.focus.offset];
assert.deepEqual(r.slice(1, 5), [
  "Million entries warm",
  "generated-1000000",
  "default",
  "1",
]);
assert.deepEqual(
  [r[5], r[9], r[10]],
  s.focus.rows.map((a) => a[1]),
);
console.log("Find example matches 168 workloads and two Kujo commands");
