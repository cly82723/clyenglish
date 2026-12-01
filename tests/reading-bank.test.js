// The weekly reading bank checker (tools/reading-bank.js) on the sample set.
// Run with: node --test tests/
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { checkEntry, tsv } = require("../tools/reading-bank");

function sample() {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../assets/js/data/reading-sample.js"), "utf8"), ctx);
  const set = JSON.parse(JSON.stringify(ctx.window.CLY_READING_SAMPLE));
  delete set.article;
  return set;
}
const entry = set => ({ week: "2026-12-07", status: "approved", images: "https://drive.google.com/drive/folders/abc", set });

test("the sample set passes: 3 T/F/NG, a 3-mark middle slot, a 5-blank summary", () => {
  assert.deepStrictEqual(checkEntry(entry(sample())), []);
});

test("open question types are refused", () => {
  const set = sample();
  set.items[3] = { type: "open", skill: "Inferencing", question: "Why?" };
  assert.match(checkEntry(entry(set)).join(), /unknown type open/);
});

test("a summary answer must start with its given letter, and blanks can't have many alternatives", () => {
  const set = sample();
  set.items[6].parts[1] = { first: "l", hint: "adj", answers: ["noisier"] };
  set.items[6].parts[3] = { first: "a", hint: "adj", answers: ["alone", "apart", "abandoned", "aloof"] };
  const problems = checkEntry(entry(set)).join("\n");
  assert.match(problems, /"noisier" doesn't start with l/);
  assert.match(problems, /blank 2 needs a first letter and 1 to 3 answers/);
});

test("the week must be a Monday, and the link must be the Young Post article", () => {
  const set = sample();
  set.link = "https://example.com/article";
  const problems = checkEntry(Object.assign(entry(set), { week: "2026-12-08" })).join("\n");
  assert.match(problems, /not a Monday/);
  assert.match(problems, /Young Post/);
});

test("the middle slot must be worth 3 marks", () => {
  const set = sample();
  set.items.splice(4, 1);
  assert.match(checkEntry(entry(set)).join(), /middle slot must be worth 3 marks/);
});

test("the paste rows have one line per set, with the set's JSON in the Data column", () => {
  const rows = tsv([entry(sample())]).trim().split("\n");
  assert.strictEqual(rows[0], "Week\tStatus\tTopic\tTitle\tImages\tData");
  const cells = rows[1].split("\t");
  assert.strictEqual(cells.length, 6);
  assert.strictEqual(JSON.parse(cells[5]).items.length, 7);
});
