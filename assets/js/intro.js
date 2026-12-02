/* CLY English — the opening on the home page (index.html): the fox runs across a field, leaps, curls into a ball,
   spins and unfolds as the logo, which then lands on the notebook's cover. The first time it plays in full (about
   4 seconds); on later visits only the spin, unfolding and landing (about 2 seconds); once in a visit. A tap or any
   key skips it. It never plays with reduced motion or data saving, on a link to part of the page, or when arriving
   from another page of this site, and if the video can't start quickly the page simply appears.
   Loaded in the head, so the cover is up before the page is first painted.
   To watch it again: index.html?intro=full or ?intro=short */
(function () {
  "use strict";

  var SEEN_VISIT = "cly:intro";          // sessionStorage: played in this visit
  var SEEN_EVER = "cly:intro-seen";      // localStorage: the full run has been seen on this device
  var WAIT_FOR_VIDEO_MS = 1500;
  var LONGEST_MS = 7000;                 // whatever goes wrong, the page is never covered for longer
  var SETTLE_MS = 140, FLY_MS = 560, LAND_MS = 260;
  // where the logo's white disc is in both clips' last frame: centre and width as shares of the picture
  var BADGE = { x: 0.5, y: 0.4375, width: 0.663 };

  // "full", "short" or "" (no opening)
  function decide(env) {
    var forced = /[?&]intro=(full|short)\b/.exec(env.search || "");
    if (env.reduceMotion) return "";
    if (forced) return forced[1];
    if (env.saveData || env.hash || env.fromSite || env.seenVisit !== null && env.seenVisit !== undefined) return "";
    return env.seenEver ? "short" : "full";
  }

  window.CLY_INTRO = { decide: decide };
  var doc = window.document;
  if (!doc || !doc.documentElement || !window.matchMedia) return;
  var root = doc.documentElement, mode = "";
  try {
    mode = decide({
      search: location.search,
      hash: location.hash,
      reduceMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      saveData: !!(navigator.connection && navigator.connection.saveData),
      fromSite: !!doc.referrer && doc.referrer.indexOf(location.origin + "/") === 0,
      seenVisit: sessionStorage.getItem(SEEN_VISIT),
      seenEver: localStorage.getItem(SEEN_EVER)
    });
    if (mode) { sessionStorage.setItem(SEEN_VISIT, "1"); localStorage.setItem(SEEN_EVER, "1"); }
  } catch (e) { mode = ""; }     // storage blocked: no opening, rather than one on every page load
  if (!mode || !root.animate) return;

  root.setAttribute("data-intro", mode);
  var over = false, cover = null, giveUp = setTimeout(finish, LONGEST_MS);

  function finish() {
    if (over) return;
    over = true;
    clearTimeout(giveUp);
    root.removeAttribute("data-intro");
    root.removeAttribute("data-intro-up");
    if (cover) cover.remove();
    window.removeEventListener("keydown", finish);
  }

  function start() {
    var target = doc.querySelector(".book-outside img");
    var forced = /[?&]intro=/.test(location.search);
    if (over || !target || window.scrollY > 0 || (!forced && root.hasAttribute("data-lite"))) return finish();

    var wash = doc.createElement("div");
    wash.className = "intro-wash";
    cover = doc.createElement("div");
    cover.className = "intro";
    cover.appendChild(wash);
    var skip = doc.createElement("button");
    skip.type = "button";
    skip.className = "intro-skip";
    skip.textContent = "Skip";
    cover.appendChild(skip);
    cover.addEventListener("click", finish);
    window.addEventListener("keydown", finish);
    doc.body.appendChild(cover);
    root.setAttribute("data-intro-up", "");

    var clip = mode === "short" ? "images/intro/fox-spin" : "images/intro/fox-run";
    var video = doc.createElement("video");
    video.className = "intro-run";
    video.muted = true;
    video.setAttribute("playsinline", "");
    video.setAttribute("aria-hidden", "true");
    video.preload = "auto";
    video.poster = clip + "-start.webp";
    video.src = clip + ".mp4";
    wash.appendChild(video);

    // the real logo, loaded now and kept unseen until the clip has drawn it
    var badge = doc.createElement("img");
    badge.className = "intro-badge";
    badge.src = "images/brand/cly-mark-320.png";
    badge.alt = "";
    cover.appendChild(badge);

    var slow = setTimeout(finish, WAIT_FOR_VIDEO_MS);
    video.addEventListener("playing", function () { clearTimeout(slow); }, { once: true });
    video.addEventListener("error", finish);
    video.addEventListener("ended", function () { if (!over) settle(video, badge); }, { once: true });
    var playing = video.play();
    if (playing) playing.catch(finish);     // autoplay blocked (low power mode): straight to the page
  }

  // The real logo fades in exactly over the one the fox has just unfolded into.
  function settle(video, badge) {
    var box = video.getBoundingClientRect();
    badge.width = badge.height = Math.round(box.width * BADGE.width);
    var from = { x: box.left + box.width * BADGE.x, y: box.top + box.height * BADGE.y };
    var at = function (x, y, scale) {
      return "translate(" + (x - badge.width / 2) + "px, " + (y - badge.height / 2) + "px) scale(" + scale + ")";
    };
    badge.style.transform = at(from.x, from.y, 1);
    badge.animate([{ opacity: 0 }, { opacity: 1 }], { duration: SETTLE_MS, fill: "forwards" })
      .onfinish = function () { fly(video, badge, from, at); };
  }

  function fly(video, badge, from, at) {
    if (over) return;
    var target = doc.querySelector(".book-outside img");
    var box = target.getBoundingClientRect();
    if (!box.width) return finish();
    var to = { x: box.left + box.width / 2, y: box.top + box.height / 2, s: box.width / badge.width };
    var lift = Math.min(from.y, to.y) - 40;     // a short arc up before it comes down
    video.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: "forwards" });
    cover.querySelector(".intro-wash").animate([{ opacity: 1 }, { opacity: 0 }], { duration: FLY_MS, easing: "ease-in", fill: "forwards" });
    var flight = badge.animate([
      { transform: at(from.x, from.y, 1) },
      { transform: at((from.x + to.x) / 2, lift, (1 + to.s) / 2), offset: 0.4 },
      { transform: at(to.x, to.y, to.s) }
    ], { duration: FLY_MS, easing: "cubic-bezier(0.45, 0, 0.3, 1)", fill: "forwards" });
    flight.onfinish = function () {
      finish();
      target.animate([{ transform: "scale(1.18)" }, { transform: "scale(0.94)" }, { transform: "scale(1)" }], { duration: LAND_MS, easing: "ease-out" });
    };
  }

  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", start);
  else start();
})();
