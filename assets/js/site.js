/* CLY English — subtabs, level ladders, highlighter swipes, checklist */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Lighter on a phone that is short of memory or CPU, or has Data Saver on ---------- */
  // lite:start
  // The page turn, the blurred bars and the layers kept for the drifting stickers are the costly parts. On Android
  // phones short of memory (Chrome reports it), with Data Saver on, or with few cores and a touch screen, motion.css
  // swaps the turn for a plain cross-fade and drops the blur. The pages and every control are the same.
  function lowEnd(nav, coarse) {
    var c = nav.connection;
    if (c && c.saveData) return true;
    if (nav.deviceMemory && nav.deviceMemory <= 2) return true;
    return !!(coarse && nav.hardwareConcurrency && nav.hardwareConcurrency <= 4);
  }
  // lite:end
  if (lowEnd(navigator, window.matchMedia("(pointer: coarse)").matches)) document.documentElement.setAttribute("data-lite", "");

  /* ---------- Scroll edge: a bar that content scrolls under shows its edge only once content is under it ---------- */
  var edgeOn = false;
  function edge() {
    var on = window.scrollY > 2;
    if (on === edgeOn) return;
    edgeOn = on;
    document.documentElement.classList.toggle("is-scrolled", on);
  }
  window.addEventListener("scroll", edge, { passive: true });
  edge();

  /* ---------- Highlighter swipe: draws once when it enters view ---------- */
  function swipe(root) {
    var marks = (root || document).querySelectorAll("mark.swipe:not(.on)");
    if (!("IntersectionObserver" in window) || reduceMotion) {
      marks.forEach(function (m) { m.classList.add("on"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -15% 0px" });
    marks.forEach(function (m) { io.observe(m); });
  }

  /* ---------- Where the student was: home offers "Continue: Part B › Article" ---------- */
  function remember(section) {
    var page = location.pathname.split("/").pop() || "index.html";
    if (page === "index.html") return;
    var h = section.querySelector("h2");
    var label = document.title.split(" · ")[0] + (h ? " › " + h.textContent : "");
    try { localStorage.setItem("cly:last", JSON.stringify({ href: page + "#" + section.id, label: label })); } catch (e) { /* storage blocked: home simply shows no "Continue" */ }
    // stickers.js counts the steps of Part B a student has opened
    document.dispatchEvent(new CustomEvent("cly:read", { detail: { page: page, id: section.id } }));
  }

  /* ---------- Subtabs: one section of the page at a time ---------- */
  function initTabs(sheet) {
    var column = sheet.querySelector(".column");
    var sections = Array.prototype.slice.call(column.querySelectorAll(":scope > section[id]"));
    var links = Array.prototype.slice.call(sheet.querySelectorAll(".index a[href^='#']"));
    if (!sections.length) return;

    sections.forEach(function (sec, i) {
      var pager = document.createElement("nav");
      pager.className = "pager";
      pager.setAttribute("aria-label", "Previous and next section");
      var prev = sections[i - 1], next = sections[i + 1];
      if (prev) pager.appendChild(pagerLink(prev, "Previous", "prev"));
      if (next) pager.appendChild(pagerLink(next, "Next", "next"));
      if (prev || next) sec.appendChild(pager);
    });

    // on a phone, a long contents list collapses to one line that names where you are; tapping it opens the list
    var index = sheet.querySelector(".index[data-collapse]");
    var toggle = null;
    if (index) {
      var list = index.querySelector("ol, ul");
      list.id = list.id || "contents-list";
      toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "index-toggle";
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-controls", list.id);
      index.insertBefore(toggle, list);
      toggle.addEventListener("click", function () {
        var open = index.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
      });
    }
    function nameToggle(active) {
      if (!toggle || !active) return;
      var g = active.closest("li");
      while (g && !g.classList.contains("index-group")) g = g.previousElementSibling;
      toggle.innerHTML = "<small></small><span></span>";
      toggle.firstChild.textContent = g ? g.textContent : "Contents";
      toggle.lastChild.textContent = active.textContent;
      index.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }

    function pagerLink(sec, word, cls) {
      var a = document.createElement("a");
      a.href = "#" + sec.id;
      a.className = cls;
      var h = sec.querySelector("h2");
      a.innerHTML = "<small>" + word + "</small><span></span>";
      a.querySelector("span").textContent = h ? h.textContent : sec.id;
      return a;
    }

    // an id names a section, or a part inside one (s4-tenses.html#matrix opens Tenses at the Tense Matrix)
    function sectionOf(id) {
      var el = id && document.getElementById(id);
      return el ? sections.filter(function (s) { return s === el || s.contains(el); })[0] : null;
    }
    // the cover's form tabs can point into this page too (vocab.html#s2): they light up with their section
    var coverLinks = Array.prototype.slice.call(document.querySelectorAll(".tabs a[href*='#']")).filter(samePage);
    function samePage(a) { return a.pathname === location.pathname && a.hash.length > 1; }

    // keyboard is true when Enter opened the section: it changes at once, because a key pressed
    // again and again should never wait for an animation (the level ladder works the same way)
    function show(id, scroll, keyboard) {
      // pages with their own pickers (Part B text types) open the panel that holds the target first
      document.dispatchEvent(new CustomEvent("cly:show", { detail: id }));
      var target = sectionOf(id) || sections[0];
      var part = id && id !== target.id ? document.getElementById(id) : null;
      var from = sections.filter(function (s) { return !s.hidden; })[0];
      sections.forEach(function (s) { s.hidden = s !== target; s.classList.remove("turn-next", "turn-prev"); });
      // turn the page from the side the reader moved towards
      if (scroll && !keyboard && from && from !== target) {
        void target.offsetWidth;
        target.classList.add(sections.indexOf(target) > sections.indexOf(from) ? "turn-next" : "turn-prev");
      }
      links.forEach(function (a) {
        if (a.getAttribute("href") === "#" + target.id) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
      coverLinks.forEach(function (a) {
        if (a.hash === "#" + target.id) a.setAttribute("aria-current", "page");
        else a.removeAttribute("aria-current");
      });
      var active = links.filter(function (a) { return a.getAttribute("aria-current"); })[0];
      nameToggle(active);
      // the label panel is the page's cover: it shows on the first section only
      sheet.toggleAttribute("data-later", target !== sections[0]);
      if (active && active.scrollIntoView && window.innerWidth <= 760) {
        active.scrollIntoView({ block: "nearest", inline: "center", behavior: reduceMotion ? "auto" : "smooth" });
      } else if (active) {
        // a contents list taller than the window scrolls inside itself, so keep the open item in view there
        var list = active.closest("ol, ul");
        if (list && list.scrollHeight > list.clientHeight) list.scrollTop = Math.max(0, active.offsetTop - list.clientHeight / 2);
      }
      if (scroll && part) {
        var at = part.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: at, behavior: reduceMotion ? "auto" : "smooth" });
      } else if (scroll) {
        var top = sheet.getBoundingClientRect().top + window.scrollY - 8;
        if (window.scrollY > top) window.scrollTo({ top: top, behavior: reduceMotion ? "auto" : "smooth" });
      }
      remember(target);
      swipe(target);
    }

    document.addEventListener("click", function (e) {
      var a = e.target.closest("a[href*='#']");
      if (!a || !samePage(a)) return;
      var id = a.hash.slice(1);
      if (!sectionOf(id)) return;
      e.preventDefault();
      history.pushState(null, "", "#" + id);
      show(id, true, e.detail === 0);
      var h = document.getElementById(id);
      h = h.matches("h2, h3") ? h : h.querySelector("h2, h3");
      if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
    });
    window.addEventListener("popstate", function () { show(location.hash.slice(1), true); });
    show(location.hash.slice(1), false);
    // a deep link (part-b.html#story) should land on the page, not mid-section
    if (location.hash) {
      if ("scrollRestoration" in history) history.scrollRestoration = "manual";
      var land = function () {
        window.scrollTo(0, sheet.getBoundingClientRect().top + window.scrollY);
      };
      requestAnimationFrame(land);
      window.addEventListener("load", function () { setTimeout(land, 0); }, { once: true });
    }
  }

  /* ---------- Level ladder: one line, rewritten level by level ---------- */
  function initLadder(ladder, n) {
    var panels = Array.prototype.slice.call(ladder.querySelectorAll(".ladder-panel"));
    var axis = document.createElement("div");
    axis.className = "ladder-axis";
    axis.setAttribute("role", "tablist");
    axis.setAttribute("aria-label", "Choose a level");
    var start = ladder.getAttribute("data-start") || panels[0].getAttribute("data-level");
    var built = false;   // true once the ladder has drawn its opening level

    var buttons = panels.map(function (p, i) {
      // a panel keeps its own id when it has one (part-b.html#sample-story-5 links straight to a script)
      var id = "ladder" + n + "-" + i;
      if (!p.id) p.id = id;
      p.setAttribute("role", "tabpanel");
      p.setAttribute("aria-labelledby", id + "-tab");
      var b = document.createElement("button");
      b.type = "button";
      b.id = id + "-tab";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-controls", p.id);
      b.innerHTML = '<span class="lv"></span><span></span>';
      b.firstChild.textContent = p.getAttribute("data-level");
      b.lastChild.textContent = p.getAttribute("data-name") || "";
      // read "5**" as "5 double star", not "5 star star"
      b.setAttribute("aria-label", "Level " + p.getAttribute("data-level").replace("**", " double star"));
      b.addEventListener("click", function () { select(i, false); });
      axis.appendChild(b);
      return b;
    });

    axis.addEventListener("keydown", function (e) {
      var i = buttons.indexOf(document.activeElement);
      if (i < 0) return;
      var next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: buttons.length - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      select((next + buttons.length) % buttons.length, true);
    });

    // the axis line runs from the first circled level to the last
    function measure() {
      var box = axis.getBoundingClientRect();
      if (!box.width) return; // inside a hidden section; re-measured when it shows
      var mark = function (b) { var r = b.querySelector(".lv").getBoundingClientRect(); return r.left + r.width / 2 - box.left; };
      axis.style.setProperty("--c0", mark(buttons[0]) + "px");
      axis.style.setProperty("--c1", box.width - mark(buttons[buttons.length - 1]) + "px");
    }
    if ("ResizeObserver" in window) new ResizeObserver(measure).observe(axis);

    // focus is true for the arrow keys: the level changes at once, because a key pressed again and
    // again should never wait for an animation; a click or tap gets the climb, the rise and the swipe.
    // quiet changes the level at once without moving focus (a link that opens a script directly).
    function select(i, focus, quiet) {
      axis.classList.toggle("instant", !!focus || !!quiet);
      panels.forEach(function (p, j) {
        p.hidden = j !== i;
        buttons[j].setAttribute("aria-selected", j === i ? "true" : "false");
        buttons[j].tabIndex = j === i ? 0 : -1;
        // levels below the chosen one light up as the climb line reaches them
        buttons[j].classList.toggle("passed", j < i);
        buttons[j].querySelector(".lv").style.transitionDelay = j < i && !focus ? (j / i) * 0.15 + "s" : "";
      });
      axis.style.setProperty("--climb", buttons.length > 1 ? i / (buttons.length - 1) : 0);
      var marks = panels[i].querySelectorAll("mark.swipe");
      if (focus || quiet) {
        marks.forEach(function (m) { m.style.transition = "none"; m.classList.add("on"); });
        if (focus) buttons[i].focus();
        return;
      }
      // the highlighter is wiped at once and drawn again, quicker than its first draw: this is a repeat
      marks.forEach(function (m) { m.style.transition = "none"; m.classList.remove("on"); });
      // a line flips down like a card (motion.css); whole scripts keep their fade, and the first draw has no flip
      panels.forEach(function (p) { p.classList.remove("flip"); });
      void panels[i].offsetWidth;
      if (built && !ladder.classList.contains("script-ladder")) panels[i].classList.add("flip");
      marks.forEach(function (m) { m.style.transition = ""; m.style.transitionDuration = "0.4s"; });
      requestAnimationFrame(function () { swipe(panels[i]); });
    }

    // a ladder of whole scripts ends each one with a step to the next level, so a reader who has
    // scrolled to the bottom of a long script climbs from there instead of hunting for the axis
    if (ladder.classList.contains("script-ladder")) panels.forEach(function (p, i) {
      if (i === panels.length - 1) return;
      var go = document.createElement("button");
      go.type = "button";
      go.className = "btn-quiet ladder-next";
      go.textContent = "Next: " + panels[i + 1].getAttribute("data-name");
      go.addEventListener("click", function (e) {
        select(i + 1, false, e.detail === 0);
        var top = axis.getBoundingClientRect().top;
        if (top < 0) window.scrollTo({ top: top + window.scrollY - 16, behavior: reduceMotion ? "auto" : "smooth" });
        buttons[i + 1].focus({ preventScroll: true });
      });
      p.appendChild(go);
    });
    // a link to one of the panels (or to something inside one) opens that level
    document.addEventListener("cly:show", function (e) {
      var el = e.detail && document.getElementById(e.detail);
      if (!el) return;
      var i = panels.findIndex(function (q) { return q === el || q.contains(el); });
      if (i >= 0) select(i, false, true);
    });

    ladder.insertBefore(axis, panels[0]);
    measure();
    var startIndex = Math.max(0, panels.findIndex(function (p) { return p.getAttribute("data-level") === start; }));
    // the ladders are built after the first section opens, so a link to a level is honoured here too
    var linked = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    var linkedIndex = linked ? panels.findIndex(function (q) { return q === linked || q.contains(linked); }) : -1;
    select(linkedIndex >= 0 ? linkedIndex : startIndex, false, linkedIndex >= 0);
    built = true;
  }

  /* ---------- Checklist: remembered in this browser only ---------- */
  function initChecklist(list) {
    var key = "cly:" + list.getAttribute("data-store");
    var saved = {};
    try { saved = JSON.parse(localStorage.getItem(key)) || {}; } catch (e) { saved = {}; }
    var boxes = Array.prototype.slice.call(list.querySelectorAll("input[type=checkbox]"));
    var out = document.querySelector("[data-progress='" + list.getAttribute("data-store") + "']");
    function count() {
      if (!out) return;
      var done = boxes.filter(function (b) { return b.checked; }).length;
      var text = done + " of " + boxes.length + " " + (list.getAttribute("data-count") || "done this week");
      if (out.textContent && out.textContent !== text) { out.classList.remove("bump"); void out.offsetWidth; out.classList.add("bump"); }
      out.textContent = text;
    }
    function store() { try { localStorage.setItem(key, JSON.stringify(saved)); } catch (e) { /* storage blocked: still works for this visit */ } }
    var reset = document.querySelector("[data-reset='" + list.getAttribute("data-store") + "']");
    var resetLabel = reset ? reset.textContent : "";
    // clearing can be undone: the button offers the ticks back until a box is ticked again
    var undo = null;
    function forgetUndo() { undo = null; if (reset) reset.textContent = resetLabel; }
    boxes.forEach(function (b) {
      b.checked = !!saved[b.id];
      b.addEventListener("change", function () {
        saved[b.id] = b.checked;
        store();
        forgetUndo();
        count();
      });
    });
    if (reset) reset.addEventListener("click", function () {
      if (undo) {
        boxes.forEach(function (b) { b.checked = !!undo[b.id]; saved[b.id] = b.checked; });
        forgetUndo();
      } else {
        if (!boxes.some(function (b) { return b.checked; })) return;
        undo = {};
        boxes.forEach(function (b) { undo[b.id] = b.checked; b.checked = false; saved[b.id] = false; });
        reset.textContent = "Bring the ticks back";
      }
      store();
      count();
    });
    count();
  }

  /* ---------- Rows: a guide is one list, and each row opens in place ---------- */
  // One row is open at a time. A link to a row, or to anything inside one, opens it. The page remembers the row
  // a student had open; a first visit shows every row closed, so the whole list fits on one screen.
  function initRows(main) {
    var rows = Array.prototype.slice.call(main.querySelectorAll("details.row"));
    var page = location.pathname.split("/").pop() || "index.html";
    var key = "cly:row:" + main.getAttribute("data-rows");
    var moved = window.CLY_MOVED || {};   // on Part B: where each thing that used to be on this page lives now
    var restoring = false;
    var aimed = null;

    function saved(value) {
      try {
        if (value === undefined) return localStorage.getItem(key);
        if (value) localStorage.setItem(key, value); else localStorage.removeItem(key);
      } catch (e) { /* storage blocked: the list simply opens closed next time */ }
      return null;
    }
    function titleOf(row) { var t = row.querySelector(".row-title"); return t ? t.textContent : row.id; }

    // opens the row that is, or holds, the thing with this id; false if there is no such thing here
    function openFor(id, scroll) {
      var el = id && document.getElementById(id);
      var row = el && el.closest("details.row");
      if (!row) return false;
      restoring = !scroll;
      // a link to something inside a closed row: once the row has opened, the screen goes to that thing, not the row's top
      aimed = scroll && !row.open && el !== row ? el : null;
      row.open = true;
      // a fold inside the row (a question's sample answers) opens too when the link points into it
      for (var fold = el.closest("details"); fold && fold !== row; fold = fold.parentElement.closest("details")) fold.open = true;
      // a link to a past question that has a sample opens the sample with it
      var sample = el.classList.contains("q") && el.querySelector(".q-sample");
      if (sample) sample.open = true;
      // ladders and pickers inside the row open the panel that holds the target
      document.dispatchEvent(new CustomEvent("cly:show", { detail: id }));
      if (scroll) requestAnimationFrame(function () { (el === row ? row : el).scrollIntoView({ block: "start" }); });
      return true;
    }
    // a link into Part B for something that has moved goes on to its new page
    function goToMoved() {
      var id = location.hash.slice(1);
      if (!id || document.getElementById(id) || !moved[id]) return false;
      location.replace(moved[id]);
      return true;
    }

    var lastOpened = -1;   // the row opened most recently: a row after it turns in forward, a row before it turns back
    rows.forEach(function (row, n) {
      row.addEventListener("toggle", function () {
        if (!row.open) { if (saved() === row.id) saved(""); return; }
        row.classList.toggle("turn-prev", n < lastOpened);
        lastOpened = n;
        // browsers without named details: shut the others here
        rows.forEach(function (other) { if (other !== row) other.open = false; });
        saved(row.id);
        try { localStorage.setItem("cly:last", JSON.stringify({ href: page + "#" + row.id, label: document.title.split(" · ")[0] + " › " + titleOf(row) })); } catch (e) { /* home simply shows no "Continue" */ }
        document.dispatchEvent(new CustomEvent("cly:read", { detail: { page: page, id: row.id } }));
        swipe(row);
        if (restoring) { restoring = false; return; }
        if (aimed) {
          var target = aimed;
          aimed = null;
          requestAnimationFrame(function () { target.scrollIntoView({ block: "start" }); });
          return;
        }
        history.replaceState(null, "", "#" + row.id);
        // the rows above may just have closed, so the opened row is brought back to the top of the screen
        requestAnimationFrame(function () {
          if (row.getBoundingClientRect().top < 0) row.scrollIntoView({ block: "start" });
        });
      });
    });

    document.addEventListener("click", function (e) {
      var a = e.target.closest("a[href*='#']");
      if (!a || a.pathname !== location.pathname || a.hash.length < 2) return;
      if (openFor(a.hash.slice(1), true)) { e.preventDefault(); history.pushState(null, "", a.hash); }
    });
    window.addEventListener("hashchange", function () { if (!goToMoved()) openFor(location.hash.slice(1), true); });
    if (main.hasAttribute("data-row-chip")) rowChip(rows);
    if (goToMoved()) return;
    if (!openFor(location.hash.slice(1), true)) openFor(saved(), false);
  }

  /* ---------- Where am I: a long open row names its step and lesson part once its heading has scrolled away ---------- */
  // Tapping the chip goes back to the row's heading, where the row can be closed.
  var CHIP_LINE = 72;   // px from the top: a heading above this line has been passed
  var CHIP_DELAY = 60;  // ms after scrolling before the label is checked
  function rowChip(rows) {
    var chip = document.createElement("button");
    chip.type = "button";
    chip.className = "row-chip";
    chip.hidden = true;
    document.body.appendChild(chip);
    var shown = null, label = "", ticking = false;

    function passed(row, selector) {
      var last = null;
      row.querySelectorAll(selector).forEach(function (el) { if (el.getBoundingClientRect().top < CHIP_LINE) last = el; });
      // a lesson can give the chip a shorter name, so the label fits on a phone
      return last ? (last.getAttribute("data-chip") || last.textContent.replace(/^\s*\d+\s*/, "")).trim() : "";
    }
    function labelFor(row) {
      var kicker = row.querySelector(".row-kicker").textContent;
      var lesson = passed(row, ".lesson-name");
      var part = passed(row, ".lesson-part");
      return (lesson ? kicker.split(" · ")[0] + " · " + lesson : kicker) + (part ? " · " + part : "");
    }
    function update() {
      ticking = false;
      var row = rows.filter(function (r) { return r.open; })[0];
      var on = false;
      if (row) {
        var top = row.querySelector("summary").getBoundingClientRect().bottom;
        on = top < 0 && row.getBoundingClientRect().bottom > CHIP_LINE * 2;
      }
      chip.hidden = !on;
      if (!on) { shown = null; return; }
      var next = labelFor(row);
      if (row === shown && next === label) return;
      shown = row;
      label = next;
      chip.textContent = "";
      var arrow = document.createElement("span");
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "↑";
      chip.appendChild(arrow);
      chip.appendChild(document.createTextNode(" " + label));
      chip.setAttribute("aria-label", label + ". Back to the start of this step");
    }
    // a short timer, not an animation frame: a label needs no frame-perfect timing, and a timer never stalls
    function soon() { if (!ticking) { ticking = true; setTimeout(update, CHIP_DELAY); } }
    window.addEventListener("scroll", soon, { passive: true });
    window.addEventListener("resize", soon);
    rows.forEach(function (r) { r.addEventListener("toggle", soon); });
    chip.addEventListener("click", function () {
      if (!shown) return;
      var summary = shown.querySelector("summary");
      shown.scrollIntoView({ block: "start" });
      summary.focus({ preventScroll: true });
    });
  }

  document.querySelectorAll("[data-rows]").forEach(initRows);
  document.querySelectorAll("[data-tabs]").forEach(initTabs);
  document.querySelectorAll(".ladder").forEach(initLadder);
  document.querySelectorAll(".checklist[data-store]").forEach(initChecklist);
  swipe(document);

  /* ---------- The menu: three lines at the top left, and every hub in a list that pops up ---------- */
  // An item can carry its own pages (Text types and its six guides), shown as one short row under it, so each guide
  // is two taps from any page: the menu, then the guide.
  // Pointing at the icon opens it, leaving closes it. A tap or a click opens it and keeps it open until the next tap,
  // so it also works with a finger or the keyboard. Escape, or a tap anywhere else, closes it.
  var MENU = [
    ["Junior", [["S.3 Grammar", "s3-grammar.html"], ["S.3 Vocab", "vocab.html"], ["S.3 Weekly challenge", "s3-challenge.html"], ["Weekly reading", "reading.html"]]],
    ["Senior · Paper 2 Writing", [["Part A", "part-a.html"], ["Part B", "part-b.html"], ["Toolkit", "toolkit.html"], ["Text types", "text-types.html", [["Article", "text-types-article.html"], ["Letter", "text-types-letter.html"], ["Speech", "text-types-speech.html"], ["Proposal", "text-types-proposal.html"], ["Report", "text-types-report.html"], ["Story", "text-types-story.html"]]], ["Past questions", "questions.html"]]],
    ["Senior · Paper 3", [["Part B2 Integrated Skills", "paper-3.html"]]],
    ["Senior · Paper 4", [["Speaking", "paper-4.html"]]],
    ["Senior · S.4", [["S.4 Grammar", "grammar.html"], ["S.4 Weekly challenge", "challenge.html"], ["Weekly reading", "reading.html"]]],
    ["Senior · Before the exam", [["Cut-offs", "cutoffs.html"], ["Final reminders", "final.html"]]]
  ];
  function initSiteMenu() {
    var cover = document.querySelector("header.cover");
    var brand = cover && cover.querySelector(".brand");
    if (!brand) return;
    var up = brand.getAttribute("href").replace("index.html", "");   // pages in a folder reach the rest one level up
    var here = location.pathname.split("/").pop() || "index.html";
    var wrap = document.createElement("div");
    wrap.className = "menu-wrap";
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "menu-btn";
    btn.setAttribute("aria-label", "Menu");
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", "site-menu");
    btn.innerHTML = '<span class="menu-lines" aria-hidden="true"></span>';
    var panel = document.createElement("nav");
    panel.id = "site-menu";
    panel.className = "site-menu";
    panel.setAttribute("aria-label", "Every part of the site");
    panel.hidden = true;
    function link(text, href) {
      var a = document.createElement("a");
      a.href = up + href;
      a.textContent = text;
      if (href === here) a.setAttribute("aria-current", "page");
      return a;
    }
    panel.appendChild(link("Home", "index.html"));
    MENU.forEach(function (group) {
      var section = document.createElement("div");
      section.className = "menu-group";
      var head = document.createElement("p");
      head.className = "menu-head";
      head.textContent = group[0];
      var list = document.createElement("ul");
      group[1].forEach(function (item) {
        var li = document.createElement("li");
        li.appendChild(link(item[0], item[1]));
        if (item[2]) {
          var sub = document.createElement("ul");
          sub.className = "menu-sub";
          sub.setAttribute("aria-label", item[0]);
          item[2].forEach(function (child) {
            var subItem = document.createElement("li");
            subItem.appendChild(link(child[0], child[1]));
            sub.appendChild(subItem);
          });
          li.appendChild(sub);
        }
        list.appendChild(li);
      });
      section.appendChild(head);
      section.appendChild(list);
      panel.appendChild(section);
    });
    wrap.appendChild(btn);
    wrap.appendChild(panel);
    cover.insertBefore(wrap, cover.firstChild);

    var pinned = false, timer = null;
    function setOpen(on) {
      panel.hidden = !on;
      btn.setAttribute("aria-expanded", String(on));
      wrap.classList.toggle("is-open", on);
      // the page behind goes slightly out of focus while the menu is in front of it (motion.css: focus pull)
      document.documentElement.classList.toggle("menu-open", on);
      if (!on) pinned = false;
    }
    btn.addEventListener("click", function () {
      if (panel.hidden) { setOpen(true); pinned = true; }
      else if (!pinned) pinned = true;   // it was open from pointing: keep it open
      else setOpen(false);
    });
    wrap.addEventListener("pointerenter", function (e) {
      if (e.pointerType !== "mouse") return;
      clearTimeout(timer);
      if (panel.hidden) setOpen(true);
    });
    wrap.addEventListener("pointerleave", function (e) {
      if (e.pointerType !== "mouse" || pinned) return;
      timer = setTimeout(function () { setOpen(false); }, 250);
    });
    document.addEventListener("pointerdown", function (e) { if (!panel.hidden && !wrap.contains(e.target)) setOpen(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !panel.hidden) { setOpen(false); btn.focus(); }
    });
    wrap.addEventListener("focusout", function (e) {
      if (!panel.hidden && e.relatedTarget && !wrap.contains(e.relatedTarget)) setOpen(false);
    });
  }
  initSiteMenu();

  /* A long exercise page (the S.4 topics, the S.3 consolidation pages) shows its parts one at a time: each part folds
     under its own title and the first is open. Without script, every part is simply there. */
  function foldParts() {
    var lesson = document.querySelector("main.step-page > .topic-lesson:not([data-lesson])");
    if (!lesson) return;
    var parts = Array.prototype.filter.call(lesson.children, function (el) { return el.classList.contains("part") && el.querySelector(":scope > h3, :scope > h2.h-as-3"); });
    if (parts.length < 2) return;
    parts.forEach(function (part, i) {
      var title = part.querySelector(":scope > h3, :scope > h2.h-as-3");
      var fold = document.createElement("details");
      fold.className = "why lesson-fold part-fold";
      fold.open = i === 0;
      var summary = document.createElement("summary");
      summary.textContent = title.textContent;
      title.classList.add("visually-hidden");
      lesson.insertBefore(fold, part);
      fold.appendChild(summary);
      fold.appendChild(part);
    });
  }
  foldParts();

  // A link to something inside a closed fold (text-types-letter.html#whole) opens the fold and goes there. A page of
  // rows does this itself (initRows); a page of one topic has no rows, so this is what opens it.
  function openFoldFor() {
    var id = decodeURIComponent(location.hash.slice(1));
    var el = id && document.getElementById(id);
    if (!el || document.querySelector("[data-rows]")) return;
    var opened = false;
    for (var fold = el.closest("details"); fold; fold = fold.parentElement && fold.parentElement.closest("details")) {
      if (!fold.open) { fold.open = true; opened = true; }
    }
    // a link to a past question that has a sample opens the sample with it
    var sample = el.classList.contains("q") && el.querySelector(".q-sample");
    if (sample && !sample.open) { sample.open = true; opened = true; }
    if (opened) requestAnimationFrame(function () { el.scrollIntoView({ block: "start" }); });
  }
  window.addEventListener("hashchange", openFoldFor);
  openFoldFor();

  /* ---------- Diagrams wider than the screen say they scroll ---------- */
  // grammar.js and s3-grammar.js draw diagrams at a readable size (520px at least), so on a phone they scroll
  // sideways inside .figure. A diagram that does not fit gets .is-scroll (a shadow on the hidden side) and a line
  // under it; both go again when the diagram fits, say on an iPad turned sideways. Diagrams are drawn when a lesson
  // opens, so new ones are watched as they arrive.
  if (window.ResizeObserver) {
    var FIGURE_SLACK = 4;   // px of overflow that is only rounding
    var fits = new ResizeObserver(function (entries) {
      entries.forEach(function (entry) {
        var fig = entry.target, wide = fig.scrollWidth > fig.clientWidth + FIGURE_SLACK;
        fig.classList.toggle("is-scroll", wide);
        var next = fig.nextElementSibling;
        var hint = next && next.classList.contains("figure-hint") ? next : null;
        if (wide && !hint) {
          hint = document.createElement("p");
          hint.className = "figure-hint";
          hint.textContent = "Swipe the diagram sideways to see all of it.";
          fig.parentNode.insertBefore(hint, fig.nextSibling);
        } else if (!wide && hint) hint.remove();
      });
    });
    var watchFigures = function (root) {
      if (root.classList && root.classList.contains("figure")) fits.observe(root);
      if (root.querySelectorAll) Array.prototype.forEach.call(root.querySelectorAll(".figure"), function (f) { fits.observe(f); });
    };
    watchFigures(document);
    new MutationObserver(function (records) {
      records.forEach(function (r) { Array.prototype.forEach.call(r.addedNodes, function (n) { if (n.nodeType === 1) watchFigures(n); }); });
    }).observe(document.body, { childList: true, subtree: true });
  }

  // transitions wait until the page has settled, so tabs the script marks as open do not fade in on load
  requestAnimationFrame(function () { requestAnimationFrame(function () { document.documentElement.classList.remove("preload"); }); });
})();
