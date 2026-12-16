/* v58: Szenen statt freiem Scrollen. Ein Wisch / ein Mausrad-Ruck / eine Pfeiltaste = die naechste Szene laeuft von selbst weich ab.
   Szenen: Start (Berge) -> Wolken -> ERGUN. Webdesign -> Flug durch den Punkt ins All -> Erde steigt -> Erde oben mit Pfeil -> Footer.
   Rueckwaerts genauso. Waehrend eine Szene laeuft, ist weiteres Scrollen gesperrt. */
(function () {
  "use strict";
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.__szenen = true; /* pfau.js startet seinen eigenen Flug dann nicht */
  var stops = [], lauf = null, sperreBis = 0, touchY = null, touchT = 0;
  function k01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function inOut(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function maxY() { return Math.max(0, document.documentElement.scrollHeight - innerHeight); }
  function absTop(el) { return el ? el.getBoundingClientRect().top + scrollY : 0; }
  function baue() {
    var hero = document.querySelector(".ac-hero"); if (!hero) return false;
    var vh = window.__VH ? window.__VH() : innerHeight, uPx = (hero.offsetHeight - innerHeight) / 7;
    var portalEnd = uPx * 5.3 + innerHeight * 1.15 + 4;
    var trk = document.querySelector(".ic-track"), tt = absTop(trk), th = trk ? trk.offsetHeight : vh * 3, m = maxY();
    var s = [0, uPx * 1.5, uPx * 4.95, portalEnd];
    if (trk) s.push(Math.max(portalEnd + 20, tt + th - innerHeight)); /* Erde steigt in einem Zug bis oben mit Pfeil */
    s.push(m);
    stops = s.map(function (y) { return Math.min(m, Math.max(0, Math.round(y))); })
             .filter(function (y, i, a) { return i === 0 || y - a[i - 1] > 40; });
    window.__szenenStops = stops;
    return true;
  }
  function index() { var y = scrollY, best = 0; for (var i = 0; i < stops.length; i++) if (y >= stops[i] - 30) best = i; return best; }
  function dauer(von, bis) {
    if (reduced) return 350;
    /* der Flug durch den Punkt (ERGUN. -> All) bekommt mehr Zeit */
    if (stops.length > 3 && ((von === stops[2] && bis === stops[3]) || (von === stops[3] && bis === stops[2]))) return 1900;
    return Math.min(2000, 900 + Math.abs(bis - von) * 0.35);
  }
  function geh(r) {
    if (lauf || performance.now() < sperreBis) return;
    if (!stops.length && !baue()) return;
    var i = index(), y = scrollY;
    /* steht man zwischen zwei Szenen, erst zur naechsten in Wischrichtung */
    var ziel = r > 0 ? (y < stops[i] + 30 ? i + 1 : i + 1) : (y > stops[i] + 30 ? i : i - 1);
    ziel = Math.max(0, Math.min(stops.length - 1, ziel));
    if (stops[ziel] === undefined || Math.abs(stops[ziel] - y) < 2) return;
    lauf = { t0: performance.now(), von: y, bis: stops[ziel], d: dauer(stops[i], stops[ziel]) };
    requestAnimationFrame(schritt);
  }
  function schritt(now) {
    if (!lauf) return;
    var k = k01((now - lauf.t0) / lauf.d), e = inOut(k);
    window.scrollTo(0, lauf.von + (lauf.bis - lauf.von) * e);
    if (k < 1) requestAnimationFrame(schritt);
    else { lauf = null; sperreBis = performance.now() + 450; /* Nachschwingen des Trackpads nicht als neuen Wisch zaehlen */ }
  }
  function offen() { return !!document.querySelector(".anf.an, .anfrage.an, .anfrage[open], dialog[open]") || document.body.style.overflow === "hidden"; }
  addEventListener("wheel", function (e) {
    if (offen() || e.ctrlKey) return;
    e.preventDefault();
    if (Math.abs(e.deltaY) < 4) return;
    if (lauf || performance.now() < sperreBis) { sperreBis = Math.max(sperreBis, performance.now() + 120); return; }
    geh(e.deltaY > 0 ? 1 : -1);
  }, { passive: false });
  addEventListener("touchstart", function (e) { if (offen()) return; touchY = e.touches[0].clientY; touchT = performance.now(); }, { passive: true });
  addEventListener("touchmove", function (e) { if (offen() || touchY === null) return; e.preventDefault(); }, { passive: false });
  addEventListener("touchend", function (e) {
    if (offen() || touchY === null) return;
    var dy = touchY - (e.changedTouches[0] ? e.changedTouches[0].clientY : touchY); touchY = null;
    if (Math.abs(dy) > 28) geh(dy > 0 ? 1 : -1);
  }, { passive: true });
  addEventListener("keydown", function (e) {
    if (offen() || /input|textarea|select/i.test((e.target && e.target.tagName) || "")) return;
    var vor = ["ArrowDown", "PageDown", " ", "Spacebar"].indexOf(e.key) >= 0, zur = ["ArrowUp", "PageUp"].indexOf(e.key) >= 0;
    if (vor || zur) { e.preventDefault(); geh(vor ? 1 : -1); }
  });
  /* Links wie "Kontakt" duerfen weiter springen; danach rastet die Seite auf die naechste Szene ein */
  var neu = function () { stops = []; baue(); };
  addEventListener("resize", function () { if (!lauf) neu(); });
  addEventListener("load", function () { setTimeout(neu, 400); setTimeout(neu, 2500); });
  setTimeout(neu, 1200);
})();
