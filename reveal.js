/* ERGUN. v65 – Scroll Gradient Reveal zwischen rotem Schluss und Kontaktformular.
   Umsetzung der in der 21st-Vorlage „Scroll Gradient Reveal" (cycloto, MIT)
   beschriebenen Wirkung, bewusst in reinem CSS/JS (das ist zugleich der
   CSS-Fallback): Der angepinnte rote Schluss bleibt stehen; beim Weiterscrollen
   steigt von unten ein Papier-Hügel mit klarer, geglätteter Kante auf und gibt
   das darunterliegende Formular frei (kurze Strecke, ca. halbe Bildschirmhöhe). Rückwärts scrollen =
   Rot kommt zurück. Höhe einmal gemessen (nur Breite/Drehung rechnet neu), damit
   nichts zittert; Dämpfung ist ein First-Order-Lerp ohne Überschwingen. */
(function () {
  "use strict";
  function clamp(v, a, b) { return Math.min(b === undefined ? 1 : b, Math.max(a === undefined ? 0 : a, v)); }

  function init() {
    var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var track = document.getElementById("reveal-track");
    var pin = document.getElementById("reveal-pin");
    var red = document.getElementById("reveal-red");
    var outro = document.getElementById("reveal-outro");
    if (still || !track || !pin || !red) return;  // reduced-motion: Strecke ausgeblendet, Formular direkt

    var H0 = 0, lastW = -1, rev = 0, last = performance.now(), raf = 0, aktiv = false;
    var docEl = document.documentElement, finale = track.parentElement;

    function measure() {
      // DIESELBE einmal gemessene Höhe wie der Comic (--isc-h, von v65.js gesetzt) –
      // keine zweite, abweichende Messung, damit Comic-Rot und Reveal-Rot deckungsgleich sind.
      var v = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--isc-h"), 10);
      H0 = v || Math.round(Math.max(window.innerHeight || 0, document.documentElement.clientHeight || 0)) || 800;
      pin.style.height = H0 + "px";
      // Kurze rote Strecke: Reveal über eine halbe Bildschirmhöhe. Das Finale liegt
      // genau über der letzten Comic-Bühne (gleiche Höhe, gleicher Satz an gleicher
      // Stelle) und das Formular liegt schon UNTER dem Rot – der steigende Hügel gibt
      // es direkt frei.
      track.style.height = Math.round(H0 * 1.5) + "px";
      track.style.marginBottom = (-H0) + "px";
      if (finale) finale.style.marginTop = (-H0) + "px";
    }

    function targetRev() {
      var total = track.offsetHeight - pin.offsetHeight;
      var sc = clamp(-track.getBoundingClientRect().top, 0, total);
      return total > 0 ? sc / total : 0;
    }

    function frame(now) {
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      // angepinnt = das Finale hat die Comic-Bühne exakt abgelöst
      var st = track.getBoundingClientRect().top <= 0.5;
      if (st !== aktiv) { aktiv = st; docEl.classList.toggle("finale-aktiv", st); }
      rev = rev + (targetRev() - rev) * (1 - Math.exp(-dt / 0.05));  // direkt ab dem 1. Pixel, kein Überschwingen
      window.__ergunRev = rev;
      red.style.setProperty("--rev", rev.toFixed(4));
      if (outro) {
        var o = clamp(1 - rev * 2.1);
        outro.style.opacity = String(o);
        outro.style.visibility = o > 0.01 ? "visible" : "hidden";
      }
      raf = requestAnimationFrame(frame);
    }

    function onResize() {
      if (window.innerWidth !== lastW) { lastW = window.innerWidth; measure(); }
    }
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("orientationchange", measure);
    lastW = window.innerWidth;
    measure();
    raf = requestAnimationFrame(frame);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
