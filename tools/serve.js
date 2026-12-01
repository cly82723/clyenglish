// A local preview of the site, for the teacher's own computer. Test mode (challenge.html?test) works only here.
// Run: node tools/serve.js   then open http://localhost:8000/challenge.html?test
// Test mode can also play a set from the private league bank (outside the repo, so it holds answers safely):
// /league-bank/sets lists them and /league-bank/set?path=...&n=... sends one. The published site has neither.
// The weekly reading's preview (reading.html?test) does the same from <bank>/Reading: /reading-bank/sets, /reading-bank/set
// and /reading-bank/page (an article's numbered page pictures).
const http = require("http");
const fs = require("fs");
const os = require("os");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const PORT = Number(process.env.PORT) || 8000; // another port lets a second checkout preview at the same time
const BANK = process.env.LEAGUE_BANK || path.join(os.homedir(), "cly-league-bank");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".gs": "text/plain", ".css": "text/css", ".json": "application/json",
  ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".ico": "image/x-icon" };

// Every folder under the bank that holds a bank.json, as paths with forward slashes, in name order.
function bankFolders(dir, rel = "") {
  let entries;
  try { entries = fs.readdirSync(path.join(dir, rel), { withFileTypes: true }); } catch (e) { return []; }
  const here = entries.some(e => e.isFile() && e.name === "bank.json") ? [rel] : [];
  const below = entries.filter(e => e.isDirectory()).map(e => e.name).sort()
    .flatMap(name => bankFolders(dir, rel ? rel + "/" + name : name));
  return here.concat(below);
}

function readBank(dir, rel) {
  const base = path.resolve(dir);
  const file = path.resolve(base, rel, "bank.json");
  // Only bank.json files inside the bank folder are read.
  if (!file.startsWith(base + path.sep)) return null;
  try { return JSON.parse(fs.readFileSync(file, "utf8")); } catch (e) { return null; }
}

// One line per set: where it is, and enough to pick it from a list.
function listSets(dir) {
  return bankFolders(dir).flatMap(rel => (readBank(dir, rel) || []).map((s, n) =>
    ({ path: rel, n, week: s.week || "", format: s.format, title: s.title })));
}

// One set as a paper (format and title with its data), or null.
function readSet(dir, rel, n) {
  const sets = readBank(dir, rel);
  const set = sets && sets[Number(n)];
  return set ? Object.assign({ format: set.format, title: set.title }, set.data) : null;
}

// ---------- The weekly reading bank: <bank>/Reading/<folder>/bank.json, with the article's pictures in <folder>/pages ----------
// Made by tools/reading-pages.py; the preview shows them as students will see them. Only this computer can reach them.

function readingFolder(dir, rel) {
  const base = path.resolve(dir, "Reading");
  const folder = path.resolve(base, rel || "");
  return folder.startsWith(base + path.sep) ? folder : null;
}

function pageCount(folder) {
  try { return fs.readdirSync(path.join(folder, "pages")).filter(f => /^\d+\.png$/.test(f)).length; } catch (e) { return 0; }
}

// One line per reading set in the bank: where it is, and its title.
function listReading(dir) {
  return bankFolders(path.join(dir, "Reading")).flatMap(rel => (readBank(path.join(dir, "Reading"), rel) || [])
    .map((e, n) => ({ path: rel, n, week: e.week || "", title: e.set && e.set.title })));
}

// One reading set, with how many page pictures it has, or null.
function readReading(dir, rel, n) {
  const folder = readingFolder(dir, rel), entries = folder && readBank(path.join(dir, "Reading"), rel);
  const entry = entries && entries[Number(n)];
  return entry && entry.set ? Object.assign({ pages: pageCount(folder) }, entry.set) : null;
}

// One page picture, as a file path, or null.
function readingPage(dir, rel, n) {
  const folder = readingFolder(dir, rel);
  const file = folder && path.join(folder, "pages", (Number(n) + 1) + ".png");
  return file && Number.isInteger(Number(n)) && fs.existsSync(file) ? file : null;
}

function sendJson(res, value) {
  if (value === null) { res.writeHead(404); return res.end("Not found"); }
  res.writeHead(200, { "Content-Type": "application/json", "Cache-Control": "no-store" });
  res.end(JSON.stringify(value));
}

function handle(req, res) {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname === "/league-bank/sets") return sendJson(res, listSets(BANK));
  if (url.pathname === "/league-bank/set") return sendJson(res, readSet(BANK, url.searchParams.get("path") || "", url.searchParams.get("n") || 0));
  if (url.pathname === "/reading-bank/sets") return sendJson(res, listReading(BANK));
  if (url.pathname === "/reading-bank/set") return sendJson(res, readReading(BANK, url.searchParams.get("path") || "", url.searchParams.get("n") || 0));
  if (url.pathname === "/reading-bank/page") {
    const page = readingPage(BANK, url.searchParams.get("path") || "", url.searchParams.get("n"));
    if (!page) { res.writeHead(404); return res.end("Not found"); }
    res.writeHead(200, { "Content-Type": "image/png", "Cache-Control": "no-store" });
    return fs.createReadStream(page).pipe(res);
  }
  const file = path.join(ROOT, decodeURIComponent(url.pathname).replace(/^\/+/, "") || "index.html");
  // Only files inside the site folder are served.
  if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end("Not found"); }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
    res.end(data);
  });
}

if (require.main === module) {
  http.createServer(handle).listen(PORT, "127.0.0.1", () =>
    console.log("Preview running. Open http://localhost:" + PORT + "/challenge.html?test  (close this window to stop)"));
}

module.exports = { listSets, readSet, listReading, readReading, readingPage };
