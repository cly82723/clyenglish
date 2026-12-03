/* CLY English — the home notebook (index.html). It stands still beside the title: a tap on it, or on the button,
   opens it on today's word, and the next tap turns to another. Without this script it stays shut. */
(function () {
  "use strict";

  var book = document.querySelector(".book");
  var button = document.querySelector("[data-skill-button]");
  var said = document.querySelector("[data-skill-said]");
  if (!book || !button || !said) return;

  // One list for each month; a month without one uses the latest earlier list, so there is always a word.
  function wordsFor(date) {
    var all = window.CLY_WORDS || {}, key = date.getFullYear() + "-" + ("0" + (date.getMonth() + 1)).slice(-2);
    var keys = Object.keys(all).filter(function (k) { return k <= key && all[k].length; }).sort();
    return keys.length ? all[keys[keys.length - 1]] : [];
  }
  var now = new Date(), words = wordsFor(now), step = 0, open = false;
  if (!words.length) { button.hidden = true; return; }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    node.className = className;
    node.textContent = text;
    return node;
  }

  // the word goes on the notebook's page and, in plain text with its link, under the button
  function write() {
    var w = words[(now.getDate() - 1 + step) % words.length];
    var label = step ? "Another word" : "Word of the day";
    book.querySelector(".word-label").textContent = label;
    book.querySelector(".word-word").textContent = w.word;
    book.querySelector(".word-eg").textContent = w.strong;
    book.querySelector(".word-topic").textContent = w.topic;

    var text = el("span", "said-words", "");
    text.appendChild(el("strong", "", label + ": " + w.word));
    text.appendChild(el("span", "", w.strong));
    var more = el("a", "", "More " + w.topic + " words");
    more.href = w.href;
    said.textContent = "";
    said.appendChild(text);
    said.appendChild(more);
  }

  function show() {
    if (open) {
      step += 1;
      write();
      book.classList.remove("new-word");
      void book.offsetWidth;   // let the browser see the class go, so adding it back restarts the fade
      book.classList.add("new-word");
      return;
    }
    open = true;
    write();   // again, so that a screen reader hears it as it appears
    said.hidden = false;
    book.classList.add("open");
    button.textContent = "Next word";
  }

  button.addEventListener("click", show);
  book.addEventListener("click", show);
  write();
})();
