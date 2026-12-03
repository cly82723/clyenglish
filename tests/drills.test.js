"use strict";
// Daily practice: today's writing drill on Home, the Part B2 point sort on Skill 2, and the timer and three-points
// drill on the past-question pages.
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8").replace(/\r\n/g, "\n");
const load = (f, name) => { const win = {}; vm.runInNewContext(read(f), { window: win }); return win[name]; };
const drills = load("assets/js/data/drills.js", "CLY_DRILLS");
const sets = load("assets/js/data/b2-sort.js", "CLY_B2_SORT");
const pastPages = fs.readdirSync(path.join(root, "past-questions")).filter((f) => /^\d{4}-part-[ab]\.html$/.test(f));

test("every writing drill has a known kind, a task, two model answers with a reason, and a self-check", () => {
  assert.ok(drills.drills.length >= 15, "fewer than 15 drills");
  const ids = new Set();
  for (const d of drills.drills) {
    assert.ok(drills.kinds[d.kind], d.id + ": unknown kind " + d.kind);
    assert.ok(!ids.has(d.id), "two drills share the id " + d.id);
    ids.add(d.id);
    assert.ok(d.title && d.task, d.id + ": no title or task");
    assert.ok(d.models.length >= 2, d.id + ": fewer than two models");
    for (const m of d.models) assert.ok(m.label && m.text && m.why, d.id + ": a model lacks a label, text or reason");
    assert.ok(d.checks.length >= 3, d.id + ": fewer than three self-checks");
  }
  for (const kind of Object.keys(drills.kinds)) assert.ok(drills.drills.some((d) => d.kind === kind), "no drill of kind " + kind);
});

test("a drill's past question points at a real question on a real page", () => {
  for (const d of drills.drills.filter((x) => x.source)) {
    const [file, anchor] = d.source.href.split("#");
    assert.ok(fs.existsSync(path.join(root, file)), d.id + ": " + file + " does not exist");
    assert.ok(read(file).includes('id="' + anchor + '"'), d.id + ": " + file + " has no #" + anchor);
  }
});

test("the feedback address is empty or a real email address", () => {
  assert.ok(drills.feedbackEmail === "" || /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(drills.feedbackEmail), "not an email address: " + drills.feedbackEmail);
});

test("Paper 2 shows the drill, and the models open whether or not the student writes", () => {
  const home = read("paper-2.html"), js = read("assets/js/drills.js");
  assert.ok(/<section class="wd"[^>]*data-drill/.test(home), "Paper 2 has no drill section");
  assert.ok(home.indexOf("assets/js/data/drills.js") < home.indexOf("assets/js/drills.js"), "the drill data must load before drills.js");
  assert.ok(home.includes("assets/css/drills.css"), "Paper 2 does not load drills.css");
  assert.ok(js.includes("See the model answers"), "no button for the model answers");
  assert.ok(!/models[^\n]*disabled/.test(js), "the model answers must never be locked");
});

test("sending a drill asks for name, class and class number, and says Mr Yau will give feedback", () => {
  const js = read("assets/js/drills.js");
  for (const label of ["\"Name\"", "\"Class\"", "\"Class number\""]) assert.ok(js.includes(label), "no " + label + " field");
  assert.ok(/he will give you feedback/.test(js), "the drill does not say Mr Yau will give feedback");
  assert.ok(js.includes("your class number"), "a missing class number is not reported");
});

test("every point-sort set is a fair test: 8 to 10 items, at least 4 points and 3 distractors, each with a reason", () => {
  assert.ok(sets.length >= 4);
  for (const s of sets) {
    assert.ok(s.items.length >= 8 && s.items.length <= 10, s.id + ": " + s.items.length + " items");
    const points = s.items.filter((i) => i.point).length;
    assert.ok(points >= 4, s.id + ": only " + points + " points");
    assert.ok(s.items.length - points >= 3, s.id + ": fewer than 3 distractors");
    for (const i of s.items) assert.ok(i.source && i.text && i.why && typeof i.point === "boolean", s.id + ": an item is incomplete");
    assert.ok(s.situation && s.task, s.id + ": no situation or task line");
  }
  assert.ok(read("assets/js/b2-sort.js").includes("not an HKEAA paper"), "the sets must say they are not HKEAA papers");
});

test("Skill 2 carries the point sort after its own practice", () => {
  const page = read("paper-3-b2-data-file.html");
  assert.ok(/class="b2s"[^>]*data-b2-sort/.test(page), "Skill 2 has no point-sort section");
  assert.ok(page.indexOf("assets/js/data/b2-sort.js") < page.indexOf("assets/js/b2-sort.js"), "the set data must load first");
  assert.ok(page.includes("assets/css/drills.css"));
});

test("every past-question page has the timer, and its timing matches Final reminders", () => {
  assert.strictEqual(pastPages.length, 28);
  for (const p of pastPages) {
    const html = read("past-questions/" + p);
    assert.ok(html.includes("../assets/js/practice-past.js"), p + " does not load practice-past.js");
    assert.ok(html.includes("../assets/css/drills.css"), p + " does not load drills.css");
  }
  const js = read("assets/js/practice-past.js"), final = read("final.html");
  const minutes = (part) => [...js.split(part === "b" ? "? [" : ": [")[1].split("]")[0].matchAll(/min: (\d+)/g)].map((m) => Number(m[1]));
  assert.deepStrictEqual(minutes("b"), [10, 60, 10], "Part B phases");
  assert.deepStrictEqual(minutes("a"), [5, 30, 5], "Part A phases");
  for (const t of ["0:00–0:05", "0:05–0:35", "0:35–0:40", "0:40–0:50", "0:50–1:50", "1:50–2:00"]) assert.ok(final.includes(t), "final.html no longer has " + t);
});
