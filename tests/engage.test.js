"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const box = { window: { matchMedia: () => ({ matches: false }) }, document: {} };
vm.runInNewContext(read("assets/js/practice-core.js"), box);
const CLY = box.window.CLY;
const S = require(path.join(root, "assets", "js", "stickers.js"));
const grammar = read("assets/js/grammar.js");
const challenge = read("assets/js/challenge.js");

test("the fox's place on the path is the share answered, never past either end", () => {
  assert.strictEqual(CLY.pathShare(0, 10), 0);
  assert.strictEqual(CLY.pathShare(5, 10), 0.5);
  assert.strictEqual(CLY.pathShare(10, 10), 1);
  assert.strictEqual(CLY.pathShare(12, 10), 1);
  assert.strictEqual(CLY.pathShare(0, 0), 0);
});

test("a swipe counts when the card has gone far enough, or was flicked; right is Got it", () => {
  assert.strictEqual(CLY.swipeVerdict(100, 0), "got");
  assert.strictEqual(CLY.swipeVerdict(-100, 0), "again");
  assert.strictEqual(CLY.swipeVerdict(40, 0), null);
  assert.strictEqual(CLY.swipeVerdict(40, 0.8), "got");
  assert.strictEqual(CLY.swipeVerdict(-40, -0.8), "again");
  // a flick back the other way is a change of mind
  assert.strictEqual(CLY.swipeVerdict(40, -0.8), null);
  assert.strictEqual(CLY.swipeVerdict(5, 2), null);
});

test("the streak fox is awake only while a streak is alive", () => {
  assert.strictEqual(S.streakFox({ n: 3, ends: 2000 }, 1000), "awake");
  assert.strictEqual(S.streakFox({ n: 3, ends: 500 }, 1000), "asleep");
  assert.strictEqual(S.streakFox(null, 1000), "asleep");
  for (const mood of ["awake", "asleep"]) assert.ok(fs.existsSync(path.join(root, "images", "fox", "streak-" + mood + ".webp")), mood);
});

test("the proofreading exercise and the proofreading paper get no fox path and no ring", () => {
  const proof = grammar.slice(grammar.indexOf("function Proofreading("), grammar.indexOf("function ConditionalDiagram("));
  assert.ok(!/CLY\.path|\.path\.set/.test(proof), "the proofreading exercise has a path");
  assert.ok(/ch\.format === "cloze" \? ringTime\(/.test(challenge), "the ring is not limited to the cloze paper");
  assert.ok(!/fox-path|CLY\.path/.test(challenge), "the timed challenge has a path");
});

test("the ring and the path stand still for students who ask for less motion", () => {
  const css = read("assets/css/challenge.css") + read("assets/css/site.css");
  assert.ok(/prefers-reduced-motion: reduce\)[^}]*\.time-ring \.arc \{ transition: none/.test(css), "the ring still moves");
  assert.ok(/prefers-reduced-motion: no-preference\) \{\s*\.fp-runner, \.fp-fill \{ transition: transform/.test(css), "the path moves for everyone");
});
