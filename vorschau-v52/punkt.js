/* v52: Statt des Pfaus formen beim Scrollen frei im Raum schwebende, dunkle Partikel (echte Tiefe) den Schriftzug „ERGUN.".
   Der Aufbau laeuft exakt synchron zur Prozentzahl: bei 100 % steht „ERGUN." komplett, vorher nie ganz. Danach zoomt die Kamera
   in den Punkt hinter „ERGUN." und fliegt durch ihn hindurch direkt ins Weltall mit der Erde (vorhandener Sternenflug sterne.js +
   erde.js werden wiederverwendet, nichts neu erfunden). Rueckwaerts scrollen loest alles sauber in den freien Raum auf.
   Haengt an derselben Scroll-Zeit window.__altoT wie zuvor; die grosse Prozentzahl „Ihre Website" rendert weiter die Bergszene. */
(function () {
  "use strict";

  /* ---------- Helfer ---------- */
  var clamp01 = function (x) { return x <= 0 ? 0 : x >= 1 ? 1 : x; };
  function smooth(a, b, x) { var t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); }
  function outCubic(t) { t = clamp01(t); var u = 1 - t; return 1 - u * u * u; }
  function inOut(t) { t = clamp01(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  /* einmaliges leichtes Nachfedern (Punkt faellt ein) */
  function outBack(t) { t = clamp01(t); var c1 = 1.70158 * 0.5, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); }
  function rng(seed) { var s = (Math.floor(seed) || 1) >>> 0; return function () { s = (s + 0x6d2b79f5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var INK = "#141c2b";
  var WORT = "ERGUN.";
  var FONT = '"Bodoni Moda",Didot,"Bodoni 72",HjSerif,"Playfair Display",Georgia,serif';

  /* Hero-Scrollweg wie zuvor (no-op falls --h leer, dann gilt die Bundle-Hoehe) */
  (function () {
    var st = document.createElement("style");
    st.textContent = "html body .ac-hero{height:calc(var(--h) * 5.1)!important}";
    document.head.appendChild(st);
    var auf = function () { try { window.ScrollTrigger && window.ScrollTrigger.refresh(); } catch (e) { } };
    setTimeout(auf, 60); addEventListener("load", auf);
  })();

  /* ---------- Zustand ---------- */
  var root = null, canvas = null, ctx = null, buehneRef = null, altRef = null, reparented = false, szene = null;
  var w = 1, h = 1, dpr = 1, layoutKey = "", focal = 900, cx0 = 0, cy0 = 0;
  var letters = [], dot = null, fontPx = 60, baseY = 0;
  var parts = [], start = [], built = false;

  function bau() {
    var buehne = document.querySelector(".ac-hero-stage");
    if (!buehne) return false;
    root = document.createElement("div");
    root.className = "pfau";
    root.setAttribute("aria-hidden", "true");
    canvas = document.createElement("canvas");
    root.appendChild(canvas);
    /* Die grosse Prozentzahl „Ihre Website" rendert bereits die Bergszene – keine zweite. */
    var alt = buehne.querySelector(".ac-alt-cap");
    if (alt) buehne.insertBefore(root, alt); else buehne.appendChild(root);
    buehneRef = buehne; altRef = alt;
    var c2 = canvas.getContext("2d"); if (!c2) return false; ctx = c2;
    layout();
    document.fonts && document.fonts.ready && document.fonts.ready.then(function () { layoutKey = ""; layout(); });
    return true;
  }

  /* Schrift gross, zentriert; Buchstaben-Kaesten + Punkt messen */
  function messeWort() {
    var m = document.createElement("canvas").getContext("2d");
    var size = Math.min(w * 0.2, h * 0.52);
    m.font = "700 " + size + "px " + FONT;
    var bw = m.measureText(WORT).width, maxW = w * 0.86;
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

  /* Partikel-Ziele aus den Buchstabenformen abtasten; Ruhelage frei im 3D-Raum */
  function baueParts() {
    if (!letters.length) { parts = []; return; }
    var schmal = w < 760, ziel = schmal ? 1100 : 2500;
    var top = baseY - fontPx * 0.98, bot = baseY + fontPx * 0.2, regionH = Math.max(1, Math.ceil(bot - top));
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
        /* Ruhelage: irgendwo weit verteilt auf dem Schirm, in zufaelliger Tiefe z (echte 3D-Tiefe) */
        var rsx = (-0.3 + r2() * 1.6) * w, rsy = (-0.3 + r2() * 1.6) * h, z = 0.55 + Math.pow(r2(), 1.3) * 3.0;
        var wx = (rsx - cx0) * z / focal, wy = (rsy - cy0) * z / focal;
        parts.push({ tx: tx, ty: ty, li: li3, ord: r2(), z: z, wx: wx, wy: wy, ph: r2() * 6.283, dz: 0.35 + r2() * 0.9, sz: 1.1 + r2() * 1.1 });
      }
    }
    /* Buchstaben kommen nacheinander, letzter fertig genau bei 100 % */
    start = []; for (var di = 0; di < letters.length; di++) start.push(0.06 + di * 0.145);
    built = true;
  }

  function layout() {
    w = innerWidth; h = innerHeight; dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    cx0 = w / 2; cy0 = h * 0.5; focal = Math.max(w, h) * 0.78;
    var key = w + "x" + h; if (key === layoutKey && built) return; layoutKey = key;
    messeWort(); baueParts();
  }

  function hintergrund() {
    var bg = ctx.createRadialGradient(w / 2, h * 0.46, 0, w / 2, h * 0.46, Math.hypot(w, h) * 0.6);
    bg.addColorStop(0, "#fbfcfe"); bg.addColorStop(1, "#eef1f5");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  }

  /* Aufbau: 3D-Partikel fliegen aus dem Raum zusammen, werden zur scharfen Schrift, Punkt faellt ein */
  function zeichneAufbau(B, now) {
    var sharp = smooth(0.75, 1.0, B);       /* scharfe Schrift ist genau bei 100 % voll da */
    var dotDrop = smooth(0.8, 1.0, B);
    var pAus = 1 - smooth(0.9, 1.0, B);      /* Partikel verschmelzen am Ende zur Schrift */

    for (var i = 0; i < parts.length; i++) {
      var p = parts[i], s0 = start[p.li];
      var L = smooth(s0, s0 + 0.36, B);                       /* Fortschritt dieses Buchstabens */
      var a = outCubic(clamp01(L * 1.25 - p.ord * 0.25));     /* Partikel Stueck fuer Stueck */
      /* Weltziel des Partikels (Schriftebene, Tiefe 1) */
      var wtx = (p.tx - cx0) / focal, wty = (p.ty - cy0) / focal;
      /* Ruhelage driftet ganz leicht wie Sterne */
      var dr = (1 - a);
      var wxr = p.wx + (reduced ? 0 : Math.sin(now * 0.00018 * p.dz + p.ph) * 0.05 * dr);
      var wyr = p.wy + (reduced ? 0 : Math.cos(now * 0.00016 * p.dz + p.ph * 1.3) * 0.05 * dr);
      /* in 3D interpolieren (Tiefe geht gegen 1) und perspektivisch projizieren */
      var wx = wxr + (wtx - wxr) * a, wy = wyr + (wty - wyr) * a, z = p.z + (1 - p.z) * a;
      var x = cx0 + wx * focal / z, y = cy0 + wy * focal / z;
      var al = (0.1 + 0.26 * clamp01((2.4 - p.z) / 2.0)) * (1 - a) + 0.85 * a;   /* nah = etwas heller; voll beim Ankommen */
      al *= pAus; if (al < 0.02) continue;
      var size = p.sz / z;
      ctx.globalAlpha = al > 1 ? 1 : al; ctx.fillStyle = INK;
      ctx.fillRect(x - size * 0.5, y - size * 0.5, size, size);
    }
    ctx.globalAlpha = 1;

    if (sharp > 0.01) {
      ctx.globalAlpha = sharp; ctx.fillStyle = INK; ctx.textBaseline = "alphabetic"; ctx.font = "700 " + fontPx + "px " + FONT;
      for (var li = 0; li < letters.length; li++) ctx.fillText(letters[li].ch, letters[li].x, baseY);
      ctx.globalAlpha = 1;
    }
    if (dot && dotDrop > 0) {
      var dy = (1 - outBack(dotDrop)) * h * 0.5;
      ctx.globalAlpha = smooth(0.8, 0.86, B); ctx.fillStyle = INK;
      ctx.beginPath(); ctx.arc(dot.cx, dot.cy - dy, dot.r, 0, 6.2832); ctx.fill(); ctx.globalAlpha = 1;
    }
  }

  /* reduzierte Bewegung: fertige Schrift ohne Flug */
  function zeichneRuhig(B) {
    var ein = smooth(0.2, 1.0, B);
    ctx.globalAlpha = ein; ctx.fillStyle = INK; ctx.textBaseline = "alphabetic"; ctx.font = "700 " + fontPx + "px " + FONT;
    for (var li = 0; li < letters.length; li++) ctx.fillText(letters[li].ch, letters[li].x, baseY);
    if (dot) { ctx.beginPath(); ctx.arc(dot.cx, dot.cy, dot.r, 0, 6.2832); ctx.fill(); }
    ctx.globalAlpha = 1;
  }

  /* Flug durch den Punkt: die Buchstaben werden Fenster, der Punkt waechst – dahinter der vorhandene Sternenflug (sterne.js), dann die Erde.
     Wie das bewaehrte Glyph-Portal: Loecher ins weisse Blatt stanzen, dahinter liegt .sterne-cv (z-index 8990 < .pfau 9500). */
  function zeichnePortal(g) {
    var F = dot || { cx: cx0, cy: baseY - fontPx * 0.34, r: fontPx * 0.09 };
    if (!szene || szene.width !== canvas.width || szene.height !== canvas.height) { szene = document.createElement("canvas"); szene.width = canvas.width; szene.height = canvas.height; }
    var s = szene.getContext("2d");
    s.setTransform(1, 0, 0, 1, 0, 0); s.clearRect(0, 0, szene.width, szene.height); s.setTransform(dpr, 0, 0, dpr, 0, 0);
    s.save(); s.fillStyle = "#fff"; s.fillRect(0, 0, w, h);
    var bg = s.createRadialGradient(w / 2, h * 0.46, 0, w / 2, h * 0.46, Math.hypot(w, h) * 0.6);
    bg.addColorStop(0, "#fbfcfe"); bg.addColorStop(1, "#eef1f5"); s.fillStyle = bg; s.fillRect(0, 0, w, h);
    s.fillStyle = INK; s.textBaseline = "alphabetic"; s.font = "700 " + fontPx + "px " + FONT;
    for (var li = 0; li < letters.length; li++) s.fillText(letters[li].ch, letters[li].x, baseY);
    s.beginPath(); s.arc(F.cx, F.cy, F.r, 0, 6.2832); s.fill(); s.restore();

    if (reduced) {
      /* fertige Schrift weich zur Erde ueberblenden (kein Zoom) */
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.globalAlpha = 1 - smooth(0.1, 0.9, g);
      ctx.drawImage(szene, 0, 0, w, h); ctx.globalAlpha = 1;
      window.__sternPunkt = { x: F.cx, y: F.cy }; return;
    }

    var Y = inOut(smooth(0.02, 1, g)), Zm = (Math.hypot(w, h) / F.r) * 1.04, Z = Math.exp(Math.log(Zm) * Y);
    var J = Zm === 1 ? 0 : (1 / Z - 1) / (1 / Zm - 1), Px = F.cx + (w / 2 - F.cx) * J, Py = F.cy + (h / 2 - F.cy) * J;
    var T = function (c) { c.setTransform(dpr, 0, 0, dpr, 0, 0); c.translate(Px, Py); c.scale(Z, Z); c.translate(-F.cx, -F.cy); };
    window.__sternPunkt = { x: Px, y: Py };

    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    var pa = 1 - smooth(0.08, 0.5, g);
    if (pa > 0.002) { T(ctx); ctx.globalAlpha = pa; ctx.drawImage(szene, 0, 0, w, h); ctx.globalAlpha = 1; }
    ctx.save(); T(ctx);
    ctx.globalCompositeOperation = "destination-out";
    ctx.globalAlpha = smooth(0.0, 0.08, g); ctx.fillStyle = "#000"; ctx.textBaseline = "alphabetic"; ctx.font = "700 " + fontPx + "px " + FONT;
    if (Z < 40) for (var l2 = 0; l2 < letters.length; l2++) ctx.fillText(letters[l2].ch, letters[l2].x, baseY);
    ctx.beginPath(); ctx.arc(F.cx, F.cy, F.r * 1.02, 0, 6.2832); ctx.fill();
    ctx.restore(); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
  }

  function frame(now) {
    requestAnimationFrame(frame);
    if (!root && !bau()) return;
    if (canvas.width !== Math.round(innerWidth * dpr) || innerWidth !== w || innerHeight !== h) layout();

    var t = window.__altoT || 0;                               /* Scroll-Zeit; alles haengt direkt daran, rueckwaerts spielt sauber zurueck */
    var heroEl = document.querySelector(".ac-hero"), uPx = heroEl ? (heroEl.offsetHeight - innerHeight) / 7 : innerHeight * 0.43;
    var gP = clamp01((scrollY - uPx * 5.3) / (innerHeight * 1.15));
    var B = clamp01((t - 2.6) / 2.4);                          /* Aufbau = 0..1, voll bei t=5.0 = 100 % */
    var sicht = t > 2.1 && gP < 1;

    if (t >= 5.3 && !reparented) { document.body.appendChild(root); reparented = true; }
    if (t < 5.3 && reparented && buehneRef) { buehneRef.insertBefore(root, altRef); reparented = false; }

    /* vorhandener Sternenflug + Erde uebernehmen: Tor oeffnet mit dem Zoom, Fluchtpunkt ist der Punkt */
    window.__sterneTor = gP > 0 ? smooth(0, 0.12, gP) : 0;
    window.__sterneTitel = gP > 0.02;
    var trk = document.querySelector(".ic-track");
    if (trk) { var o = gP >= 0.9 ? "1" : "0"; if (trk.style.opacity !== o) trk.style.opacity = o; }

    root.style.display = (sicht || gP > 0) ? "block" : "none";

    if (root.style.display !== "none" && ctx) {
      if (gP <= 0.0005) {
        ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        var bgA = smooth(2.1, 2.5, t);
        if (bgA > 0) { ctx.globalAlpha = bgA; hintergrund(); ctx.globalAlpha = 1; }
        if (built) { if (reduced) zeichneRuhig(B); else zeichneAufbau(B, now); }
      } else if (built) {
        zeichnePortal(gP);
      }
    }
  }
  requestAnimationFrame(frame);
})();
