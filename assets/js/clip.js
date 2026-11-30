/* CLY English — click-to-play video clips.
   A clip is a figure.clip with a play button. Nothing is requested from YouTube until a student taps play, so the
   page loads fast and sends nothing to a third party on its own. The player uses the privacy-enhanced embed address.
   A time button (button.clip-jump, data-t in seconds) in the same open row starts the clip at that moment, or seeks
   inside it if it is already playing. */
(function () {
  "use strict";

  var HOST = "https://www.youtube-nocookie.com/embed/";

  function embedUrl(clip, start) {
    var list = clip.getAttribute("data-list");
    var id = clip.getAttribute("data-video");
    var q = "autoplay=1&rel=0&playsinline=1&enablejsapi=1";
    if (start) q += "&start=" + start;
    if (list) return HOST + "videoseries?list=" + encodeURIComponent(list) + "&" + q;
    return HOST + encodeURIComponent(id) + "?" + q;
  }

  function load(clip, start) {
    var frame = clip.querySelector(".clip-frame");
    if (!frame || frame.querySelector("iframe")) return;
    var f = document.createElement("iframe");
    f.src = embedUrl(clip, start);
    f.title = clip.getAttribute("data-title") || "Video";
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.setAttribute("allowfullscreen", "");
    f.referrerPolicy = "strict-origin-when-cross-origin";
    frame.textContent = "";
    frame.appendChild(f);
    clip.classList.add("playing");
  }

  function seek(clip, seconds) {
    var f = clip.querySelector("iframe");
    if (!f || !f.contentWindow) return;
    var post = function (func, args) {
      f.contentWindow.postMessage(JSON.stringify({ event: "command", func: func, args: args || [] }), "*");
    };
    post("seekTo", [seconds, true]);
    post("playVideo");
  }

  document.addEventListener("click", function (e) {
    var play = e.target.closest(".clip-play");
    if (play) {
      load(play.closest(".clip"), 0);
      return;
    }
    var jump = e.target.closest(".clip-jump");
    if (!jump) return;
    var scope = jump.closest(".row-body") || document;
    var clip = scope.querySelector(".clip");
    var t = parseInt(jump.getAttribute("data-t"), 10);
    if (!clip || isNaN(t)) return;
    if (clip.querySelector("iframe")) seek(clip, t);
    else load(clip, t);
    // on a phone the clip is above the notes: bring it back into view so the jump is seen
    if (clip.scrollIntoView && clip.getBoundingClientRect().top < 0) clip.scrollIntoView({ block: "start", behavior: "smooth" });
  });
})();
