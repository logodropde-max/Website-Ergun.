/* v50: Statt des Pfaus formen beim Scrollen feine dunkle Partikel den Schriftzug „ERGUN.“ und man fliegt am Schluss durch den Punkt ins All.
   Hängt an derselben Scroll-Zeit window.__altoT wie zuvor (ergun-berg.js), liegt in derselben Hero-Bühne (.ac-hero-stage),
   zeigt dieselbe Prozent-Anzeige „Ihre Website“ (.pfau-gross) und reicht den Punkt als Fluchtpunkt an sterne.js weiter (__sterneTor/__sternPunkt).
   Ablauf, alles direkt am Scrollfortschritt (rückwärts spielt sauber zurück):
     0–10 %  Ruhe: fein verteilte, kaum sichtbare Partikel schweben.
     10–55 % Die Partikel ziehen sich zusammen und formen nacheinander E, R, G, U, N – jeder Buchstabe kommt aus einer Richtung, dreht sich in Position und wird zu scharfer Schrift.
     55–70 % Der Punkt fällt von oben hinter das N und federt einmal nach. Kurze Stille: „ERGUN.“ steht.
     70–100 % Die Kamera zoomt in den Punkt, er wächst bis der Bildschirm schwarz ist, die Schrift verlässt den Rand.
     100 %   Schwarz, daraus blendet sich der nächste Abschnitt (der Sternenflug) weich ein; kurz steht „Ihre Website ist fertig.“ zentriert in Weiß. */
