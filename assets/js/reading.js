/* CLY English Weekly Recommended Reading (reading.html): the library students use.
   Pick a form → sign in (the weekly challenge's sign-in) → the library: this week's article, the student's shelf,
   streak and points, then every past article on a shelf for its topic → an article: the newspaper's screenshots,
   a link to the original, and DSE-style closed questions, marked at once. No clock: it's practice.
   Talks to the web app through assets/js/reading-api.js; marking rules are in apps-script/ReadingLogic.gs. */
(function () {
  "use strict";
  var h = CLY.h, clear = CLY.clear;
  var root = document.getElementById("reading");
  var testBar = h("div");
  root.parentNode.insertBefore(testBar, root);

  var RESEND_WAIT_S = 60;
  var LETTERS = "ABCD";
  var HEADINGS = {
    tfng: ["True, False or Not given", "Decide whether each statement agrees with the article (True), disagrees with it (False), or the article doesn't say (Not given)."],
    mc: ["Multiple choice", "Choose the best answer."],
    word: ["Find the word", "Copy the word or phrase from the article. Spell it exactly."],
    order: ["Order of events", "Number the events 1 to 4 in the order they happened."],
    match: ["Matching", "Choose the best match for each one."],
    summary: ["Summary", "Complete the summary. Each blank gives the first letter and a clue. One word unless the clue says otherwise."]
  };
  var TFNG = [["T", "True"], ["F", "False"], ["NG", "Not given"]];

  var L = null;           // the library connection (reading-api.js)
  var cleanups = [];
  function every(ms, fn) { var t = setInterval(fn, ms); cleanups.push(function () { clearInterval(t); }); }

  function view(build) {
    cleanups.splice(0).forEach(function (stop) { stop(); });
    clear(root);
    build(root);
  }
  function loading(text) { view(function (el) { el.appendChild(h("p", { class: "meta loading", role: "status" }, text || "Loading…")); }); }
  function problem(err, retry) {
    if (err && err.signIn) return signIn(err.message);
    view(function (el) {
      el.appendChild(h("div", { class: "tip problem", role: "alert" },
        h("p", null, (err && err.message) || "Something went wrong."),
        h("div", { class: "actions" }, h("button", { type: "button", class: "btn", onclick: retry || home }, "Try again"))));
    });
  }
  function toTop() { window.scrollTo({ top: 0, behavior: "auto" }); }

  // ---------- Small formats ----------

  var plural = function (n, word) { return n + " " + word + (n === 1 ? "" : "s"); };
  function weekName(id) {
    var d = new Date(Date.parse(id + "T00:00:00Z"));
    return isNaN(d) ? id : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
  }

  // ---------- Pick a form, then sign in ----------

  function intro() {
    return h("p", { class: "lead" }, "A new newspaper article every Monday, with DSE-style reading questions. No clock: read it when you like, check your answers, and fill your shelf.");
  }

  function pickForm() {
    view(function (el) {
      el.appendChild(intro());
      el.appendChild(h("section", { class: "signin", "aria-labelledby": "pick-form" },
        h("h2", { id: "pick-form" }, "Which form are you in?"),
        h("p", { class: "meta" }, "You sign in with the same school email as the weekly challenge."),
        h("div", { class: "actions form-pick" }, L.forms.map(function (f) {
          return h("button", { type: "button", class: "btn", onclick: function () { L.useForm(f); home(); } }, f);
        }))));
      el.appendChild(howItWorks());
    });
  }

  function howItWorks() {
    var step = function (what, detail) { return h("li", null, h("strong", null, what), h("span", null, detail)); };
    return h("section", { class: "how", "aria-labelledby": "how" },
      h("h2", { id: "how" }, "How it works"),
      h("ol", { class: "skeleton" },
        step("Read this week's article", "A new one every Monday, from Young Post. Read it here or on the newspaper's site."),
        step("Answer about 10 questions", "The same kinds as DSE Paper 1: True / False / Not given, multiple choice, finding words, and a summary to complete."),
        step("Earn points", "10 points for finishing this week's article by Sunday night, and up to 10 more for your first try. An older article earns 5. Trying again is for practice and earns no points."),
        step("Keep your streak", "Finish the article every week to build a streak. In a rest week there's no article, and your streak is safe."),
        step("Fill your shelf", "Every article you finish goes on your shelf. Missed one? Catch up from the library.")));
  }

  function privacy() {
    return h("p", { class: "meta privacy" }, "What's kept: your school email, class, class number and results, in your teacher's Google Sheet. Everything is deleted by 31 August. Articles are shown for your class's reading practice only and belong to their newspaper.");
  }

  function field(id, label, input, button, help) {
    input.id = id;
    return [h("label", { class: "field-label", for: id }, label), h("div", { class: "row" }, input, button), help ? h("p", { class: "meta" }, help) : null];
  }

  function signIn(note, calm) {
    if (!L.form()) return pickForm();
    view(function (el) {
      var msg = h("p", { class: calm ? "meta" : "warn", role: "alert" }, note || "");
      var email = h("input", { type: "text", inputmode: "email", autocomplete: "email", autocapitalize: "off", spellcheck: "false", placeholder: "e.g. s12345@kings.edu.hk" });
      var send = h("button", { type: "submit", class: "btn" }, "Email me a code");
      var form = h("form", { class: "signin", novalidate: true, onsubmit: function (e) {
        e.preventDefault();
        if (!email.value.trim()) { msg.textContent = "Please type your school email."; email.focus(); return; }
        send.disabled = true; send.textContent = "Sending…"; msg.textContent = "";
        L.call("sendCode", { email: email.value }).then(function (d) { codeStep(d.email); }, function (err) {
          send.disabled = false; send.textContent = "Email me a code"; msg.textContent = err.message;
        });
      } },
        h("h2", null, "Sign in · " + L.form()),
        field("reading-email", "Your school email", email, send, "Just the part before the @ is enough."), msg,
        h("p", { class: "actions-line" }, h("button", { type: "button", class: "link-btn", onclick: pickForm }, "Not in " + L.form() + "? Change form")));
      el.appendChild(intro());
      el.appendChild(form);
      el.appendChild(howItWorks());
      el.appendChild(privacy());
      email.focus({ preventScroll: true });
    });
  }

  function codeStep(address) {
    view(function (el) {
      var msg = h("p", { class: "warn", role: "alert" });
      var code = h("input", { type: "text", inputmode: "numeric", autocomplete: "one-time-code", maxlength: "7", placeholder: "6 digits", class: "code" });
      var go = h("button", { type: "submit", class: "btn" }, "Sign in");
      var resend = h("button", { type: "button", class: "link-btn", disabled: true, onclick: function () {
        resend.disabled = true;
        L.call("sendCode", { email: address }).then(function () { msg.textContent = "A new code is on its way."; wait(); }, function (err) { msg.textContent = err.message; resend.disabled = false; });
      } });
      function wait() {
        var left = RESEND_WAIT_S;
        resend.textContent = "Send a new code in " + left + "s";
        every(1000, function () {
          left -= 1;
          resend.textContent = left > 0 ? "Send a new code in " + left + "s" : "Send a new code";
          if (left === 0) resend.disabled = false;
        });
      }
      var form = h("form", { class: "signin", novalidate: true, onsubmit: function (e) {
        e.preventDefault();
        if (!code.value.trim()) { msg.textContent = "Please type the 6-digit code from the email."; code.focus(); return; }
        go.disabled = true; go.textContent = "Signing in…"; msg.textContent = "";
        L.call("verifyCode", { email: address, code: code.value }).then(function () { home(); }, function (err) {
          go.disabled = false; go.textContent = "Sign in"; msg.textContent = err.message; code.select();
        });
      } },
        h("h2", null, "Check your email"),
        h("p", null, "We've emailed a 6-digit code to ", h("strong", null, address), ". It can take a minute to arrive, so check your spam folder too. The code works for 10 minutes."),
        field("reading-code", "Code", code, go), msg,
        h("p", { class: "actions-line" }, resend, " · ", h("button", { type: "button", class: "link-btn", onclick: function () { signIn(); } }, "Use a different email")));
      // A code filled in by the keyboard's email suggestion (or pasted) signs in straight away.
      code.addEventListener("input", function () {
        if (/^\d{6}$/.test(code.value.replace(/\s/g, "")) && !go.disabled) go.click();
      });
      el.appendChild(form);
      wait();
      code.focus({ preventScroll: true });
    });
  }

  function signOut() {
    loading("Signing out…");
    L.call("signOut").then(function () { signIn("You've signed out.", true); }, function () { signIn(); });
  }

  // ---------- The library ----------

  // fresh: the week of a book that has just gone on the shelf, so it drops into place once.
  function home(fresh) {
    if (!L.form()) return pickForm();
    if (!L.signedIn()) return signIn();
    loading();
    L.call("readingMe").then(function (me) {
      view(function (el) {
        el.appendChild(h("div", { class: "who" },
          h("p", null, "Signed in as ", h("strong", null, me.student.label)),
          h("button", { type: "button", class: "link-btn", onclick: signOut }, "Sign out")));
        el.appendChild(thisWeek(me));
        el.appendChild(myReading(me));
        el.appendChild(shelves(me, fresh));
        el.appendChild(h("details", { class: "see-examples points-help" }, h("summary", { class: "field-label" }, "How points and streaks work"), howItWorks()));
        el.appendChild(privacy());
      });
    }, function (err) { problem(err, function () { home(fresh); }); });
  }

  function thisWeek(me) {
    var cur = me.library.thisWeek;
    var box = h("section", { class: "this-week", "aria-labelledby": "this-week" }, h("h2", { id: "this-week" }, "This week"));
    if (!cur) {
      box.appendChild(h("div", { class: "tip rest-week" },
        h("p", null, h("strong", null, "Rest week."), " There's no new article this week, so your streak is safe."),
        h("p", null, me.library.topics.length ? "Catch up on an article from the library below. Each one you haven't read earns 5 points." : "The first article arrives on Monday.")));
      return box;
    }
    var card = h("div", { class: "article-card" + (cur.done ? " done" : "") },
      h("p", { class: "field-label" }, cur.topic + " · out " + weekName(cur.week)),
      h("h3", null, cur.title));
    if (cur.done) {
      card.appendChild(h("p", { class: "result-line" }, "Read. First try: ", h("strong", null, cur.score + " / " + cur.outOf), " · " + plural(cur.points, "point")));
      card.appendChild(h("div", { class: "actions" }, h("button", { type: "button", class: "btn-quiet", onclick: function () { openArticle(cur.week); } }, "Look again")));
    } else {
      card.appendChild(h("p", null, "Finish it by Sunday 23:59 for 10 points, plus up to 10 more for your first try."));
      card.appendChild(h("div", { class: "actions" }, h("button", { type: "button", class: "btn", onclick: function () { openArticle(cur.week); } }, "Read and answer")));
    }
    box.appendChild(card);
    return box;
  }

  function myReading(me) {
    var st = me.streak, n = st.current, next;
    var doneThisWeek = !!(me.library.thisWeek && me.library.thisWeek.done);
    if (!me.library.thisWeek) next = "It's a rest week, so it's safe. The next article comes out on Monday.";
    else if (n > 0) next = doneThisWeek ? "Come back next Monday to make it " + (n + 1) + "." : "Finish this week's article to make it " + (n + 1) + ".";
    else if (st.best > 0) next = "Finish this week's article to start a new one. Your best is " + plural(st.best, "week") + ".";
    else next = "Finish the article every week to build one.";
    return h("section", { class: "my-reading", "aria-labelledby": "my-reading" },
      h("h2", { id: "my-reading" }, "Your reading"),
      h("ul", { class: "facts", "aria-label": "Your reading at a glance" },
        h("li", null, h("strong", null, String(me.read)), h("span", null, me.read === 1 ? "article read" : "articles read")),
        h("li", null, h("strong", null, String(n)), h("span", null, n === 1 ? "week in a row" : "weeks in a row")),
        h("li", null, h("strong", null, String(me.points)), h("span", null, "points"))),
      h("p", { class: "streak" + (n > 0 ? " on" : "") }, h("strong", null, n > 0 ? "Streak: " + plural(n, "week") + "." : "Streak: none yet."), " ", h("span", null, next)),
      me.read === 0 ? h("p", { class: "meta" }, "Your shelf is empty. Read this week's article to put your first book on it.") : null);
  }

  // One shelf per topic, books newest first. A read book is filled and ticked; nobody else sees your shelf.
  function shelves(me, fresh) {
    var topics = me.library.topics;
    var sec = h("section", { class: "library", "aria-labelledby": "library" }, h("h2", { id: "library" }, "The library"));
    if (!topics.length) { sec.appendChild(h("p", null, "The shelves fill up as the weeks go by. The first article arrives on Monday.")); return sec; }
    sec.appendChild(h("p", { class: "meta" }, "Every article so far, by topic. Tap one to read it. Only you can see which ones you've read."));
    topics.forEach(function (t) {
      var read = t.sets.filter(function (s) { return s.done; }).length;
      sec.appendChild(h("div", { class: "shelf-row" },
        h("h3", null, t.topic, " ", h("span", { class: "shelf-count" }, read + " of " + t.sets.length + " read")),
        h("ul", { class: "shelf" }, t.sets.map(function (s) {
          return h("li", null, h("button", { type: "button", class: "book" + (s.done ? " read" : "") + (s.week === fresh ? " new" : "") + (s.current ? " current" : ""),
            onclick: function () { openArticle(s.week); } },
            h("span", { class: "book-week" }, s.current ? "This week" : weekName(s.week)),
            h("span", { class: "book-title" }, s.title),
            h("span", { class: "book-state" }, s.done ? "Read · " + s.score + "/" + s.outOf : "Not read yet")));
        }))));
    });
    return sec;
  }

  // ---------- An article ----------

  function openArticle(week) {
    loading("Opening the article…");
    toTop();
    L.call("readingOpen", { week: week }).then(function (d) { articleView(d); }, function (err) { problem(err, function () { openArticle(week); }); });
  }

  function draftKey(week) { return "cly:reading-draft:" + L.form() + ":" + week; }
  function draft(week, answers) {
    try {
      if (answers === undefined) return JSON.parse(localStorage.getItem(draftKey(week)) || "{}");
      if (answers === null) localStorage.removeItem(draftKey(week)); else localStorage.setItem(draftKey(week), JSON.stringify(answers));
    } catch (e) { /* storage blocked: answers last until the page closes */ }
    return {};
  }

  // result: a fresh mark from readingSubmit, shown at the top; otherwise a finished article shows its last marked try.
  function articleView(d, result) {
    view(function (el) {
      var set = d.set;
      // a book that has just gone on the shelf drops into place when the library opens
      var back = function () { home(result && !result.retry ? d.week : undefined); };
      el.appendChild(h("p", { class: "back-line" }, h("button", { type: "button", class: "link-btn", onclick: back }, "← Back to the library")));
      el.appendChild(h("div", { class: "article-head" },
        h("p", { class: "field-label" }, (set.topic ? set.topic + " · " : "") + "out " + weekName(d.week)),
        h("h2", null, set.title),
        h("p", { class: "credit" }, "From ", h("cite", null, set.source), ". ",
          set.link ? h("a", { href: set.link, target: "_blank", rel: "noopener" }, "Read it on their site") : null)));
      var layout = h("div", { class: "reader" });
      layout.appendChild(articlePane(d));
      var marked = result || (d.done ? { answers: d.answers, right: d.right, key: d.key, score: d.score, outOf: set.outOf } : null);
      layout.appendChild(questionsPane(d, marked, result, back));
      el.appendChild(layout);
    });
  }

  // The screenshots, fetched one at a time so the first page shows while the rest load.
  function articlePane(d) {
    var pane = h("section", { class: "article", "aria-label": "The article" });
    if (d.article) {
      // test mode: the sample article as numbered paragraphs
      pane.appendChild(h("ol", { class: "article-text" }, d.article.map(function (p) { return h("li", null, p); })));
      return pane;
    }
    if (!d.images) {
      pane.appendChild(h("p", { class: "tip" }, "The pictures of this article aren't ready. ", d.set.link ? h("a", { href: d.set.link, target: "_blank", rel: "noopener" }, "Read it on the newspaper's site") : null, " and then answer the questions."));
      return pane;
    }
    var pages = h("div", { class: "pages" }), loaded = [];
    pane.appendChild(h("p", { class: "meta zoom-hint" }, "Tap a page to read it full size."));
    pane.appendChild(pages);
    var next = function (n) {
      if (n >= d.images) return;
      var spot = h("p", { class: "meta loading", role: "status" }, "Loading page " + (n + 1) + " of " + d.images + "…");
      pages.appendChild(spot);
      L.call("readingImage", { week: d.week, n: n }).then(function (img) {
        loaded[n] = img.data;
        pages.replaceChild(h("button", { type: "button", class: "page-zoom", "aria-label": "Page " + (n + 1) + " of " + d.images + ": open it full size",
          onclick: function () { zoom(loaded, n, d.images); } },
          h("img", { src: img.data, alt: "", loading: "lazy" })), spot);
        next(n + 1);
      }, function (err) {
        if (err.signIn) return signIn(err.message);
        spot.className = "warn";
        spot.textContent = err.message + " ";
        spot.appendChild(h("button", { type: "button", class: "link-btn", onclick: function () { pages.removeChild(spot); next(n); } }, "Try again"));
      });
    };
    next(0);
    return pane;
  }

  // One page full size, over the library: wide enough to read, scrolled and pinched like any picture.
  // Previous and Next move between the pages; Close, Escape or the phone's back gesture on the dialog closes it.
  function zoom(sources, n, total) {
    var opener = document.activeElement;
    var img = h("img", { alt: "" });
    var count = h("p", { class: "zoom-count", "aria-live": "polite" });
    var scroller = h("div", { class: "zoom-page" }, img);
    var prev = h("button", { type: "button", class: "btn-quiet" }, "Previous");
    var nextBtn = h("button", { type: "button", class: "btn-quiet" }, "Next");
    var close = h("button", { type: "button", class: "btn" }, "Close");
    var box = h("dialog", { class: "zoom", "aria-label": "Article page" },
      h("div", { class: "zoom-bar" }, count, h("div", { class: "zoom-actions" }, prev, nextBtn, close)), scroller);
    function show(k) {
      n = k;
      img.src = sources[k];
      img.alt = "Page " + (k + 1) + " of " + total + " of the article";
      count.textContent = "Page " + (k + 1) + " of " + total;
      prev.disabled = k === 0;
      nextBtn.disabled = k >= total - 1 || !sources[k + 1];
      scroller.scrollTo(0, 0);
    }
    prev.addEventListener("click", function () { show(n - 1); });
    nextBtn.addEventListener("click", function () { show(n + 1); });
    close.addEventListener("click", function () { box.close(); });
    box.addEventListener("close", function () {
      box.remove();
      document.documentElement.classList.remove("zoomed");
      if (opener && opener.focus) opener.focus({ preventScroll: true });
    });
    document.body.appendChild(box);
    document.documentElement.classList.add("zoomed");
    show(n);
    box.showModal();
    close.focus();
  }

  function questionsPane(d, marked, fresh, back) {
    var set = d.set, pane = h("section", { class: "questions", "aria-labelledby": "questions-title" });
    pane.appendChild(h("h2", { id: "questions-title" }, "Questions"));
    if (fresh) pane.appendChild(resultBox(fresh));
    else if (marked) pane.appendChild(h("div", { class: "scoreboard" },
      h("p", { class: "score" }, "Your last try: " + marked.score + " / " + marked.outOf),
      h("p", null, "First try " + d.firstTry + " / " + set.outOf + " · " + plural(d.points, "point") + (d.tries > 1 ? " · " + d.tries + " tries" : ""))));
    var answers = marked ? marked.answers : draft(d.week);
    var form = renderItems(set, answers, marked, function (a) { draft(d.week, a); });
    pane.appendChild(form.el);
    var msg = h("p", { class: "warn", role: "alert" });
    var check = h("button", { type: "button", class: "btn" }, "Check my answers");
    var warned = false;
    check.addEventListener("click", function () {
      var a = form.collect(), blanks = form.blanks(a);
      if (blanks && !warned) {
        warned = true;
        msg.textContent = plural(blanks, "question") + (blanks === 1 ? " is" : " are") + " still blank. Press again to check anyway.";
        return;
      }
      check.disabled = true; check.textContent = "Checking…"; msg.textContent = "";
      L.call("readingSubmit", { week: d.week, answers: a }).then(function (r) {
        draft(d.week, null);
        var after = Object.assign({}, d, { done: true, firstTry: r.retry ? d.firstTry : r.score, points: r.retry ? d.points : r.earned, tries: (d.tries || 0) + 1 });
        articleView(after, r);
        toTop();
      }, function (err) {
        if (err.signIn) return signIn(err.message);
        check.disabled = false; check.textContent = "Check my answers"; msg.textContent = err.message;
      });
    });
    if (marked) {
      pane.appendChild(h("div", { class: "actions" },
        h("button", { type: "button", class: "btn", onclick: function () { articleView(Object.assign({}, d, { done: false, answers: null })); } }, "Try again (no points)"),
        h("button", { type: "button", class: "btn-quiet", onclick: back }, "Back to the library")));
    } else {
      pane.appendChild(h("div", { class: "actions" }, check));
      pane.appendChild(msg);
      pane.appendChild(h("p", { class: "meta" }, d.done ? "You've finished this one, so this try is for practice and earns no points." : "Your answers are kept on this device until you check them."));
    }
    return pane;
  }

  function resultBox(r) {
    var lines = [h("p", { class: "score" }, r.score + " / " + r.outOf)];
    if (r.retry) lines.push(h("p", null, "Practice try: no points this time. Your first try still counts."));
    else lines.push(h("p", null, h("strong", null, "+" + plural(r.earned, "point")), r.earned > 5 ? " for this week's article." : " for catching up on a past article."));
    if (r.firstEver) lines.push(h("p", { class: "first-book" }, h("strong", null, "Your first book is on the shelf!"), " Come back every Monday for the next one."));
    if (!r.retry && r.streak.current > 0) lines.push(h("p", { class: "streak on" }, h("strong", null, "Streak: " + plural(r.streak.current, "week") + "."), " See you next Monday."));
    lines.push(h("p", { class: "meta" }, "Ticks and crosses are on each question below, with the right answers."));
    return h("div", { class: "scoreboard", role: "status" }, lines);
  }

  // ---------- The questions ----------

  // Draws every item, grouped under a heading per question type. answers fill them in; marked shows ticks, crosses and the key.
  // onChange gets the answers after every change. Returns { el, collect, blanks }.
  function renderItems(set, answers, marked, onChange) {
    var el = h("div", { class: "items" }), getters = [], n = 0;
    var changed = function () { if (!marked) onChange(collect()); };
    set.items.forEach(function (it, i) {
      if (i === 0 || set.items[i - 1].type !== it.type) {
        el.appendChild(h("div", { class: "item-head" }, h("h3", null, HEADINGS[it.type][0]), h("p", { class: "meta" }, HEADINGS[it.type][1])));
      }
      n += 1;
      var made = ITEMS[it.type](it, i, n, answers || {}, marked, changed);
      el.appendChild(made.el);
      getters.push(made.get);
    });
    function collect() {
      var out = {};
      getters.forEach(function (g) { Object.assign(out, g()); });
      return out;
    }
    // how many marks have no answer
    function blanks(a) {
      var ids = [];
      set.items.forEach(function (it, i) {
        if (it.type === "match") it.prompts.forEach(function (_, j) { ids.push(i + "." + j); });
        else if (it.type === "summary") it.parts.filter(function (p) { return typeof p === "object"; }).forEach(function (_, j) { ids.push(i + "." + j); });
        else ids.push(String(i));
      });
      return ids.filter(function (id) { var v = a[id]; return v == null || v === "" || (Array.isArray(v) && v.indexOf(-1) >= 0); }).length;
    }
    return { el: el, collect: collect, blanks: blanks };
  }

  function skillTag(it) { return it.skill ? h("span", { class: "skill" }, it.skill) : null; }
  function paraTag(it) { return it.para ? h("span", { class: "para" }, "Paragraph " + it.para) : null; }
  function keyLine(marked, id) {
    if (!marked || marked.right[id]) return null;
    return h("p", { class: "key" }, h("strong", null, "Answer: "), marked.key[id]);
  }
  function stateOf(marked, id) { return marked ? (marked.right[id] ? " right" : " wrong") : ""; }

  // Buttons where one is picked (True/False/Not given, A–D). Marked: the pick is ticked or crossed.
  function pickOne(id, options, chosen, marked, changed) {
    var value = chosen == null ? "" : String(chosen);
    var buttons = options.map(function (o) {
      var b = h("button", { type: "button", class: "choice", "aria-pressed": String(value === o[0]), disabled: !!marked }, o[1]);
      if (marked && value === o[0]) b.classList.add(marked.right[id] ? "right" : "crossed");
      b.addEventListener("click", function () {
        value = o[0];
        buttons.forEach(function (x, k) { x.setAttribute("aria-pressed", String(options[k][0] === value)); });
        changed();
      });
      return b;
    });
    return { el: h("div", { class: "choices", role: "group" }, buttons), get: function () { return value; } };
  }

  var ITEMS = {
    tfng: function (it, i, n, a, marked, changed) {
      var id = String(i), pick = pickOne(id, TFNG, a[id], marked, changed);
      return { el: h("div", { class: "question" + stateOf(marked, id) },
        h("p", { class: "question-text" }, h("span", { class: "n" }, n), it.statement, " ", paraTag(it)),
        pick.el, keyLine(marked, id), skillTag(it)),
        get: function () { var v = pick.get(); return v ? { [id]: v } : {}; } };
    },
    mc: function (it, i, n, a, marked, changed) {
      var id = String(i);
      var pick = pickOne(id, it.options.map(function (o, k) { return [String(k), [h("b", null, LETTERS[k]), o]]; }), a[id], marked, changed);
      return { el: h("div", { class: "question" + stateOf(marked, id) },
        h("p", { class: "question-text" }, h("span", { class: "n" }, n), it.question, " ", paraTag(it)),
        pick.el, keyLine(marked, id), skillTag(it)),
        get: function () { var v = pick.get(); return v !== "" ? { [id]: v } : {}; } };
    },
    word: function (it, i, n, a, marked, changed) {
      var id = String(i);
      var input = h("input", { type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", value: a[id] || "", disabled: !!marked, "aria-label": "Answer to question " + n });
      input.addEventListener("input", changed);
      return { el: h("div", { class: "question" + stateOf(marked, id) },
        h("p", { class: "question-text" }, h("span", { class: "n" }, n), it.question),
        h("p", { class: "blank" + stateOf(marked, id) }, input), keyLine(marked, id), skillTag(it)),
        get: function () { return input.value.trim() ? { [id]: input.value.trim() } : {}; } };
    },
    order: function (it, i, n, a, marked, changed) {
      var id = String(i), given = Array.isArray(a[id]) ? a[id] : [];
      // given lists event indexes by position; each event shows the position it is in
      var selects = it.events.map(function (ev, e) {
        var pos = given.indexOf(e);
        var sel = h("select", { disabled: !!marked, "aria-label": "Order of: " + ev },
          h("option", { value: "" }, "–"), it.events.map(function (_, p) { return h("option", { value: String(p), selected: pos === p }, String(p + 1)); }));
        sel.addEventListener("change", changed);
        return h("li", null, sel, h("span", null, ev));
      });
      return { el: h("div", { class: "question order" + stateOf(marked, id) },
        h("p", { class: "question-text" }, h("span", { class: "n" }, n), it.question),
        h("ul", { class: "order-list" }, selects), keyLine(marked, id), skillTag(it)),
        get: function () {
          var out = it.events.map(function () { return -1; }), any = false;
          selects.forEach(function (li, e) { var v = li.querySelector("select").value; if (v !== "") { any = true; if (out[Number(v)] === -1) out[Number(v)] = e; } });
          return any ? { [id]: out } : {};
        } };
    },
    match: function (it, i, n, a, marked, changed) {
      var rows = it.prompts.map(function (p, j) {
        var id = i + "." + j;
        var sel = h("select", { disabled: !!marked, "aria-label": p },
          h("option", { value: "" }, "Choose…"), it.options.map(function (o, k) { return h("option", { value: String(k), selected: String(a[id]) === String(k) }, LETTERS.charAt(k) || String(k + 1), ". ", o); }));
        sel.addEventListener("change", changed);
        return { id: id, sel: sel, el: h("li", { class: stateOf(marked, id).trim() || null }, h("span", { class: "match-prompt" }, p), sel, keyLine(marked, id)) };
      });
      return { el: h("div", { class: "question match" },
        h("p", { class: "question-text" }, h("span", { class: "n" }, n), it.question),
        h("ul", { class: "match-list" }, rows.map(function (r) { return r.el; })), skillTag(it)),
        get: function () { var out = {}; rows.forEach(function (r) { if (r.sel.value !== "") out[r.id] = r.sel.value; }); return out; } };
    },
    summary: function (it, i, n, a, marked, changed) {
      var inputs = [], b = 0, keys = [];
      var text = it.parts.map(function (p) {
        if (typeof p !== "object") return p;
        var id = i + "." + b; b += 1;
        var input = h("input", { type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", value: a[id] || "", disabled: !!marked, "aria-label": "Blank " + b + ", starts with " + p.first + (p.hint ? ", " + p.hint : "") });
        input.addEventListener("input", changed);
        inputs.push({ id: id, input: input });
        if (marked && !marked.right[id]) keys.push(h("li", null, "(" + b + ") " + marked.key[id]));
        return h("span", { class: "blank" + stateOf(marked, id) }, h("sup", null, String(b)), h("span", { class: "given" }, p.first), input, p.hint ? h("span", { class: "pos" }, "(" + p.hint + ")") : null);
      });
      return { el: h("div", { class: "question summary-item" },
        h("p", { class: "question-text" }, h("span", { class: "n" }, n), "Complete the summary."),
        h("div", { class: "passage" }, h("p", null, text)),
        keys.length ? h("div", { class: "key" }, h("strong", null, "Answers: "), h("ul", null, keys)) : null, skillTag(it)),
        get: function () { var out = {}; inputs.forEach(function (x) { if (x.input.value.trim()) out[x.id] = x.input.value.trim(); }); return out; } };
    }
  };

  // ---------- Test bar (test mode only) ----------

  function drawTestBar() {
    if (!L.test) return;
    clear(testBar);
    testBar.className = "test-bar";
    testBar.appendChild(h("p", null, h("strong", null, "Test mode."), " Nothing is saved. Code: " + L.test.code + ". "));
    // a set from the private reading bank, with its page pictures, as students would see it
    var picker = h("select", { "aria-label": "Article to preview" }, h("option", { value: "" }, "The sample article"));
    picker.addEventListener("change", function () {
      var s = picker.value ? JSON.parse(picker.value) : null;
      L.test.useSet(s).then(function () { home(); }, function (err) { problem(err); });
    });
    L.test.bankSets().then(function (sets) {
      sets.forEach(function (s) {
        var o = h("option", { value: JSON.stringify(s) }, (s.week ? s.week + " · " : "") + s.title);
        if (L.test.bankSet() === s.path + "#" + s.n) o.selected = true;
        picker.appendChild(o);
      });
    });
    testBar.appendChild(h("p", { class: "test-pick" }, h("label", null, "Preview: ", picker)));
    testBar.appendChild(h("div", { class: "actions" },
      h("button", { type: "button", class: "btn-quiet", onclick: function () { L.test.toggleRest(); drawTestBar(); home(); } }, L.test.rest() ? "End the rest week" : "Make it a rest week"),
      h("button", { type: "button", class: "btn-quiet", onclick: function () { L.test.reset(); drawTestBar(); home(); } }, "Start again")));
  }

  window.CLY_READING.then(function (lib) { L = lib; drawTestBar(); home(); }, function (err) { L = { forms: [] }; problem(err, function () { location.reload(); }); });
})();
