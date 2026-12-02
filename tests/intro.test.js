const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

const window = {};
vm.runInNewContext(read("assets/js/intro.js"), { window });
const decide = window.CLY_INTRO.decide;
const first = { search: "", hash: "", reduceMotion: false, saveData: false, fromSite: false, seenVisit: null, seenEver: null };

test("opening: in full the first time, short on later visits, once in a visit", () => {
  assert.strictEqual(decide(first), "full");
  assert.strictEqual(decide({ ...first, seenEver: "1" }), "short");
  assert.strictEqual(decide({ ...first, seenEver: "1", seenVisit: "1" }), "");
});

test("opening: never with reduced motion or data saving, on a deep link, or from another page of the site", () => {
  for (const off of [{ reduceMotion: true }, { saveData: true }, { hash: "#stickers" }, { fromSite: true }]) {
    assert.strictEqual(decide({ ...first, ...off }), "", JSON.stringify(off));
  }
  assert.strictEqual(decide({ ...first, reduceMotion: true, search: "?intro=full" }), "");
  assert.strictEqual(decide({ ...first, seenVisit: "1", search: "?intro=short" }), "short");
});

test("opening: the home page loads it in the head and its pictures exist", () => {
  const home = read("index.html");
  assert.ok(home.indexOf('src="assets/js/intro.js"') > 0 && home.indexOf('src="assets/js/intro.js"') < home.indexOf("</head>"));
  for (const file of ["images/intro/fox-run.mp4", "images/intro/fox-run-start.webp", "images/intro/fox-spin.mp4", "images/intro/fox-spin-start.webp", "images/brand/cly-mark-320.png"]) {
    assert.ok(fs.existsSync(path.join(root, file)), file);
  }
});
