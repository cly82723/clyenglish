/* CLY English Weekly Recommended Reading: the pure rules (marking, points, streak, library).
   No Apps Script services here, so tests/reading-logic.test.js and the page's test mode can run it.
   It uses weekId and weekStartMs from Logic.gs, which is loaded first everywhere.

   A reading set (the Data column of the "Reading sets" tab) looks like:
   { title, topic, link, source, items: [...] }   items are closed questions only (decided 2026-11-29):
     { type: "tfng",    skill, para, statement, answer: "T" | "F" | "NG" }
     { type: "mc",      skill, para, question, options: [4 strings], answer: 0-3 }
     { type: "word",    skill, para, question, answers: ["accepted", ...] }          a word or phrase from the article
     { type: "order",   skill, question, events: [4 strings], answer: [event indexes in the right order] }   one mark
     { type: "match",   skill, question, prompts: ["Paragraph 2", ...], options: [headings], answer: [option index per prompt] }   a mark per prompt
     { type: "summary", skill, parts: ["text", { first: "v", hint: "2 words; viewpoints", answers: ["vantage points"] }, "text", ...] }   a mark per blank
   Every mark has an id: "3" for a one-mark item, "3.1" for the second prompt or blank of item 3. Answers are keyed by these ids. */

var READING_POINTS = { finished: 10, scoreBonus: 10, pastSet: 5 };
var READING_TYPES = ["tfng", "mc", "word", "order", "match", "summary"];
var READING_MAX_ANSWER = 60;

// The marks of a set, in order: [{ id, item, sub }].
function readingMarks(set) {
  var out = [];
  set.items.forEach(function (it, i) {
    if (it.type === "match") it.prompts.forEach(function (_, j) { out.push({ id: i + "." + j, item: i, sub: j }); });
    else if (it.type === "summary") summaryBlanks(it).forEach(function (_, j) { out.push({ id: i + "." + j, item: i, sub: j }); });
    else out.push({ id: String(i), item: i, sub: null });
  });
  return out;
}

function summaryBlanks(it) { return it.parts.filter(function (p) { return typeof p === "object" && p !== null; }); }

var readingClean = function (s) { return String(s == null ? "" : s).toLowerCase().replace(/[’']/g, "'").replace(/[.,!?;:"“”]/g, "").replace(/\s+/g, " ").trim(); };

// A summary blank shows its first letter, so a student may type the whole word or only the rest of it.
function blankRight(blank, typed) {
  var t = readingClean(typed);
  if (!t) return false;
  return blank.answers.some(function (a) {
    var full = readingClean(a);
    return t === full || readingClean(blank.first + typed) === full;
  });
}

// True when the answer for one mark is right.
function readingMarkRight(set, m, given) {
  var it = set.items[m.item];
  if (given == null || given === "") return false;
  if (it.type === "tfng") return String(given).toUpperCase() === it.answer;
  if (it.type === "mc") return Number(given) === it.answer;
  if (it.type === "word") return it.answers.map(readingClean).indexOf(readingClean(given)) >= 0;
  if (it.type === "order") return Array.isArray(given) && given.length === it.answer.length && given.every(function (g, k) { return Number(g) === it.answer[k]; });
  if (it.type === "match") return Number(given) === it.answer[m.sub];
  if (it.type === "summary") return blankRight(summaryBlanks(it)[m.sub], given);
  return false;
}

function markReading(set, answers) {
  var right = {}, marks = readingMarks(set);
  marks.forEach(function (m) { right[m.id] = readingMarkRight(set, m, answers && answers[m.id]); });
  return { score: marks.filter(function (m) { return right[m.id]; }).length, outOf: marks.length, right: right };
}

// Keeps only answers to real marks, in the shape each type expects, trimmed to a sensible length.
function cleanReadingAnswers(set, answers) {
  var out = {};
  readingMarks(set).forEach(function (m) {
    var a = answers && answers[m.id], type = set.items[m.item].type;
    if (a == null) return;
    if (type === "order") { if (Array.isArray(a)) out[m.id] = a.slice(0, 8).map(Number); return; }
    out[m.id] = String(a).slice(0, READING_MAX_ANSWER);
  });
  return out;
}

