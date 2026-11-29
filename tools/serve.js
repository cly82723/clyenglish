// A local preview of the site, for the teacher's own computer. Test mode (challenge.html?test) works only here.
// Run: node tools/serve.js   then open http://localhost:8000/challenge.html?test
// Test mode can also play a set from the private league bank (outside the repo, so it holds answers safely):
// /league-bank/sets lists them and /league-bank/set?path=...&n=... sends one. The published site has neither.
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

function sendJson(res, value) {
  if (value === null) { res.writeHead(404); return res.end("Not found"); }
  res.writeHead(200, { "Content-Type": "application/json", "Cache-Control": "no-store" });
  res.end(JSON.stringify(value));
}

function handle(req, res) {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname === "/league-bank/sets") return sendJson(res, listSets(BANK));
  if (url.pathname === "/league-bank/set") return sendJson(res, readSet(BANK, url.searchParams.get("path") || "", url.searchParams.get("n") || 0));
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

module.exports = { listSets, readSet };
