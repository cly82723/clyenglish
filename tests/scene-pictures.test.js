// Every passage picture is a file that exists, with a plain description, and no passage shares a picture.
// Run with: node --test tests/
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const window = {};
vm.runInNewContext(["grammar-tense-cloze", "grammar-verb-cloze", "grammar-proofreading", "s3-practice-data"]
  .map((f) => fs.readFileSync(path.join(root, "assets/js/data", f + ".js"), "utf8")).join("\n"), { window });
const passages = [].concat(window.CLY_TENSE_CLOZE, window.CLY_VERB_CLOZE, window.CLY_PROOFREADING, window.CLY_S3_PRACTICE);

test("each cloze, proofreading and S.3 practice passage has its own picture, with a description", () => {
  assert.strictEqual(passages.length, 17);
  const seen = new Set();
  passages.forEach((p) => {
    assert.ok(p.scene && fs.existsSync(path.join(root, p.scene)), p.title + ": picture file is missing");
    assert.ok(p.sceneAlt && p.sceneAlt.length > 25 && !/\b(image|picture|photo) of\b/i.test(p.sceneAlt), p.title + ": describe what it shows");
    assert.ok(!seen.has(p.scene), p.title + ": picture used twice");
    seen.add(p.scene);
  });
});

test("each S.3 consolidation text has a picture, and a text used twice keeps the same one", () => {
  const w = {};
  vm.runInNewContext(fs.readFileSync(path.join(root, "assets/js/data/s3-consolidation-data.js"), "utf8"), { window: w });
  const sets = Object.values(w.CLY_S3_CONSOLIDATION).flatMap((v) => (Array.isArray(v) ? v : [v]));
  const byTitle = new Map();
  sets.forEach((s) => {
    assert.ok(s.scene && fs.existsSync(path.join(root, s.scene)), s.title + ": picture file is missing");
    assert.ok(s.sceneAlt && s.sceneAlt.length > 25, s.title + ": describe what it shows");
    if (byTitle.has(s.title)) assert.strictEqual(byTitle.get(s.title), s.scene, s.title + ": same text, same picture");
    byTitle.set(s.title, s.scene);
  });
  assert.strictEqual(new Set(byTitle.values()).size, byTitle.size, "different texts never share a picture");
});
