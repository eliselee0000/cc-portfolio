/* ==========================================================
   screen.js — runs inside the monitor

   Each project is its own page, loaded into the frame that sits
   on the monitor, so moving between them changes what is on the
   screen and nothing else. The room around it is never reloaded.
   ========================================================== */

(function () {

  /* opened on its own rather than in the monitor: go to the room */
  if (window.top === window.self) {
    var here = location.pathname.split("/").pop() || "home.html";
    location.replace("index.html#" + here.replace(".html", ""));
    return;
  }

  /* keep the address bar in step, so a page can be linked to */
  try {
    var name = (location.pathname.split("/").pop() || "home.html").replace(".html", "");
    parent.history.replaceState(null, "", "#" + name);
  } catch (e) {}

  /* ---------- HOME goes back out and comes in again ----------
     The way in belongs to the room, not to the screen, so the room
     is asked to play it. */

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href="home.html"]');
    if (!a) return;
    e.preventDefault();
    try { parent.postMessage({ cc: "replay" }, "*"); }
    catch (err) { location.href = "home.html"; }
  });

  /* ---------- fit the sketch to its panel ----------
     A canvas in a flex box takes its own width rather than its
     ratio, so left to CSS the sketch stretches and gets cropped. */

  var holder = document.getElementById("holder");

  function fitCanvas() {
    if (!holder) return;
    var c = holder.querySelector("canvas");
    if (!c || !c.width || !c.height) return;
    var cs = getComputedStyle(holder);
    var bw = holder.clientWidth  - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    var bh = holder.clientHeight - parseFloat(cs.paddingTop)  - parseFloat(cs.paddingBottom);
    if (bw <= 0 || bh <= 0) return;
    var ratio = c.width / c.height;
    var w = Math.min(bw, bh * ratio);
    c.style.width  = w.toFixed(1) + "px";
    c.style.height = (w / ratio).toFixed(1) + "px";
  }

  if (holder) {
    new MutationObserver(fitCanvas).observe(holder, { childList: true, subtree: true });
    [0, 120, 400, 1200, 2500].forEach(function (t) { setTimeout(fitCanvas, t); });
    window.addEventListener("resize", fitCanvas);
  }

})();
