/* v53: ERGUN.-Scrollmoment. Die Partikel schweben von Anfang an im Sternenhimmel (dunkel, wie die Erde-Seite), mit echter 3D-Tiefe,
   fliegen beim Scrollen aus allen Richtungen zusammen und bilden dort klar und scharf „ERGUN." in Hell – genau synchron zur Prozentzahl,
   fertig erst bei 100 %. Dann startet automatisch (ca. 1,7 s) der Flug in den Punkt und direkt weiter ins vorhandene Weltall mit der Erde
   (sterne.js + erde.js wiederverwendet). Rueckwaerts scrollen loest alles sauber wieder in den freien Raum auf.
   Haengt an window.__altoT; die grosse Prozentzahl „Ihre Website" rendert weiter die Bergszene. */
(function () {
  "use strict";

  var clamp01 = function (x) { return x <= 0 ? 0 : x >= 1 ? 1 : x; };
  function smooth(a, b, x) { var t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); }
  function outCubic(t) { t = clamp01(t); var u = 1 - t; return 1 - u * u * u; }
  function inOut(t) { t = clamp01(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function outBack(t) { t = clamp01(t); var c1 = 1.70158 * 0.5, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); }
  function rng(seed) { var s = (Math.floor(seed) || 1) >>> 0; return function () { s = (s + 0x6d2b79f5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var LICHT = "#eef3fb";          /* Schrift und Punkt: hell, scharf auf dunklem All */
  var PART = "#d6e0f2";           /* Partikel */
  var WORT = "ERGUN.";
  var FONT = '"Bodoni Moda",Didot,"Bodoni 72",HjSerif,"Playfair Display",Georgia,serif';

  (function () {
    var st = document.createElement("style");
    st.textContent = "html body .ac-hero{height:calc(var(--h) * 5.1)!important}";
    document.head.appendChild(st);
    var auf = function () { try { window.ScrollTrigger && window.ScrollTrigger.refresh(); } catch (e) { } };
    setTimeout(auf, 60); addEventListener("load", auf);
  })();

  var root = null, canvas = null, ctx = null, buehneRef = null, altRef = null, reparented = false, szene = null;
  var w = 1, h = 1, dpr = 1, layoutKey = "", focal = 900, cx0 = 0, cy0 = 0;
  var letters = [], dot = null, fontPx = 60, baseY = 0;
  var parts = [], start = [], sterne = [], built = false;
  var flug = null, geflogen = false, vorY = 0;

  /* Flug bei 100 % automatisch: Eingaben solange sperren, damit nichts dagegen scrollt */
  var sperre = function (e) { if (flug) e.preventDefault(); };
  addEventListener("wheel", sperre, { passive: false });
  addEventListener("touchmove", sperre, { passive: false });
  addEventListener("keydown", function (e) { if (flug && ["ArrowDown", "ArrowUp", "PageDown", "PageUp", " ", "Home", "End"].indexOf(e.key) >= 0) e.preventDefault(); });

  function bau() {
    var buehne = document.querySelector(".ac-hero-stage");
    if (!buehne) return false;
    root = document.createElement("div");
    root.className = "pfau";
    root.setAttribute("aria-hidden", "true");
    canvas = document.createElement("canvas");
    root.appendChild(canvas);
    var alt = buehne.querySelector(".ac-alt-cap");
    if (alt) buehne.insertBefore(root, alt); else buehne.appendChild(root);
    buehneRef = buehne; altRef = alt;
    var c2 = canvas.getContext("2d"); if (!c2) return false; ctx = c2;
    layout();
    document.fonts && document.fonts.ready && document.fonts.ready.then(function () { layoutKey = ""; layout(); });
    return true;
  }

  /* Schrift gross (v53: ~20 % groesser), zentriert; Buchstaben + Punkt messen */
  function messeWort() {
    var m = document.createElement("canvas").getContext("2d");
    var size = Math.min(w * 0.24, h * 0.6);
    m.font = "700 " + size + "px " + FONT;
    var bw = m.measureText(WORT).width, maxW = w * 0.9;
    if (bw > maxW) { size = size * maxW / bw; m.font = "700 " + size + "px " + FONT; }
    fontPx = size;
    var total = m.measureText(WORT).width, x = (w - total) / 2;
    baseY = h * 0.5 + fontPx * 0.34;
    letters = []; dot = null;
    for (var i = 0; i < WORT.length; i++) {
      var ch = WORT[i], pre = m.measureText(WORT.slice(0, i)).width, wch = m.measureText(ch).width, gx = x + pre;
      if (ch === ".") { var r = fontPx * 0.086; dot = { cx: gx + r, cy: baseY - r * 0.1, r: r }; }
      else letters.push({ ch: ch, x: gx, wid: wch, cx: gx + wch / 2, cy: baseY - fontPx * 0.34 });
    }
  }

  function baueParts() {
    if (!letters.length) { parts = []; return; }
    var schmal = w < 760, ziel = schmal ? 1500 : 3400;        /* v53: dichter = klarere, besser lesbare Buchstaben */
    var top = baseY - fontPx * 1.02, bot = baseY + fontPx * 0.22, regionH = Math.max(1, Math.ceil(bot - top));
    var sc = document.createElement("canvas"); sc.width = Math.ceil(w); sc.height = regionH;
    var s = sc.getContext("2d"); if (!s) { parts = []; return; }
    s.fillStyle = "#000"; s.textBaseline = "alphabetic"; s.font = "700 " + fontPx + "px " + FONT;
    for (var li = 0; li < letters.length; li++) s.fillText(letters[li].ch, letters[li].x, baseY - top);
    var img = s.getImageData(0, 0, sc.width, sc.height).data;
    var area = 0; for (var li2 = 0; li2 < letters.length; li2++) area += letters[li2].wid * fontPx * 0.34;
    var gap = Math.max(2, Math.round(Math.sqrt(area / ziel)));
    parts = []; var r2 = rng(7);
    for (var py = 0; py < regionH; py += gap) {
      for (var px = 0; px < sc.width; px += gap) {
        if (img[(py * sc.width + px) * 4 + 3] < 110) continue;
        var tx = px, ty = top + py, li3 = 0;
        for (var k = 0; k < letters.length; k++) { if (tx >= letters[k].x - 2 && tx <= letters[k].x + letters[k].wid + 2) { li3 = k; break; } li3 = k; }
        var rsx = (-0.3 + r2() * 1.6) * w, rsy = (-0.3 + r2() * 1.6) * h, z = 0.55 + Math.pow(r2(), 1.3) * 3.0;
        var wx = (rsx - cx0) * z / focal, wy = (rsy - cy0) * z / focal;
        parts.push({ tx: tx, ty: ty, li: li3, ord: r2(), z: z, wx: wx, wy: wy, ph: r2() * 6.283, dz: 0.35 + r2() * 0.9, sz: 1.2 + r2() * 1.2 });
      }
    }
    start = []; for (var di = 0; di < letters.length; di++) start.push(0.06 + di * 0.145);
    /* ruhiger Sternenhimmel als Hintergrund (passt zur Erde-Seite) */
    sterne = []; var r3 = rng(101), ns = schmal ? 90 : 170;
    for (var si = 0; si < ns; si++) sterne.push({ x: r3(), y: r3(), r: 0.4 + Math.pow(r3(), 2) * 1.5, ph: r3() * 6.283, sp: 0.4 + r3() });
    built = true;
  }

  function layout() {
    w = innerWidth; h = innerHeight; dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    cx0 = w / 2; cy0 = h * 0.5; focal = Math.max(w, h) * 0.78;
    var key = w + "x" + h; if (key === layoutKey && built) return; layoutKey = key;
    messeWort(); baueParts();
  }

  /* dunkler Weltraum + ruhige Sterne (auf g: Hintergrund gilt in CSS-Pixeln) */
  function raum(g, now) {
    var bg = g.createRadialGradient(w / 2, h * 0.46, 0, w / 2, h * 0.46, Math.hypot(w, h) * 0.7);
    bg.addColorStop(0, "#0a1120"); bg.addColorStop(0.6, "#050a16"); bg.addColorStop(1, "#02050d");
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    for (var i = 0; i < sterne.length; i++) {
      var st = sterne[i], a = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(now * 0.0007 * st.sp + st.ph));
      g.globalAlpha = a; g.fillStyle = "#cdd8ee";
      g.beginPath(); g.arc(st.x * w, st.y * h, st.r, 0, 6.2832); g.fill();
    }
    g.globalAlpha = 1;
  }

  /* Aufbau: 3D-Partikel fliegen zusammen, werden zur scharfen hellen Schrift, Punkt faellt ein */
  function zeichneAufbau(B, now) {
    var sharp = smooth(0.72, 1.0, B);
    var dotDrop = smooth(0.8, 1.0, B);
    var pAus = 1 - smooth(0.9, 1.0, B);
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i], s0 = start[p.li];
      var L = smooth(s0, s0 + 0.36, B);
      var a = outCubic(clamp01(L * 1.25 - p.ord * 0.25));
      var wtx = (p.tx - cx0) / focal, wty = (p.ty - cy0) / focal;
      var drf = (1 - a);
      var wxr = p.wx + (reduced ? 0 : Math.sin(now * 0.00018 * p.dz + p.ph) * 0.05 * drf);
      var wyr = p.wy + (reduced ? 0 : Math.cos(now * 0.00016 * p.dz + p.ph * 1.3) * 0.05 * drf);
      var wx = wxr + (wtx - wxr) * a, wy = wyr + (wty - wyr) * a, z = p.z + (1 - p.z) * a;
      var x = cx0 + wx * focal / z, y = cy0 + wy * focal / z;
      var al = (0.22 + 0.4 * clamp01((2.4 - p.z) / 2.0)) * (1 - a) + 0.95 * a;
      al *= pAus; if (al < 0.03) continue;
      var size = p.sz / z;
      ctx.globalAlpha = al > 1 ? 1 : al; ctx.fillStyle = PART;
      ctx.fillRect(x - size * 0.5, y - size * 0.5, size, size);
    }
    ctx.globalAlpha = 1;
    if (sharp > 0.01) {
      ctx.globalAlpha = sharp; ctx.fillStyle = LICHT; ctx.textBaseline = "alphabetic"; ctx.font = "700 " + fontPx + "px " + FONT;
      for (var li = 0; li < letters.length; li++) ctx.fillText(letters[li].ch, letters[li].x, baseY);
      ctx.globalAlpha = 1;
    }
    if (dot && dotDrop > 0) {
      var dy = (1 - outBack(dotDrop)) * h * 0.5;
      ctx.globalAlpha = smooth(0.8, 0.86, B); ctx.fillStyle = LICHT;
      ctx.beginPath(); ctx.arc(dot.cx, dot.cy - dy, dot.r, 0, 6.2832); ctx.fill(); ctx.globalAlpha = 1;
    }
  }

  function zeichneRuhig(B) {
    var ein = smooth(0.2, 1.0, B);
    ctx.globalAlpha = ein; ctx.fillStyle = LICHT; ctx.textBaseline = "alphabetic"; ctx.font = "700 " + fontPx + "px " + FONT;
    for (var li = 0; li < letters.length; li++) ctx.fillText(letters[li].ch, letters[li].x, baseY);
    if (dot) { ctx.beginPath(); ctx.arc(dot.cx, dot.cy, dot.r, 0, 6.2832); ctx.fill(); }
    ctx.globalAlpha = 1;
  }

  /* Flug durch den Punkt: die Szene (dunkles All + ERGUN.) zoomt in den Punkt und blendet weich aus –
     dahinter liegt der echte Sternenflug (sterne.js, z 8990) + die Erde, gleicher dunkler Himmel = nahtlos. */
  function zeichnePortal(g, now) {
    var F = dot || { cx: cx0, cy: baseY - fontPx * 0.34, r: fontPx * 0.09 };
    if (!szene || szene.width !== canvas.width || szene.height !== canvas.height) { szene = document.createElement("canvas"); szene.width = canvas.width; szene.height = canvas.height; }
    var s = szene.getContext("2d");
    s.setTransform(1, 0, 0, 1, 0, 0); s.clearRect(0, 0, szene.width, szene.height); s.setTransform(dpr, 0, 0, dpr, 0, 0);
    raum(s, now);
    s.fillStyle = LICHT; s.textBaseline = "alphabetic"; s.font = "700 " + fontPx + "px " + FONT;
    for (var li = 0; li < letters.length; li++) s.fillText(letters[li].ch, letters[li].x, baseY);
    s.beginPath(); s.arc(F.cx, F.cy, F.r, 0, 6.2832); s.fill();

    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height);
    var fade = reduced ? (1 - smooth(0.1, 0.9, g)) : (1 - smooth(0.2, 0.8, g));
    if (fade <= 0.002) { window.__sternPunkt = { x: F.cx, y: F.cy }; return; }
    if (reduced) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.globalAlpha = fade; ctx.drawImage(szene, 0, 0, w, h); ctx.globalAlpha = 1;
      window.__sternPunkt = { x: F.cx, y: F.cy }; return;
    }
    var Y = inOut(smooth(0.02, 1, g)), Zm = (Math.hypot(w, h) / F.r) * 1.04, Z = Math.exp(Math.log(Zm) * Y);
    var J = Zm === 1 ? 0 : (1 / Z - 1) / (1 / Zm - 1), Px = F.cx + (w / 2 - F.cx) * J, Py = F.cy + (h / 2 - F.cy) * J;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.translate(Px, Py); ctx.scale(Z, Z); ctx.translate(-F.cx, -F.cy);
    ctx.globalAlpha = fade; ctx.drawImage(szene, 0, 0, w, h); ctx.globalAlpha = 1;
    window.__sternPunkt = { x: Px, y: Py };
  }

  function flugSchritt(now) {
    var k = clamp01((now - flug.t0) / flug.dauer), e = inOut(k);
    window.scrollTo(0, flug.von + (flug.bis - flug.von) * e);
    if (k >= 1) { flug = null; geflogen = true; }
  }

  function frame(now) {
    requestAnimationFrame(frame);
    if (!root && !bau()) return;
    if (canvas.width !== Math.round(innerWidth * dpr) || innerWidth !== w || innerHeight !== h) layout();

    var t = window.__altoT || 0;
    var heroEl = document.querySelector(".ac-hero"), uPx = heroEl ? (heroEl.offsetHeight - innerHeight) / 7 : innerHeight * 0.43;
    var portalEnd = uPx * 5.3 + innerHeight * 1.15 + 4;
    var gP = clamp01((scrollY - uPx * 5.3) / (innerHeight * 1.15));
    var B = clamp01((t - 2.6) / 2.4);
    var sicht = t > 2.1 && gP < 1;

    /* Automatischer Flug: sobald 100 % erreicht und ERGUN. steht, 1,7 s in den Punkt zur Erde; rueckwaerts normal zurueck */
    if (flug) flugSchritt(now);
    else {
      if (t < 4.8) geflogen = false;
      if (!reduced && !geflogen && t >= 5.03 && gP < 0.04 && scrollY >= vorY - 1) {
        flug = { t0: now, dauer: 1700, von: scrollY, bis: portalEnd };
      }
    }
    vorY = scrollY;

    /* grosse Prozentzahl „Ihre Website" (.ac-alt-cap) auf dem dunklen All hell faerben (auf den Wolken bleibt sie grau) */
    if (altRef) {
      var mA = clamp01((t - 2.2) / 0.6);
      if (mA <= 0.001) altRef.style.removeProperty("color");
      else { var cr = Math.round(107 + 125 * mA), cg = Math.round(112 + 126 * mA), cb = Math.round(118 + 132 * mA); altRef.style.setProperty("color", "rgb(" + cr + "," + cg + "," + cb + ")", "important"); }
    }

    if (t >= 5.3 && !reparented) { document.body.appendChild(root); reparented = true; }
    if (t < 5.3 && reparented && buehneRef) { buehneRef.insertBefore(root, altRef); reparented = false; }

    /* vorhandenen Sternenflug + Erde uebernehmen */
    window.__sterneTor = gP > 0 ? smooth(0, 0.12, gP) : 0;
    window.__sterneTitel = gP > 0.02;
    var trk = document.querySelector(".ic-track");
    if (trk) { var o = gP >= 0.9 ? "1" : "0"; if (trk.style.opacity !== o) trk.style.opacity = o; }

    root.style.display = (sicht || gP > 0) ? "block" : "none";

    if (root.style.display !== "none" && ctx) {
      if (gP <= 0.0005) {
        ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        var bgA = smooth(2.1, 2.6, t);                       /* All blendet ueber die Bergszene ein */
        if (bgA > 0) { ctx.globalAlpha = bgA; raum(ctx, now); ctx.globalAlpha = 1; }
        if (built && bgA > 0.01) { if (reduced) zeichneRuhig(B); else zeichneAufbau(B, now); }
      } else if (built) {
        zeichnePortal(gP, now);
      }
    }
  }
  requestAnimationFrame(frame);
})();
