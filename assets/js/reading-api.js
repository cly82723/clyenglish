/* CLY English Weekly Recommended Reading: talking to the S.3 or S.4 league web app (apps-script/Reading.gs).
   A student picks their form once; the sign-in is the same one the weekly challenge uses, so a student signed in there
   is already signed in here. With ?test on a local preview (localhost), a stand-in runs in the browser instead: it marks
   with the web app's own rules (ReadingLogic.gs), plays the sample article, and saves nothing anywhere.
   window.CLY_READING resolves to { forms, form(), useForm(f), signedIn(), call(action, extra), test }. */
(function () {
  "use strict";

  // The same web apps and sign-in keys as s3-challenge.html and challenge-api.js.
  var FORMS = {
    "S.3": { webApp: "https://script.google.com/macros/s/AKfycbxQjO4n7zJQQ3uRdamljpWVH6Pb_cUeYVEg_NV8JgNEgai6Dg_R5_k8GyGUmfTXCbtu2g/exec", tokenKey: "cly:s3-league-token" },
    "S.4": { webApp: "https://script.google.com/macros/s/AKfycbyISXddli7FK0eppikCORtBaRSd4LWmBWVu3bUakmInmqZ52-Gf7AMS9WSCX88-Q9Lv/exec", tokenKey: "cly:league-token" }
  };
  var FORM_KEY = "cly:reading-form";
  var OFFLINE = "Can't reach the library. Check your internet connection and try again.";
  var GARBLED = "The library is not answering. Please try again in a minute.";

  function stored(key, value) {
    try {
      if (value === undefined) return localStorage.getItem(key);
      if (value === null) localStorage.removeItem(key); else localStorage.setItem(key, value);
    } catch (e) { /* private browsing: kept for this visit only */ }
    return null;
  }

  // The form already chosen, or the one the student is signed in to from the weekly challenge.
  var form = stored(FORM_KEY);
  if (!FORMS[form]) form = stored(FORMS["S.3"].tokenKey) ? "S.3" : stored(FORMS["S.4"].tokenKey) ? "S.4" : null;
  var tokens = {};
  Object.keys(FORMS).forEach(function (f) { tokens[f] = stored(FORMS[f].tokenKey); });

  function keepToken(t) {
    tokens[form] = t;
    stored(FORMS[form].tokenKey, t || null);
  }

  function call(action, extra) {
    if (!form) return Promise.reject({ message: "Please choose your form first." });
    // A plain string body is sent as text/plain, so the browser skips the CORS preflight Apps Script can't answer.
    var body = JSON.stringify(Object.assign({ action: action, token: tokens[form] }, extra));
    return fetch(FORMS[form].webApp, { method: "POST", body: body })
      .then(function (res) { return res.json().catch(function () { throw { message: GARBLED }; }); }, function () { throw { message: OFFLINE, offline: true }; })
      .then(function (r) {
        if (!r || typeof r.ok !== "boolean") throw { message: GARBLED };
        if (r.ok) {
          if (action === "verifyCode") keepToken(r.data.token);
          if (action === "signOut") keepToken(null);
          return r.data;
        }
        if (r.signIn) keepToken(null);
        // An older web app without the reading requests answers "Unknown request."
        throw { message: /Unknown request/.test(r.error) ? "Weekly reading isn't switched on yet. Please check back soon." : r.error, signIn: !!r.signIn };
      });
  }

  var real = {
    forms: Object.keys(FORMS),
    form: function () { return form; },
    useForm: function (f) { if (FORMS[f]) { form = f; stored(FORM_KEY, f); } },
    signedIn: function () { return !!(form && tokens[form]); },
    call: function (action, extra) {
      // Signing out works offline too: the device simply forgets the sign-in.
      if (action === "signOut") return call(action).catch(function () { keepToken(null); return { signedOut: true }; });
      return call(action, extra);
    },
    test: null
  };

  // ---------- Test mode: a stand-in library in the browser ----------

  function loadRules() {
    var get = function (f) { return fetch(f).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }); };
    return Promise.all([get("apps-script/Logic.gs"), get("apps-script/ReadingLogic.gs"), get("assets/js/data/reading-sample.js")]).then(function (src) {
      var strip = function (s) { return s.replace(/if \(typeof module[\s\S]*$/, ""); };
      return new Function("window", strip(src[0]) + strip(src[1]) + src[2] + "\nreturn { weekId: weekId, weekStartMs: weekStartMs, weekEndMs: weekEndMs, markReading: markReading, " +
        "cleanReadingAnswers: cleanReadingAnswers, publicReading: publicReading, readingKey: readingKey, readingPoints: readingPoints, " +
        "readingStreak: readingStreak, readingLibrary: readingLibrary, sample: window.CLY_READING_SAMPLE };")({});
    }).catch(function () { throw { message: "Test mode couldn't load the reading rules. Open the page from tools/serve.js, not as a file." }; });
  }

  var TEST_CODE = "123456";

  function testLibrary(R) {
    var signedIn = false, rest = false, attempts = {};
    var bankSet = null; // { path, n, set } from the private bank (tools/serve.js), shown as this week's article
    var thisWeek = function () { return R.weekId(Date.now()); };
    var lastWeek = function () { return R.weekId(R.weekStartMs(thisWeek()) - 1); };
    // Last week's article is the sample under another title, so the shelf has a past book to catch up on.
    var sets = function () {
      var list = [{ week: lastWeek(), set: Object.assign({}, R.sample, { title: "Last Week's Article (sample)", topic: "Health" }) }];
      if (!rest) list.push({ week: thisWeek(), set: bankSet ? bankSet.set : R.sample });
      return list;
    };
    var setFor = function (week) {
      var s = sets().filter(function (x) { return x.week === week; })[0];
      if (!s) throw { message: week > thisWeek() ? "That article isn't out yet." : "There was no article that week." };
      return s.set;
    };
    var attemptMap = function () {
      var out = {};
      Object.keys(attempts).forEach(function (w) { out[w] = { firstScore: attempts[w].firstTry, outOf: attempts[w].outOf, points: attempts[w].points }; });
      return out;
    };
    var streak = function () {
      var onTime = Object.keys(attempts).filter(function (w) { return attempts[w].onTime && w !== thisWeek(); });
      return R.readingStreak(onTime, sets().map(function (s) { return s.week; }), thisWeek(), !!(attempts[thisWeek()] && attempts[thisWeek()].onTime));
    };
    var total = function () { return Object.keys(attempts).reduce(function (n, w) { return n + attempts[w].points; }, 0); };

    var actions = {
      sendCode: function (b) {
        var typed = String(b.email || "").trim().toLowerCase();
        if (!typed) throw { message: "Please type your school email." };
        return { sent: true, email: typed.indexOf("@") < 0 ? typed + "@kings.edu.hk" : typed };
      },
      verifyCode: function (b) {
        if (String(b.code || "").replace(/\s/g, "") !== TEST_CODE) throw { message: "That code isn't right. In test mode the code is " + TEST_CODE + "." };
        signedIn = true;
        return { token: "test", label: "3C-12" };
      },
      signOut: function () { signedIn = false; return { signedOut: true }; },
      readingMe: function () {
        var list = sets().map(function (s) { return { week: s.week, title: s.set.title, topic: s.set.topic, link: s.set.link }; });
        return { student: { label: form === "S.4" ? "4C-12" : "3C-12" }, week: { id: thisWeek(), closesAt: R.weekEndMs(thisWeek()) },
          library: R.readingLibrary(list, attemptMap(), thisWeek()), streak: streak(), points: total(), read: Object.keys(attempts).length };
      },
      readingOpen: function (b) {
        var set = setFor(b.week), a = attempts[b.week];
        var fromBank = bankSet && set === bankSet.set;
        var out = { week: b.week, set: R.publicReading(set), images: fromBank ? set.pages : 0, article: fromBank ? null : set.article, done: !!a };
        if (a) {
          var marked = R.markReading(set, a.answers);
          Object.assign(out, { answers: a.answers, right: marked.right, score: marked.score, key: R.readingKey(set), firstTry: a.firstTry, points: a.points, tries: a.tries });
        }
        return out;
      },
      // the bank's page pictures, served by tools/serve.js on this computer only
      readingImage: function (b) {
        if (!bankSet || b.week !== thisWeek()) throw { message: "Test mode shows the sample article as text, not pictures." };
        return { n: b.n, of: bankSet.set.pages, data: "reading-bank/page?path=" + encodeURIComponent(bankSet.path) + "&n=" + b.n };
      },
      readingSubmit: function (b) {
        var set = setFor(b.week), answers = R.cleanReadingAnswers(set, b.answers), marked = R.markReading(set, answers);
        if (Object.keys(answers).length < Math.ceil(marked.outOf / 2)) throw { message: "Answer at least half the questions before you check." };
        var a = attempts[b.week], firstEver = !Object.keys(attempts).length, earned = 0;
        if (a) { a.tries += 1; a.answers = answers; }
        else {
          var onTime = b.week === thisWeek();
          earned = R.readingPoints(marked.score, marked.outOf, onTime);
          attempts[b.week] = { firstTry: marked.score, outOf: marked.outOf, points: earned, onTime: onTime, tries: 1, answers: answers };
        }
        return { score: marked.score, outOf: marked.outOf, right: marked.right, key: R.readingKey(set), answers: answers,
          earned: earned, retry: !!a, firstEver: firstEver, streak: streak(), points: total() };
      }
    };

    return {
      forms: Object.keys(FORMS),
      form: function () { return form; },
      useForm: function (f) { if (FORMS[f]) form = f; },
      signedIn: function () { return signedIn && !!form; },
      call: function (action, extra) {
        return new Promise(function (resolve, reject) {
          // A short pause, like a real round trip, so loading states show up in testing.
          setTimeout(function () {
            try {
              if (action !== "sendCode" && action !== "verifyCode" && !signedIn) throw { message: "Please sign in with your school email.", signIn: true };
              resolve(JSON.parse(JSON.stringify(actions[action](extra || {}))));
            } catch (err) { reject(err && err.message ? err : { message: String(err) }); }
          }, 250);
        });
      },
      test: {
        code: TEST_CODE,
        rest: function () { return rest; },
        toggleRest: function () { rest = !rest; },
        reset: function () { attempts = {}; rest = false; },
        bankSets: function () {
          return fetch("reading-bank/sets").then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; });
        },
        bankSet: function () { return bankSet ? bankSet.path + "#" + bankSet.n : ""; },
        useSet: function (s) {
          if (!s) { bankSet = null; attempts = {}; return Promise.resolve(); }
          return fetch("reading-bank/set?path=" + encodeURIComponent(s.path) + "&n=" + s.n).then(function (r) {
            if (!r.ok) throw { message: "That set couldn't be loaded from the reading bank." };
            return r.json();
          }).then(function (set) { bankSet = { path: s.path, n: s.n, set: set }; attempts = {}; rest = false; });
        }
      }
    };
  }

  // Test mode is for the teacher's own computer only (tools/serve.js); on the published site ?test does nothing.
  var testing = /[?&]test\b/.test(location.search) && /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  if (testing) form = null;
  window.CLY_READING = testing ? loadRules().then(testLibrary) : Promise.resolve(real);
})();
