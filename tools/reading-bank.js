// Checks a weekly reading bank and writes the files the teacher needs. The bank holds answers, so it is never kept in this repo.
// Run: node tools/reading-bank.js <folder holding bank.json>
// bank.json is a list: [{ "week": "2026-12-07" or "", "status": "approved" | "backup", "images": "<Drive folder link>", "set": { ...a reading set } }]
// (the set's shape is at the top of apps-script/ReadingLogic.gs). Writes, next to bank.json:
// reading-sets.tsv (rows to paste into the "Reading sets" tab) and review.html (to read before approving).
const fs = require("fs");
const path = require("path");
const vm = require("vm");

// The shape agreed on 2026-11-29: 3 True/False/Not given first, a rotating slot of 3 marks, then a summary of 4 or 5 blanks.
const TFNG_FIRST = 3;
const ROTATING_MARKS = 3;
const ROTATING_TYPES = ["mc", "match", "order", "word"];
const SUMMARY_BLANKS = [4, 5];
const MAX_ALTERNATIVES = 3; // "not too many alternatives": more than this and the item is too open
const SOURCES = /^https:\/\/(www\.)?(youngpostclub\.com|scmp\.com)\//;

function rules() {
  const ctx = { console };
  vm.createContext(ctx);
  ["Logic.gs", "ReadingLogic.gs"].forEach(f => vm.runInContext(fs.readFileSync(path.join(__dirname, "../apps-script", f), "utf8").replace(/if \(typeof module[\s\S]*$/, ""), ctx));
  return ctx;
}
const R = rules();

// What a student who knows every answer would send, so the key is marked by the web app's own rules.
function keyAnswers(set) {
  const out = {};
  R.readingMarks(set).forEach(m => {
    const it = set.items[m.item];
    if (it.type === "tfng") out[m.id] = it.answer;
    else if (it.type === "mc") out[m.id] = String(it.answer);
    else if (it.type === "word") out[m.id] = it.answers[0];
    else if (it.type === "order") out[m.id] = it.answer.slice();
    else if (it.type === "match") out[m.id] = String(it.answer[m.sub]);
    else out[m.id] = it.parts.filter(p => typeof p === "object")[m.sub].answers[0];
  });
  return out;
}

const marksOf = it => it.type === "match" ? it.prompts.length : it.type === "summary" ? it.parts.filter(p => typeof p === "object").length : 1;

// Every problem with one bank entry, as plain sentences.
function checkEntry(entry) {
  const problems = [], set = entry.set || {}, say = msg => problems.push((set.title || "(no title)") + ": " + msg);
  if (!/^(approved|backup)$/.test(entry.status || "")) say("status must be approved or backup");
  if (entry.status === "approved" && !/^\d{4}-\d{2}-\d{2}$/.test(entry.week || "")) say("an approved set needs its Monday as week, e.g. 2026-12-07");
  if (entry.week && new Date(entry.week + "T00:00:00Z").getUTCDay() !== 1) say(entry.week + " is not a Monday");
  if (!set.title || !set.topic) say("needs a title and a topic");
  if (!SOURCES.test(set.link || "")) say("link must be the Young Post article (youngpostclub.com or scmp.com)");
  const items = Array.isArray(set.items) ? set.items : [];
  items.forEach((it, i) => { if (!R.READING_TYPES.includes(it.type)) say("item " + (i + 1) + " has an unknown type " + it.type + " (closed types only)"); });
  if (problems.length) return problems;

  if (!items.slice(0, TFNG_FIRST).every(it => it.type === "tfng") || items.filter(it => it.type === "tfng").length !== TFNG_FIRST) say("must open with exactly " + TFNG_FIRST + " True/False/Not given items");
  const rotating = items.slice(TFNG_FIRST, -1);
  if (!rotating.every(it => ROTATING_TYPES.includes(it.type))) say("the middle items must be " + ROTATING_TYPES.join(", "));
  if (rotating.reduce((n, it) => n + marksOf(it), 0) !== ROTATING_MARKS) say("the middle slot must be worth " + ROTATING_MARKS + " marks");
  const last = items[items.length - 1];
  if (!last || last.type !== "summary") say("must end with the summary");
  else if (!SUMMARY_BLANKS.includes(marksOf(last))) say("the summary needs " + SUMMARY_BLANKS.join(" or ") + " blanks");

  items.forEach((it, i) => {
    const n = "item " + (i + 1);
    if (!it.skill) say(n + " needs a skill tag");
    if (it.type === "tfng" && !["T", "F", "NG"].includes(it.answer)) say(n + " answer must be T, F or NG");
    if (it.type === "mc" && (it.options.length !== 4 || new Set(it.options).size !== 4 || !(it.answer >= 0 && it.answer <= 3))) say(n + " needs 4 different options and an answer 0-3");
    if (it.type === "word" && (!it.answers.length || it.answers.length > MAX_ALTERNATIVES)) say(n + " needs 1 to " + MAX_ALTERNATIVES + " accepted answers");
    if (it.type === "order" && it.answer.slice().sort().join() !== it.events.map((_, k) => k).join()) say(n + " answer must use every event once");
    if (it.type === "match") {
      if (it.answer.length !== it.prompts.length || it.answer.some(a => !(a >= 0 && a < it.options.length))) say(n + " needs one valid option per prompt");
      if (it.options.length <= it.prompts.length) say(n + " needs at least one extra option, so the last match isn't free");
    }
    if (it.type === "summary") it.parts.filter(p => typeof p === "object").forEach((b, k) => {
      if (!b.first || !b.answers || !b.answers.length || b.answers.length > MAX_ALTERNATIVES) say(n + " blank " + (k + 1) + " needs a first letter and 1 to " + MAX_ALTERNATIVES + " answers");
      else b.answers.forEach(a => { if (a[0].toLowerCase() !== b.first.toLowerCase()) say(n + " blank " + (k + 1) + ": \"" + a + "\" doesn't start with " + b.first); });
    });
  });
  if (!problems.length) {
    const r = R.markReading(set, keyAnswers(set));
    if (r.score !== r.outOf) say("the key doesn't score full marks (" + r.score + "/" + r.outOf + ")");
  }
  return problems;
}

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function review(bank) {
  const sets = bank.map(e => {
    const key = R.readingKey(e.set), marks = R.readingMarks(e.set);
    const rows = marks.map(m => {
      const it = e.set.items[m.item];
      const q = it.statement || it.question || (it.type === "summary" ? "Summary blank " + (m.sub + 1) : "") + (it.type === "match" ? " · " + it.prompts[m.sub] : "");
      return "<tr><td>" + esc(m.id) + "</td><td>" + esc(it.skill || it.type) + "</td><td>" + esc(q) + "</td><td><b>" + esc(key[m.id]) + "</b></td></tr>";
    }).join("");
    return "<section><h2>" + esc(e.set.title) + "</h2><p>" + esc(e.set.topic) + " · " + (e.week ? "week of " + esc(e.week) : "backup") +
      " · Status: <b>" + esc(e.status) + "</b> · <a href=\"" + esc(e.set.link) + "\">the article</a></p>" +
      "<table><tr><th>Mark</th><th>Skill</th><th>Question</th><th>Answer</th></tr>" + rows + "</table></section>";
  }).join("");
  return "<!doctype html><meta charset=utf-8><title>Weekly reading review</title><style>body{font:17px/1.5 system-ui;max-width:900px;margin:2em auto;padding:0 1em}" +
    "table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid #ccc;padding:6px;text-align:left;vertical-align:top}</style>" +
    "<h1>Weekly reading: check before approving</h1><p>Private: this file has the answers. Paste <b>reading-sets.tsv</b> into the Reading sets tab, " +
    "put the screenshots in a Drive folder (named 1.png, 2.png…) and paste its link into the Images column.</p>" + sets;
}

function tsv(bank) {
  const clean = s => String(s || "").replace(/[\t\n\r]+/g, " ");
  return ["Week\tStatus\tTopic\tTitle\tImages\tData"].concat(bank.map(e =>
    [e.week || "", e.status, e.set.topic, e.set.title, e.images || "", JSON.stringify(e.set)].map(clean).join("\t"))).join("\n") + "\n";
}

if (require.main === module) {
  const dir = path.resolve(process.argv[2] || ".");
  const bank = JSON.parse(fs.readFileSync(path.join(dir, "bank.json"), "utf8"));
  const problems = bank.flatMap(checkEntry);
  if (problems.length) {
    console.error("Fix these before approving:\n- " + problems.join("\n- "));
    process.exit(1);
  }
  fs.writeFileSync(path.join(dir, "reading-sets.tsv"), tsv(bank));
  fs.writeFileSync(path.join(dir, "review.html"), review(bank));
  console.log("All " + bank.length + " sets pass. Wrote reading-sets.tsv and review.html.");
}

module.exports = { checkEntry, tsv };
