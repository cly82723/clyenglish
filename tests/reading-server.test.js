// The weekly reading requests (apps-script/Reading.gs) against a fake sheet and Drive.
// Run with: node --test tests/
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { server } = require("./fake-apps-script");

function sample() {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../assets/js/data/reading-sample.js"), "utf8"), ctx);
  const set = Object.assign({}, ctx.window.CLY_READING_SAMPLE);
  delete set.article;
  return set;
}
const SET = sample();
const PERFECT = { 0: "F", 1: "T", 2: "NG", 3: "1", 4: "furious", 5: [2, 1, 3, 0], "6.0": "louder", "6.1": "alone", "6.2": "worried", "6.3": "awake", "6.4": "survey" };
const FOLDER = "https://drive.google.com/drive/folders/1AbCdEfGhIjKlMnOpQrStUvWxYz";

function reading() {
  const s = server();
  s.enrol("amy@kings.edu.hk", "3A", 1);
  s.enrol("ben@kings.edu.hk", "3B", 2);
  s.drive["1AbCdEfGhIjKlMnOpQrStUvWxYz"] = [
    { name: "10.png", type: "image/png", bytes: [3] }, { name: "2.png", type: "image/png", bytes: [2] },
    { name: "1.png", type: "image/png", bytes: [1] }, { name: "notes.txt", type: "text/plain", bytes: [9] }];
  s.set("Reading sets", { Week: "2026-11-09", Status: "approved", Topic: "School life", Title: SET.title, Images: FOLDER, Data: JSON.stringify(SET) });
  s.set("Reading sets", { Week: "2026-11-16", Status: "approved", Topic: "Tech", Title: "Next week", Data: JSON.stringify(Object.assign({}, SET, { title: "Next week", topic: "Tech" })) });
  s.set("Reading sets", { Status: "backup", Title: "Backup", Data: JSON.stringify(Object.assign({}, SET, { title: "Backup", topic: "Sport" })) });
  return s;
}

test("the library shows only articles that are out, and the set comes without answers", () => {
  const s = reading();
  s.at("2026-11-10T10:00:00+08:00");
  const me = s.call("amy@kings.edu.hk", "readingMe").data;
  assert.strictEqual(me.library.thisWeek.title, SET.title);
  assert.deepStrictEqual(me.library.topics.map(t => t.topic), ["School life"]);
  assert.match(s.call("amy@kings.edu.hk", "readingOpen", { week: "2026-11-16" }).error, /isn't out yet/);
  const open = s.call("amy@kings.edu.hk", "readingOpen", { week: "2026-11-09" }).data;
  assert.strictEqual(open.images, 3);
  assert.strictEqual(open.done, false);
  assert.ok(!JSON.stringify(open).includes("furious"));
});

test("screenshots come one at a time in number order, and only to signed-in students", () => {
  const s = reading();
  s.at("2026-11-10T10:00:00+08:00");
  const first = s.call("amy@kings.edu.hk", "readingImage", { week: "2026-11-09", n: 0 }).data;
  assert.strictEqual(first.data, "data:image/png;base64," + Buffer.from([1]).toString("base64"));
  assert.strictEqual(s.call("amy@kings.edu.hk", "readingImage", { week: "2026-11-09", n: 2 }).data.data, "data:image/png;base64," + Buffer.from([3]).toString("base64"));
  assert.match(s.call("amy@kings.edu.hk", "readingImage", { week: "2026-11-09", n: 3 }).error, /isn't there/);
  assert.strictEqual(s.post({ action: "readingImage", week: "2026-11-09", n: 0 }).signIn, true);
});

test("the first try earns points and starts the streak; a retry earns nothing", () => {
  const s = reading();
  s.at("2026-11-10T10:00:00+08:00");
  const first = s.call("amy@kings.edu.hk", "readingSubmit", { week: "2026-11-09", answers: Object.assign({}, PERFECT, { 0: "T" }) }).data;
  assert.strictEqual(first.score, 10);
  assert.strictEqual(first.earned, 19); // 10 + round(10 * 10/11)
  assert.strictEqual(first.firstEver, true);
  assert.strictEqual(first.streak.current, 1);
  assert.strictEqual(first.key["0"], "False");
  const again = s.call("amy@kings.edu.hk", "readingSubmit", { week: "2026-11-09", answers: PERFECT }).data;
  assert.strictEqual(again.earned, 0);
  assert.strictEqual(again.retry, true);
  assert.strictEqual(again.points, 19);
  const open = s.call("amy@kings.edu.hk", "readingOpen", { week: "2026-11-09" }).data;
  assert.strictEqual(open.firstTry, 10);
  assert.strictEqual(open.score, 11);
  assert.strictEqual(open.tries, 2);
});

test("a past article earns 5 and doesn't count for the streak", () => {
  const s = reading();
  s.at("2026-11-17T10:00:00+08:00");
  const past = s.call("ben@kings.edu.hk", "readingSubmit", { week: "2026-11-09", answers: PERFECT }).data;
  assert.strictEqual(past.earned, 5);
  assert.strictEqual(past.streak.current, 0);
});

test("with nothing approved, a backup goes live and stays; with no backup, it is a rest week", () => {
  const s = reading();
  s.at("2026-11-24T10:00:00+08:00");
  assert.strictEqual(s.call("amy@kings.edu.hk", "readingMe").data.library.thisWeek.title, "Backup");
  s.at("2026-12-01T10:00:00+08:00");
  const me = s.call("amy@kings.edu.hk", "readingMe").data;
  assert.strictEqual(me.library.thisWeek, null);
  assert.deepStrictEqual(me.library.topics.map(t => t.topic), ["School life", "Sport", "Tech"]);
});

test("the teacher's Reading view lists every student, and who has never started", () => {
  const s = reading();
  s.at("2026-11-10T10:00:00+08:00");
  s.call("amy@kings.edu.hk", "readingSubmit", { week: "2026-11-09", answers: PERFECT });
  s.ctx.showReading();
  const rows = s.sheets["Reading view"].rows;
  assert.match(rows[0][1], /Phones at Lunch/);
  assert.deepStrictEqual(rows[2].slice(0, 6), ["3A", 1, "11 / 11", 1, 1, 20]);
  assert.strictEqual(rows[3][6], "Never started");
});

test("a paper with fewer than half the questions answered can't be checked, so it earns no points and shows no answers", () => {
  const s = reading();
  s.at("2026-11-10T10:00:00+08:00");
  const r = s.call("amy@kings.edu.hk", "readingSubmit", { week: "2026-11-09", answers: { 0: "F", 1: "T" } });
  assert.match(r.error, /at least half/);
  assert.strictEqual(s.call("amy@kings.edu.hk", "readingMe").data.read, 0);
});

test("an approved row with broken Data is skipped instead of breaking the page", () => {
  const s = reading();
  s.set("Reading sets", { Week: "2026-11-02", Status: "approved", Title: "Broken", Data: "{not json" });
  s.at("2026-11-10T10:00:00+08:00");
  const me = s.call("amy@kings.edu.hk", "readingMe");
  assert.ok(me.ok, me.error);
  assert.strictEqual(me.data.library.thisWeek.title, SET.title);
});