(function () {
  "use strict";

  /* ---------- kleine Helfer ---------- */
  var clamp01 = function (x) { return x <= 0 ? 0 : x >= 1 ? 1 : x; };
  function smooth(a, b, x) { var t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); }
  function outCubic(t) { t = clamp01(t); var u = 1 - t; return 1 - u * u * u; }
  function inCubic(t) { t = clamp01(t); return t * t * t; }
  function inOut(t) { t = clamp01(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  /* einmaliges leichtes Nachfedern (Punkt fällt ein) */
  function outBack(t) { t = clamp01(t); var c1 = 1.70158 * 0.5, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); }
  function rng(seed) { var s = (Math.floor(seed) || 1) >>> 0; return function () { s = (s + 0x6d2b79f5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var INK = "#141c2b";          /* Partikel und Schrift: dunkel */
  var SCHWARZ = "#05070c";      /* der Punkt beim Zoom: fast schwarz */
  var WORT = "ERGUN.";
  var FONT = '"Bodoni Moda",Didot,"Bodoni 72",HjSerif,"Playfair Display",Georgia,serif';

  /* ---------- CSS: Hero-Scrollweg (wie zuvor), Prozent-Anzeige sichtbar, Schluss-Tafel ---------- */
  (function () {
    var st = document.createElement("style");
    st.textContent =
      "html body .ac-hero{height:calc(var(--h) * 5.1)!important}" +
      "#punkt-finale{position:fixed;inset:0;z-index:9600;display:none;pointer-events:none;background:#05070c;opacity:0}" +
      "#punkt-finale b{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);margin:0;color:#fff;font-weight:300;" +
      "font-family:HjSans,\"Inter Tight\",Inter,system-ui,sans-serif;font-size:clamp(22px,3.4vw,40px);letter-spacing:-.01em;opacity:0;text-align:center;white-space:nowrap}";
    document.head.appendChild(st);
    var auf = function () { try { window.ScrollTrigger && window.ScrollTrigger.refresh(); } catch (e) { } };
    setTimeout(auf, 60); addEventListener("load", auf);
  })();

  /* ---------- Zustand ---------- */
  var root = null, canvas = null, ctx = null, finale = null, cap = null;
  var buehneRef = null, altRef = null, reparented = false;
  var w = 1, h = 1, dpr = 1, layoutKey = "";
  var letters = [];   /* je Buchstabe: {ch,x,wid,cx,cy} in CSS-Pixeln */
  var dot = null;     /* Punkt: {cx,cy,r} */
  var fontPx = 60, baseY = 0, wordX0 = 0, wordX1 = 0;
  var parts = [];     /* Partikel */
  var dir = [];       /* je Buchstabe Einflugrichtung + Drehung */
  var built = false;

  /* ---------- Overlay bauen ---------- */
  function bau() {
    var buehne = document.querySelector(".ac-hero-stage");
    if (!buehne) return false;
    root = document.createElement("div");
    root.className = "pfau";
    root.setAttribute("aria-hidden", "true");
    canvas = document.createElement("canvas");
    root.appendChild(canvas);
    /* Die große Prozentzahl „Ihre Website“ rendert bereits die Bergszene (ergun-berg.js) – wir setzen keine zweite darüber. */
    var alt = buehne.querySelector(".ac-alt-cap");
    if (alt) buehne.insertBefore(root, alt); else buehne.appendChild(root);
    buehneRef = buehne; altRef = alt;
    var c2 = canvas.getContext("2d"); if (!c2) return false; ctx = c2;

    finale = document.createElement("div");
    finale.id = "punkt-finale";
    finale.innerHTML = "<b>Ihre Website ist fertig.</b>";
    document.body.appendChild(finale);
    cap = finale.querySelector("b");

    layout();
    document.fonts && document.fonts.ready && document.fonts.ready.then(function () { layoutKey = ""; layout(); });
    return true;
  }

  /* ---------- Schrift vermessen: Buchstaben zentriert, groß (~18 vw) ---------- */
  function messeWort() {
    var m = document.createElement("canvas").getContext("2d");
    var size = Math.min(w * 0.2, h * 0.52);                 /* Zielgröße */
    var fit = function (px) { m.font = "700 " + px + "px " + FONT; return m.measureText(WORT).width; };
    var bw = fit(size); var maxW = w * 0.86;                /* in die Breite passen */
    if (bw > maxW) { size = size * maxW / bw; m.font = "700 " + size + "px " + FONT; }
    fontPx = size;
    var total = m.measureText(WORT).width;
    var x = (w - total) / 2;
    baseY = h * 0.5 + fontPx * 0.34;
    wordX0 = x; wordX1 = x + total;
    letters = []; dot = null;
    for (var i = 0; i < WORT.length; i++) {
      var ch = WORT[i];
      var pre = m.measureText(WORT.slice(0, i)).width;
      var wch = m.measureText(ch).width;
      var gx = x + pre, gcx = gx + wch / 2;
      if (ch === ".") {
        var r = fontPx * 0.086;                             /* Radius des Punkts */
        dot = { cx: gx + r, cy: baseY - r * 0.1, r: r };
      } else {
        letters.push({ ch: ch, x: gx, wid: wch, cx: gcx, cy: baseY - fontPx * 0.34 });
      }
    }
  }

  /* ---------- Partikel-Ziele aus den Buchstaben-Formen abtasten ---------- */
  function baueParts() {
    if (!letters.length) { parts = []; return; }
    var schmal = w < 760;
    var ziel = schmal ? 1100 : 2500;                        /* weniger am Handy = flüssig */
    var top = baseY - fontPx * 0.98, bot = baseY + fontPx * 0.2;
    var regionH = Math.max(1, Math.ceil(bot - top));
    var sc = document.createElement("canvas"); sc.width = Math.ceil(w); sc.height = regionH;
    var s = sc.getContext("2d"); if (!s) { parts = []; return; }
    s.fillStyle = "#000"; s.textBaseline = "alphabetic"; s.font = "700 " + fontPx + "px " + FONT;
    for (var li = 0; li < letters.length; li++) s.fillText(letters[li].ch, letters[li].x, baseY - top);
    var img = s.getImageData(0, 0, sc.width, sc.height).data;
    /* Lücke so wählen, dass ~ziel Punkte herauskommen */
    var area = 0; for (var li2 = 0; li2 < letters.length; li2++) area += letters[li2].wid * fontPx * 0.34;
    var gap = Math.max(2, Math.round(Math.sqrt(area / ziel)));
    parts = [];
    var r2 = rng(7);
    for (var py = 0; py < regionH; py += gap) {
      for (var px = 0; px < sc.width; px += gap) {
        if (img[(py * sc.width + px) * 4 + 3] < 110) continue;
        var tx = px, ty = top + py;
        /* welchem Buchstaben gehört der Punkt? (nach x-Bereich) */
        var li3 = 0; for (var k = 0; k < letters.length; k++) { if (tx >= letters[k].x - 2 && tx <= letters[k].x + letters[k].wid + 2) { li3 = k; break; } li3 = k; }
        parts.push({ tx: tx, ty: ty, hx: r2() * w, hy: r2() * h, li: li3, ord: r2(), ph: r2() * 6.283, z: 0.8 + r2() * 0.9 });
      }
    }
    /* je Buchstabe eine eigene Einflugrichtung + Startdrehung */
    var winkel = [-2.5, -0.7, 0.4, 1.6, 2.9];               /* gefächert rund um die Mitte */
    var drall = [-0.5, 0.42, -0.34, 0.5, -0.46];
    dir = [];
    for (var di = 0; di < letters.length; di++) {
      var a = winkel[di % winkel.length];
      dir.push({ dx: Math.sin(a), dy: -Math.abs(Math.cos(a)) * 0.6 - 0.2, rot: drall[di % drall.length], D: Math.max(w, h) * (0.5 + 0.12 * di), start: 0.1 + di * 0.11 });
    }
    built = true;
  }

  function layout() {
    w = innerWidth; h = innerHeight; dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    var key = w + "x" + h;
    if (key === layoutKey && built) return;
    layoutKey = key;
    messeWort();
    baueParts();
  }

  /* ---------- Aufbau zeichnen (Partikel → Buchstaben → Punkt) ---------- */
  function zeichneAufbau(B, now) {
    var sharp = smooth(0.6, 0.82, B);           /* Partikel werden zu scharfer Schrift */
    var dotDrop = smooth(0.8, 0.96, B);         /* Punkt fällt ein */
    var pAlphaAus = 1 - smooth(0.88, 1, B);     /* Partikel blenden am Ende aus */

    /* Partikel */
    var ox = w / 2, oy = h / 2;
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i], d = dir[p.li] || dir[0];
      var L = smooth(d.start, d.start + 0.34, B);               /* Fortschritt dieses Buchstabens */
      var a = outCubic(clamp01(L * 1.32 - p.ord * 0.32));       /* Partikel kommen Stück für Stück */
      var lc = letters[p.li];
      /* Ziel dreht sich in Position (Drehung läuft aus) */
      var ang = d.rot * (1 - smooth(0.4, 1, L));
      var ca = Math.cos(ang), sa = Math.sin(ang);
      var ddx = p.tx - lc.cx, ddy = p.ty - lc.cy;
      var etx = lc.cx + ddx * ca - ddy * sa, ety = lc.cy + ddx * sa + ddy * ca;
      /* Bahn: von der Ruhelage (verteilt) in einer Kurve aus Richtung d herein */
      var cxp = (p.hx + etx) / 2 + d.dx * d.D * (1 - a), cyp = (p.hy + ety) / 2 + d.dy * d.D * (1 - a);
      var u = 1 - a;
      var x = u * u * p.hx + 2 * u * a * cxp + a * a * etx;
      var y = u * u * p.hy + 2 * u * a * cyp + a * a * ety;
      /* leises Schweben in der Ruhe */
      if (a < 0.6 && !reduced) { var dr = (1 - a) * 6; x += Math.sin(now * 0.0006 + p.ph) * dr; y += Math.cos(now * 0.0005 + p.ph * 1.3) * dr; }
      var al = (0.13 + 0.8 * smooth(0, 0.55, a)) * pAlphaAus;
      if (al < 0.02) continue;
      ctx.globalAlpha = al;
      ctx.fillStyle = INK;
      var z = p.z * (dpr > 1 ? 1 : 0.9);
      ctx.fillRect(x - z * 0.5, y - z * 0.5, z, z);
    }
    ctx.globalAlpha = 1;

    /* scharfe Schrift blendet ein, wo die Partikel sitzen */
    if (sharp > 0.01) {
      ctx.globalAlpha = sharp; ctx.fillStyle = INK; ctx.textBaseline = "alphabetic";
      ctx.font = "700 " + fontPx + "px " + FONT;
      for (var li = 0; li < letters.length; li++) ctx.fillText(letters[li].ch, letters[li].x, baseY);
      ctx.globalAlpha = 1;
    }

    /* Punkt fällt von oben hinter das N, federt einmal nach */
    if (dot && dotDrop > 0) {
      var dropFrom = h * 0.5;
      var dy2 = (1 - outBack(dotDrop)) * dropFrom;
      ctx.globalAlpha = smooth(0.8, 0.86, B); ctx.fillStyle = INK;
      ctx.beginPath(); ctx.arc(dot.cx, dot.cy - dy2, dot.r, 0, 6.2832); ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  /* ---------- Reduzierte Bewegung: fertige Schrift, kein Flug ---------- */
  function zeichneRuhig(B) {
    var ein = smooth(0.2, 0.8, B);
    ctx.globalAlpha = ein; ctx.fillStyle = INK; ctx.textBaseline = "alphabetic"; ctx.font = "700 " + fontPx + "px " + FONT;
    for (var li = 0; li < letters.length; li++) ctx.fillText(letters[li].ch, letters[li].x, baseY);
    if (dot) { ctx.beginPath(); ctx.arc(dot.cx, dot.cy, dot.r, 0, 6.2832); ctx.fill(); }
    ctx.globalAlpha = 1;
  }

  /* ---------- Zoom durch den Punkt ins Schwarz ---------- */
  function zeichnePortal(g) {
    var F = dot || { cx: wordX1, cy: baseY - fontPx * 0.34, r: fontPx * 0.09 };
    var diag = Math.hypot(w, h);
    var Zmax = reduced ? 1 : (diag / (2 * F.r)) * 1.08;
    var Z = reduced ? 1 : Math.exp(Math.log(Zmax) * (g * g));      /* beschleunigt leicht zum Ende */
    ctx.save();
    if (!reduced) { ctx.translate(F.cx, F.cy); ctx.scale(Z, Z); ctx.translate(-F.cx, -F.cy); }
    ctx.globalAlpha = 1; ctx.fillStyle = INK; ctx.textBaseline = "alphabetic"; ctx.font = "700 " + fontPx + "px " + FONT;
    var lf = 1 - smooth(0.1, 0.55, g);                             /* Schrift zieht mit und verblasst */
    ctx.globalAlpha = lf;
    for (var li = 0; li < letters.length; li++) ctx.fillText(letters[li].ch, letters[li].x, baseY);
    ctx.globalAlpha = 1; ctx.fillStyle = SCHWARZ;
    ctx.beginPath(); ctx.arc(F.cx, F.cy, F.r, 0, 6.2832); ctx.fill();
    ctx.restore();
    /* ganz sicher komplett schwarz zum Schluss */
    var deck = reduced ? smooth(0.0, 0.9, g) : smooth(0.82, 0.98, g);
    if (deck > 0) { ctx.globalAlpha = deck; ctx.fillStyle = SCHWARZ; ctx.fillRect(0, 0, w, h); ctx.globalAlpha = 1; }
    window.__sternPunkt = { x: F.cx, y: F.cy };
  }

  /* ---------- Schluss-Tafel: aus Schwarz weich in den nächsten Abschnitt ---------- */
  function finaleSchritt(portalEnd) {
    var fp = clamp01((scrollY - (portalEnd - innerHeight * 0.12)) / (innerHeight * 0.62));
    if (fp <= 0) { finale.style.display = "none"; return; }
    finale.style.display = "block";
    finale.style.opacity = (1 - smooth(0.35, 0.85, fp)).toFixed(3);   /* Schwarz blendet ab → nächster Abschnitt kommt */
    cap.style.opacity = (smooth(0.05, 0.2, fp) * (1 - smooth(0.5, 0.78, fp))).toFixed(3);
  }

  /* ---------- Bildschleife ---------- */
  function frame(now) {
    requestAnimationFrame(frame);
    if (!root && !bau()) return;
    if (canvas.width !== Math.round(innerWidth * dpr) || innerWidth !== w || innerHeight !== h) layout();

    var t = window.__altoT || 0;                               /* Scroll-Zeit; alles hängt direkt daran, rückwärts spielt sauber zurück */
    var tp = t;

    var heroEl = document.querySelector(".ac-hero");
    var uPx = heroEl ? (heroEl.offsetHeight - innerHeight) / 7 : innerHeight * 0.43;
    var portalEnd = uPx * 5.3 + innerHeight * 1.15;
    var gP = clamp01((scrollY - uPx * 5.3) / (innerHeight * 1.15));
    var B = clamp01((tp - 2.6) / 2.4);                         /* Aufbau-Fortschritt (= wie das Rad zuvor) */
    var sicht = t > 2.1 && gP < 1;

    /* im Portal liegt das Overlay über der ganzen Seite */
    if (t >= 5.3 && !reparented) { document.body.appendChild(root); reparented = true; }
    if (t < 5.3 && reparented && buehneRef) { buehneRef.insertBefore(root, altRef); reparented = false; }

    /* Galaxie (sterne.js) als nächster Abschnitt: Tor öffnet mit dem Zoom */
    window.__sterneTor = gP > 0 ? smooth(0, 0.12, gP) : 0;
    window.__sterneTitel = gP > 0.02;
    var trk = document.querySelector(".ic-track");
    if (trk) { var o = (gP >= 0.88 || scrollY > portalEnd - innerHeight * 0.2) ? "1" : "0"; if (trk.style.opacity !== o) trk.style.opacity = o; }

    root.style.display = (sicht || gP > 0) ? "block" : "none";

    if (root.style.display !== "none" && ctx) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* heller Hintergrund blendet über die Bergszene ein */
      var bgA = smooth(2.1, 2.5, t);
      if (bgA > 0) {
        ctx.globalAlpha = bgA;
        var bg = ctx.createRadialGradient(w / 2, h * 0.46, 0, w / 2, h * 0.46, Math.hypot(w, h) * 0.6);
        bg.addColorStop(0, "#fbfcfe"); bg.addColorStop(1, "#eef1f5");
        ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h); ctx.globalAlpha = 1;
      }
      if (built) {
        if (gP > 0.0005) zeichnePortal(gP);
        else if (reduced) zeichneRuhig(B);
        else zeichneAufbau(B, now);
      }
    }

    if (finale) finaleSchritt(portalEnd);
  }
  requestAnimationFrame(frame);
})();
