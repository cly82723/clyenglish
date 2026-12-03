"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const html = read("index.html");
const directory = html.slice(html.indexOf('<nav class="directory"'), html.indexOf("</nav>", html.indexOf('<nav class="directory"')));

test("the home directory has a Junior row and a Senior row holding every feature, with no track headings", () => {
  const forms = [...directory.matchAll(/class="form-mark">([A-Za-z.0-9]+)</g)].map((m) => m[1]);
  assert.deepStrictEqual(forms, ["Junior", "Senior"]);
  assert.ok(!/<h3|class="tracks"/.test(directory), "track headings or columns are still there");
  for (const h of ["s3-grammar.html", "vocab.html", "s3-challenge.html", "paper-2.html", "paper-3.html", "paper-4.html", "grammar.html", "challenge.html"]) assert.ok(directory.includes('href="' + h + '"'), h + " is not on the home directory");
});

test("every directory link names its level in its label, for screen readers", () => {
  for (const row of directory.match(/<li>.*?<[/]li>/g)) {
    const level = row.match(/class="form-mark">([A-Za-z]+)</)[1];
    for (const link of row.match(/<a [^>]*>.*?<[/]a>/g)) {
      assert.ok(link.includes('aria-label="' + level + " secondary"), "no level in: " + link);
    }
  }
});

test("every directory card has its picture, and the picture is decoration only", () => {
  const cards = directory.match(/<a [^>]*>.*?<[/]a>/g);
  assert.strictEqual(cards.length, 8);
  for (const card of cards) {
    const picture = card.match(/<img src="(images\/cards\/[a-z0-9-]+\.webp)" alt="" width="\d+" height="\d+">/);
    assert.ok(picture, "no picture in: " + card);
    assert.ok(fs.existsSync(path.join(root, picture[1])), picture[1]);
  }
});

test("Paper 1 is shown as coming soon, as a card that is not a link", () => {
  const soon = directory.match(/<div class="soon-card">.*?<[/]div>/)[0];
  assert.ok(soon.includes("<b>Paper 1</b>") && soon.includes("Coming soon") && !soon.includes("<a "), soon);
  assert.ok(fs.existsSync(path.join(root, soon.match(/src="([^"]+)"/)[1])));
});

test("Home runs Continue and the weekly challenge under the title, then the tip, badges and cards", () => {
  const order = ['class="scene-sub"', 'class="resume"', 'data-week', 'data-skill-button', 'class="tip-day"', 'id="stickers"', 'id="directory"'].map((s) => html.indexOf(s));
  assert.ok(order.every((at) => at > 0), "a part of the home page is missing: " + order);
  assert.deepStrictEqual(order, [...order].sort((a, b) => a - b));
  assert.ok(!html.includes("league-call") && !html.includes('class="levelup"') && !html.includes("data-drill"));
  const p2 = read("paper-2.html");
  assert.ok(p2.indexOf('class="levelup"') < p2.indexOf("pic-cards"), "the sentence ladder sits above the Paper 2 cards");
});

test("students are told plainly that the teacher can see them leave the page", () => {
  const source = read("assets/js/challenge.js");
  assert.ok(!source.includes("is recorded"), "the old wording is still there");
  assert.ok(source.includes("Your teacher can see if you leave for more than 3 seconds."));
  assert.ok(/MIN_AWAY_MS:\s*3000/.test(read("apps-script/Code.gs")), "the warning says 3 seconds, so the server must agree");
});

test("the start screen keeps the how-to in place: Start replaces itself, nothing above it collapses", () => {
  const source = read("assets/js/challenge.js");
  const ready = source.slice(source.indexOf("function ready(me)"), source.indexOf("function boards("));
  assert.ok(ready.indexOf("clear(spot)") !== -1);
  assert.ok(/h\("div", null, spot, howTo\(\)\)/.test(ready), "the how-to must sit outside the spot that Start clears, and below it");
});

test("a late board or league answer can't replace the tab the student has moved to", () => {
  const source = read("assets/js/challenge.js");
  const boards = source.slice(source.indexOf("function boards("), source.indexOf("function table("));
  assert.ok(/current = name/.test(boards), "pick must remember the chosen tab");
  assert.strictEqual((boards.match(/current !== name\) return/g) || []).length, 2, "both the answer and the error must check it");
  assert.ok(boards.indexOf("err.signIn") < boards.lastIndexOf("current !== name"), "a lost sign-in must still go to the sign-in screen");
});

test("proofreading papers keep their hand-in confirm exactly as it was", () => {
  const source = read("assets/js/challenge.js");
  const confirm = source.slice(source.indexOf("function confirmHandIn(spot)"), source.indexOf("function handIn(timeUp)"));
  assert.ok(/ch\.format === "cloze"/.test(confirm), "the safer focus and Esc are for cloze weeks only");
  assert.ok(confirm.includes('".btn"'), "other formats still focus Hand in");
});
