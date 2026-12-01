// A fake Google Sheet, Drive and mail service that the Apps Script files run against in Node.
// Used by tests/challenge-server.test.js and tests/reading-server.test.js.
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");

const FILES = ["Logic.gs", "ReadingLogic.gs", "Sheets.gs", "Auth.gs", "Code.gs", "Actions.gs", "Reading.gs", "Setup.gs"];
const HKT = 8 * 3600 * 1000;

// A sheet stores rows as arrays; like Google Sheets, a typed "YYYY-MM-DD" becomes a Date at Hong Kong midnight.
function fakeSheet(RealDate) {
  const rows = [];
  const cell = v => (typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) ? new RealDate(Date.parse(v + "T00:00:00Z") - HKT) : v);
  const width = () => Math.max(0, ...rows.map(r => r.length));
  const sh = {
    rows,
    appendRow: r => rows.push(r.map(cell)),
    setFrozenRows() {},
    getDataRange: () => ({ getValues: () => rows.map(r => Array.from({ length: width() }, (_, i) => (r[i] === undefined ? "" : r[i]))) }),
    getRange: (r, c, nr = 1, nc = 1) => ({
      setFontWeight() {}, setNumberFormat() {},
      setValue: v => { while (rows.length < r) rows.push([]); rows[r - 1][c - 1] = cell(v); },
      setValues: vs => vs.forEach((row, i) => row.forEach((v, j) => sh.getRange(r + i, c + j).setValue(v)))
    }),
    getLastRow: () => rows.length,
    deleteRow: r => rows.splice(r - 1, 1),
    deleteRows: (start, n) => rows.splice(start - 1, n),
    clear: () => rows.splice(0)
  };
  return sh;
}

function server() {
  let clock = 0;
  class FakeDate extends Date {
    constructor(...a) { if (a.length) super(...a); else super(clock); }
    static now() { return clock; }
  }
  const sheets = {};
  const mail = [];
  const cached = {};
  const drive = {};
  const ctx = {
    Date: FakeDate, JSON, Math, Object, String, Number, Array, console,
    SpreadsheetApp: { getActiveSpreadsheet: () => ({
      getSheetByName: n => sheets[n] || null,
      insertSheet: n => (sheets[n] = fakeSheet(FakeDate)),
      setSpreadsheetTimeZone() {}, setActiveSheet() {}
    }) },
    Utilities: {
      formatDate: d => new Date(d.getTime() + HKT).toISOString().slice(0, 10),
      base64Encode: bytes => Buffer.from(bytes).toString("base64"),
      getUuid: () => crypto.randomUUID(),
      DigestAlgorithm: { SHA_256: "sha256" },
      // Like Apps Script, bytes come back signed (-128 to 127).
      computeDigest: (alg, s) => Array.from(crypto.createHash(alg).update(s).digest(), b => (b > 127 ? b - 256 : b))
    },
    CacheService: { getScriptCache: () => ({
      get: k => (cached[k] && cached[k].until > clock ? cached[k].value : null),
      put: (k, value, seconds) => { cached[k] = { value, until: clock + seconds * 1000 }; },
      remove: k => { delete cached[k]; }
    }) },
    MailApp: { sendEmail: m => mail.push(m), getRemainingDailyQuota: () => 100 },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    ContentService: { MimeType: { JSON: "json" }, createTextOutput: s => ({ setMimeType: () => JSON.parse(s) }) },
    // Drive folders of screenshots: drive[folderId] = [{ name, type, bytes }]
    DriveApp: { getFolderById: id => {
      if (!drive[id]) throw new Error("No folder " + id);
      const files = drive[id].map(f => ({ getName: () => f.name, getMimeType: () => f.type, getBlob: () => ({ getContentType: () => f.type, getBytes: () => f.bytes }) }));
      let i = 0;
      return { getFiles: () => ({ hasNext: () => i < files.length, next: () => files[i++] }) };
    } },
    ScriptApp: { getProjectTriggers: () => [], newTrigger: () => ({ timeBased: () => ({ atDate: () => ({ inTimezone: () => ({ create() {} }) }) }) }) }
  };
  vm.createContext(ctx);
  FILES.forEach(f => vm.runInContext(fs.readFileSync(path.join(__dirname, "../apps-script", f), "utf8"), ctx, { filename: f }));
  ctx.setup();
  const set = (tab, row) => ctx.appendRow(tab, row);
  const post = body => ctx.doPost({ postData: { contents: JSON.stringify(body) } });
  const codeIn = m => /(\d{6})$/.exec(m.subject)[1];
  // Each student signs in the real way, through an emailed code, the first time they make a request.
  const tokens = {};
  const signIn = email => {
    const sent = post({ action: "sendCode", email });
    assert.ok(sent.ok, sent.error);
    return post({ action: "verifyCode", email, code: codeIn(mail[mail.length - 1]) }).data.token;
  };
  return {
    sheets, ctx, set, post, mail, codeIn, drive,
    enrol: (email, cls, number) => set("Students", { Email: email, Class: cls, Number: number }),
    at: iso => { clock = Date.parse(iso); },
    call: (email, action, extra) => post(Object.assign({ action, token: tokens[email] || (tokens[email] = signIn(email)) }, extra))
  };
}

module.exports = { server, fakeSheet, HKT };