// The set without its answers.
function publicReading(set) {
  var items = set.items.map(function (it) {
    var base = { type: it.type, skill: it.skill || "", para: it.para || "" };
    if (it.type === "tfng") return Object.assign(base, { statement: it.statement });
    if (it.type === "mc") return Object.assign(base, { question: it.question, options: it.options });
    if (it.type === "word") return Object.assign(base, { question: it.question });
    if (it.type === "order") return Object.assign(base, { question: it.question, events: it.events });
    if (it.type === "match") return Object.assign(base, { question: it.question, prompts: it.prompts, options: it.options });
    return Object.assign(base, { parts: it.parts.map(function (p) { return typeof p === "object" && p !== null ? { first: p.first, hint: p.hint || "" } : p; }) });
  });
  return { title: set.title, topic: set.topic || "", link: set.link || "", source: set.source || "SCMP Young Post", items: items, outOf: readingMarks(set).length };
}

// What each mark's right answer is, as text a student can read after handing in.
function readingKey(set) {
  var key = {};
  readingMarks(set).forEach(function (m) {
    var it = set.items[m.item];
    if (it.type === "tfng") key[m.id] = { T: "True", F: "False", NG: "Not given" }[it.answer];
    else if (it.type === "mc") key[m.id] = "ABCD".charAt(it.answer) + ". " + it.options[it.answer];
    else if (it.type === "word") key[m.id] = it.answers.join(" / ");
    else if (it.type === "order") key[m.id] = it.answer.map(function (e) { return it.events[e]; }).join(" → ");
    else if (it.type === "match") key[m.id] = it.options[it.answer[m.sub]];
    else key[m.id] = summaryBlanks(it)[m.sub].answers.join(" / ");
  });
  return key;
}

// ---------- Points ----------

// The first finished try earns points; later tries earn none. A set finished in its own week earns 10 plus up to 10
// for the score; a past set earns 5, so a student who falls behind can catch up but not overtake by bingeing.
function readingPoints(score, outOf, onTime) {
  if (!onTime) return READING_POINTS.pastSet;
  return READING_POINTS.finished + Math.round(READING_POINTS.scoreBonus * (outOf ? score / outOf : 0));
}

// ---------- Streak ----------

// onTimeWeeks: the weeks whose set the student finished in that same week. setWeeks: every week that had a set.
// A week with no set (a rest week) neither adds to a streak nor breaks it. This week only breaks the streak once it is over.
function readingStreak(onTimeWeeks, setWeeks, thisWeek, doneThisWeek) {
  var done = {}, had = {};
  onTimeWeeks.forEach(function (w) { done[w] = true; });
  setWeeks.forEach(function (w) { had[w] = true; });
  if (doneThisWeek) { done[thisWeek] = true; had[thisWeek] = true; }
  var first = Object.keys(had).sort()[0];
  var before = function (w) { return weekId(weekStartMs(w) - 1); };
  // Counts back through weeks that had a set, from the given week, while each was done.
  var runFrom = function (w) {
    var n = 0;
    for (; first && w >= first; w = before(w)) {
      if (!had[w]) continue;
      if (!done[w]) break;
      n += 1;
    }
    return n;
  };
  var best = 0;
  Object.keys(done).forEach(function (w) { best = Math.max(best, runFrom(w)); });
  var start = doneThisWeek || !had[thisWeek] ? thisWeek : before(thisWeek);
  return { current: runFrom(start), best: best };
}

// ---------- The library ----------

// sets: [{ week, title, topic, link }] that have gone live, any order. attempts: { week: { firstScore, outOf, points } }.
// Returns { thisWeek: entry or null, topics: [{ topic, sets: [entries, newest first] }] } with topics in name order.
function readingLibrary(sets, attempts, thisWeek) {
  var entry = function (s) {
    var a = attempts[s.week];
    return { week: s.week, title: s.title, topic: s.topic || "Other", link: s.link || "", done: !!a,
      score: a ? a.firstScore : null, outOf: a ? a.outOf : null, points: a ? a.points : 0, current: s.week === thisWeek };
  };
  var live = sets.filter(function (s) { return s.week <= thisWeek; }).map(entry).sort(function (a, b) { return a.week < b.week ? 1 : -1; });
  var byTopic = {};
  live.forEach(function (e) { (byTopic[e.topic] = byTopic[e.topic] || []).push(e); });
  return {
    thisWeek: live.filter(function (e) { return e.current; })[0] || null,
    topics: Object.keys(byTopic).sort().map(function (t) { return { topic: t, sets: byTopic[t] }; })
  };
}

if (typeof module !== "undefined") {
  module.exports = { readingMarks: readingMarks, markReading: markReading, cleanReadingAnswers: cleanReadingAnswers, publicReading: publicReading,
    readingKey: readingKey, readingPoints: readingPoints, readingStreak: readingStreak, readingLibrary: readingLibrary, READING_TYPES: READING_TYPES, READING_POINTS: READING_POINTS };
}
