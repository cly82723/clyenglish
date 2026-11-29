// Checks a challenge bank and writes the files the teacher needs. The bank holds answers, so it is never kept in this repo.
// Run: node tools/challenge-bank.js <folder holding bank.json> [s3]   (with s3, the S.3 league's rules apply as well)
// Writes, next to bank.json: challenges.tsv (rows to paste into the sheet's Challenges tab) and review.html (to read before approving).
const fs = require("fs");
const path = require("path");
const dir = path.resolve(process.argv[2] || ".");
const L = require(path.join(__dirname, "../apps-script/Logic.gs"));
const bank = JSON.parse(fs.readFileSync(path.join(dir, "bank.json"), "utf8"));
const S3 = process.argv[3] === "s3";

// The S.3 league: what may be tested, and when. Add a topic here when the page's list in s3-challenge.html gets it.
const S3_TOPICS = ["Indefinite pronouns", "Noun phrases", "Bare infinitives", "So, so that, so as to", "Must, have to, need to", "Tenses", "Participles"];
const S3_UNIT4_TOPICS = ["Reported statements", "Reported questions", "Linking words"];
const S3_UNIT4_FROM = "2026-12-07";
const S3_MAX_TOPICS = 4;
const NATURAL = "Natural English";
const S3_MAX_NATURAL = 2;
const MAX_ANSWER_CHARS = 60; // the web app cuts answers to this length (CONFIG in apps-script/Code.gs)
// For these topics the box shows the whole group (RANGES in assets/js/word-box.js), not the answers: students choose the word, so every right choice must be accepted.
const S3_OPEN_TOPICS = ["Indefinite pronouns", "So, so that, so as to", "Must, have to, need to", "Linking words"];
const S3_INDEFINITES = ["somebody", "someone", "no one", "nobody", "everyone", "everybody", "everything", "something", "anyone", "anybody", "anything", "nothing"];
const S3_SO_WORDS = ["so", "so that", "so as to"];
// Both leagues (made harder on 2026-11-29): 6 decoys in the box, a word may fill up to 2 blanks, and 8 to 13 proofreading lines have a mistake.
const DISTRACTORS = 6;
const MAX_USES = 2;
const MIN_MISTAKES = 8;
const MAX_MISTAKES = 13;
const PERFECT_CONTINUOUS = /\b(has|have|had|hasn't|haven't|hadn't)\s+(not\s+)?been\s+\w+ing\b/i;

const problems = [];
const check = (ok, set, msg) => { if (!ok) problems.push(set.title + ": " + msg); };

// What a student who knows the answer would send, so the key is marked by the web app's own rules.
function keyAnswers(ch) {
  if (ch.format === "cloze") return Object.fromEntries(Object.entries(ch.blanks).map(([id, b]) => [id, b.answers[0]]));
  const out = {};
  ch.lines.forEach((l, i) => {
    const e = L.parseProofLine(l[0]).error;
    out[i] = e ? { type: e.type, at: e.at, word: e.answers[0] || "" } : { type: "ok" };
  });
  return out;
}

function checkCloze(set, ch) {
  const ids = Object.keys(ch.blanks);
  const inText = ch.paragraphs.flat().filter(p => typeof p === "number");
  check(ids.length === 15, set, ids.length + " blanks, not 15");
  check(inText.join() === ids.map(Number).sort((a, b) => a - b).join(), set, "blanks in the passage don't match the key: " + inText.join());
  // The box shows each word once (publicChallenge), so it doesn't tell students how often a word is used.
  const used = ids.map(id => ch.blanks[id].verb).filter(Boolean);
  const extras = ch.distractors.concat(ch.phraseDistractors || []);
  check(extras.length === DISTRACTORS, set, extras.length + " distractors, not " + DISTRACTORS);
  check(new Set(extras).size === extras.length, set, "a distractor is listed twice");
  extras.forEach(x => check(!used.includes(x), set, "\"" + x + "\" is a distractor and also a blank's word"));
  const uses = {};
  used.forEach(w => { uses[w] = (uses[w] || 0) + 1; });
  Object.entries(uses).forEach(([w, n]) => check(n <= MAX_USES, set, "\"" + w + "\" fills " + n + " blanks (at most " + MAX_USES + ")"));
  ids.forEach(id => {
    const b = ch.blanks[id];
    if (!S3) check(b.verb, set, "blank " + id + " needs a verb in the box");
    check(b.why && b.answers.length, set, "blank " + id + " needs answers and a why");
    // every listed answer is accepted on its own, and the bare verb is not
    b.answers.forEach(a => check(L.markCloze(ch, { [id]: a }).right[id], set, "blank " + id + " rejects its own answer " + a));
    if (b.verb && b.answers.indexOf(b.verb) < 0) check(!L.markCloze(ch, { [id]: b.verb }).right[id], set, "blank " + id + " accepts the bare verb");
  });
}

// True when b is a with exactly one word changed, added or removed.
function oneChange(a, b) {
  let s = 0;
  while (s < a.length && s < b.length && a[s] === b[s]) s++;
  let e = 0;
  while (e < a.length - s && e < b.length - s && a[a.length - 1 - e] === b[b.length - 1 - e]) e++;
  const cut = a.length - s - e, put = b.length - s - e;
  return (cut === 1 && put === 1) || (cut === 0 && put === 1) || (cut === 1 && put === 0);
}

function checkProof(set, ch) {
  check(ch.lines.length === 15, set, ch.lines.length + " lines, not 15");
  const errors = ch.lines.filter(l => L.parseProofLine(l[0]).error).length;
  // The count changes from week to week, so students judge every line instead of counting how many are left.
  check(errors >= MIN_MISTAKES && errors <= MAX_MISTAKES, set, errors + " lines with a mistake (want " + MIN_MISTAKES + "-" + MAX_MISTAKES + ")");
  ch.lines.forEach((l, i) => {
    const e = L.parseProofLine(l[0]).error;
    if (e) check(l[1] && l[2], set, "line " + (i + 1) + " needs a focus and a why");
    check((l[0].match(/\[\[/g) || []).length <= 1, set, "line " + (i + 1) + " has more than one mistake");
  });
  // each other accepted fix must be one change a student can make, on a line that has a mistake
  Object.entries(ch.alsoRight || {}).forEach(([i, alts]) => {
    const line = L.parseProofLine(ch.lines[i][0]);
    check(line.error, set, "line " + (+i + 1) + " has other fixes but no mistake");
    alts.forEach(alt => check(oneChange(line.words, alt.split(/\s+/)), set, "line " + (+i + 1) + ": \"" + alt + "\" isn't one change away"));
  });
  // a paper with no marks scores nothing: every line, even a correct one, needs a mark
  check(L.mark(ch, {}).score === 0, set, "an unmarked paper scores " + L.mark(ch, {}).score);
}

function checkS3(set, ch) {
  const cloze = set.format === "cloze";
  const unit4Due = !!set.week && set.week >= S3_UNIT4_FROM;
  const allowed = S3_TOPICS.concat(unit4Due ? S3_UNIT4_TOPICS : []);
  const marks = cloze ? Object.values(ch.blanks) : ch.lines.filter(l => L.parseProofLine(l[0]).error);
  const tagged = marks.map(m => cloze ? m.topic : m[1]);
  const natural = tagged.filter(t => t === NATURAL).length;
  const topics = [...new Set(tagged.filter(t => t !== NATURAL))];
  topics.forEach(t => check(allowed.includes(t), set, "\"" + t + "\" is not a topic for this week"));
  check(topics.length <= S3_MAX_TOPICS, set, topics.length + " grammar topics (at most " + S3_MAX_TOPICS + ")");
  if (cloze) check(!natural, set, "a cloze tests grammar items only, not " + NATURAL);
  else check(natural <= S3_MAX_NATURAL, set, natural + " natural-English marks (at most " + S3_MAX_NATURAL + ")");
  if (unit4Due) check(topics.some(t => S3_UNIT4_TOPICS.includes(t)), set, "needs at least one Unit 4 topic");
  if (cloze) {
    Object.entries(ch.blanks).forEach(([id, b]) => {
      check(b.answers.every(a => !PERFECT_CONTINUOUS.test(a)), set, "blank " + id + " uses the perfect continuous");
      check(b.answers.every(a => !/\bnever\b/i.test(a)), set, "blank " + id + " uses never: a negative is not or n't");
      const open = S3_OPEN_TOPICS.includes(b.topic);
      check(open ? !b.verb : b.verb, set, "blank " + id + (open ? " must have no verb: the box shows the whole group for " + b.topic : " needs a word in the box"));
      // So and so that test different things, so a blank must have only one of them right: rewrite it otherwise.
      check(!(b.answers.includes("so") && b.answers.includes("so that")), set, "blank " + id + " accepts both so and so that: rewrite it so that only one fits");
      if (b.topic === "So, so that, so as to") b.answers.forEach(a => check(S3_SO_WORDS.includes(a.toLowerCase()), set, "blank " + id + ": \"" + a + "\" is not one of so, so that, so as to"));
      if (b.topic === "Indefinite pronouns") b.answers.forEach(a => check(S3_INDEFINITES.includes(a.toLowerCase()), set, "blank " + id + ": \"" + a + "\" is not on the list of indefinite pronouns"));
      check(b.answers.every(a => a.length <= MAX_ANSWER_CHARS), set, "blank " + id + " has an answer over " + MAX_ANSWER_CHARS + " characters, which could never be marked right");
      if (b.topic === "Noun phrases") check(b.commas, set, "blank " + id + " tests a noun phrase, so it must have commas: true");
    });
  } else {
    ch.lines.forEach((l, i) => {
      const line = L.parseProofLine(l[0]);
      check(!PERFECT_CONTINUOUS.test(line.fixed.join(" ")), set, "line " + (i + 1) + " uses the perfect continuous");
      if (line.error) check(!/\bnever\b/i.test(line.fixed.join(" ")), set, "line " + (i + 1) + " uses never: a negative is not or n't");
      // Marking ignores commas in proofreading, so a comma-only fix could never be marked.
      if (line.error) check(L.normalise(line.fixed.join(" ")) !== L.normalise(line.words.join(" ")), set, "line " + (i + 1) + " only changes a comma: commas are tested in the cloze");
    });
  }
}

const rows = [];
bank.forEach(set => {
  const ch = Object.assign({ format: set.format, title: set.title }, set.data);
  if (set.format === "cloze") checkCloze(set, ch); else checkProof(set, ch);
  if (S3) checkS3(set, ch);
  check(L.mark(ch, keyAnswers(ch)).score === 15, set, "the answer key scores " + L.mark(ch, keyAnswers(ch)).score + " / 15");
  const data = JSON.stringify(set.data);
  check(!/[\t\n]/.test(data) && data.length < 45000, set, "data can't go in one sheet cell");
  // Every set starts as a draft: the teacher approves it by changing Status in the sheet.
  rows.push([set.week, set.format, "draft", set.title, data]);
});

if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
fs.writeFileSync(path.join(dir, "challenges.tsv"), rows.map(r => r.join("\t")).join("\n") + "\n");
fs.writeFileSync(path.join(dir, "review.html"), review(bank));
console.log("All " + bank.length + " sets pass. Wrote challenges.tsv and review.html.");

// ---------- review.html: each set as students see it, then the answers ----------

function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

function clozeHtml(ch) {
  const passage = ch.paragraphs.map(p => "<p>" + p.map(x => typeof x === "number" ? "<b class=gap>(" + x + ") ______</b>" : esc(x)).join("") + "</p>").join("");
  const box = [...new Set(Object.values(ch.blanks).map(b => b.verb).filter(Boolean).concat(ch.distractors, ch.phraseDistractors || []))].sort().join(" · ");
  const key = Object.entries(ch.blanks).map(([id, b]) =>
    "<li><b>" + esc(b.answers.join(" / ")) + "</b> <span class=dim>(" + (b.verb ? esc(b.verb) : "chosen from the group") + (b.topic ? " · " + esc(b.topic) : "") + (b.commas ? " · commas count" : "") + ")</span><br>" + esc(b.why) + "</li>").join("");
  return "<p class=box><b>" + (S3 ? "Word box" : "Verb box") + ":</b> " + esc(box) + "</p><div class=passage>" + passage + "</div><h3>Answers</h3><ol class=key>" + key + "</ol>" +
    "<p class=dim>Not used: " + esc(ch.distractors.concat(ch.phraseDistractors || []).join(", ")) + ". Negatives also count in full or without the apostrophe (hasn't won = has not won = hasnt won).</p>";
}

function proofHtml(ch) {
  const lines = ch.lines.map((l, i) => {
    const r = L.parseProofLine(l[0]);
    const e = r.error;
    const fix = !e ? "<span class=ok>No mistake</span>"
      : e.type === "replace" ? "<s>" + esc(r.words[e.at]) + "</s> → <b>" + esc(e.answers[0]) + "</b>"
      : e.type === "insert" ? "add <b>" + esc(e.answers[0]) + "</b> before “" + esc(r.words[e.at]) + "”"
      : "delete <s>" + esc(r.words[e.at]) + "</s>";
    const also = (ch.alsoRight || {})[i];
    return "<tr><td class=n>" + (i + 1) + "</td><td>" + esc(r.words.join(" ")) + "</td><td>" + fix +
      (also ? "<br><b>Also accepted:</b> " + also.map(esc).join(" / ") : "") +
      (e ? "<br><span class=dim>" + esc(l[1]) + ": " + esc(l[2]) + "</span>" : "") + "</td></tr>";
  }).join("");
  return "<table><thead><tr><th>#</th><th>What students see</th><th>Answer</th></tr></thead><tbody>" + lines + "</tbody></table>";
}

function review(bank) {
  const sets = bank.map((s, i) => {
    const ch = Object.assign({ format: s.format, title: s.title }, s.data);
    const when = s.week ? "Week of " + s.week + " · set Status to <b>approved</b>" : "Backup · set Status to <b>backup</b>";
    return "<section><p class=tag>" + (i + 1) + " · " + (s.format === "cloze" ? "Cloze" : "Proofreading") + " · " + esc(s.data.textType) + "</p><h2>" + esc(s.title) + "</h2><p class=when>" + when + "</p>" +
      (s.format === "cloze" ? clozeHtml(ch) : proofHtml(ch)) + "</section>";
  }).join("");
  return `<!doctype html><html lang="en-HK"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>League question bank · for the teacher</title>
<style>
body{font:17px/1.65 "Atkinson Hyperlegible","Segoe UI",system-ui,sans-serif;color:#1d2a3a;background:#e8f5ec;margin:0;padding:24px 16px}
main{max-width:900px;margin:0 auto}
section{background:#fff;border:1px solid #bfcfc5;border-radius:12px;padding:20px 24px;margin:0 0 28px}
h1,h2,h3,.tag{font-family:"Bricolage Grotesque","Segoe UI",system-ui,sans-serif}
h1{font-size:2rem;margin:0 0 8px}h2{margin:0 0 4px}h3{margin:24px 0 8px}
.tag{color:#1a64c4;font-weight:700;margin:0}.when{margin:0 0 16px}
.box{background:#e8f5ec;border-radius:10px;padding:10px 14px}
.passage{border:1px solid #bfcfc5;border-radius:10px;padding:6px 18px;line-height:2}
.gap{color:#1a64c4;white-space:nowrap}.key li{margin:0 0 8px}.dim{color:#4a5a6a;font-size:.95rem}.ok{color:#1e7b3c;font-weight:700}
s{text-decoration-color:#c0362c;text-decoration-thickness:2px}
table{border-collapse:collapse;width:100%;font-size:1rem}th,td{text-align:left;vertical-align:top;padding:8px 10px;border-bottom:1px solid #e2ebe5}
th{background:#e8f5ec;color:#1a64c4}.n{color:#1a64c4;font-weight:700}
</style></head><body><main>
<h1>League question bank</h1>
<p>Private: this file has the answers. Read each set before you approve it. To approve, paste <b>challenges.tsv</b> into the Challenges tab (every row starts as <b>draft</b>, which the league ignores), then change each Status as shown under its title.</p>
${sets}</main></body></html>`;
}
