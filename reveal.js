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
    var paper = document.getElementById("reveal-paper");
    if (still || !track || !pin || !red) return;  // reduced-motion: Strecke ausgeblendet, Formular direkt

    var H0 = 0, PH = 0, lastW = -1, formZu = null, rev = 0, last = performance.now(), raf = 0, aktiv = false;
    var docEl = document.documentElement, finale = track.parentElement;
    var form = document.getElementById("kontakt");
    docEl.classList.add("form-zu");

    function measure() {
      // DIESELBE einmal gemessene Höhe wie der Comic (--isc-h, von v65.js gesetzt) –
      // keine zweite, abweichende Messung, damit Comic-Rot und Reveal-Rot deckungsgleich sind.
      var v = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--isc-h"), 10);
      H0 = v || Math.round(Math.max(window.innerHeight || 0, document.documentElement.clientHeight || 0)) || 800;
      // Bühne = große Höhe (100lvh, von v65.js) plus Puffer: das Rot reicht immer bis ganz
      // unten, auch wenn die Safari-Leiste ein- oder ausfährt; nichts darunter blitzt durch.
      PH = H0 + Math.round(Math.max(60, H0 * 0.12));
      pin.style.height = PH + "px";
      // Kurze rote Strecke: Reveal über eine halbe Bildschirmhöhe. Das Finale liegt
      // genau über der letzten Comic-Bühne (gleiche Höhe, gleicher Satz an gleicher
      // Stelle) und das Formular liegt schon UNTER dem Rot – der steigende Hügel gibt
      // es direkt frei.
      track.style.height = Math.round(H0 * 0.6 + PH) + "px";
      track.style.marginBottom = (-PH) + "px";
      if (finale) finale.style.marginTop = (-H0) + "px";
      // flacher Bogen: Höhe der Wölbung an die Breite gekoppelt (am Handy nicht kuppelig)
      if (paper) {
        var arc = Math.round(Math.min(H0 * 0.3 * 0.75, window.innerWidth * 1.5 * 0.16));
        paper.style.height = (PH + arc + 40) + "px";
        paper.style.borderRadius = "50% 50% 0 0 / " + arc + "px " + arc + "px 0 0";
      }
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
      // 0–0,78: Papier steigt über die volle Breite auf · 0,82–1: Papier blendet aus,
      // das Formular darunter erscheint (vorher komplett verdeckt). Rückwärts genauso.
      var rise = rev < 0.78 ? rev / 0.78 : 1;
      rise = rise < 0.5 ? 2 * rise * rise : 1 - Math.pow(-2 * rise + 2, 2) / 2;
      var fade = clamp((rev - 0.82) / 0.18);
      if (paper) {
        var ph = paper.offsetHeight || PH * 1.3;
        // Start: Bogen-Oberkante knapp unter der Bühne · Ende: Bogen über dem oberen Rand
        var y = (PH + 2) + (-(ph - PH) - (PH + 2)) * rise;
        paper.style.transform = "translate3d(0," + y.toFixed(1) + "px,0)";
        paper.style.opacity = (1 - fade).toFixed(3);
      }
      red.style.opacity = rise >= 1 ? "0" : "1";
      // Formular erst, wenn das Papier den Bildschirm gefüllt hat (vorher unsichtbar)
      var zu = fade <= 0;
      if (zu !== formZu) { formZu = zu; docEl.classList.toggle("form-zu", zu); }
      if (form) form.style.opacity = zu ? "" : fade.toFixed(3);
      if (outro) {
        var o = clamp(1 - rev * 1.6);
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
