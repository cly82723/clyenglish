/* CLY English: today's writing drill on Home (index.html, data in data/drills.js).
   One short task a day, the same for everyone, taking turns between the three kinds. The model answers can be opened at
   any time, whether or not the student writes. A student who writes can send it to Mr Yau for feedback: Send opens
   their email app with their name, class, class number, the task and their answer filled in, and Copy is there for a
   device with no email app. What they type is kept on this device only, until they send it. */
(function () {
  "use strict";

  var data = window.CLY_DRILLS;
  var box = document.querySelector("[data-drill]");
  if (!data || !box || !data.drills || !data.drills.length) return;

  var ANSWER_KEY = "cly:drill:";        // + drill id: the student's answer
  var CHECK_KEY = "cly:drill-checks:";  // + drill id: which self-checks they ticked
  var ME_KEY = "cly:me";                // { name, cls, no }: typed once, kept for the next drill
  var SAVE_MS = 400;                    // the answer is saved this long after the last key

  function load(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function save(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* kept for this visit only */ } }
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
  // a model answer or task keeps its line breaks as paragraphs
  function paras(text, cls) {
    return text.split(/\n\n+/).map(function (p) { return h("p", { class: cls, text: p }); });
  }

  // the same drill for every student on the same day, so a class can talk about it
  var day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
  var at = day;
  function drillAt(n) { return data.drills[((n % data.drills.length) + data.drills.length) % data.drills.length]; }

  var me = { name: "", cls: "", no: "" };
  try { me = Object.assign(me, JSON.parse(load(ME_KEY)) || {}); } catch (e) { /* typed again */ }

  function emailText(d, answer) {
    return [
      "Name: " + me.name,
      "Class: " + me.cls,
      "Class number: " + me.no,
      "",
      "Drill: " + d.title + " (" + data.kinds[d.kind].label + ")",
      d.source ? "Past question: " + d.source.label : "",
      "Task: " + d.task,
      "",
      "My answer:",
      answer,
      "",
      "Sent from CLY English"
    ].filter(function (line, i, all) { return line !== "" || all[i - 1] !== ""; }).join("\n");
  }

  function draw() {
    var d = drillAt(at), kind = data.kinds[d.kind];
    box.textContent = "";

    var head = h("div", { class: "wd-head" }, [
      h("p", { class: "wd-kicker", text: (at === day ? "Today’s writing drill" : "Writing drill") + " · " + kind.label + " · about " + kind.minutes + " minutes" }),
      h("h2", { id: "wd-title", text: d.title }),
      d.source ? h("p", { class: "wd-source" }, ["From the ", h("a", { href: d.source.href, text: d.source.label }), " past paper"]) : null
    ]);
    var task = h("div", { class: "wd-task" }, [h("p", { class: "field-label", text: d.kind === "fix" ? "The weak paragraph" : d.kind === "develop" ? "The point" : "The question" })].concat(paras(d.task, "wd-task-text")));
    var ask = h("p", { class: "wd-ask", text: kind.ask });

    // the answer: saved as it is typed
    var answerId = "wd-answer-" + d.id;
    var answer = h("textarea", { id: answerId, rows: "7", spellcheck: "true", placeholder: "Write here, or open the model answers first." });
    answer.value = load(ANSWER_KEY + d.id) || "";
    var saved = h("p", { class: "wd-saved", "aria-live": "polite" });
    var timer = null;
    answer.addEventListener("input", function () {
      clearTimeout(timer);
      timer = setTimeout(function () { save(ANSWER_KEY + d.id, answer.value); saved.textContent = "Saved on this device."; }, SAVE_MS);
      words.textContent = count(answer.value);
    });
    var words = h("span", { class: "wd-words", text: count(answer.value) });
    var write = h("div", { class: "wd-write" }, [h("label", { class: "field-label", for: answerId }, ["Your answer ", words]), answer, saved]);

    // the models: always there to open, whether or not anything was written
    var checks = JSON.parse(load(CHECK_KEY + d.id) || "[]");
    var checkList = h("ul", { class: "wd-checks" }, d.checks.map(function (c, i) {
      var id = "wd-check-" + d.id + "-" + i;
      var tick = h("input", { type: "checkbox", id: id });
      tick.checked = checks.indexOf(i) >= 0;
      tick.addEventListener("change", function () {
        var now = checks.filter(function (n) { return n !== i; });
        if (tick.checked) now.push(i);
        checks = now;
        save(CHECK_KEY + d.id, JSON.stringify(checks));
      });
      return h("li", null, [tick, h("label", { for: id, text: c })]);
    }));
    var models = h("details", { class: "wd-models" }, [
      h("summary", { text: "See the model answers" }),
      h("div", { class: "wd-model-list" }, d.models.map(function (m) {
        return h("article", { class: "wd-model" }, [h("p", { class: "wd-model-label", text: m.label })].concat(paras(m.text, "wd-model-text"), [h("p", { class: "wd-model-why", text: m.why })]));
      })),
      h("p", { class: "field-label wd-checks-label", text: "Check your own answer" }),
      checkList
    ]);

    box.appendChild(head);
    box.appendChild(task);
    box.appendChild(ask);
    box.appendChild(write);
    box.appendChild(models);
    box.appendChild(feedback(d, answer));
    box.appendChild(browse());
  }

  function count(text) {
    var n = (text.trim().match(/\S+/g) || []).length;
    return n ? "· " + n + (n === 1 ? " word" : " words") : "";
  }

  // Feedback from Mr Yau: name, class and class number are needed so he knows whose writing it is.
  function feedback(d, answer) {
    function field(key, label, attrs) {
      var id = "wd-" + key;
      var input = h("input", Object.assign({ id: id, type: "text", autocomplete: "off" }, attrs));
      input.value = me[key] || "";
      input.addEventListener("input", function () { me[key] = input.value.trim(); save(ME_KEY, JSON.stringify(me)); note.textContent = ""; });
      return h("p", { class: "wd-field" }, [h("label", { class: "field-label", for: id, text: label }), input]);
    }
    var note = h("p", { class: "wd-note", "aria-live": "polite" });
    function missing() {
      var gaps = [];
      if (!answer.value.trim()) gaps.push("your answer");
      if (!me.name) gaps.push("your name");
      if (!me.cls) gaps.push("your class");
      if (!me.no) gaps.push("your class number");
      return gaps;
    }
    function ready() {
      var gaps = missing();
      if (!gaps.length) return true;
      note.textContent = "Add " + gaps.join(", ").replace(/, ([^,]*)$/, " and $1") + " first.";
      return false;
    }
    var actions = h("p", { class: "wd-actions" });
    if (data.feedbackEmail) {
      actions.appendChild(h("button", { type: "button", class: "btn", text: "Send to Mr Yau", onclick: function () {
        if (!ready()) return;
        save(ANSWER_KEY + d.id, answer.value);
        var subject = "Writing drill: " + d.title + " – " + me.name + " " + me.cls + " (" + me.no + ")";
        location.href = "mailto:" + data.feedbackEmail + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(emailText(d, answer.value));
        note.textContent = "Your email app should open with everything filled in. Check it, then press Send there.";
      } }));
    }
    actions.appendChild(h("button", { type: "button", class: "btn-quiet", text: data.feedbackEmail ? "Copy instead" : "Copy my drill", onclick: function () {
      if (!ready()) return;
      var text = emailText(d, answer.value);
      var done = function () { note.textContent = data.feedbackEmail ? "Copied. Paste it into an email to " + data.feedbackEmail + "." : "Copied. Paste it where Mr Yau asked you to send it."; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { note.textContent = "Copying did not work on this device. Select your answer and copy it by hand."; });
      else note.textContent = "Copying is not available on this device. Select your answer and copy it by hand.";
    } }));
    return h("div", { class: "wd-feedback" }, [
      h("h3", { text: "Want feedback from Mr Yau?" }),
      h("p", null, "If you do the drill, send it to Mr Yau and he will give you feedback. Add your name, class and class number so he knows whose writing it is. You can still look at the model answers without sending anything."),
      h("div", { class: "wd-fields" }, [
        field("name", "Name", { autocomplete: "name", maxlength: "60" }),
        field("cls", "Class", { maxlength: "6", placeholder: "e.g. 5A", autocapitalize: "characters" }),
        field("no", "Class number", { maxlength: "3", inputmode: "numeric", placeholder: "e.g. 12" })
      ]),
      actions,
      note,
      h("p", { class: "wd-privacy", text: "Your name and answer stay on this device until you send them." })
    ]);
  }

  function browse() {
    var row = h("p", { class: "wd-browse" });
    row.appendChild(h("button", { type: "button", class: "btn-quiet", text: "Another drill", onclick: function () { at += 1; draw(); focusTitle(); } }));
    if (at !== day) row.appendChild(h("button", { type: "button", class: "link-btn", text: "Today’s drill", onclick: function () { at = day; draw(); focusTitle(); } }));
    return row;
  }
  function focusTitle() {
    var t = document.getElementById("wd-title");
    if (!t) return;
    t.setAttribute("tabindex", "-1");
    t.focus({ preventScroll: false });
  }

  draw();
  box.hidden = false;
})();
