// Every grammar answer explanation is written as numbered steps (clue, formula, fill-in), one step per line.
// Run with: node --test tests/
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const window = {};
const files = ["grammar-data", "grammar-sets", "grammar-tense-quiz", "grammar-tense-cloze", "grammar-verb-cloze",
  "grammar-proofreading", "s3-grammar-data", "s3-consolidation-data", "s3-practice-data"];
vm.runInNewContext(files.map((f) => fs.readFileSync(path.join(root, "assets/js/data", f + ".js"), "utf8")).join("\n"), { window });

const G = window.CLY_GRAMMAR, GS = window.CLY_GRAMMAR_SETS, C = window.CLY_S3_CONSOLIDATION;
const blanks = (passages) => passages.flatMap((p) => Object.values(p.blanks));
const consolidation = Object.values(C).flatMap((v) => (Array.isArray(v) ? v : [v])).flatMap((s) => Object.values(s.items));

const groups = {
  "S.4 tense quiz": window.CLY_TENSE_QUIZ.flat().map((x) => x.explanation),
  "S.4 tense cloze": blanks(window.CLY_TENSE_CLOZE).map((b) => b.why),
  "S.4 verb cloze": blanks(window.CLY_VERB_CLOZE).map((b) => b.why),
  "S.4 conditionals quiz": G.condQuizQuestions.concat(GS.condquiz.flat()).map((x) => x.explanation),
  "S.4 match and change": G.defaultCondMatch.transforms.concat(GS.condmatch.flatMap((s) => s.transforms)).map((t) => t.why),
  "S.4 proofreading": window.CLY_PROOFREADING.flatMap((p) => p.lines).filter((l) => l.length > 1).map((l) => l[2]),
  "S.3 quizzes": Object.values(window.CLY_S3_GRAMMAR.quizzes).flatMap((t) => t.sets.flat()).map((x) => x.explanation),
  "S.3 consolidation": consolidation.map((it) => it.why),
  "S.3 practice cloze": blanks(window.CLY_S3_PRACTICE).map((b) => b.why)
};

Object.entries(groups).forEach(([name, list]) => {
  test(name + ": every explanation has steps 1, 2 and 3, in order, one per line", () => {
    assert.ok(list.length > 0, name);
    list.forEach((text, i) => {
      const lines = text.split("\n");
      assert.ok(/^Step 1\. /.test(lines[0]) && /^Step 2\. /.test(lines[1]) && /^Step 3\. /.test(lines[2]), name + " #" + i + ": " + text);
    });
  });
});
