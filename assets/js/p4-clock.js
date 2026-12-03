/* CLY English: Paper 4 scroll clocks. Each .clock-run is a plain timed list; here a dial is added above it and
   the time follows how far the reader has scrolled. With reduced motion the list stays as it is. */
(function () {
  "use strict";

  function format(seconds) {
    var s = Math.floor(seconds);
    return Math.floor(s / 60) + ":" + (s % 60 < 10 ? "0" : "") + (s % 60);
  }

  // stages: [{ top, height, from, to }] in page order; line: where the reader is, in the same coordinates
  function read(stages, line) {
    return stages.reduce(function (at, stage, i) {
      if (line < stage.top) return at;
      var share = Math.min(1, (line - stage.top) / stage.height);
      return { time: stage.from + share * (stage.to - stage.from), index: i };
    }, { time: stages[0].from, index: 0 });
  }

  if (typeof module !== "undefined" && module.exports) module.exports = { format: format, read: read };
  if (typeof document === "undefined") return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var SVG = "http://www.w3.org/2000/svg";
  var RADIUS = 52;
  var ROUND = 2 * Math.PI * RADIUS;
  var GAP = 24;   // on a short screen the reading line stays at least this far under a dial stacked on top

  function shape(tag, attrs, parent) {
    var el = document.createElementNS(SVG, tag);
    Object.keys(attrs).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    parent.appendChild(el);
    return el;
  }

  function span(className, text, parent) {
    var el = document.createElement("span");
    el.className = className;
    el.textContent = text;
    parent.appendChild(el);
    return el;
  }

  function build(run) {
    var total = Number(run.getAttribute("data-total"));
    var items = Array.prototype.slice.call(run.querySelectorAll(".clock-stages > li"));
    var dial = document.createElement("div");
    dial.className = "clock-dial";
    dial.setAttribute("aria-hidden", "true");

    var svg = shape("svg", { viewBox: "0 0 128 128" }, dial);
    var at = { cx: 64, cy: 64, r: RADIUS };
    shape("circle", Object.assign({ "class": "track" }, at), svg);
    var fill = shape("circle", Object.assign({ "class": "fill", "stroke-dasharray": "0 " + ROUND, transform: "rotate(-90 64 64)" }, at), svg);
    items.slice(1).forEach(function (li) {
      var turn = Number(li.getAttribute("data-from")) / total * 360;
      if (turn < 360) shape("line", { "class": "cut", x1: 64, y1: 5, x2: 64, y2: 19, transform: "rotate(" + turn + " 64 64)" }, svg);
    });
    var knob = shape("circle", { "class": "knob", cx: 64, cy: 12, r: 7 }, svg);

    var words = document.createElement("div");
    span("clock-kicker", run.getAttribute("data-kicker"), words);
    var digits = span("clock-digits", "0:00", words);
    span("clock-total", run.getAttribute("data-caption"), words);
    dial.appendChild(words);

    run.insertBefore(dial, run.firstChild);
    run.classList.add("live");
    return { run: run, dial: dial, items: items, total: total, fill: fill, knob: knob, digits: digits };
  }

  var clocks = Array.prototype.map.call(document.querySelectorAll(".clock-run"), build);
  if (!clocks.length) return;

  function draw(clock) {
    if (!clock.run.getClientRects().length) return;   // inside a closed row
    var stages = clock.items.map(function (li) {
      var box = li.getBoundingClientRect();
      return { top: box.top, height: box.height, from: Number(li.getAttribute("data-from")), to: Number(li.getAttribute("data-to")) };
    });
    // the middle of the screen, where the eyes are
    var line = Math.max(window.innerHeight / 2, clock.dial.offsetHeight + GAP);
    var now = read(stages, line);
    var share = now.time / clock.total;
    var started = line >= stages[0].top;
    clock.fill.setAttribute("stroke-dasharray", (share * ROUND) + " " + ROUND);
    clock.knob.setAttribute("transform", "rotate(" + (share * 360) + " 64 64)");
    clock.digits.textContent = format(now.time);
    clock.items.forEach(function (li, i) {
      li.classList.toggle("now", i === now.index);
      li.classList.toggle("done", started && i < now.index);
    });
  }

  var waiting = false;
  function later() {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(function () { waiting = false; clocks.forEach(draw); });
  }

  window.addEventListener("scroll", later, { passive: true });
  window.addEventListener("resize", later);
  document.addEventListener("toggle", later, true);
  later();
})();
