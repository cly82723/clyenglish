/* CLY English: reported speech, one check at a time. A student taps through the double-checks and watches the
   sentence change. Registers itself as an S.3 visual (data-grammar="s3visual"), so it loads after s3-grammar.js
   and before grammar.js. Nothing plays by itself. */
(function () {
  "use strict";
  var h = CLY.h, clear = CLY.clear;

  // direct: [words, the checks that look at them]. stages[n]: the reported sentence after check n; * marks what just changed.
  var DATA = {
    statement: {
      setting: "Ken said this on Monday, at school. You report it a week later, somewhere else.",
      direct: [["‘", [2]], ["I", [3]], ["am meeting", [4]], ["Amy", []], ["here", [5]], ["tonight,", [5]], ["’", [2]], ["Ken said.", [1]]],
      stages: [
        [],
        ["*Ken said"],
        ["Ken said", "*I", "*am meeting", "*Amy", "*here", "*tonight."],
        ["Ken said", "*he", "am meeting", "Amy", "here", "tonight."],
        ["Ken said", "he", "*was meeting", "Amy", "here", "tonight."],
        ["Ken said", "he", "was meeting", "Amy", "*there", "*that night."]
      ],
      checks: [
        ["Speaker moved to the front", "Start with who spoke: Ken said."],
        ["Quotation marks removed", "Write the words after “Ken said” without the ‘ ’."],
        ["Pronouns and subject checked", "Who is “I”? Ken. So I → he. The verb is fixed in the next check."],
        ["Tense checked", "One step back: am / is / are + V-ing → was / were + V-ing."],
        ["Time and place words checked", "here → there, tonight → that night (also: now → then, tomorrow → the next day)."]
      ],
      note: "Not every word changes. If you report on the same day, “tomorrow” can stay: Mr Lee said the test was tomorrow."
    },
    question: {
      setting: "Ken asked Amy this on Monday, at school. You report it a week later.",
      direct: [["‘", [2]], ["Where", []], ["are", [3, 5]], ["you", [3, 4]], ["going", []], ["tonight?", [2, 6]], ["’", [2]], ["Ken asked Amy.", [1]]],
      stages: [
        [],
        ["*Ken asked Amy"],
        ["Ken asked Amy", "*where", "*are", "*you", "*going", "*tonight."],
        ["Ken asked Amy", "where", "*you", "*are", "going", "tonight."],
        ["Ken asked Amy", "where", "*she", "are", "going", "tonight."],
        ["Ken asked Amy", "where", "she", "*was", "going", "tonight."],
        ["Ken asked Amy", "where", "she", "was", "going", "*that night."]
      ],
      checks: [
        ["Speaker moved to the front", "Start with who asked: Ken asked Amy."],
        ["Quotation marks removed", "No ‘ ’. The question mark becomes a full stop."],
        ["Question order swapped back", "A question puts the verb first (are you). Reported speech puts the subject first (you are)."],
        ["Pronouns and subject checked", "Who is “you”? Amy. So you → she. The verb is fixed in the next check."],
        ["Tense checked", "One step back. The subject is now “she”, so are → was."],
        ["Time and place words checked", "tonight → that night (also: now → then, tomorrow → the next day)."]
      ],
      note: "Yes / no question? Add if or whether: ‘Are you free?’ → Ken asked if I was free. Drop do, does and did: ‘Where do you live?’ → Ken asked where I lived."
    }
  };

  function build(data) {
    var step = 0, total = data.checks.length;
    var stage = h("div"), say = h("p", { class: "rsteps-say", "aria-live": "polite" });
    var next = h("button", { type: "button", class: "btn", onclick: function () { step = step === total ? 0 : step + 1; draw(); } });
    var again = h("button", { type: "button", class: "btn-quiet", onclick: function () { step = 0; draw(); } }, "Start again");
    function draw() {
      clear(stage);
      stage.appendChild(h("p", { class: "field-label" }, "Direct speech"));
      stage.appendChild(h("p", { class: "rsteps-line" }, data.direct.map(function (part) {
        var gone = step >= 2 && (part[0] === "‘" || part[0] === "’");
        return h("span", { class: "rsteps-chip" + (part[1].indexOf(step) >= 0 ? " now" : "") + (gone ? " gone" : "") }, part[0]);
      })));
      stage.appendChild(h("p", { class: "field-label" }, "Reported speech"));
      stage.appendChild(h("p", { class: "rsteps-line reported" }, data.stages[step].map(function (word) {
        var fresh = word.charAt(0) === "*";
        return h("span", { class: "rsteps-chip" + (fresh ? " new" : "") }, fresh ? word.slice(1) : word);
      })));
      stage.appendChild(h("ol", { class: "rsteps-list" }, data.checks.map(function (c, i) {
        var state = i + 1 < step || (step === total && i + 1 === step) ? "done" : "";
        if (i + 1 === step) state += " on";
        return h("li", { class: state.trim() || null, "aria-current": i + 1 === step ? "step" : null }, c[0]);
      })));
      say.textContent = step ? data.checks[step - 1][1] : "Press “Next check” and watch the sentence change.";
      next.textContent = step === total ? "Replay" : "Next check";
      again.hidden = !step;
    }
    draw();
    return h("div", { class: "rsteps" }, h("p", null, data.setting), stage, say,
      h("div", { class: "actions" }, next, again), h("p", { class: "tip" }, data.note));
  }

  window.CLY_S3_VISUALS = Object.assign(window.CLY_S3_VISUALS || {}, {
    "report-statement-steps": function () { return build(DATA.statement); },
    "report-question-steps": function () { return build(DATA.question); }
  });
  window.CLY_REPORT_STEPS = DATA;
})();
