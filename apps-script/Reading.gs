/* CLY English Weekly Recommended Reading: the requests reading.html sends, and the teacher's Reading view.
   It shares the league's sign-in (Auth.gs), class list and sheet helpers (Sheets.gs); the rules are in ReadingLogic.gs.

   The sets live in one "Reading sets" tab that both the S.3 and S.4 web apps read, so each set is approved once.
   Its spreadsheet is the one named by the script property READING_SHEET_ID, or this sheet when that is not set.
   Each set's screenshots sit in a Google Drive folder (the Images column); they are sent only to signed-in students,
   one at a time, and never stored on the public site. Students' results go in this sheet's own "Reading" tab. */

var READING_SETS = "Reading sets";

function readingBook() {
  var id = typeof PropertiesService !== "undefined" ? PropertiesService.getScriptProperties().getProperty("READING_SHEET_ID") : "";
  return id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActiveSpreadsheet();
}

function readingSetsSheet() {
  var sh = readingBook().getSheetByName(READING_SETS);
  if (!sh) throw new UserError("Weekly reading isn't set up yet. Please tell your teacher.");
  return sh;
}

// Rows of the Reading sets tab, read once per request, like readRows in Sheets.gs.
var readingSetsRead = null;
function readingSetRows() {
  if (readingSetsRead) return readingSetsRead;
  var values = readingSetsSheet().getDataRange().getValues(), headers = values[0];
  readingSetsRead = values.slice(1).map(function (v, i) {
    var row = { _row: i + 2 };
    headers.forEach(function (h, j) { row[h] = v[j]; });
    return row;
  }).filter(function (r) { return r.Status !== "" || r.Data !== ""; });
  return readingSetsRead;
}

// A row whose Data isn't valid JSON is skipped (and logged), so one mistyped row can't break the page for everyone.
function setData(row) {
  try { return JSON.parse(row.Data); } catch (e) { console.warn("Reading sets row " + row._row + " has Data that isn't valid JSON; skipped."); return null; }
}

function updateReadingSet(rowNumber, fields) {
  readingSetsRead = null;
  var sh = readingSetsSheet();
  Object.keys(fields).forEach(function (h) { sh.getRange(rowNumber, TABS[READING_SETS].indexOf(h) + 1).setValue(fields[h]); });
}

// The set live in a week. If this week has none approved, the first backup goes live and stays live,
// so nobody is marked against a different article. With no backup left, the week is a rest week (null).
function readingSetFor(week, nowMs) {
  var rows = readingSetRows();
  var live = rows.filter(function (r) { return dayString(r.Week) === week && /^(used|approved)$/i.test(r.Status) && setData(r); })[0];
  if (!live && week === weekId(nowMs)) {
    live = rows.filter(function (r) { return /^backup$/i.test(r.Status) && setData(r); })[0];
    if (live) updateReadingSet(live._row, { Week: week, Status: "used" });
  }
  if (!live) return null;
  return Object.assign(setData(live), { week: week, images: String(live.Images || "") });
}

// Every set that has gone live up to this week, without its questions: [{ week, title, topic, link }].
function liveReadingSets(nowMs) {
  var thisWeek = weekId(nowMs);
  readingSetFor(thisWeek, nowMs); // a backup may need to go live first
  return readingSetRows().filter(function (r) {
    var w = dayString(r.Week);
    return /^(used|approved)$/i.test(r.Status) && /^\d{4}-\d{2}-\d{2}$/.test(w) && w <= thisWeek && setData(r);
  }).map(function (r) {
    var d = setData(r);
    return { week: dayString(r.Week), title: d.title, topic: d.topic || r.Topic || "", link: d.link || "" };
  });
}

function myReadings(email) {
  return readRows("Reading").filter(function (r) { return String(r.Email).toLowerCase() === email; });
}

function readingAttemptMap(rows) {
  var out = {};
  rows.forEach(function (r) { out[dayString(r.Week)] = { firstScore: Number(r["First try"]), outOf: Number(r["Out of"]), points: Number(r.Points) }; });
  return out;
}

