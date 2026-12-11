/* ==========================================================
   enter.js — the room

   The room is loaded once. The monitor holds a frame, and moving
   between projects only changes what is in that frame, so the
   desk, the lamp and the candles never flicker.

   This file plays the opening shot, sizes that frame onto the
   monitor in the picture, and keeps the address in step so a
   project can be linked to directly.
   ========================================================== */

(function () {

  var PANEL = 0.8586;        // the monitor screen, in picture widths
  var RATIO = 16 / 9;        // the picture
  var SCREEN_W = 1280;       // the frame is laid out at this width
  var SCREEN_H = 588;        // and this height, then scaled onto the panel

  var screen = document.getElementById("screen");
  var wide = true;

  function fitScreen() {
    if (!screen) return;
    wide = window.matchMedia("(min-width: 861px)").matches;
    if (!wide) {
      screen.style.width = "";
      screen.style.height = "";
      screen.style.transform = "";
      return;
    }
    var plate = Math.max(window.innerWidth, window.innerHeight * RATIO);
    screen.style.width  = SCREEN_W + "px";
    screen.style.height = SCREEN_H + "px";
    screen.style.transform = "scale(" + ((plate * PANEL) / SCREEN_W) + ")";
  }

  fitScreen();
  window.addEventListener("resize", fitScreen);
  window.addEventListener("orientationchange", fitScreen);

  /* ---------- which project the frame starts on ---------- */

  var PAGES = ["home", "ch01", "ch02", "ch03", "ch04", "ch05",
               "ch06", "ch07", "about", "notes"];

  function start() {
    var want = (location.hash || "").replace("#", "");
    if (PAGES.indexOf(want) < 0) want = "home";
    if (screen) screen.src = want + ".html";
  }

  start();

  /* ---------- the opening shot ---------- */

  var stage = document.getElementById("stage");
  if (!stage) return;

  var film = document.getElementById("film");
  var skip = document.getElementById("skip");
  var done = false;
  var run = 0;          // counts the trips, so an old timer cannot land a new one

  function land() {
    if (done) return;
    done = true;
    document.body.classList.add("landed");
    if (film) { try { film.pause(); } catch (e) {} }
  }

  function play() {
    if (done || document.body.classList.contains("moving")) return;
    document.body.classList.add("moving");
    if (!film) { land(); return; }
    var mine = ++run;
    var p = film.play();
    if (p && p.catch) p.catch(function () { land(); });   // if it will not play, just arrive
    setTimeout(function () { if (run === mine) land(); }, 6000);   // and never get stuck
  }

  if (film) {
    film.addEventListener("ended", land);
    film.addEventListener("timeupdate", function () {
      if (film.duration && film.currentTime >= film.duration - 0.05) land();
    });
  }

  stage.addEventListener("click", function (e) {
    if (done) return;                     // once inside, clicks belong to the screen
    if (e.target.closest("#skip")) return;
    play();
  });

  document.addEventListener("keydown", function (e) {
    if (done) return;
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); play(); }
  });

  /* ---------- HOME goes back out to the street ----------
     It does not play the way in by itself: it puts you back where
     you started, on the facade, and waits for a click like the
     first time. The screen asks for this, because the link to it
     is inside the frame. */

  function rewind() {
    run++;                                      // any timer still running is stale
    if (!wide || !film) {                       // no shot on a phone: just go home
      if (screen) screen.src = "home.html";
      return;
    }
    done = false;
    document.body.classList.remove("landed");
    document.body.classList.remove("moving");
    if (screen) screen.src = "home.html";
    try { film.pause(); film.currentTime = 0; } catch (e) {}
  }

  window.addEventListener("message", function (e) {
    if (e.data && e.data.cc === "replay") rewind();
  });

  if (skip) skip.addEventListener("click", function () {
    if (film) { try { film.pause(); } catch (e) {} }
    document.body.classList.add("moving");
    land();
  });

  /* arriving on a link to a project, or with motion turned down,
     skips the shot: the person asked for that page, not the trip */
  if (location.hash && location.hash !== "#home") land();
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) land();

})();
