/* CLY English — small helpers shared by the grammar and vocab exercises */
(function () {
  "use strict";

  var SVG = "http://www.w3.org/2000/svg";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function append(el, kids) {
    kids.forEach(function (k) {
      if (k == null || k === false) return;
      if (Array.isArray(k)) return append(el, k);
      el.appendChild(typeof k === "object" ? k : document.createTextNode(String(k)));
    });
    return el;
  }

  function set(el, props) {
    Object.keys(props || {}).forEach(function (key) {
      var v = props[key];
      if (v == null || v === false) return;
      if (key === "class") el.setAttribute("class", v);
      else if (key.slice(0, 2) === "on") el.addEventListener(key.slice(2), v);
      else if (key === "value") el.value = v;
      else el.setAttribute(key, v === true ? "" : v);
    });
    return el;
  }

  // h("p", { class: "x", onclick: fn }, "text", child, [more])
  function h(tag, props) {
    return append(set(document.createElement(tag), props), [].slice.call(arguments, 2));
  }
  function s(tag, props) {
    return append(set(document.createElementNS(SVG, tag), props), [].slice.call(arguments, 2));
  }

  // "**word**" in teaching text is set in bold.
  function bold(text) {
    return String(text).split(/\*\*(.+?)\*\*/).map(function (part, i) { return i % 2 ? h("strong", null, part) : part; });
  }

  function clear(el) { while (el.firstChild) el.removeChild(el.firstChild); return el; }

  // Opens another part of the page with a stand-in link, so the URL stays in step. On a page of rows (site.js,
  // initRows) the link opens the row that holds the part, such as the Tense Matrix inside Tenses, and scrolls to it;
  // on a page of tabbed sections it goes through the side list, as before.
  function go(id) {
    var link = document.querySelector(".index a[href='#" + id + "']");
    if (link) { link.click(); return; }
    var sheet = document.querySelector("[data-tabs]") || document.querySelector("[data-rows]");
    if (!sheet) { reveal(id); return; }
    var a = h("a", { href: "#" + id, hidden: true });
    sheet.appendChild(a); a.click(); sheet.removeChild(a);
  }

  // A page of one topic has no list of rows to open: show what holds the thing, or go to the page that has it.
  // CLY_ELSEWHERE (set by a page) names, for an id that lives on another page, that page.
  function reveal(id) {
    var el = document.getElementById(id);
    if (!el) {
      var elsewhere = (window.CLY_ELSEWHERE || {})[id];
      if (elsewhere) location.href = elsewhere;
      return;
    }
    for (var fold = el.closest("details"); fold; fold = fold.parentElement && fold.parentElement.closest("details")) fold.open = true;
    document.dispatchEvent(new CustomEvent("cly:show", { detail: id }));
    requestAnimationFrame(function () { scrollTo(el); });
  }

  function scrollTo(el) {
    if (!el) return;
    var top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: top, behavior: reduceMotion ? "auto" : "smooth" });
  }

  var normalise = function (s) { return s.toLowerCase().replace(/[’']/g, "'").replace(/[.,!?]/g, "").replace(/\s+/g, " ").trim(); };

  var shuffled = function (n) {
    var a = []; for (var i = 0; i < n; i++) a.push(i);
    for (var j = n - 1; j > 0; j--) { var k = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[k]; a[k] = t; }
    return a;
  };

  // Marks for typed blanks: "Check" marks every item the student has tried; an untried item stays unmarked,
  // like a teacher who only marks what's written. Editing an item clears its mark; each wrong check counts as a try,
  // so hints can get stronger without ever giving the answer away.
  function Checks(ids, isCorrect, isTried) {
    this.ids = ids; this.isCorrect = isCorrect; this.isTried = isTried;
    this.marks = {}; this.tries = {}; this.checked = false;
  }
  var FIXED_AT_ONCE = 3;   // wrong answers turned right by one press of Check that earn a badge (stickers.js)
  Checks.prototype.check = function () {
    var self = this, fixed = 0;
    this.ids.forEach(function (id) {
      if (!self.isTried(id)) { delete self.marks[id]; return; }
      var ok = self.isCorrect(id);
      // wrong before, right now: the hint was read and the answer fixed (stickers.js gives a badge for the first one)
      if (ok && self.tries[id] > 0 && self.marks[id] !== true) { fixed += 1; document.dispatchEvent(new CustomEvent("cly:second-try")); }
      self.marks[id] = ok;
      self.tries[id] = (self.tries[id] || 0) + (ok ? 0 : 1);
    });
    if (fixed >= FIXED_AT_ONCE) document.dispatchEvent(new CustomEvent("cly:fixed-many", { detail: fixed }));
    this.checked = true;
  };
  Checks.prototype.clearMark = function (id) { delete this.marks[id]; };
  Checks.prototype.reset = function () { this.marks = {}; this.tries = {}; this.checked = false; };
  Checks.prototype.score = function () { var m = this.marks; return this.ids.filter(function (id) { return m[id]; }).length; };
  Checks.prototype.toFix = function () { var m = this.marks; return this.ids.filter(function (id) { return m[id] === false; }); };
  Checks.prototype.untried = function () { var self = this; return this.ids.filter(function (id) { return !self.isTried(id); }); };

  // The result after a check leads with what to do next, then the score.
  // fixes: ids still wrong; untried: ids not tried yet; label(id) names one ("blank 4", "line 9"); next(): focus the first to fix.
  function scoreboard(o) {
    var fixes = o.fixes, untried = o.untried;
    var lead = !fixes.length && !untried.length ? o.done
      : fixes.length ? fixes.length + " to fix: " + fixes.map(o.label).join(", ")
      : "Everything you've tried so far is right.";
    // every item right: stickers.js listens for this on the vocab page
    if (lead === o.done) document.dispatchEvent(new CustomEvent("cly:all-right"));
    return h("div", { class: "scoreboard" + (lead === o.done ? " done" : "") },
      h("p", { class: "score" }, lead),
      fixes.length ? h("p", null, "Read the hint under each one, change your answer, then press “Check again”.") : null,
      untried.length ? h("p", null, untried.length + " not tried yet" + (untried.length <= 5 ? ": " + untried.map(o.label).join(", ") : "") + ".") : null,
      h("p", { class: "meta" }, o.scoreText),
      fixes.length ? h("div", { class: "actions" }, h("button", { type: "button", class: "btn", onclick: o.next }, "Go to the first one to fix")) : null,
      o.extra || null
    );
  }

  // Remembers which marks are already on the page, so a redraw only animates the ones that are new.
  function Fresh() { this.seen = {}; }
  Fresh.prototype.is = function (id, state) {
    if (!state) { delete this.seen[id]; return false; }
    if (this.seen[id] === state) return false;
    this.seen[id] = state;
    return true;
  };

  // Restarts a one-off CSS animation class on an element that stays in the page.
  function replay(el, cls) {
    el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
  }

  // A blank in a passage: optional given first letter, an input, and room for a tick or cross.
  function blank(n, opts) {
    var input = h("input", {
      type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false",
      "aria-label": opts.label, oninput: opts.oninput
    });
    var wrap = h("span", { class: "blank" }, h("sup", null, n), opts.given ? h("span", { class: "given", "aria-hidden": "true" }, opts.given) : null, input);
    wrap.input = input;
    wrap.mark = function (state) {
      wrap.classList.toggle("right", state === true);
      wrap.classList.toggle("wrong", state === false);
      input.readOnly = state === true;
    };
    return wrap;
  }

  // An explanation written as "Step 1. ... / Step 2. ... / Watch out: ... / Why: ..." becomes numbered blocks, like working in a maths book.
  // The Why line sits behind a tap. Text with no steps stays plain text.
  function steps(text) {
    var lines = String(text).split("\n");
    if (!/^Step 1\./.test(lines[0])) return text;
    var box = h("div", { class: "steps" }), why = [];
    lines.forEach(function (line) {
      var st = line.match(/^Step (\d)\. (.*)$/), wy = line.match(/^Why: (.*)$/), nt = line.match(/^([A-Z][^:]{2,22}): (.*)$/);
      if (st) box.appendChild(h("div", { class: "step" }, h("b", null, st[1]), st[2]));
      else if (wy) why.push(wy[1]);
      else if (nt) box.appendChild(h("div", { class: "step-note" }, h("span", { class: "step-label" }, nt[1] + ":"), " " + nt[2]));
      else if (line) box.appendChild(h("div", { class: "step-note" }, line));
    });
    if (why.length) box.appendChild(h("details", { class: "step-why" }, h("summary", null, "Why?"), h("p", null, why.join(" "))));
    return box;
  }

  // After a right answer, bring the end of its explanation into view, but never push its own top off the screen.
  function keepInView(el) {
    if (!el) return;
    requestAnimationFrame(function () {
      var r = el.getBoundingClientRect(), by = Math.min(r.bottom - (window.innerHeight - 16), r.top - 72);
      if (by > 0) window.scrollBy({ top: by, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  // The picture above a passage, when it has one: what the text is about, before the first blank. It only sets the scene.
  function scene(p) {
    if (!p || !p.scene) return null;
    return h("img", { class: "scene-pic", src: p.scene, alt: p.sceneAlt || "", width: "600", height: "404", loading: "lazy" });
  }

  // A set has just been finished: the fox on its score hops once, when the score comes into view. Call it only from a
  // student's own action, so that opening a set finished earlier stays still.
  function hop(box) {
    var sb = box && box.querySelector(".scoreboard.done");
    if (!sb) return;
    if (!window.IntersectionObserver) { sb.classList.add("hop"); return; }
    var seen = new IntersectionObserver(function (entries) {
      if (!entries.some(function (e) { return e.isIntersecting; })) return;
      sb.classList.add("hop"); seen.disconnect();
    }, { threshold: 0.6 });
    seen.observe(sb);
  }

  /* ---------- The fox on a path: one step for each question answered, with a flag at the end ---------- */

  function pathShare(done, total) { return total > 0 ? Math.max(0, Math.min(1, done / total)) : 0; }
  // returns { el, set(done) }. It stays at the foot of the screen while its exercise is on screen (site.css).
  function path(total) {
    var fill = h("i", { class: "fp-fill" });
    var fox = h("img", { src: "images/brand/cly-mark-152.png", alt: "", width: "32", height: "32" });
    var runner = h("span", { class: "fp-runner" }, fox);
    var count = h("span", { class: "fp-count", "aria-hidden": "true" });
    var el = h("div", { class: "fox-path", role: "img" }, h("span", { class: "fp-track" }, fill, runner, h("span", { class: "fp-flag" })), count);
    var last = null;
    return { el: el, set: function (done) {
      var n = Math.max(0, Math.min(total, done)), share = pathShare(n, total);
      runner.style.transform = "translateX(" + share * 100 + "%)";
      fill.style.transform = "scaleX(" + share + ")";
      count.textContent = n + " / " + total;
      el.setAttribute("aria-label", n + " of " + total + " answered");
      if (last !== null && n > last) replay(fox, "fp-hop");   // a hop for each new step, never for a redraw
      last = n;
    } };
  }

  /* ---------- Swiping a card: right or left, following the finger ---------- */

  var SWIPE_FAR = 90;      // px: far enough to count on its own
  var SWIPE_FLICK = 0.5;   // px per ms: a flick counts from a shorter way
  var SWIPE_MIN = 24;
  var FLY_MS = 180;
  function swipeVerdict(dx, vx) {
    var flick = Math.abs(vx) >= SWIPE_FLICK;
    if (flick && vx * dx < 0) return null;   // flicked back: a change of mind
    if (Math.abs(dx) < SWIPE_MIN || (!flick && Math.abs(dx) < SWIPE_FAR)) return null;
    return dx > 0 ? "got" : "again";
  }
  // o.ready(): may the card be swiped away yet? o.done("got" | "again")
  function swipe(card, o) {
    var from = null, last = null, dx = 0, vx = 0, dragged = false;
    function rest() { card.style.transition = ""; card.style.transform = ""; card.removeAttribute("data-swipe"); }
    card.addEventListener("pointerdown", function (e) {
      if (e.button) return;
      from = { x: e.clientX, y: e.clientY, id: e.pointerId };
      last = { x: e.clientX, t: e.timeStamp };
      dx = 0; vx = 0; dragged = false;
    });
    card.addEventListener("pointermove", function (e) {
      if (!from || e.pointerId !== from.id) return;
      dx = e.clientX - from.x;
      if (!dragged) {
        // a mostly upward drag is the page scrolling, not a swipe
        if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(e.clientY - from.y)) return;
        dragged = true;
        card.setPointerCapture(e.pointerId);
      }
      if (e.timeStamp > last.t) vx = (e.clientX - last.x) / (e.timeStamp - last.t);
      last = { x: e.clientX, t: e.timeStamp };
      var ready = o.ready(), shown = ready ? dx : dx * 0.25;   // before the flip it only gives a little
      card.style.transition = "none";
      card.style.transform = "translateX(" + shown + "px) rotate(" + shown / 30 + "deg)";
      card.setAttribute("data-swipe", ready && Math.abs(dx) >= SWIPE_FAR ? (dx > 0 ? "got" : "again") : "");
    });
    function end(e) {
      if (!from || e.pointerId !== from.id) return;
      from = null;
      if (!dragged) return;
      var verdict = e.type === "pointerup" && o.ready() ? swipeVerdict(dx, vx) : null;
      if (!verdict) return rest();
      if (reduceMotion) { rest(); return o.done(verdict); }
      card.style.transition = "transform " + FLY_MS + "ms ease-out, opacity " + FLY_MS + "ms ease-out";
      card.style.transform = "translateX(" + (verdict === "got" ? 120 : -120) + "%) rotate(" + (verdict === "got" ? 8 : -8) + "deg)";
      card.style.opacity = "0";
      setTimeout(function () { o.done(verdict); }, FLY_MS);
    }
    card.addEventListener("pointerup", end);
    card.addEventListener("pointercancel", end);
    // the click that ends a drag is not a tap on the card
    card.addEventListener("click", function (e) {
      if (!dragged) return;
      dragged = false;
      e.preventDefault();
      e.stopImmediatePropagation();
    }, true);
  }

  window.CLY = { path: path, pathShare: pathShare, swipe: swipe, swipeVerdict: swipeVerdict, hop: hop, scene: scene, steps: steps, keepInView: keepInView, h: h, s: s, bold: bold, clear: clear, go: go, scrollTo: scrollTo, normalise: normalise, shuffled: shuffled, Checks: Checks, scoreboard: scoreboard, Fresh: Fresh, replay: replay, blank: blank, reduceMotion: reduceMotion };
})();
