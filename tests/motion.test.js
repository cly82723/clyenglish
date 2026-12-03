"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const css = (file) => fs.readFileSync(path.join(root, "assets", "css", file), "utf8");
const motion = css("motion.css"), challenge = css("challenge.css"), site = css("site.css"), story = css("story.css");

test("springs are defined once, with a fallback for browsers without linear()", () => {
  assert.ok(/--spring: cubic-bezier\(/.test(motion), "no --spring fallback");
  assert.ok(/--spring-bounce: cubic-bezier\(/.test(motion), "no --spring-bounce fallback");
  const real = motion.match(/--spring: (linear\([^)]*\));/);
  assert.ok(real, "no linear() spring");
  const points = real[1].replace(/^linear\(|\)$/g, "").split(",").map(Number);
  assert.strictEqual(points[0], 0);
  assert.strictEqual(points[points.length - 1], 1);
  assert.ok(Math.max(...points) <= 1.001, "the default spring overshoots: it must be critically damped");
  const bounce = motion.match(/--spring-bounce: (linear\([^)]*\));/)[1].replace(/^linear\(|\)$/g, "").split(",").map(Number);
  assert.ok(Math.max(...bounce) > 1 && Math.max(...bounce) < 1.05, "the bounce spring should overshoot a little, and only a little");
  assert.strictEqual(bounce[bounce.length - 1], 1);
});

test("nothing tilts or flips further than a hand would: 3D angles stay subtle", () => {
  // the two exceptions are the book's own page turn (a view transition) and the countdown's split-flap tile
  const allowed = /leaf-away|leaf-back|flip-tick|perspective\(2000px\)/;
  for (const [name, text] of [["motion.css", motion], ["challenge.css", challenge]]) {
    text.split("\n").forEach((line, i) => {
      if (allowed.test(line)) return;
      for (const m of line.matchAll(/rotate[XY]\((-?\d+(?:\.\d+)?)deg\)/g)) {
        assert.ok(Math.abs(Number(m[1])) <= 64, name + ":" + (i + 1) + " rotates " + m[1] + "deg");
      }
      for (const m of line.matchAll(/\* (-?\d+(?:\.\d+)?)deg/g)) {
        assert.ok(Math.abs(Number(m[1])) <= 9, name + ":" + (i + 1) + " tilts " + m[1] + "deg for a pointer");
      }
    });
  }
});

test("everything translucent has a solid fallback for reduced transparency and more contrast", () => {
  assert.ok(/prefers-reduced-transparency: reduce/.test(motion));
  assert.ok(/prefers-contrast: more/.test(motion));
  assert.ok(/backdrop-filter/.test(story) && /\.cover-home/.test(motion.split("prefers-reduced-transparency")[1]), "the sticky bar has no reduced-transparency fallback");
});

test("a press goes in at once and lets go on a spring", () => {
  assert.ok(/transform 0\.45s var\(--spring\)/.test(site), "controls do not release on a spring");
  assert.ok(/transition-duration: 70ms/.test(site), "controls do not press in at once");
});

test("a phone short of memory or CPU, or on Data Saver, gets the lite pages; a laptop or a good phone does not", () => {
  const vm = require("node:vm");
  const src = fs.readFileSync(path.join(root, "assets", "js", "site.js"), "utf8");
  const body = src.slice(src.indexOf("// lite:start"), src.indexOf("// lite:end"));
  const lowEnd = vm.runInNewContext("(function(){" + body + "; return lowEnd; })()");
  const phone = (extra) => Object.assign({ deviceMemory: 4, hardwareConcurrency: 8 }, extra);
  assert.strictEqual(lowEnd(phone({ connection: { saveData: true } }), true), true, "Data Saver");
  assert.strictEqual(lowEnd(phone({ deviceMemory: 1 }), true), true, "1 GB");
  assert.strictEqual(lowEnd(phone({ deviceMemory: 2 }), true), true, "2 GB");
  assert.strictEqual(lowEnd(phone({ hardwareConcurrency: 4 }), true), true, "a four-core touch phone");
  assert.strictEqual(lowEnd(phone({}), true), false, "a 4 GB eight-core phone");
  assert.strictEqual(lowEnd(phone({ hardwareConcurrency: 4 }), false), false, "a four-core laptop with a mouse");
  assert.strictEqual(lowEnd({}, true), false, "a browser that says nothing about itself");
});

