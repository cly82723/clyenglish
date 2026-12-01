"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "paper-4.html"), "utf8");

test("Paper 4 loads nothing from YouTube until a clip is played", () => {
  assert.ok(!/<iframe/i.test(html), "an iframe is in the page source");
  assert.ok(!/ytimg|youtube(-nocookie)?\.com\/embed/i.test(html), "a YouTube address is requested on load");
  assert.ok(html.includes('src="assets/js/clip.js"'));
});

test("every clip has a video id or a playlist id, a title and a play button", () => {
  const clips = [...html.matchAll(/<figure class="clip"([^>]*)>([\s\S]*?)<\/figure>/g)];
  assert.strictEqual(clips.length, 3);
  for (const [, attrs, body] of clips) {
    assert.ok(/data-video="[A-Za-z0-9_-]{11}"|data-list="PL[A-Za-z0-9_-]+"/.test(attrs), "no id: " + attrs);
    assert.ok(/data-title="[^"]+"/.test(attrs), "no title: " + attrs);
    assert.ok(/class="clip-play"/.test(body));
  }
});

test("every time button has whole seconds, and its label matches", () => {
  const jumps = [...html.matchAll(/<button type="button" class="clip-jump" data-t="(\d+)">(\d+):(\d\d)<\/button>/g)];
  assert.ok(jumps.length >= 20, "too few time buttons: " + jumps.length);
  for (const [, sec, m, s] of jumps) {
    const shown = Number(m) * 60 + Number(s);
    // a label may round to the nearest 5 seconds of the moment it points at
    assert.ok(Math.abs(shown - Number(sec)) <= 5, `label ${m}:${s} does not match ${sec} s`);
  }
  assert.strictEqual((html.match(/class="clip-jump"/g) || []).length, jumps.length, "a time button is malformed");
});

test("the 'I agree with you' cliché is called out, and no row uses a first name for a candidate", () => {
  assert.ok(html.includes("is a cliché"));
  assert.ok(!/, Sam\?/.test(html), "a first name is used to invite a candidate");
});

test("rows are numbered 1 to 13 in order", () => {
  const marks = [...html.matchAll(/<span class="row-mark" aria-hidden="true">(\d+)<\/span>/g)].map((m) => Number(m[1]));
  assert.deepStrictEqual(marks, Array.from({ length: 13 }, (_, i) => i + 1));
});
