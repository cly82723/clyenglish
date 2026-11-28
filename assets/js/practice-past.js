/* CLY English: practice on the past-question pages (past-questions/<year>-part-<a|b>.html).
   Every question gets "Time it": a bar pinned to the bottom of the screen that runs the paper's own timing, phase by
   phase, as Final reminders splits the two hours (final.html). Every Part B question also gets "Three points in three
   minutes": three boxes and a clock, then CLY's ideas where the page has them, and a self-check either way.
   Points are kept on this device. The clock reads the time of day, so it stays right if the phone sleeps. */
(function () {
  "use strict";

  var questions = document.querySelectorAll("article.q");
  if (!questions.length) return;
  var partB = /-part-b\.html$/.test(location.pathname);

  // Final reminders: "One way to split the two hours"
  var PHASES = partB
    ? [{ say: "Choose your question and plan three ideas", min: 10 }, { say: "Write about 400 words", min: 60 }, { say: "Check your three most common errors", min: 10 }]
    : [{ say: "Read the task and tick every note you must use", min: 5 }, { say: "Write about 200 words", min: 30 }, { say: "Check format, tone and every ticked note", min: 5 }];
  var TOTAL_MIN = PHASES.reduce(function (n, p) { return n + p.min; }, 0);
  var POINTS_SECONDS = 180;              // three points in three minutes
  var POINTS_KEY = "cly:points:";        // + question id: the three points typed
  var TICK_MS = 250;

  function h(tag, attrs, kids) {
    var el = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") el.textContent = attrs[k];
      else if (k.indexOf("on") === 0) el.addEventListener(k.slice(2), attrs[k]);
      else el.setAttribute(k, attrs[k]);
    });
    [].concat(kids || []).forEach(function (kid) { if (kid) el.appendChild(typeof kid === "string" ? document.createTextNode(kid) : kid); });
    return el;
  }
  function clock(ms) {
    var s = Math.max(0, Math.ceil(ms / 1000));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }
  function nameOf(q) {
    var num = q.querySelector(".q-num"), year = (q.id.match(/y(\d{4})/) || [])[1];
    return (year ? year + " " : "") + (partB ? "Part B" : "Part A") + (num && partB ? ", " + num.textContent : "");
  }

  /* ---------- Time it: one bar for the page ---------- */

  var bar = null, run = null;
  function buildBar() {
    var phase = h("p", { class: "pq-phase" }), time = h("p", { class: "pq-time", "aria-hidden": "true" });
    var say = h("p", { class: "visually-hidden", "aria-live": "assertive" });
    var pause = h("button", { type: "button", class: "btn-quiet", text: "Pause" });
    var stop = h("button", { type: "button", class: "btn-quiet", text: "Stop" });
    pause.addEventListener("click", function () {
      if (!run) return;
      if (run.pausedAt) { run.start += Date.now() - run.pausedAt; run.pausedAt = 0; pause.textContent = "Pause"; }
      else { run.pausedAt = Date.now(); pause.textContent = "Resume"; }
    });
    stop.addEventListener("click", end);
    bar = h("div", { class: "pq-timer", role: "timer", "aria-label": "Exam timer", hidden: "" }, [phase, time, pause, stop, say]);
    bar.parts = { phase: phase, time: time, say: say, pause: pause };
    document.body.appendChild(bar);
  }
  function start(q) {
    if (!bar) buildBar();
    run = { start: Date.now(), pausedAt: 0, name: nameOf(q), at: -1 };
    bar.parts.pause.textContent = "Pause";
    bar.hidden = false;
    document.body.classList.add("pq-timing");
    tick();
    if (!run.timer) run.timer = setInterval(tick, TICK_MS);
  }
  function end() {
    if (run && run.timer) clearInterval(run.timer);
    run = null;
    if (bar) bar.hidden = true;
    document.body.classList.remove("pq-timing");
  }
  function tick() {
    if (!run) return;
    var gone = (run.pausedAt || Date.now()) - run.start, edge = 0;
    for (var i = 0; i < PHASES.length; i++) {
      edge += PHASES[i].min * 60000;
      if (gone < edge) break;
    }
    if (i >= PHASES.length) {
      bar.parts.phase.textContent = "";
      bar.parts.phase.appendChild(document.createTextNode("Time is up. Put your pen down."));
      bar.parts.phase.appendChild(h("small", { text: run.name + " · " + TOTAL_MIN + " minutes" }));
      bar.parts.time.textContent = "0:00";
      if (run.at !== i) { run.at = i; bar.parts.say.textContent = "Time is up."; buzz(); }
      return;
    }
    if (run.at !== i) {
      run.at = i;
      bar.parts.phase.textContent = "";
      bar.parts.phase.appendChild(document.createTextNode(PHASES[i].say));
      bar.parts.phase.appendChild(h("small", { text: run.name + " · step " + (i + 1) + " of " + PHASES.length }));
      bar.parts.say.textContent = "Now: " + PHASES[i].say + ", " + PHASES[i].min + " minutes.";
      if (i) buzz();
    }
    bar.parts.time.textContent = clock(edge - gone);
  }
  function buzz() { if (navigator.vibrate) navigator.vibrate(200); }

  /* ---------- Three points in three minutes (Part B) ---------- */

  function pointsPanel(q) {
    var key = POINTS_KEY + q.id, saved = [];
    try { saved = JSON.parse(localStorage.getItem(key)) || []; } catch (e) { saved = []; }
    var inputs = [0, 1, 2].map(function (i) {
      var input = h("input", { type: "text", "aria-label": "Point " + (i + 1), maxlength: "160", placeholder: ["Who does it affect, and how?", "A second, different group or time", "A third, different idea"][i] });
      input.value = saved[i] || "";
      input.addEventListener("input", function () {
        try { localStorage.setItem(key, JSON.stringify(inputs.map(function (x) { return x.value; }))); } catch (e) { /* kept for this visit */ }
        if (!ends) begin();
      });
      return input;
    });
    var counter = h("span", { class: "pq-clock", text: clock(POINTS_SECONDS * 1000) });
    var ends = 0, timer = null;
    function begin() {
      ends = Date.now() + POINTS_SECONDS * 1000;
      timer = setInterval(function () {
        var left = ends - Date.now();
        counter.textContent = left > 0 ? clock(left) : "Time’s up: finish your sentence, then compare";
        counter.classList.toggle("is-up", left <= 0);
        if (left <= 0) clearInterval(timer);
      }, TICK_MS);
    }

    var compare = h("div", { class: "pq-compare", hidden: "" });
    var ideas = q.querySelector(".q-sample h4 + ul");
    if (ideas) {
      compare.appendChild(h("p", { class: "field-label", text: "CLY’s ideas for this question" }));
      compare.appendChild(ideas.cloneNode(true));
    }
    compare.appendChild(h("p", { class: "field-label", text: "Check your three points" }));
    compare.appendChild(h("ul", { class: "marks" }, [
      "Each point is about a different group of people, or a different time, so they are not one point said three times.",
      "You can give each point a Hong Kong example.",
      "Each point answers the question's own words, not just its topic."
    ].map(function (t) { return h("li", { class: "do", text: t }); })));
    compare.appendChild(h("p", null, [h("a", { href: "../part-b-content.html", text: "Part B Step 2: three different ideas" })]));

    var show = h("button", { type: "button", class: "btn-quiet", text: "Compare" });
    show.addEventListener("click", function () { compare.hidden = false; show.hidden = true; });
    return h("div", { class: "pq-points", hidden: "" }, [
      h("p", { class: "field-label" }, ["Three points in three minutes · ", counter]),
      h("p", { text: "Type three different points for this question. The clock starts when you start typing." }),
      h("ol", null, inputs.map(function (x) { return h("li", null, x); })),
      h("p", { class: "pq-tools" }, show),
      compare
    ]);
  }

  /* ---------- The buttons under every question ---------- */

  Array.prototype.forEach.call(questions, function (q) {
    var task = q.querySelector(".q-task");
    if (!task || !q.id) return;
    var tools = h("p", { class: "pq-tools" });
    tools.appendChild(h("button", { type: "button", class: "btn-quiet", text: "Time it: " + TOTAL_MIN + " minutes", onclick: function () { start(q); } }));
    var after = tools;
    if (partB) {
      var panel = pointsPanel(q);
      var open = h("button", { type: "button", class: "btn-quiet", "aria-expanded": "false", text: "Three points in three minutes" });
      open.addEventListener("click", function () {
        panel.hidden = !panel.hidden;
        open.setAttribute("aria-expanded", String(!panel.hidden));
        if (!panel.hidden) panel.querySelector("input").focus();
      });
      tools.appendChild(open);
      task.parentNode.insertBefore(panel, task.nextSibling);
    }
    task.parentNode.insertBefore(after, task.nextSibling);
  });
})();
