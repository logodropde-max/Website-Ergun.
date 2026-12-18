/* ERGUN. v65 – Inkwell Scroll Comic, originalgetreu aus der 21st-Vorlage nach
   Vanilla-JS portiert. Einzige Abweichungen: der normale Seiten-Scroll steuert
   den Comic (Sticky-Bühne in hoher Strecke, damit danach das Formular folgt),
   feste Navigation mit Fortschritt 01–04, deutsche Verkaufs-Captions.
   DOM + CSS, keine Abhängigkeiten. */
(function () {
  "use strict";

  var PAPER = "#efe8da", INK = "#0b0a09", RED = "#711a11", CREAM = "#f6ecd6";

  var NAME = "ERGUN.";
  var CAPTIONS = [
    "Websites, die auffallen. Und verkaufen.",
    "Ihre Kunden entscheiden in Sekunden. Wir sorgen dafür, dass sie bleiben.",
    "Individuell gestaltet. Für Ihre Marke, nicht für alle.",
    "Design, Entwicklung und Betreuung. Alles aus einer Hand.",
    "Mobil perfekt, schnell geladen, für Google vorbereitet.",
    "Mehr Anfragen. Mehr Kunden. Weniger Aufwand für Sie."
  ];

  /* Bildgrößen und die Brennpunkte, die die Kamera ansteuert (in Bild-Anteilen). */
  var WALK = { w: 1536, h: 1024, fx: 0.52, fy: 0.72 };
  var HERO = { fx: 0.47, fy: 0.7 };   // Vollbild-Hero: Figur samt Umhang mittig
  var FACE = { w: 1024, h: 1536, fx: 0.675, fy: 0.34 };   // Emres Zeichnung
  var STEPS = { w: 1536, h: 1024, fx: 0.5, fy: 0.62 };
  var MOON = { x: 596 / 1536, y: 19 / 1024, s: 341 / 1536 };
  var DISC = { x: 765.3 / 1536, y: 440.8 / 1024, r: 56 / 1536 };

  var clamp = function (v, a, b) { a = a === undefined ? 0 : a; b = b === undefined ? 1 : b; return Math.min(b, Math.max(a, v)); };
  var span = function (p, a, b) { return clamp((p - a) / (b - a), 0, 1); };
  var easeOut = function (t) { return 1 - Math.pow(1 - t, 3); };
  var easeInOut = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var damp = function (dt, tau) { return 1 - Math.exp(-dt / tau); };
  var typed = function (len, t) { return Math.round(len * clamp(t, 0, 1)); };

  var B = {
    // zoom: Kamera fährt aus dem randlosen Vollbild in den Comic-Rahmen; gleichzeitig
    // fliegen Hand (links), Gesicht (rechts) und zweite Caption (links) ein.
    shrink: [0, 0.18],
    cap: [[0, 0.05], [0.19, 0.27], [0.42, 0.47], [0.47, 0.53], [0.68, 0.73], [0.75, 0.8]],
    cap1In: [0.14, 0.23],
    handIn: [0.1, 0.18], faceIn: [0.12, 0.2], aOut: [0.28, 0.38], faceGrow: [0.3, 0.42],
    bOut: [0.55, 0.61], cIn: [0.6, 0.68], moonRise: [0.61, 0.74], bootIn: [0.71, 0.77],
    push: [0.8, 0.93], flood: [0.88, 0.96]
  };

  function iscCover(iw, ih, fw, fh, z, fx, fy) {
    var s = Math.max(fw / iw, fh / ih) * z;
    var w = iw * s, h = ih * s;
    var x = clamp(fw / 2 - fx * w, fw - w, 0);
    var y = clamp(fh / 2 - fy * h, fh - h, 0);
    return { x: x, y: y, w: w, h: h };
  }

  function init() {
    var docEl = document.documentElement;
    var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var section = document.getElementById("comic");
    var stage = document.getElementById("isc-stage");
    var A = document.getElementById("isc-a"), Bp = document.getElementById("isc-b"), C = document.getElementById("isc-c");
    var disc = document.getElementById("isc-disc"), outroEl = document.getElementById("isc-outro");
    var title = document.getElementById("isc-title");
    var prog = document.getElementById("isc-prog"), hint = document.getElementById("isc-hint");
    var cta = document.getElementById("isc-cta");
    var nav = document.querySelector(".isc-nav");
    var heroShade = document.getElementById("isc-hero-shade");

    // CTA scrollt sanft zum Formular
    if (cta) cta.addEventListener("click", function (e) {
      var ziel = document.getElementById("kontakt");
      if (!ziel) return;
      e.preventDefault();
      ziel.scrollIntoView({ behavior: still ? "auto" : "smooth" });
    });

    if (still || !section || !stage) return;   // Reduced-Motion: statischer Comic (CSS), keine Engine

    var q = function (el, s) { return el.querySelector(s); };
    var aCam = q(A, ".isc-cam"), bCam = q(Bp, ".isc-cam"), cCam = q(C, ".isc-cam");
    var aImg = q(A, ".isc-img"), bImg = q(Bp, ".isc-img");
    var cImg = q(C, "[data-isc-steps]"), moon = q(C, "[data-isc-moon]");
    var hand = q(A, "[data-isc-hand]"), boot = q(C, "[data-isc-boot]");
    var handImg = q(hand, "img"), bootImg = q(boot, "img");

    // Titelbuchstaben
    var titleChars = [];
    for (var ci = 0; ci < NAME.length; ci++) {
      var ch = document.createElement("span");
      ch.className = "isc-title-ch"; ch.setAttribute("aria-hidden", "true");
      ch.textContent = NAME[ci]; ch.style.opacity = "0";
      title.appendChild(ch); titleChars.push(ch);
    }

    // Captions bauen (0,1 -> A · 2,3 -> B · 4,5 -> C)
    var capEls = [], typedEls = [];
    var panelFor = [A, A, Bp, Bp, C, C];
    for (var i = 0; i < 6; i++) {
      var p0 = document.createElement("p");
      p0.className = "isc-cap"; p0.style.visibility = "hidden";
      var sr = document.createElement("span"); sr.className = "isc-sr"; sr.textContent = CAPTIONS[i];
      var ghost = document.createElement("span"); ghost.className = "isc-ghost"; ghost.setAttribute("aria-hidden", "true"); ghost.textContent = CAPTIONS[i];
      var live = document.createElement("span"); live.setAttribute("aria-hidden", "true");
      var tv = document.createElement("span");
      var caret = document.createElement("i"); caret.className = "isc-caret";
      live.appendChild(tv); live.appendChild(caret);
      p0.appendChild(sr); p0.appendChild(ghost); p0.appendChild(live);
      panelFor[i].appendChild(p0);
      capEls.push(p0); typedEls.push(tv);
    }

    var W = 0, H = 0, G = 32, portrait = false, H0 = 0, lastW = -1;
    var wide = { x: 0, y: 0, w: 0, h: 0 }, tall = { x: 0, y: 0, w: 0, h: 0 }, insetW = 0;
    var titleX0 = 0, titleY0 = 0, titleW = 0, titleH = 0;

    // Höhe einmal messen und festhalten – damit die Bühne auf dem Handy nicht
    // springt, wenn die Adressleiste ein- oder ausblendet (nur Breite löst neu aus).
    function measureH() {
      // iOS: die große sichtbare Höhe (Adressleiste eingefahren) nehmen, damit die
      // angepinnte Bühne den Bildschirm immer voll füllt; einmal gemessen, überall gleich.
      // innerHeight ist beim Laden mit ausgefahrener Leiste die KLEINE Höhe – daher
      // zusätzlich 100lvh messen (große Höhe, Leiste eingefahren) und das Größere nehmen.
      var probe = document.createElement("div");
      probe.style.cssText = "position:absolute;left:0;top:0;width:1px;height:100vh;height:100lvh;visibility:hidden;pointer-events:none";
      document.body.appendChild(probe);
      var lvh = probe.offsetHeight || 0;
      document.body.removeChild(probe);
      H0 = Math.round(Math.max(window.innerHeight || 0, document.documentElement.clientHeight || 0, lvh)) || 800;
      docEl.style.setProperty("--isc-h", H0 + "px");
    }

    function layout() {
      var r = stage.getBoundingClientRect();
      W = r.width; H = H0 || r.height;
      G = W < 640 ? 16 : 32;
      portrait = W < H * 0.9;
      docEl.style.setProperty("--isc-g", G + "px");
      section.style.height = (H * 6.5) + "px";
      var top = 64, bottom = W < 640 ? 44 : 40;
      var aw = W - G * 2, ah = H - top - bottom;
      var fw = Math.min(aw, ah * 1.5), fh = fw / 1.5;
      if (portrait) { fw = aw; fh = Math.min(ah, fw * 1.3); }
      wide = { x: (W - fw) / 2, y: top + (ah - fh) / 2, w: fw, h: fh };
      var tw = Math.min(aw, ah * 0.72), th = tw / 0.72;
      if (portrait) { tw = aw; th = Math.min(ah, tw * 1.35); }
      tall = { x: (W - tw) / 2, y: top + (ah - th) / 2, w: tw, h: th };
      insetW = Math.max(92, Math.min(wide.w * (portrait ? 0.3 : 0.2), 230));
      docEl.style.setProperty("--isc-cap-fs", (W < 640 ? 12 : W < 1100 ? 13 : 14) + "px");
      [C].forEach(function (P) { P.style.width = wide.w + "px"; P.style.height = wide.h + "px"; });
      [[hand, handImg], [boot, bootImg]].forEach(function (pair) {
        pair[0].style.width = insetW + "px"; pair[0].style.height = (insetW * 1.035) + "px";
        pair[1].style.width = "100%"; pair[1].style.height = "100%"; pair[1].style.objectFit = "cover";
      });
      title.style.fontSize = "100px";
      var tw0 = title.getBoundingClientRect().width || 300;
      title.style.fontSize = Math.min((wide.w * (portrait ? 0.78 : 0.5) * 100) / tw0, wide.h * 0.3) + "px";
      var ts = parseFloat(title.style.fontSize);
      title.style.transformOrigin = "0 0";
      titleX0 = wide.w * 0.05; titleY0 = wide.h * 0.06 + ts * 0.08;
      titleW = title.offsetWidth; titleH = title.offsetHeight;
      title.style.transform = "translate3d(" + titleX0.toFixed(1) + "px," + titleY0.toFixed(1) + "px,0)";
      placeCaps();
      onScroll();
    }

    function capPlace() {
      var narrowB = W < tall.w + 2 * 280 + G * 2;
      return [
        { p: A, l: null, t: 0.06, r: 0.04, b: null, mw: portrait ? 0.6 : 0.36 },
        { p: A, l: portrait ? 0.08 : 0.3, t: null, r: null, b: 0.06, mw: portrait ? 0.62 : 0.34 },
        narrowB ? { p: Bp, l: 0.05, t: 0.05, r: null, b: null, mw: 0.7 } : { p: Bp, l: -0.04, t: 0.22, r: null, b: null, mw: 0.5, outside: "left" },
        narrowB ? { p: Bp, l: null, t: null, r: 0.05, b: 0.05, mw: 0.8 } : { p: Bp, l: null, t: null, r: -0.04, b: 0.16, mw: 0.62, outside: "right" },
        { p: C, l: 0.04, t: 0.06, r: null, b: null, mw: portrait ? 0.5 : 0.28 },
        { p: C, l: 0.04, t: null, r: null, b: 0.06, mw: portrait ? 0.5 : 0.3 }
      ];
    }
    function placeCaps() {
      var pl = capPlace();
      capEls.forEach(function (el, i) {
        var c = pl[i]; if (!el || !c) return;
        var pw = c.p === Bp ? tall.w : wide.w, ph = c.p === Bp ? tall.h : wide.h;
        var mw = c.outside ? Math.min(300, (W - tall.w) / 2 - G - 12) : pw * c.mw;
        el.style.maxWidth = Math.max(150, mw) + "px";
        el.style.width = "max-content";
        var bw = el.offsetWidth, bh = el.offsetHeight, x, y;
        if (c.outside === "left") x = -bw - 22;
        else if (c.outside === "right") x = pw + 22;
        else x = c.l !== null ? c.l * pw : pw - (c.r || 0) * pw - bw;
        if (c.t !== null) y = c.t * ph; else y = ph - (c.b || 0) * ph - bh;
        if (i === 0 && portrait) {
          var fs = parseFloat(title.style.fontSize) || 60;
          x = pw * 0.05; y = ph * 0.06 + fs * 0.08 + fs * 1.0 + 10;
        }
        el._x = x; el._y = y; el._w = bw; el._h = bh;
        el.style.transformOrigin = "0 0";
        el.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0)";
      });
    }

    var inForm = false;
    var finale = document.querySelector(".finale");
    var target = 0, p = 0, t0 = performance.now(), last = t0, raf = 0, started = false;
    function onScroll() {
      var total = section.offsetHeight - stage.offsetHeight;
      var scrolled = clamp(-section.getBoundingClientRect().top, 0, total);
      target = total > 0 ? scrolled / total : 0;
      if (target > 0.0015) started = true;   // erster Scroll: Eröffnung sofort fertig, Scroll übernimmt
      // „04 / 04“, sobald der rote Schluss angepinnt ist (Finale liegt genau über der Bühne)
      inForm = finale ? finale.getBoundingClientRect().top <= 1 : false;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    function onResize() {
      if (window.innerWidth !== lastW) { lastW = window.innerWidth; measureH(); layout(); onScroll(); }
    }
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", function () { measureH(); layout(); onScroll(); });

    // Fortschritt "04", sobald der rote Schluss / das Finale beginnt

    lastW = window.innerWidth;
    measureH();
    layout();
    onScroll();
    if (document.fonts) document.fonts.ready.then(layout);

    function cam(camEl, img, I, fw, fh, z, fx, fy) {
      var c = iscCover(I.w, I.h, fw, fh, z, fx, fy);
      camEl.style.width = c.w + "px"; camEl.style.height = c.h + "px";
      camEl.style.transform = "translate3d(" + c.x.toFixed(2) + "px," + c.y.toFixed(2) + "px,0)";
      img.style.width = c.w + "px"; img.style.height = c.h + "px";
      return c;
    }
    function place(el, x, y, extra) {
      el.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0)" + (extra || "");
    }

    function frame(now) {
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      p = p + (target - p) * damp(dt, 0.12);   // weich, aber spürbar direkt
      // Eröffnung ≤ ~0,85 s; sobald gescrollt wird, sofort fertig (Scroll übernimmt)
      var intro = started ? 1 : clamp((now - t0) / 1000 / 0.85, 0, 1);

      var open = easeOut(span(intro, 0.02, 0.4));
      var aOut = easeInOut(span(p, B.aOut[0], B.aOut[1]));
      A.style.clipPath = open < 1 ? "inset(0 0 " + ((1 - open) * 100).toFixed(2) + "% 0)" : "";

      // Vollbild-Hero (3c): Panel I füllt beim Öffnen den ganzen Bildschirm randlos
      // (cover, Rahmen liegt knapp außerhalb), Fokus auf der Figur. Beim Scrollen
      // schrumpft es weich in seinen Platz im Comic-Raster; Rahmen und Papier kommen ins
      // Bild. Echte Breite/Höhe statt scale, damit das Bild scharf gerendert wird.
      var zE = easeInOut(span(p, B.shrink[0], B.shrink[1]));
      var big = { x: -3, y: -3, w: W + 6, h: H + 6 };
      var R = { x: lerp(big.x, wide.x, zE), y: lerp(big.y, wide.y, zE), w: lerp(big.w, wide.w, zE), h: lerp(big.h, wide.h, zE) };
      A.style.width = R.w.toFixed(2) + "px"; A.style.height = R.h.toFixed(2) + "px";
      place(A, R.x, R.y - aOut * (R.y + R.h + 40), aOut > 0 ? " rotateX(" + (aOut * 32).toFixed(2) + "deg)" : "");
      A.style.visibility = aOut >= 1 ? "hidden" : "visible";
      if (heroShade) heroShade.style.opacity = (1 - span(zE, 0, 0.6)).toFixed(3);
      var Yz = R.y;
      var pin = function (el, sx, sy, sc, extra) {
        el.style.transform = "translate3d(" + (sx - R.x).toFixed(2) + "px," + (sy - R.y).toFixed(2) + "px,0)" + (Math.abs(sc - 1) > 0.0005 ? " scale(" + sc.toFixed(4) + ")" : "") + (extra || "");
      };
      // Hero ruht kurz nach (leichtes Heranfahren beim Öffnen), dann gleitet die Kamera
      // vom Hero-Ausschnitt zur ganzen Komposition des kleinen Panels.
      var zA = lerp(lerp(1.06, 1.0, easeOut(span(intro, 0.05, 1))), 1.0, zE) + 0.06 * span(p, B.shrink[1], B.aOut[1]);
      cam(aCam, aImg, WALK, R.w, R.h, zA, lerp(HERO.fx, WALK.fx, zE), lerp(HERO.fy, WALK.fy, zE));

      // Titel und erste Caption bleiben an ihrem Platz im Bildschirm; das Bild schrumpft um sie herum
      pin(title, wide.x + titleX0, wide.y + titleY0, 1);
      var c0 = capEls[0];
      if (c0 && c0._w) {
        pin(c0, wide.x + c0._x, wide.y + c0._y, 1);
        var heroCap = zE < 0.45;
        if (c0._hero !== heroCap) { c0._hero = heroCap; c0.classList.toggle("auf-bild", heroCap); }
      }
      // zweite Caption fliegt von links ein (leicht gedreht, rastet weich ein)
      var c1 = capEls[1], cap1K = easeOut(span(p, B.cap1In[0], B.cap1In[1]));
      if (c1 && c1._w) {
        var c1x = wide.x + c1._x;
        pin(c1, c1x - (1 - cap1K) * (c1x + c1._w + 40), wide.y + c1._y + (1 - cap1K) * 18, 1, " rotate(" + ((1 - cap1K) * -4).toFixed(2) + "deg)");
      }

      titleChars.forEach(function (ch, i) {
        var k = easeOut(span(intro, 0.3 + i * 0.05, 0.6 + i * 0.05));
        ch.style.opacity = String(k);
        ch.style.transform = "translate3d(0," + ((1 - k) * 0.25).toFixed(3) + "em,0)";
      });
      var handK = easeOut(span(p, B.handIn[0], B.handIn[1]));
      hand.style.transformOrigin = "0 0";
      pin(hand, wide.x - Math.min(insetW * 0.22, wide.x - 8) - (1 - handK) * (wide.x + insetW * 1.2), wide.y + wide.h * 0.5, 1, " rotate(" + ((1 - handK) * -6 - 2).toFixed(2) + "deg)");
      hand.style.visibility = handK > 0 ? "visible" : "hidden";

      var faceK = easeOut(span(p, B.faceIn[0], B.faceIn[1]));
      var grow = easeInOut(span(p, B.faceGrow[0], B.faceGrow[1]));
      var bOut = easeInOut(span(p, B.bOut[0], B.bOut[1]));
      var iw = insetW * 1.05, ih = iw * 1.25;
      var ix = wide.x + wide.w - iw + Math.min(iw * 0.22, W - wide.x - wide.w - 8) + (1 - faceK) * (W - wide.x - wide.w + iw * 1.2);
      var iy = wide.y + wide.h * 0.36;
      var bx = lerp(ix, tall.x, grow), by = lerp(iy, tall.y, grow) - bOut * (tall.y + tall.h + 40);
      var bw = lerp(iw, tall.w, grow), bh = lerp(ih, tall.h, grow);
      Bp.style.width = bw + "px"; Bp.style.height = bh + "px";
      place(Bp, bx, by, " rotate(" + ((1 - grow) * 3 + (1 - faceK) * 6).toFixed(2) + "deg) rotateX(" + (bOut * 28).toFixed(2) + "deg)");
      Bp.style.visibility = (faceK > 0 && bOut < 1) ? "visible" : "hidden";
      var zB = lerp(2.1, 1.0, grow) + 0.05 * span(p, B.faceGrow[1], B.bOut[0]);
      cam(bCam, bImg, FACE, bw, bh, zB, lerp(0.62, FACE.fx, grow), lerp(0.3, FACE.fy, grow));

      var cIn = easeOut(span(p, B.cIn[0], B.cIn[1]));
      var pushT = span(p, B.push[0], B.push[1]);
      var push = pushT * pushT;
      var aim = easeInOut(pushT);
      place(C, wide.x, wide.y + (1 - cIn) * (H - wide.y + 40), " rotateX(" + ((1 - cIn) * -18).toFixed(2) + "deg)");
      C.style.visibility = cIn > 0 ? "visible" : "hidden";
      var zC = 1.0 + 1.6 * push;
      var cc = cam(cCam, cImg, STEPS, wide.w, wide.h, zC, lerp(STEPS.fx, DISC.x, aim), lerp(STEPS.fy, DISC.y, aim));
      var blur = span(pushT, 0.25, 1) * 9;
      cImg.style.filter = blur > 0.05 ? "blur(" + blur.toFixed(2) + "px)" : "";
      moon.style.filter = cImg.style.filter;
      var rise = easeOut(span(p, B.moonRise[0], B.moonRise[1]));
      moon.style.width = (cc.w * MOON.s) + "px"; moon.style.height = (cc.w * MOON.s) + "px";
      place(moon, cc.w * MOON.x, cc.h * MOON.y + (1 - rise) * cc.h * 0.62);
      var bootK = easeOut(span(p, B.bootIn[0], B.bootIn[1]));
      place(boot, wide.w - insetW + Math.min(insetW * 0.22, W - wide.x - wide.w - 8) + (1 - bootK) * (W - wide.x - wide.w + insetW * 1.3), wide.h * 0.44, " rotate(" + ((1 - bootK) * 10 + 2).toFixed(2) + "deg)");
      boot.style.visibility = bootK > 0 ? "visible" : "hidden";

      var flood = easeInOut(span(p, B.flood[0], B.flood[1]));
      if (cIn >= 1 && p >= B.flood[0] && !window.__ergunDone) {
        var cx = wide.x + cc.x + DISC.x * cc.w, cy = wide.y + cc.y + DISC.y * cc.h;
        var r0 = DISC.r * cc.w;
        var far = Math.max(Math.hypot(cx, cy), Math.hypot(W - cx, cy), Math.hypot(cx, H - cy), Math.hypot(W - cx, H - cy)) + 4;
        var r = lerp(r0, far, flood);
        disc.style.width = (r * 2) + "px"; disc.style.height = (r * 2) + "px";
        place(disc, cx - r, cy - r);
        disc.style.visibility = "visible";
      } else disc.style.visibility = "hidden";
      // „Bereit für mehr Kunden?“ blendet sofort mit dem steigenden Rot ein (gleiche
      // Lage wie im angepinnten Finale, damit die Übergabe unsichtbar ist).
      var outO = disc.style.visibility === "visible" ? easeOut(span(flood, 0.1, 0.45)) : 0;
      outroEl.style.opacity = outO.toFixed(3);
      outroEl.style.visibility = outO > 0.001 ? "visible" : "hidden";

      var onImg = Yz < 22 && aOut <= 0;   // Bild liegt noch unter der Navigation
      if (nav && nav._img !== onImg) { nav._img = onImg; nav.classList.toggle("auf-bild", onImg); }
      var uiColor = (flood >= 0.5 || onImg) ? CREAM : INK;
      if (inForm) uiColor = (window.__ergunRev || 0) < 0.55 ? CREAM : INK;
      docEl.style.setProperty("--isc-ink-ui", uiColor);

      capEls.forEach(function (el, i) {
        var sp = typedEls[i]; if (!el || !sp) return;
        var ab = B.cap[i], t = span(p, ab[0], ab[1]);
        if (i === 0) t = Math.max(t, span(intro, 0.55, 1));
        if (i === 2 || i === 3) t = grow >= 1 ? t : 0;
        var vis = i === 1 ? cap1K > 0 : t > 0;
        var text = CAPTIONS[i] || "";
        var n = typed(text.length, t);
        if (sp.dataset.n !== String(n)) {
          sp.dataset.n = String(n);
          if (sp.firstChild) sp.firstChild.nodeValue = text.slice(0, n);
          else sp.appendChild(document.createTextNode(text.slice(0, n)));
        }
        var caret = sp.nextElementSibling;
        if (caret) caret.style.display = (t > 0 && t < 1) ? "inline-block" : "none";
        el.style.visibility = vis ? "visible" : "hidden";
      });

      if (prog) {
        var txt = inForm ? "04 / 04" : (p < B.aOut[1] ? "01 / 04" : p < B.cIn[0] ? "02 / 04" : "03 / 04");
        if (prog.dataset.v !== txt) { prog.dataset.v = txt; prog.textContent = txt; }
      }
      if (hint) hint.style.opacity = String(0.6 * span(intro, 0.8, 1) * (1 - span(p, 0.01, 0.05)));
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
