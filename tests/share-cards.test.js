// Every top-level page carries share tags (so a shared link shows a card), and the card file it names exists.
// Run with: node --test tests/
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const BASE = "https://cly82723.github.io/clyenglish/";
const pages = fs.readdirSync(root).filter((f) => f.endsWith(".html"))
  .concat(fs.readdirSync(path.join(root, "past-questions")).filter((f) => f.endsWith(".html")).map((f) => "past-questions/" + f));

test("each page has share tags that match its title and name a card file that exists", () => {
  assert.ok(pages.length >= 98, "pages found");
  pages.forEach((f) => {
    const s = fs.readFileSync(path.join(root, f), "utf8");
    const get = (re) => (s.match(re) || [])[1];
    const title = get(/<title>([^<]*)<\/title>/);
    assert.strictEqual(get(/property="og:title" content="([^"]*)"/), title, f + ": og:title");
    assert.strictEqual(get(/name="twitter:card" content="([^"]*)"/), "summary_large_image", f + ": twitter:card");
    const img = get(/property="og:image" content="([^"]*)"/);
    assert.ok(img && img.startsWith(BASE + "images/share/"), f + ": og:image");
    assert.ok(fs.existsSync(path.join(root, img.slice(BASE.length))), f + ": " + img + " does not exist");
    assert.strictEqual((s.match(/property="og:image"/g) || []).length, 1, f + ": one og:image");
    assert.ok((get(/property="og:url" content="([^"]*)"/) || "").startsWith(BASE), f + ": og:url");
  });
});
