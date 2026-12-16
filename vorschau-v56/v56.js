/* v56: ein sauberer Kameraflug. Eine Canvas-Szene, eine durchgehende Sternen-Ebene, genau eine Erde.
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
  Promise.all([bild("bilder/berg/erde-echt.webp"), bild("bilder/berg/everest.webp"), bild("bilder/berg/wolke-hinten2.webp"), bild("bilder/berg/wolke-mitte2.webp"), bild("bilder/berg/wolke-vorn3.webp")])
    .then(function (a) { earthImg = a[0]; berg = a[1]; wolken = [a[2], a[3], a[4]]; geladen = true; });

  function sterneBau() {
    stars = []; var r = rng(7), n = w < 760 ? 220 : 420;
    for (var i = 0; i < n; i++) {
      var tie = Math.floor(r() * 3);                 /* 0 fern .. 2 nah: drei Tiefenebenen */
      stars.push({ x: r(), y: r(), r: (0.5 + r() * (tie === 2 ? 1.7 : tie === 1 ? 1.0 : 0.6)), t: tie, ph: r() * 6.283, sp: 0.4 + r() * 1.1, b: 0.5 + r() * 0.5 });
    }
  }
  function layout() {
    w = innerWidth; h = innerHeight; dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = cover.width = Math.round(w * dpr); cv.height = cover.height = Math.round(h * dpr);
    sterneBau();
  }

  /* durchgehende Sternen-Ebene: scharf, mit Funkeln und leichter Tiefen-Parallaxe */
  function sterne(now, par) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var g = ctx.createRadialGradient(w / 2, h * 0.46, 0, w / 2, h * 0.46, Math.hypot(w, h) * 0.7);
    g.addColorStop(0, "#0a1326"); g.addColorStop(0.55, "#050a16"); g.addColorStop(1, "#02040c");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i], tw = reduced ? 1 : (0.6 + 0.4 * Math.sin(now * 0.001 * s.sp + s.ph));
      var px = (s.t + 1) * 0.5 * par, x = ((s.x + 0.0) * w), y = ((s.y) * h) - px * 6;
      ctx.globalAlpha = s.b * tw; ctx.fillStyle = s.t === 0 ? "#aebfe0" : "#e6eeff";
      ctx.beginPath(); ctx.arc(x, y, s.r, 0, 6.2832); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  /* genau eine Erde: unten angeschnitten, steigt mit 'rise' auf, Rand leuchtet. Textur = erde-echt (Weltkarte im Kreis, dreht leise) */
  function erde(now, rise) {
    if (!earthImg) return { cx: w / 2, cy: h * 1.6, R: w * 0.7 };
    /* Horizont bleibt in der unteren Haelfte, damit das Formular im dunklen Himmel darueber Platz hat */
    var R = Math.max(w, h) * 0.58, cx = w / 2, cy = mix(h + R * 0.82, 0.72 * h + R, rise);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    /* Atmosphaeren-Leuchten */
    var gl = ctx.createRadialGradient(cx, cy, R * 0.86, cx, cy, R * 1.14);
    gl.addColorStop(0, "rgba(120,170,255,0)"); gl.addColorStop(0.62, "rgba(120,170,255,.32)"); gl.addColorStop(1, "rgba(120,170,255,0)");
    ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(cx, cy, R * 1.14, 0, 6.2832); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.clip();
    /* Weltkarte als Kugel: cover, leise Drehung ueber die Zeit */
    var iw = earthImg.width, ih = earthImg.height, dw = R * 2, dh = dw * ih / iw; if (dh < R * 2) { dh = R * 2; dw = dh * iw / ih; }
    var off = reduced ? 0 : ((now * 0.004) % dw);
    ctx.drawImage(earthImg, cx - dw / 2 - off, cy - dh / 2, dw, dh);
    ctx.drawImage(earthImg, cx - dw / 2 - off + dw, cy - dh / 2, dw, dh);
    /* Tag/Nacht-Schattierung */
    var sh = ctx.createRadialGradient(cx - R * 0.33, cy - R * 0.3, R * 0.2, cx, cy, R * 1.05);
    sh.addColorStop(0, "rgba(255,255,255,.12)"); sh.addColorStop(0.5, "rgba(0,0,0,0)"); sh.addColorStop(1, "rgba(0,6,18,.72)");
    ctx.fillStyle = sh; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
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
    var grow = sm(0.14, 0.52, P), subFade = sm(0.34, 0.5, P), zoom = sm(0.52, 0.74, P), rise = sm(0.7, 0.92, P), contact = sm(0.9, 0.99, P);

    /* --- Basis: Sterne + genau eine Erde --- */
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
    sterne(now, 1 - rise * 0.0 + grow * 2);
    erde(now, rise);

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
    sterne(0, 1); erde(0, sm(0.5, 0.9, P));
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
