// The local preview's league-bank helpers: test mode can play a set from the private bank, on this computer only.
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { listSets, readSet } = require("../tools/serve.js");

function bank() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bank-"));
  const put = (rel, sets) => {
    fs.mkdirSync(path.join(dir, rel), { recursive: true });
    fs.writeFileSync(path.join(dir, rel, "bank.json"), JSON.stringify(sets));
  };
  put("Weekly drafts/2026-11-30/S.4 harder", [{ week: "2026-11-30", format: "cloze", title: "The Roof", data: { textType: "Article", paragraphs: [["x ", 1]], blanks: { 1: { verb: "go", answers: ["went"] } }, distractors: [] } }]);
  put("S.3 bank", [{ week: "", format: "proofreading", title: "Backup one", data: { lines: [["A line"]] } }, { week: "2026-11-02", format: "cloze", title: "Week one", data: { paragraphs: [], blanks: {} } }]);
  fs.writeFileSync(path.join(dir, "READ ME.txt"), "not a bank");
  return dir;
}

test("lists every set in every bank.json, with its folder, place, week, format and title", () => {
  const dir = bank();
  const sets = listSets(dir);
  assert.deepStrictEqual(sets.map(s => [s.path, s.n, s.week, s.format, s.title]), [
    ["S.3 bank", 0, "", "proofreading", "Backup one"],
    ["S.3 bank", 1, "2026-11-02", "cloze", "Week one"],
    ["Weekly drafts/2026-11-30/S.4 harder", 0, "2026-11-30", "cloze", "The Roof"]
  ]);
  fs.rmSync(dir, { recursive: true });
});

test("a missing bank lists nothing instead of failing", () => {
  assert.deepStrictEqual(listSets(path.join(os.tmpdir(), "no-such-bank-" + Date.now())), []);
});

test("reads one set as a paper: its format and title with its data", () => {
  const dir = bank();
  const set = readSet(dir, "Weekly drafts/2026-11-30/S.4 harder", 0);
  assert.strictEqual(set.format, "cloze");
  assert.strictEqual(set.title, "The Roof");
  assert.deepStrictEqual(set.blanks[1].answers, ["went"]);
  assert.strictEqual(readSet(dir, "S.3 bank", 1).title, "Week one");
  fs.rmSync(dir, { recursive: true });
});

test("refuses folders outside the bank and sets that don't exist", () => {
  const dir = bank();
  assert.strictEqual(readSet(dir, "../", 0), null);
  assert.strictEqual(readSet(dir, "S.3 bank/../../etc", 0), null);
  assert.strictEqual(readSet(dir, "S.3 bank", 5), null);
  assert.strictEqual(readSet(dir, "Nowhere", 0), null);
  fs.rmSync(dir, { recursive: true });
});
