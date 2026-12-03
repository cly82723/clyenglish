"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");

test("Senior is one flat list of six doors, with no group headings, and one paper still to come", () => {
  const html = read("senior.html");
  assert.ok(!/class="rows-group"/.test(html), "Senior still has group headings");
  const links = [...html.matchAll(/<a class="row step-link" href="([^"]+)"/g)].map((m) => m[1]);
  assert.deepStrictEqual(links, ["paper-2.html", "paper-3.html", "paper-4.html", "grammar.html", "before-the-exam.html"]);
  assert.strictEqual((html.match(/step-soon/g) || []).length, 1);
});

test("Paper 2 and Before the exam are their own hubs, and their pages say so in the breadcrumb", () => {
  const hub = read("paper-2.html");
  const p2 = [...hub.matchAll(/<a class="pic-card" href="([^"]+)"[^>]*>.*?<[/]a>/g)];
  assert.deepStrictEqual(p2.map((m) => m[1]), ["part-a-read.html", "part-a-formats.html", "part-a-plan.html", "part-a-opening.html",
    "part-b-choose.html", "part-b-content.html", "part-b-organisation.html", "part-b-language.html", "part-b-finish.html",
    "toolkit.html", "text-types.html", "questions.html"], "every skill has its own card");
  for (const [card, href] of p2) {
    assert.ok(fs.existsSync(path.join(root, href)), href);
    assert.ok(fs.existsSync(path.join(root, card.match(/<img src="([^"]+)" alt=""/)[1])), "no picture: " + href);
  }
  // the cards must carry the same tick ids, under the same keys, as the Part A and Part B hubs they stand in for
  const ticks = (html) => [...html.matchAll(/data-step-link="([^"]+)"/g)].map((m) => m[1]);
  assert.deepStrictEqual(ticks(hub), [...ticks(read("part-a.html")), ...ticks(read("part-b.html"))]);
  assert.ok(hub.includes('data-done-key="cly:parta-done"') && hub.includes('data-done-key="cly:partb-done"'));
  assert.ok(hub.includes('href="part-a.html"') && hub.includes('href="part-b.html"'), "the hubs are still reachable");
  const exam = [...read("before-the-exam.html").matchAll(/<a class="row step-link" href="([^"]+)"/g)].map((m) => m[1]);
  assert.deepStrictEqual(exam, ["cutoffs.html", "final.html"]);
  for (const f of ["part-a.html", "part-b-choose.html", "toolkit-linking.html", "text-types-letter.html", "questions-part-b.html", "past-questions/2025-part-b.html"]) {
    assert.ok(/<li><a href="(\.\.\/)?paper-2\.html">Paper 2<\/a><\/li>/.test(read(f)), f + " has no Paper 2 crumb");
  }
  for (const f of ["cutoffs.html", "final.html"]) assert.ok(read(f).includes('<li><a href="before-the-exam.html">Before the exam</a></li>'), f);
});