test("lite replaces the page turn in both directions with a cross-fade, with no 3D and no filter", () => {
  const lite = motion.slice(motion.indexOf("Low-end Android"));
  for (const sel of ['html[data-lite]::view-transition-old(sheet)', 'html[data-lite]::view-transition-new(sheet)',
    'html[data-lite][data-turn="back"]::view-transition-old(sheet)', 'html[data-lite][data-turn="back"]::view-transition-new(sheet)']) {
    assert.ok(lite.includes(sel), "lite does not cover " + sel);
  }
  const rules = lite.replace(/\/\*[\s\S]*?\*\//g, "");   // the comments may say what is off
  assert.ok(!/perspective|rotate[XY]|brightness/.test(rules), "the lite block still has 3D or a filter");
  assert.ok(/backdrop-filter: none/.test(lite) && /will-change: auto/.test(lite), "lite still blurs or keeps layers");
});

const storyJs = fs.readFileSync(path.join(root, "assets", "js", "story.js"), "utf8");
// the rules inside "@media (prefers-reduced-motion: no-preference)" blocks of a stylesheet, joined
const withMotion = (text) => text.split("@media (prefers-reduced-motion: no-preference)").slice(1).join("\n");

test("a new word fades up on the notebook page, only with motion and never in lite mode", () => {
  const rule = withMotion(story).match(/html:not\(\[data-lite\]\) \.book\.new-word \.book-page > \* \{ animation: word-in ([\d.]+)s/);
  assert.ok(rule, "no word-in fade for .book-page.new-word, gated on motion and not lite");
  assert.ok(Number(rule[1]) <= 0.25, "the word fade is longer than about 0.2s");
  assert.ok(!/\.new-word[^{]*\{[^}]*word-in/.test(story.split("@media (prefers-reduced-motion: no-preference)")[0]), "the fade plays outside the motion block");
  // the first tap only opens the notebook: the fade waits for the word to change, and a repeat tap restarts it
  assert.ok(/if \(open\) \{[^}]*step \+= 1;[^}]*classList\.add\("new-word"\)/.test(storyJs), "the fade is not tied to the word changing");
  assert.ok(/classList\.remove\("new-word"\);[\s\S]{0,80}offsetWidth[\s\S]{0,200}classList\.add\("new-word"\)/.test(storyJs), "a repeat tap does not restart the fade");
});

test("the home notebook moves only when it is tapped", () => {
  assert.ok(!/addEventListener\("(scroll|pointermove)"|requestAnimationFrame/.test(storyJs), "the page is animating on its own");
  const home = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.ok(!/floater|data-bag|scroll-hint|data-word-card/.test(home), "a part of the old scroll story is still on the page");
});

test("the cover darkens with its open angle, by at most 15%, only with motion and never in lite mode", () => {
  const rule = withMotion(story).match(/html:not\(\[data-lite\]\) \.book-outside::after \{[^}]*opacity: clamp\(0, calc\(var\(--open, 0\) \/ -158 \* ([\d.]+)\), ([\d.]+)\)/);
  assert.ok(rule, "no cover shade tied to --open, gated on motion and not lite");
  assert.ok(Number(rule[1]) <= 0.15 && Number(rule[2]) <= 0.15, "the cover darkens by more than 15%");
  assert.ok(!/\.book-outside::after/.test(story.split("@media (prefers-reduced-motion: no-preference)")[0]), "the shade is drawn outside the motion block");
});
