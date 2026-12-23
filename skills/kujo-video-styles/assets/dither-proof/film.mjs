import { loadImage, createCanvas, GlobalFonts, Path2D } from "@napi-rs/canvas";
import { readFileSync, writeFileSync } from "node:fs";
import { once } from "node:events";
import woff from "wawoff2";
const story = JSON.parse(readFileSync("story.json", "utf8"));
function check(value) {
  if (Array.isArray(value)) {
    if (!value.length) throw Error("Empty list");
    value.forEach(check);
    return;
  }
  if (typeof value !== "string" || !value.trim())
    throw Error("Missing story copy");
}
for (const key of "tool category hook intro detail demo steps proof closing action url sources".split(
  " ",
))
  check(story[key]);
if (
  story.hook.length !== 3 ||
  story.proof.length !== 4 ||
  story.proof.some((row) => row.length !== 6) ||
  story.steps.length > 6
)
  throw Error("Expected 3 hook parts, 1–6 steps and four 6-field proofs");
function fit(text, width, max) {
  c.font = max + "px Departure";
  const size = Math.min(
    max,
    Math.floor((max * width) / c.measureText(text).width),
  );
  if (size < 28) throw Error("Shorten copy: " + text);
  return size;
}
if (
  !GlobalFonts.register(
    Buffer.from(
      await woff.decompress(readFileSync("DepartureMono-Regular.woff2")),
    ),
    "Departure",
  )
)
  throw Error("font");
const mark = new Path2D(
  readFileSync("K.svg", "utf8")
    .split(' d="')[1]
    .split('"')[0]
    .trim()
    .replace(/^M0 0 H1527 V1536 H0 Z/, ""),
);
const canvas = createCanvas(1920, 1080),
  c = canvas.getContext("2d");
const ink = "#000",
  paper = "#fff";
const clamp = (x) => Math.min(1, Math.max(0, x)),
  ease = (x) => 1 - (1 - clamp(x)) ** 4;
const rect = (x, y, w, h, col) => {
  c.fillStyle = col;
  c.fillRect(x, y, w, h);
};
function line(x, y, X, Y, col = ink, w = 2) {
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(X, Y);
  c.strokeStyle = col;
  c.lineWidth = w;
  c.stroke();
}
function type(str, x, y, s, col = ink, b = 0, align = "left") {
  c.font = s + "px Departure";
  c.textAlign = align;
  c.fillStyle = col;
  c.textBaseline = "middle";
  if (b) {
    c.strokeStyle = col;
    c.lineWidth = b;
    c.lineJoin = "round";
    c.strokeText(str, x, y);
  }
  c.fillText(str, x, y);
  return c.measureText(str).width;
}
function icon(x, y, w, col) {
  c.save();
  c.translate(x, y);
  c.scale(w / 1527, w / 1536);
  c.fillStyle = col;
  c.fill(mark, "evenodd");
  c.restore();
}
function badge(str, x, y, s = 35) {
  c.font = s + "px Departure";
  let width = c.measureText(str).width;
  rect(x, y - s * 0.75, width + 32, s * 1.5, ink);
  type(str, x + 16, y, s, paper, 1);
}

// Bucket the print by a seeded, irregular diagonal front. Reveal each dot
// once at its native resolution so the halftone stays stable in motion.
const print = createCanvas(1916, 821),
  ctx = print.getContext("2d");
