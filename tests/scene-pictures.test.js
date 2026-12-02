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
