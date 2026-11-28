/* CLY English: the Part B2 point sort on Skill 2 (paper-3-b2-data-file.html, data in data/b2-sort.js).
   One set a day, the same for everyone: read the task line, tap every Data File item that is a content point for it,
   then check. Every item is marked, the ones left out too, so a student sees the points they missed and the
   distractors they fell for. Nothing is saved: a set is short enough to do again. */
(function () {
  "use strict";
  // an answer disables the button that was pressed, which would drop keyboard focus to the top of the page;
  // focus moves to what the answer revealed instead, without jumping the screen
  function focusOn(el) {
    if (!el) return;
    if (!el.hasAttribute("tabindex") && !/^(BUTTON|A|INPUT)$/.test(el.tagName)) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  }


  var sets = window.CLY_B2_SORT;
  var box = document.querySelector("[data-b2-sort]");
  if (!sets || !sets.length || !box) return;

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

  var day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
  var at = day;
  function setAt(n) { return sets[((n % sets.length) + sets.length) % sets.length]; }

  function draw() {
    var set = setAt(at);
    box.textContent = "";
    var items = set.items.map(function (item) {
      var verdict = h("span", { class: "b2s-verdict", hidden: "" });
      var why = h("span", { class: "b2s-why", hidden: "", text: item.why });
      var b = h("button", { type: "button", class: "b2s-item", "aria-pressed": "false" }, [h("small", { text: item.source }), h("span", { text: item.text }), verdict, why]);
      b.addEventListener("click", function () { b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true")); });
      return { item: item, button: b, verdict: verdict, why: why };
    });
    var score = h("p", { class: "b2s-score", "aria-live": "polite" });
    var check = h("button", { type: "button", class: "btn", text: "Check" });
    check.addEventListener("click", function () {
      var right = 0;
      items.forEach(function (x) {
        var chose = x.button.getAttribute("aria-pressed") === "true", ok = chose === x.item.point;
        if (ok) right += 1;
        x.button.classList.add(ok ? "is-right" : "is-wrong");
        x.button.disabled = true;
        x.verdict.textContent = x.item.point ? (chose ? "Content point: well spotted" : "Missed: this is a content point") : (chose ? "Not for this task" : "Rightly left out");
        x.verdict.hidden = false;
        x.why.hidden = false;
      });
      var points = set.items.filter(function (i) { return i.point; }).length;
      score.textContent = right + " of " + set.items.length + " right. This task holds " + points + " content points.";
      check.hidden = true;
      focusOn(score);
    });

    var title = h("h3", { class: "lesson-name", tabindex: "-1", text: "Practice: find the content points" });
    box.appendChild(title);
    box.appendChild(h("p", { class: "b2s-note", text: (at === day ? "Today's set" : "Practice set") + " · " + set.title + " · a CLY practice Data File, not an HKEAA paper" }));
    box.appendChild(h("p", { class: "b2s-situation", text: set.situation }));
    box.appendChild(h("p", { class: "b2s-task", text: set.task }));
    box.appendChild(h("p", { class: "b2s-note", text: "Tap every item this task needs. Leave out anything true but not asked for." }));
    box.appendChild(h("ul", { class: "b2s-items" }, items.map(function (x) { return h("li", null, x.button); })));
    box.appendChild(h("p", { class: "b2s-actions" }, [check, h("button", { type: "button", class: "btn-quiet", text: "Another set", onclick: function () { at += 1; draw(); box.querySelector("h3").focus(); } })]));
    box.appendChild(score);
  }

  draw();
  box.hidden = false;
})();
