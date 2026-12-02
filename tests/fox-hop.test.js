// The fox on a finished set hops once, only after the student's own action, and never under reduced motion.
// Run with: node --test tests/
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");

const read = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const site = read("assets/css/site.css");

test("the hop animates only inside the motion-allowed block, never in a timed paper, and moves only the picture", () => {
  const before = site.split("@keyframes fox-hop")[0];
  assert.ok(/@media \(prefers-reduced-motion: no-preference\) \{\s*$/.test(before), "keyframes sit inside the no-preference block");
  const block = site.slice(site.indexOf("@keyframes fox-hop"), site.indexOf("/* a picture above a passage"));
  assert.ok(/body:not\(\.playing\) \.scoreboard\.done\.hop \{ animation: fox-hop/.test(block));
  assert.ok(!/transform|translate|rotate|scale/.test(block), "the words never move");
});

test("each exercise that can finish a set asks for the hop from the student's own action", () => {
  const calls = (f) => (read(f).match(/CLY\.hop\(/g) || []).length;
  assert.strictEqual(calls("assets/js/grammar.js"), 4, "quiz, cloze, proofreading, conditionals");
  assert.strictEqual(calls("assets/js/s3-grammar.js"), 1, "rewrites");
  assert.strictEqual(calls("assets/js/vocab.js"), 1, "vocab passage");
  assert.ok(/function hop\(box\)/.test(read("assets/js/practice-core.js")));
});
