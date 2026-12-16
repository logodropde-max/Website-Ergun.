/* v57 = v56-Ablauf mit Original-Look: Erde wie Vorlage „Globe" (erde-vorlage.jpg, Innenschatten, Sonnenlicht) und Sternenflug wie v55 (sterne.js).
   v56: ein sauberer Kameraflug. Eine Canvas-Szene, eine durchgehende Sternen-Ebene, genau eine Erde.
   Szene 1 Berge+Wolken (Deckschicht), Szene 2 Schriftzug „ERGUN." dessen Buchstaben Loecher in die Deckschicht sind (Sternenhimmel + Erd-Schimmer),
   Szene 3 Zoom in den Punkt (Buchstaben gleiten raus, der Punkt waechst zum Kreis, der die Decke frisst -> volles All, nahtlos),
   Szene 4 Weltall mit einer Erde (steigt scrollgekoppelt auf), Szene 5 Kontakt. Scroll weich nachgezogen (Lerp). */
(function () {
  "use strict";
  var clamp01 = function (x) { return x <= 0 ? 0 : x >= 1 ? 1 : x; };
  function sm(a, b, x) { var t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); }
  function mix(a, b, t) { return a + (b - a) * t; }
  function rng(s) { s = s >>> 0 || 1; return function () { s = (s + 0x6d2b79f5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var FONT = '700 {px}px Satoshi, "Inter Tight", Inter, system-ui, sans-serif';
  var INK = "#16233b";

  var cv = document.querySelector("[data-scene]"), ctx = cv.getContext("2d");
  var hero = document.querySelector("[data-hero]"), hd = document.querySelector("[data-hd]"), scrollh = document.querySelector("[data-scrollhint]");
  var kopf = document.querySelector("[data-kopf]"), kontakt = document.querySelector("[data-kontakt-wrap]");
  var w = 1, h = 1, dpr = 1, P = 0, ziel = 0, cover = document.createElement("canvas"), cctx = cover.getContext("2d");
  var stars = [], earthImg = null, berg = null, wolken = [], geladen = false;

  function bild(src) { return new Promise(function (res) { var i = new Image(); i.decoding = "async"; i.onload = function () { res(i); }; i.onerror = function () { res(null); }; i.src = src; }); }
  Promise.all([bild("bilder/berg/erde-vorlage.jpg"), bild("bilder/berg/everest.webp"), bild("bilder/berg/wolke-hinten2.webp"), bild("bilder/berg/wolke-mitte2.webp"), bild("bilder/berg/wolke-vorn3.webp")])
    .then(function (a) { earthImg = a[0]; berg = a[1]; wolken = [a[2], a[3], a[4]]; geladen = true; });

  /* Sternenflug wie v55 (sterne.js): Sterne fliegen aus einem Fluchtpunkt auf die Kamera zu, Tempo kommt vom Scrollen */
  var handy = matchMedia("(pointer: coarse), (max-width: 820px)").matches, NST = handy ? 500 : 800, schub = 0, altY = 0, ox = -1, oy = -1, letzt = 0, E = [];
  function neuS(s, wie) { s.x = (Math.random() - .5) * 3.6; s.y = (Math.random() - .5) * 3.6; s.z = wie ? .05 + Math.random() * .95 : 1; s.pz = s.z; s.h = .6 + Math.random() * .4; s.a = wie ? 0 : 1; }
  function sterneBau() { if (stars.length) return; for (var i = 0; i < NST; i++) { var s0 = {}; neuS(s0, true); s0.a = 1; stars.push(s0); } }
  function layout() {
    w = innerWidth; h = innerHeight; dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = cover.width = Math.round(w * dpr); cv.height = cover.height = Math.round(h * dpr);
    sterneBau();
  }

  function sterne(now, ziel, tempo) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var dt = letzt ? Math.min(50, now - letzt) : 16; letzt = now;
    var sy = window.scrollY || 0; schub += (Math.min(2, Math.abs(sy - altY) / 45) - schub) * .1; altY = sy;
    if (ox < 0) { ox = ziel.x; oy = ziel.y; } ox += (ziel.x - ox) * .12; oy += (ziel.y - oy) * .12;
    var f = Math.max(w, h) * .55, sp = reduced ? 0 : (.0006 + .002 * schub) * tempo * dt / 16;
    ctx.fillStyle = "#020308"; ctx.fillRect(0, 0, w, h);
    var g = ctx.createRadialGradient(ox, oy, 0, ox, oy, Math.max(w, h) * .7); g.addColorStop(0, "rgba(30,50,110,.2)"); g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); ctx.lineCap = "round";
    for (var i = 0; i < stars.length; i++) { var s = stars[i]; s.pz = s.z; s.z -= sp; if (s.z <= .02) { neuS(s, false); continue; }
      var X = ox + s.x / s.z * f, Y = oy + s.y / s.z * f, PX = ox + s.x / s.pz * f, PY = oy + s.y / s.pz * f;
      if (X < -50 || X > w + 50 || Y < -50 || Y > h + 50) { neuS(s, true); continue; }
      if (s.a < 1) s.a = Math.min(1, s.a + dt / 600);
      var nah = 1 - s.z, al = Math.min(1, nah * 1.4) * s.h * s.a, dx = X - PX, dy = Y - PY, bb = Math.min(5, Math.floor(al * 6)), gr = nah < .5 ? 0 : 1, k2 = bb * 2 + gr;
      if (!E[k2]) E[k2] = []; E[k2].push(PX - dx * (1 + schub * 1.2), PY - dy * (1 + schub * 1.2), X + .01, Y + .01); }
    for (var q = 0; q < 12; q++) { var L = E[q]; if (!L || !L.length) continue; ctx.strokeStyle = "rgba(235,242,255," + (((q >> 1) + .5) / 6).toFixed(3) + ")"; ctx.lineWidth = (q & 1) ? 2 : .9;
      ctx.beginPath(); for (var j = 0; j < L.length; j += 4) { ctx.moveTo(L[j], L[j + 1]); ctx.lineTo(L[j + 2], L[j + 3]); } ctx.stroke(); L.length = 0; }
  }

  /* genau eine Erde, Look wie Original (Vorlage „Globe"): Weltkarte zieht hinter dem Kreis vorbei (eine Runde in 60 s),
     Innenschatten der Vorlage (heller Lichtrand, dunkel zur Nachtseite), Licht dreht mit der Sonne wie in erde.js, weisser Schein aussen */
  var schatt = document.createElement("canvas"), sctx = schatt.getContext("2d"), schattKey = "", sonneT0 = 0;
  var SCH = [[150, 0, 38, "rgba(0,0,0,.667)"], [250, 0, 44, "rgba(0,0,0,.4)"], [-24, -2, 34, "rgba(195,244,255,.6)"], [15, 2, 25, "#000"], [-5, 0, 8, "#c3f4ff"]];
  function schattenBau(R, wink) {
    var q = 0.35, k = (2 * R) / 250, S = Math.max(8, Math.round(2 * R * q)), key = S + "|" + Math.round(wink * 90);
    if (key === schattKey) return; schattKey = key;
    schatt.width = schatt.height = S; var r = S / 2, c = Math.cos(wink), sn = Math.sin(wink);
    sctx.clearRect(0, 0, S, S); sctx.save(); sctx.beginPath(); sctx.arc(r, r, r, 0, 6.2832); sctx.clip();
    for (var i = 0; i < SCH.length; i++) { var o = SCH[i], ox2 = o[0] * k * q, oy2 = o[1] * k * q;
      sctx.shadowColor = o[3]; sctx.shadowBlur = o[2] * k * q; sctx.shadowOffsetX = ox2 * c - oy2 * sn; sctx.shadowOffsetY = ox2 * sn + oy2 * c;
      sctx.beginPath(); sctx.rect(-S * 4, -S * 4, S * 9, S * 9); sctx.arc(r, r, r, 0, 6.2832, true); sctx.fillStyle = "#000"; sctx.fill(); }
    sctx.restore();
  }
  function erde(now, rise, sonneAn) {
    /* Groesse wie im Original (ganze Kugel, ca. 60 % der Handybreite), steigt von unten in die Bildmitte */
    var R = Math.max(100, Math.min(Math.min(w, h) * 0.3, 210)), cx = w / 2, cy = mix(h + R * 1.25, h * 0.5, rise);
    if (!earthImg || cy - R > h + 4) return { cx: cx, cy: cy, R: R };
    var D = 2 * R, k = D / 250;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    /* Schein aussen wie Vorlage: 0 0 20px rgba(255,255,255,.2) */
    ctx.save(); ctx.shadowColor = "rgba(255,255,255,.2)"; ctx.shadowBlur = 20 * k * dpr; ctx.fillStyle = "#000";
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.fill(); ctx.restore();
    /* Karte */
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.clip();
    var bw = D * 500 / 313, off = reduced ? 0 : ((now % 60000) / 60000) * bw, x0 = cx - R - bw + off;
    for (var i = 0; x0 + i * bw < cx + R; i++) ctx.drawImage(earthImg, x0 + i * bw, cy - R, bw, D);
    /* Sonne wie erde.js: startet hinter der Erde und kreist langsam, das Licht dreht mit */
    if (sonneAn) { if (!sonneT0) sonneT0 = now; } else sonneT0 = 0;
    var th = Math.PI * .78 + (sonneT0 && !reduced ? ((now - sonneT0) / 36000) * Math.PI * 2 : 0);
    var wink = Math.atan2(-.55 + Math.sin(th) * .95, Math.cos(th) * 2.35) - Math.PI;
    schattenBau(R, wink); ctx.drawImage(schatt, cx - R, cy - R, D, D);
    ctx.restore();
    return { cx: cx, cy: cy, R: R };
  }

  /* Schrift messen: „ERGUN." zentriert, Groesse/Lage aus grow */
  function wort(grow) {
    var m = cctx; var size = mix(h * 0.052, Math.min(w * 0.2, h * 0.5), grow);
    m.font = FONT.replace("{px}", size); var ww = m.measureText("ERGUN.").width, maxW = w * 0.86;
    if (ww > maxW) { size = size * maxW / ww; m.font = FONT.replace("{px}", size); }
    var total = m.measureText("ERGUN.").width, x0 = (w - total) / 2;
    var cy = mix(h * 0.26, h * 0.5, grow);                     /* senkt sich von oben in die Mitte */
    var base = cy + size * 0.34, letters = [], dot = null;
    for (var i = 0; i < 6; i++) { var ch = "ERGUN."[i], pre = m.measureText("ERGUN.".slice(0, i)).width, wc = m.measureText(ch).width, gx = x0 + pre;
      if (ch === ".") { var r = size * 0.086; dot = { x: gx + r, y: base - r * 0.1, r: r }; } else letters.push({ ch: ch, x: gx, cx: gx + wc / 2, base: base }); }
    return { size: size, base: base, cy: cy, letters: letters, dot: dot, font: m.font };
  }

  function frame(now) {
    requestAnimationFrame(frame);
    if (cv.width !== Math.round(innerWidth * dpr) || innerWidth !== w || innerHeight !== h) layout();
    var range = Math.max(1, hero.offsetHeight - innerHeight);
    ziel = clamp01((window.scrollY || window.pageYOffset || 0) / range);
    P += (ziel - P) * (reduced ? 1 : 0.1);                     /* Lerp: Scroll weich nachziehen */
    if (Math.abs(ziel - P) < 0.0002) P = ziel;

    var flug = sm(0.06, 0.52, P), headFade = sm(0.03, 0.13, P), wordIn = sm(0.08, 0.22, P);
    var grow = sm(0.14, 0.52, P), subFade = sm(0.34, 0.5, P), zoom = sm(0.52, 0.74, P), rise = sm(0.7, 0.86, P), contact = sm(0.9, 0.99, P);

    /* --- Basis: Sterne + genau eine Erde --- */
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
    /* Fluchtpunkt: im Schriftzug der Punkt von ERGUN., im All die Bildmitte; schnell beim Einsaugen, ruhig im All */
    var fp = (window.__dot && P < 0.74) ? window.__dot : { x: w / 2, y: h / 2 };
    sterne(now, fp, P < 0.52 ? 1 : P < 0.76 ? 2.4 : 0.35);
    erde(now, rise, P > 0.9);

    /* --- Deckschicht Berge/Wolken mit „ERGUN."-Loechern (verschwindet nur durch die wachsenden Loecher) --- */
    var deckAlpha = 1 - sm(0.66, 0.76, P);                      /* wenn der Punkt alles gefressen hat, ist die Decke weg */
    if (geladen && deckAlpha > 0.002) {
      cctx.setTransform(1, 0, 0, 1, 0, 0); cctx.clearRect(0, 0, cover.width, cover.height); cctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* Himmel */
      var sky = cctx.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, "#9ec6ea"); sky.addColorStop(0.5, "#cfe0ef"); sky.addColorStop(1, "#eef3f7");
      cctx.fillStyle = sky; cctx.fillRect(0, 0, w, h);
      /* Berg: steht am Start, tritt beim Hineingleiten zurueck */
      if (berg) { var bs = (Math.max(w, h) / berg.width) * (1.15 + flug * 0.35), bw = berg.width * bs, bh = berg.height * bs;
        cctx.globalAlpha = 1 - sm(0.25, 0.7, flug); cctx.drawImage(berg, w / 2 - bw / 2, h * 0.52 - bh / 2 - flug * h * 0.1, bw, bh); cctx.globalAlpha = 1; }
      /* Wolken: drei Ebenen, wachsen und ziehen vorbei (Kamera gleitet hinein), bleiben als Struktur */
      for (var c = 0; c < wolken.length; c++) { var im = wolken[c]; if (!im) continue;
        var depth = c / 2, grS = 1 + flug * (1.4 + depth * 2.4) + (zoom * 1.2), cw = w * (1.1 + depth * 0.2) * grS;
        var ch = cw * im.height / im.width, cy2 = h * (0.92 - depth * 0.08) + flug * h * 0.12 - zoom * h * 0.3;
        cctx.globalAlpha = 0.9 - depth * 0.12; cctx.drawImage(im, w / 2 - cw / 2 + Math.sin(now * 0.00005 + c) * 20, cy2 - ch / 2, cw, ch); }
      cctx.globalAlpha = 1;

      /* Loecher stanzen: Buchstaben von „ERGUN." (gleiten im Zoom seitlich raus) + Punkt (waechst zum Kreis) */
      var W = wort(grow);
      cctx.globalCompositeOperation = "destination-out";
      cctx.fillStyle = "#000"; cctx.textBaseline = "alphabetic"; cctx.font = W.font;
      var slide = sm(0, 0.5, zoom) * w * 1.9, letOp = 1 - sm(0.0, 0.55, zoom);
      cctx.globalAlpha = wordIn * letOp;
      for (var li = 0; li < W.letters.length; li++) { var L = W.letters[li], dir = L.cx < (W.dot ? W.dot.x : w / 2) ? -1 : 1; cctx.fillText(L.ch, L.x + dir * slide, L.base); }
      /* Punkt als Loch, waechst im Zoom zum bildschirmfuellenden Kreis */
      if (W.dot) { cctx.globalAlpha = Math.max(wordIn, zoom > 0 ? 1 : 0); var dr = W.dot.r + zoom * zoom * Math.hypot(w, h) * 1.1;
        cctx.beginPath(); cctx.arc(W.dot.x, W.dot.y, dr, 0, 6.2832); cctx.fill(); window.__dot = { x: W.dot.x, y: W.dot.y }; }
      cctx.globalCompositeOperation = "source-over"; cctx.globalAlpha = 1;

      /* „Webdesign" klein unter dem Schriftzug, blendet aus wenn der Schriftzug gross wird (auf der Decke, nicht als Loch) */
      if (subFade < 1 && wordIn > 0) { cctx.globalAlpha = wordIn * (1 - subFade) * (1 - letOp * 0 + 0) * (1 - sm(0.0, 0.6, zoom));
        cctx.fillStyle = INK; cctx.textAlign = "center"; cctx.font = '600 ' + (W.size * 0.1).toFixed(1) + 'px Satoshi, system-ui, sans-serif';
        cctx.save(); cctx.translate(0, 0); cctx.letterSpacing && (cctx.letterSpacing = (W.size * 0.04).toFixed(1) + "px");
        cctx.fillText("WEBDESIGN", w / 2, W.base + W.size * 0.26); cctx.restore(); cctx.textAlign = "left"; cctx.globalAlpha = 1; }

      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = deckAlpha; ctx.drawImage(cover, 0, 0); ctx.globalAlpha = 1;
    }

    /* --- DOM-Szenen --- */
    hd.style.opacity = (1 - headFade).toFixed(3);
    hd.style.transform = "translateY(" + (-50 - headFade * 4) + "%)";
    scrollh.style.opacity = (0.72 * (1 - sm(0.02, 0.12, P))).toFixed(3);
    kopf.classList.toggle("ist-all", P > 0.72);
    var kd = contact > 0.02; if (kontakt.classList.contains("ist-da") !== kd) kontakt.classList.toggle("ist-da", kd);
    kontakt.style.opacity = contact.toFixed(3);
  }

  function reduziert() {
    /* ohne Bewegung: Szenen einfach untereinander ueberblenden anhand P */
    requestAnimationFrame(reduziert);
    var range = Math.max(1, hero.offsetHeight - innerHeight); P = clamp01((window.scrollY || 0) / range);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
    sterne(0, { x: w / 2, y: h / 2 }, 0); erde(0, sm(0.5, 0.9, P), false);
    hd.style.opacity = (1 - sm(0.1, 0.4, P)).toFixed(3);
    kopf.classList.toggle("ist-all", P > 0.5);
    kontakt.classList.toggle("ist-da", P > 0.6); kontakt.style.opacity = sm(0.55, 0.8, P).toFixed(3);
    if (geladen && P < 0.5) { ctx.globalAlpha = 1 - sm(0.2, 0.5, P); if (berg) ctx.drawImage(berg, 0, 0, cv.width, cv.height); ctx.globalAlpha = 1; }
  }

  /* „Kontakt" springt ans Ende (Szene 5) */
  function zuKontakt(e) { e.preventDefault(); var range = hero.offsetHeight - innerHeight; window.scrollTo({ top: range * 0.985, behavior: reduced ? "auto" : "smooth" }); }
  Array.prototype.forEach.call(document.querySelectorAll("[data-zu-kontakt]"), function (a) { a.addEventListener("click", zuKontakt); });

  layout(); addEventListener("resize", layout);
  requestAnimationFrame(reduced ? reduziert : frame);
})();