ctx.drawImage(await loadImage("hero.webp"), 0, 0);
const pixels = ctx.getImageData(0, 0, 1916, 821);
const buckets = Array.from({ length: 90 }, () => []);
for (let i = 0; i < pixels.data.length; i += 4) {
  if (pixels.data[i]) continue;
  const x = (i / 4) % 1916,
    y = Math.floor(i / 4 / 1916);
  const grain = (Math.imul(i, 2654435761) >>> 0) / 4294967296;
  const edge = (1916 - x) / 1000 + 0.12 * Math.sin(y / 79) + 0.38 * grain;
  if (x < 1000 + grain * 170) continue;
  buckets[Math.floor(clamp((edge + 0.12) / 1.55) * 89)].push(i);
  pixels.data[i + 3] = 0;
}
let visible = 0;
function boards(t) {
  const next = Math.round(90 * clamp(t / 1.5) * clamp((4 - t) / 0.55));
  if (next !== visible) {
    for (let j = Math.min(visible, next); j < Math.max(visible, next); j++)
      for (const offset of buckets[j])
        pixels.data[offset + 3] = next > visible ? 255 : 0;
    ctx.putImageData(pixels, 0, 0);
    visible = next;
  }
  c.drawImage(print, 2, 130);
}
function outline(x, y, w, h) {
  c.strokeStyle = ink;
  c.lineWidth = 2;
  c.strokeRect(x, y, w, h);
}
function grid(t, x, y, size, count) {
  for (let i = 0; i < 64; i++) {
    let X = x + (i % 8) * size,
      Y = y + Math.floor(i / 8) * size,
      d = clamp(count - i);
    outline(X, Y, size - 7, size - 7);
    if (d) rect(X, Y + (1 - d) * 25, size - 7, size - 7, ink);
  }
}
function draw(t) {
  rect(0, 0, 1920, 1080, paper);
  let scene = [3.5, 7.5, 13.5, 15.5, 17.5, 19.5, 21.5].filter(
    (v) => v <= t,
  ).length;
  let q = t - [0, 3.5, 7.5, 13.5, 15.5, 17.5, 19.5, 21.5][scene];
  icon(78, 52, 58, ink);
  type("KUJO", 151, 83, 36, ink, 1.5);
  const section = [
    "QUESTION",
    story.tool,
    "WORKFLOW",
    "PROOF",
    "PROOF",
    "PROOF",
    "PROOF",
    "SOURCE",
  ][scene];
  type(section, 335, 83, 24, ink);
  type("0" + (scene + 1) + " / 08", 1830, 83, 26, ink, 0, "right");
  line(96, 985, 1510, 985);
  line(96, 985, 96 + (t * 1414) / 25.5, 985, ink, 8);
  for (let k = 0; k < 52; k++) rect(96 + (k * 1414) / 51, 977, 2, 16, ink);
  type(
    "00:" +
      new Date(t * 1000).toISOString().slice(17, 19) +
      ":" +
      String(Math.round(t * 60) % 60).padStart(2, "0"),
    1830,
    985,
    25,
    ink,
    0,
    "right",
  );
  if (!scene) {
    const [first, lead, last] = story.hook;
    const size = fit(
      first.length > lead.length + last.length ? first : lead + last,
      1640,
      99,
    );
    let n = Math.floor(
      ((first.length + lead.length + last.length + 2) * t) / 2.4,
    );
    let w = type(first.slice(0, n), 100, 406, size, ink, 3);
    n -= first.length + 2;
    let z = type(lead.slice(0, Math.max(0, n)), 100, 552, size, ink, 3);
    if (n > lead.length)
      badge(last.slice(0, n - lead.length), 100 + z, 552, size);
    else rect(110 + (n < 0 ? w : z), n < 0 ? 353 : 499, 36, 100, ink);
    for (let x = 0; x < 1720; x += 4) {
      const peak = Math.exp(-(((x - 600 * t) / 300) ** 2));
      for (let j = 0; j < 30; j++) {
        const y =
          786 +
          Math.sin(x / 155 + t * 3 + j * 0.062) * (12 + peak * 65) +
          (j - 15) * 3;
        if ((x * 13 + j * 43) % 101 < 90 - j * 2)
          rect(100 + x, Math.round(y), 3, 2, ink);
      }
    }
  } else if (scene === 1 || scene === 7) {
    boards(q);
    c.save();
    c.translate(-130 * (1 - ease(q * 3)), 0);
    const intro = scene === 1;
    const label = intro ? story.category : story.closing;
    const copy = intro ? story.intro : story.action;
    badge(label, 98, 254, fit(label, 830, 35));
    const size = fit(story.tool, 855, 346);
    type(story.tool, 78, 502, size, ink, size * 0.045);
    type(copy, 100, 718, fit(copy, 875, 44));
    if (intro) type(story.detail, 100, 844, fit(story.detail, 870, 31));
    else badge(story.url, 100, 853, fit(story.url, 835, 54));
    c.restore();
  } else if (scene === 2) {
    type(story.demo, 95, 218, fit(story.demo, 1700, 54));
    line(96, 294, 1824, 294);
    line(734, 333, 734, 907);
    const progress = clamp(q / 4.3);
    grid(q, 108, 393, 59, 64 * progress);
    story.steps.forEach((row, i) => {
      const phase = q - (4 * i) / story.steps.length;
      if (phase < 0) return;
      const y = 408 + i * 85;
      const size = fit(row, 975, 39);
      if (i === story.steps.length - 1) badge(row, 786, y, size);
      else
        type(
          row.slice(0, Math.ceil(row.length * ease(phase * 1.6))),
          786,
          y,
          size,
        );
    });
  } else {
    const [label, value, unit, caption, scope, result] = story.proof[scene - 3];
    badge(label, 96, 275, fit(label, 1040, 35));
    const size = fit(value, 810, 235);
    const w = type(
      value,
      79,
      520 + 90 * (1 - ease(q * 3)),
      size,
      ink,
      size * 0.04,
    );
    type(unit, 115 + w, 570, fit(unit, 280, 98), ink, 3);
    type(caption, 98, 746, fit(caption, 1090, 53));
    type(scope, 100, 850, fit(scope, 1090, 32));
    grid(q, 1322, 313, 57, 64 * ease(q));
    rect(1296, 490, 505, 103, paper);
    const resultSize = fit(result, 410, 48);
    type(result, 1546, 542, resultSize, ink, 1, "center");
  }
  for (let cut of [3.5, 7.5, 13.5, 21.5]) {
    for (let j = 0; j < 13; j++) {
      let p = (t - cut) * 3.5 + 0.5 - 0.045 * Math.sin(j * 3);
      if (p > 0 && p < 1)
        rect(
          64 + 1792 * clamp(2 * p - 1),
          151 + j * 60,
          1792 * (1 - Math.abs(2 * p - 1)),
          61,
          ink,
        );
    }
  }
}
if (process.argv[2] === "preview") {
  for (let i = 0; i < 8; i++) {
    draw([2.8, 5, 12, 14.6, 16.7, 18.9, 20.8, 24][i]);
    writeFileSync("frame" + i + ".png", canvas.toBuffer("image/png"));
  }
} else
  for (let i = 0; i < 1530; i++) {
    draw(i / 60);
    if (!process.stdout.write(Buffer.from(canvas.data())))
      await once(process.stdout, "drain");
  }
