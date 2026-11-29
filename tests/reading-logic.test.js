// The weekly reading rules (apps-script/ReadingLogic.gs): marking, points, the streak and the library.
// Run with: node --test tests/
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

// ReadingLogic.gs uses weekId from Logic.gs, so both run in one context, as in Apps Script.
function load() {
  const ctx = { window: {}, console };
  vm.createContext(ctx);
  ["apps-script/Logic.gs", "apps-script/ReadingLogic.gs", "assets/js/data/reading-sample.js"].forEach(f =>
    vm.runInContext(fs.readFileSync(path.join(__dirname, "..", f), "utf8").replace(/if \(typeof module[\s\S]*$/, ""), ctx, { filename: f }));
  return ctx;
}
const R = load();
const SET = R.window.CLY_READING_SAMPLE;
const PERFECT = { 0: "F", 1: "T", 2: "NG", 3: "1", 4: "Furious", 5: [2, 1, 3, 0], "6.0": "louder", "6.1": "alone", "6.2": "worried", "6.3": "awake", "6.4": "survey" };
const plain = v => JSON.parse(JSON.stringify(v));

test("every mark has an id: one per item, one per summary blank", () => {
  const ids = R.readingMarks(SET).map(m => m.id);
  assert.deepStrictEqual(plain(ids), ["0", "1", "2", "3", "4", "5", "6.0", "6.1", "6.2", "6.3", "6.4"]);
});

test("a perfect paper scores full marks, and capitals and full stops don't matter", () => {
  const r = R.markReading(SET, PERFECT);
  assert.strictEqual(r.score, 11);
  assert.strictEqual(r.outOf, 11);
});

test("a summary blank may be typed with or without its given first letter", () => {
  assert.strictEqual(R.markReading(SET, { "6.0": "ouder" }).right["6.0"], true);
  assert.strictEqual(R.markReading(SET, { "6.0": "Louder." }).right["6.0"], true);
  assert.strictEqual(R.markReading(SET, { "6.0": "loud" }).right["6.0"], false);
});

test("blank, wrong or malformed answers score nothing", () => {
  const r = R.markReading(SET, { 0: "", 1: "F", 3: "9", 5: [1, 2, 3, 0], "6.0": null });
  assert.strictEqual(r.score, 0);
  assert.strictEqual(R.markReading(SET, { 5: "2,1,3,0" }).right["5"], false);
});

test("the public set has no answers in it", () => {
  const pub = JSON.stringify(R.publicReading(SET));
  ["\"answer\"", "\"answers\"", "furious\"]", "louder\"]"].forEach(s => assert.ok(!pub.includes(s), s));
  assert.strictEqual(R.publicReading(SET).outOf, 11);
  assert.strictEqual(R.publicReading(SET).items[6].parts[1].first, "l");
});

test("the key gives every right answer as text", () => {
  const key = R.readingKey(SET);
  assert.strictEqual(key["2"], "Not given");
  assert.strictEqual(key["3"], "B. Where the idea for the rule came from");
  assert.match(key["5"], /^Marcus Lee notices.*→ The union surveys students again$/);
  assert.strictEqual(key["6.4"], "survey");
});

test("answers are cleaned to the marks and shapes the set has", () => {
  const clean = R.cleanReadingAnswers(SET, { 0: "T", 5: ["2", "1", "3", "0"], 99: "x", "6.0": "a".repeat(200), 4: { evil: 1 } });
  assert.deepStrictEqual(Object.keys(clean).sort(), ["0", "4", "5", "6.0"]);
  assert.deepStrictEqual(plain(clean["5"]), [2, 1, 3, 0]);
  assert.strictEqual(clean["6.0"].length, 60);
});

test("points: 10 for finishing on time plus up to 10 for the score; a past article earns 5", () => {
  assert.strictEqual(R.readingPoints(11, 11, true), 20);
  assert.strictEqual(R.readingPoints(0, 11, true), 10);
  assert.strictEqual(R.readingPoints(6, 11, true), 15);
  assert.strictEqual(R.readingPoints(11, 11, false), 5);
});

test("a rest week neither adds to the streak nor breaks it", () => {
  // sets on 2 Nov, 9 Nov and 23 Nov; 16 Nov was a rest week
  const sets = ["2026-11-02", "2026-11-09", "2026-11-23"];
  assert.deepStrictEqual(plain(R.readingStreak(["2026-11-02", "2026-11-09"], sets, "2026-11-23", true)), { current: 3, best: 3 });
});

test("a missed week with a set ends the streak, but not until that week is over", () => {
  const sets = ["2026-11-02", "2026-11-09", "2026-11-16"];
  // 16 Nov's set isn't done yet, and it is still that week: the streak of 2 is alive
  assert.strictEqual(R.readingStreak(["2026-11-02", "2026-11-09"], sets, "2026-11-16", false).current, 2);
  // a week later, 16 Nov was missed
  const later = R.readingStreak(["2026-11-02", "2026-11-09"], sets.concat(["2026-11-23"]), "2026-11-23", false);
  assert.strictEqual(later.current, 0);
  assert.strictEqual(later.best, 2);
});

test("this week being a rest week keeps last week's streak", () => {
  assert.strictEqual(R.readingStreak(["2026-11-09"], ["2026-11-09"], "2026-11-16", false).current, 1);
});

test("the library groups live articles by topic, newest first, and hides future ones", () => {
  const sets = [
    { week: "2026-11-02", title: "A", topic: "Tech" }, { week: "2026-11-16", title: "C", topic: "Tech" },
    { week: "2026-11-09", title: "B", topic: "Sport" }, { week: "2026-11-23", title: "Future", topic: "Tech" }
  ];
  const lib = R.readingLibrary(sets, { "2026-11-02": { firstScore: 8, outOf: 11, points: 17 } }, "2026-11-16");
  assert.strictEqual(lib.thisWeek.title, "C");
  assert.deepStrictEqual(plain(lib.topics.map(t => t.topic)), ["Sport", "Tech"]);
  assert.deepStrictEqual(plain(lib.topics[1].sets.map(s => s.title)), ["C", "A"]);
  assert.strictEqual(lib.topics[1].sets[1].done, true);
  assert.strictEqual(lib.topics[1].sets[1].score, 8);
});
