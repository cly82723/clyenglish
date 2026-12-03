"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "paper-4.html"), "utf8");
const clocks = require(path.join(root, "assets", "js", "p4-clock.js"));

const runs = [...html.matchAll(/<div class="clock-run" data-clock="([^"]+)" data-total="(\d+)"[^>]*>([\s\S]*?)<\/ol>\r?\n\s*<\/div>/g)]
  .map(([, id, total, body]) => ({
    id,
    total: Number(total),
    stages: [...body.matchAll(/<li(?: id="[a-z-]+")? data-from="(\d+)" data-to="(\d+)"/g)].map((m) => ({ from: Number(m[1]), to: Number(m[2]) })),
  }));

test("the four clocks are in the order a candidate meets them", () => {
  assert.deepStrictEqual(runs.map((r) => [r.id, r.total]), [["prep", 600], ["start", 10], ["turn", 40], ["response", 60]]);
  assert.ok(html.includes('src="assets/js/p4-clock.js"'));
});

test("the preparation clock sits in item 1, the discussion clocks between items 1 and 2", () => {
  const at = (s) => html.indexOf(s);
  assert.ok(at('id="prep"') < at('data-clock="prep"'));
  assert.ok(at('data-clock="prep"') < at('class="discussion-clocks"'));
  assert.ok(at('class="discussion-clocks"') < at('id="open"'));
});

test("each clock's stages run forward from 0 to its total without gaps", () => {
  for (const { id, total, stages } of runs) {
    assert.ok(stages.length >= 3, id + " has too few stages");
    assert.strictEqual(stages[0].from, 0, id);
    for (let i = 1; i < stages.length; i++) assert.strictEqual(stages[i].from, stages[i - 1].to, id + " has a gap at stage " + i);
    assert.strictEqual(stages[stages.length - 1].to, total, id);
  }
});

test("every timed card has a title, and its words scroll with the page", () => {
  const cards = html.split(/<li(?: id="[a-z-]+")? data-from=/).slice(1);
  assert.strictEqual(cards.length, 13);
  for (const card of cards) assert.ok(/class="stage-title"/.test(card.slice(0, 300)), card.slice(0, 80));
  const css = fs.readFileSync(path.join(root, "assets", "css", "guide.css"), "utf8");
  assert.ok(!/clock-stages[^{}]*\{[^}]*position:\s*sticky/.test(css), "words being read must not be pinned");
});

test("the speaking tips sit with their timers, in the order of speaking", () => {
  const section = html.slice(html.indexOf('class="discussion-clocks"'), html.indexOf("</section>", html.indexOf('class="discussion-clocks"')));
  const order = ['id="open"', "Good morning (afternoon) everyone.", "Watch the grammar", 'id="timing"', 'id="respond"', "Disagreeing", 'id="own"', "five or six sentences", 'id="invite"', "Move to the next question", 'id="one-minute"', "A frame:", "memorised opening"];
  order.reduce((last, text) => {
    const at = section.indexOf(text);
    assert.ok(at > last, text + " is missing or out of order");
    return at;
  }, -1);
  assert.ok(!section.includes("<details"), "the tips should be open beside the timer");
});

test("the time follows how far down its stage the reading line is", () => {
  const stages = [{ top: 100, height: 100, from: 0, to: 120 }, { top: 210, height: 300, from: 120, to: 480 }];
  assert.deepStrictEqual(clocks.read(stages, 0), { time: 0, index: 0 });
  assert.deepStrictEqual(clocks.read(stages, 150), { time: 60, index: 0 });
  assert.deepStrictEqual(clocks.read(stages, 205), { time: 120, index: 0 });
  assert.deepStrictEqual(clocks.read(stages, 360), { time: 300, index: 1 });
  assert.deepStrictEqual(clocks.read(stages, 9999), { time: 480, index: 1 });
});

test("times are written as minutes and seconds", () => {
  assert.strictEqual(clocks.format(0), "0:00");
  assert.strictEqual(clocks.format(59.9), "0:59");
  assert.strictEqual(clocks.format(600), "10:00");
});