function readingStreakFor(rows, sets, thisWeek) {
  var onTime = rows.filter(function (r) { return isTrue(r["On time"]); }).map(function (r) { return dayString(r.Week); });
  var doneThisWeek = onTime.indexOf(thisWeek) >= 0;
  return readingStreak(onTime.filter(function (w) { return w !== thisWeek; }), sets.map(function (s) { return s.week; }), thisWeek, doneThisWeek);
}

// ---------- Requests ----------

// The library: this week's article, every past one by topic, and the student's own shelf, streak and points.
function readingMe(user, body, nowMs) {
  var thisWeek = weekId(nowMs), sets = liveReadingSets(nowMs), rows = myReadings(user.email);
  var total = rows.reduce(function (n, r) { return n + (Number(r.Points) || 0); }, 0);
  return {
    student: { label: studentKey(user.student) },
    week: { id: thisWeek, closesAt: weekEndMs(thisWeek) },
    library: readingLibrary(sets, readingAttemptMap(rows), thisWeek),
    streak: readingStreakFor(rows, sets, thisWeek),
    points: total,
    read: rows.length
  };
}

function openSet(body, nowMs) {
  var week = String(body.week || "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(week) || week > weekId(nowMs)) throw new UserError("That article isn't out yet.");
  var set = readingSetFor(week, nowMs);
  if (!set) throw new UserError("There was no article that week.");
  return set;
}

// One article and its questions. Once the student has finished it, their last answers come back marked, with the key.
function readingOpen(user, body, nowMs) {
  var set = openSet(body, nowMs);
  var mine = myReadings(user.email).filter(function (r) { return dayString(r.Week) === set.week; })[0];
  var out = { week: set.week, set: publicReading(set), images: imageFiles(set.images).length, done: !!mine };
  if (mine) {
    var answers = parseAnswers(mine.Answers), marked = markReading(set, answers);
    Object.assign(out, { answers: answers, right: marked.right, score: marked.score, key: readingKey(set),
      firstTry: Number(mine["First try"]), points: Number(mine.Points), tries: Number(mine.Tries) || 1 });
  }
  return out;
}

// One screenshot of an article, as a data URL, for a signed-in student only.
function readingImage(user, body, nowMs) {
  var set = openSet(body, nowMs), files = imageFiles(set.images), n = Number(body.n);
  if (!(n >= 0 && n < files.length && Math.floor(n) === n)) throw new UserError("That picture isn't there.");
  var blob = files[n].getBlob();
  return { n: n, of: files.length, data: "data:" + blob.getContentType() + ";base64," + Utilities.base64Encode(blob.getBytes()) };
}

// Marks a try. The first finished try earns points and counts for the streak if it is in the set's own week.
// At least half the questions must be answered, so a blank paper can't collect points and the answers.
function readingSubmit(user, body, nowMs) {
  var set = openSet(body, nowMs), thisWeek = weekId(nowMs);
  var answers = cleanReadingAnswers(set, body.answers), marked = markReading(set, answers);
  if (Object.keys(answers).length < Math.ceil(marked.outOf / 2)) throw new UserError("Answer at least half the questions before you check.");
  var rows = myReadings(user.email), mine = rows.filter(function (r) { return dayString(r.Week) === set.week; })[0];
  var earned = 0, firstEver = rows.length === 0;
  if (mine) {
    updateRow("Reading", mine._row, { Score: marked.score, Tries: (Number(mine.Tries) || 1) + 1, Answers: JSON.stringify(answers), Finished: new Date(nowMs) });
  } else {
    var onTime = set.week === thisWeek;
    earned = readingPoints(marked.score, marked.outOf, onTime);
    appendRow("Reading", { Week: set.week, Email: user.email, Class: user.student.Class, Number: user.student.Number,
      "First try": marked.score, Score: marked.score, "Out of": marked.outOf, Points: earned, "On time": onTime ? "yes" : "",
      Finished: new Date(nowMs), Tries: 1, Answers: JSON.stringify(answers) });
  }
  var sets = liveReadingSets(nowMs), after = myReadings(user.email);
  return { score: marked.score, outOf: marked.outOf, right: marked.right, key: readingKey(set), answers: answers,
    earned: earned, retry: !!mine, firstEver: firstEver, streak: readingStreakFor(after, sets, thisWeek),
    points: after.reduce(function (n, r) { return n + (Number(r.Points) || 0); }, 0) };
}

// ---------- Screenshots in Drive ----------

// The Images column holds a Drive folder link (or its id). Its pictures show in name order: 1.png, 2.png, ... 10.png.
function imageFiles(folder) {
  var m = String(folder || "").match(/folders\/([\w-]+)/) || String(folder || "").match(/^\s*([\w-]{20,})\s*$/);
  if (!m) return [];
  var files = [], it = DriveApp.getFolderById(m[1]).getFiles();
  while (it.hasNext()) {
    var f = it.next();
    if (/^image\//.test(f.getMimeType())) files.push(f);
  }
  var num = function (f) { var d = f.getName().match(/\d+/); return d ? Number(d[0]) : Infinity; };
  return files.sort(function (a, b) { return num(a) - num(b) || (a.getName() < b.getName() ? -1 : 1); });
}

// ---------- The teacher's Reading view ----------

var READING_VIEW_HEAD = ["Class", "No.", "This week", "Streak", "Articles read", "Points", "Last read"];

// One row per student on the class list, in class and number order, so who has never started stands out.
function readingViewRows(students, readings, sets, thisWeek) {
  var byEmail = {};
  readings.forEach(function (r) { var e = String(r.Email).toLowerCase(); (byEmail[e] = byEmail[e] || []).push(r); });
  return students.slice().sort(function (a, b) { return String(a.Class).localeCompare(String(b.Class)) || Number(a.Number) - Number(b.Number); })
    .map(function (s) {
      var rows = byEmail[String(s.Email).toLowerCase()] || [];
      var now = rows.filter(function (r) { return dayString(r.Week) === thisWeek; })[0];
      var last = rows.map(function (r) { return msOf(r.Finished); }).sort().pop();
      return [s.Class, s.Number, now ? now["First try"] + " / " + now["Out of"] : "", readingStreakFor(rows, sets, thisWeek).current,
        rows.length, rows.reduce(function (n, r) { return n + (Number(r.Points) || 0); }, 0),
        rows.length ? Utilities.formatDate(new Date(last), "Asia/Hong_Kong", "d MMM") : "Never started"];
    });
}

// Rewrites the "Reading view" tab. Nothing in Reading changes, so it is safe to run any time; on a Monday with nothing
// approved it puts the first backup live, exactly as the first student to open the page would.
function showReading() {
  var nowMs = Date.now(), thisWeek = weekId(nowMs), sets = liveReadingSets(nowMs);
  var current = sets.filter(function (s) { return s.week === thisWeek; })[0];
  var rows = readingViewRows(readRows("Students"), readRows("Reading"), sets, thisWeek);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName("Reading view") || ss.insertSheet("Reading view");
  sh.clear();
  sh.appendRow(["Week of " + weekLabel(thisWeek), current ? current.title : "Rest week: no article this week"]);
  sh.appendRow(READING_VIEW_HEAD);
  sh.getRange(1, 1, 2, READING_VIEW_HEAD.length).setFontWeight("bold");
  if (rows.length) sh.getRange(3, 1, rows.length, READING_VIEW_HEAD.length).setValues(rows);
  sh.appendRow([]);
  sh.appendRow(["Updated " + Utilities.formatDate(new Date(nowMs), "Asia/Hong_Kong", "d MMM yyyy HH:mm") + ". \"This week\" is the first try. Run CLY League → Show weekly reading again to refresh."]);
  ss.setActiveSheet(sh);
}
