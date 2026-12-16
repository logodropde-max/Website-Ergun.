/* v59: Scroll-Film. Zwei Pixabay-Videos (Hoehle->Milchstrasse->Erde) als WebP-Bildsequenz auf Canvas, scrollgesteuert Bild fuer Bild.
   GSAP ScrollTrigger pinnt die Sektion, Lenis glaettet den Scroll (Lerp). Danach Falling-Stars + Formular. Nur transform/opacity fuer Texte. */
(function () {
  "use strict";
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var CFG = window.__CFG || {};
  var N = CFG.N || 513;                           /* Anzahl Bilder der Sequenz (pro Variante) */
  if (CFG.textDark) document.body.classList.add("td");
  var phone = matchMedia("(max-width: 820px), (pointer: coarse)").matches;
  var base = phone ? "bilder/m/" : "bilder/d/";
  function url(i) { return base + "f_" + String(i + 1).padStart(4, "0") + ".webp"; }

  var cv = document.querySelector("[data-film]"), ctx = cv.getContext("2d", { alpha: false });
  var stage = document.querySelector("[data-stage]"), filmSec = document.querySelector("[data-filmsec]");
  var intro = document.querySelector("[data-intro]"), outro = document.querySelector("[data-outro]"), kopf = document.querySelector("[data-kopf]");
  var loaded = new Array(N), haveFirst = false, w = 1, h = 1, dpr = 1, curIdx = -1, prog = 0;

  function clamp01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function sm(a, b, x) { x = clamp01((x - a) / (b - a)); return x * x * (3 - 2 * x); }

  function size() {
    w = innerWidth; h = innerHeight; dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    curIdx = -1; draw(prog);
  }
  function nearest(i) {
    if (loaded[i]) return loaded[i];
    for (var d = 1; d < N; d++) { if (i - d >= 0 && loaded[i - d]) return loaded[i - d]; if (i + d < N && loaded[i + d]) return loaded[i + d]; }
    return null;
  }
  function paint(img) {
    var cw = cv.width, ch = cv.height, iw = img.width, ih = img.height, s = Math.max(cw / iw, ch / ih), dw = iw * s, dh = ih * s;
    ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
  }
  function draw(p) {
    prog = p; var idx = Math.round(clamp01(p) * (N - 1));
    if (idx === curIdx && loaded[idx]) return;
    var img = nearest(idx); if (!img) return; curIdx = loaded[idx] ? idx : -1; paint(img);
  }

  /* stufenweises Laden: Bild 1 sofort (nie schwarz), dann jedes 4., dann der Rest */
  function ladeAlle() {
    var reihe = [0]; for (var i = 0; i < N; i += 4) if (i) reihe.push(i); for (var j = 1; j < N; j++) if (j % 4 !== 0) reihe.push(j);
    var k = 0, par = 0, MAX = 6;
    function next() {
      while (par < MAX && k < reihe.length) {
        var i = reihe[k++]; par++;
        (function (i) { var im = new Image(); im.decoding = "async";
          im.onload = function () { loaded[i] = im; par--; if (!haveFirst) { haveFirst = true; draw(prog); } else if (Math.round(prog * (N - 1)) === i) draw(prog); next(); };
          im.onerror = function () { par--; next(); }; im.src = url(i); })(i);
      }
    }
    next();
  }

  function texte(p) {
    /* Intro „ERGUN. Webdesign" von Anfang an sichtbar (0-20 %), blendet 20-30 % aus */
    var iOut = 1 - sm(0.2, 0.3, p), ia = iOut;
    intro.style.opacity = ia.toFixed(3); intro.style.transform = "translateY(" + (-50 - (1 - iOut) * 3) + "%) scale(" + (1 + (1 - iOut) * 0.03).toFixed(3) + ")";
    /* Outro „Lassen Sie uns reden." 85-100 %, im dunklen Bereich oben */
    var oa = sm(0.85, 0.97, p); outro.style.opacity = oa.toFixed(3); outro.style.transform = "translateY(" + (18 * (1 - oa)) + "px)";
    /* Logo oben links erst ab Ende des Films */
    kopf.classList.toggle("ist-logo", p > 0.93);
  }

  /* ---------- Falling Stars Background (portiert von @rama/fancy-bg-falling-stars, MIT) ---------- */
  function fallingStars(canvas, count, hex) {
    var ctx2 = null, dpr2 = 1, stars = [], persp = 0, raf = 0, on = false, seed = 1 >>> 0;
    function rnd() { seed = (seed + 0x6d2b79f5) >>> 0; var t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
    var rgb = { r: 255, g: 255, b: 255 }; var m = /^#?([0-9a-f]{6})$/i.exec(hex || "#cfe0ff"); if (m) { var n = parseInt(m[1], 16); rgb = { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }; }
    function rs() { dpr2 = Math.min(devicePixelRatio || 1, 2); var cw = canvas.clientWidth, ch = canvas.clientHeight; canvas.width = Math.floor(cw * dpr2); canvas.height = Math.floor(ch * dpr2); ctx2 = canvas.getContext("2d"); ctx2.setTransform(dpr2, 0, 0, dpr2, 0, 0); persp = cw / 2; }
    function star(s, W, H) { var sc = persp / (persp + s.z), x = W / 2 + s.x * sc, y = H / 2 + s.y * sc, sz = Math.max(sc * 3, 0.5), pz = persp / (persp + s.z + s.speed * 15), xp = W / 2 + s.x * pz, yp = H / 2 + s.y * pz, al = [0.08, 0.14, 0.22];
      for (var i = 0; i < 3; i++) { ctx2.beginPath(); ctx2.strokeStyle = "rgba(" + rgb.r + "," + rgb.g + "," + rgb.b + "," + al[i] + ")"; ctx2.lineWidth = sz * (1.4 + i * 1.2); ctx2.moveTo(x, y); ctx2.lineTo(xp, yp); ctx2.stroke(); }
      ctx2.beginPath(); ctx2.strokeStyle = "rgba(" + rgb.r + "," + rgb.g + "," + rgb.b + ",0.6)"; ctx2.lineWidth = Math.max(1, sz); ctx2.moveTo(x, y); ctx2.lineTo(xp, yp); ctx2.stroke();
      ctx2.beginPath(); ctx2.fillStyle = "rgba(" + rgb.r + "," + rgb.g + "," + rgb.b + ",1)"; ctx2.arc(x, y, Math.max(0.5, sz / 4), 0, 6.2832); ctx2.fill(); }
    function loop() { var W = canvas.clientWidth, H = canvas.clientHeight; ctx2.clearRect(0, 0, W, H); for (var i = 0; i < stars.length; i++) { var s = stars[i]; star(s, W, H); s.z -= s.speed; if (s.z <= 0) { s.z = W || 1; s.x = (rnd() - 0.5) * 2 * W; s.y = (rnd() - 0.5) * 2 * H; } } if (reduced) { raf = 0; return; } raf = requestAnimationFrame(loop); }
    rs(); var W = canvas.clientWidth, H = canvas.clientHeight; for (var i = 0; i < count; i++) stars.push({ x: (rnd() - 0.5) * 2 * W, y: (rnd() - 0.5) * 2 * H, z: rnd() * (W || 1), speed: rnd() * 5 + 2 });
    addEventListener("resize", rs);
    var io = new IntersectionObserver(function (e) { on = e[0].isIntersecting; if (on && !raf && !reduced) raf = requestAnimationFrame(loop); if (!on && raf) { cancelAnimationFrame(raf); raf = 0; } });
    io.observe(canvas); if (reduced) loop();
  }

  function start() {
    size(); addEventListener("resize", size); ladeAlle();
    var sc = document.querySelector("[data-stars]"); if (sc) fallingStars(sc, phone ? 120 : 200, "#cfe0ff");
    /* Formular-Hintergrund-Video: bei reduzierter Bewegung erstes Bild als Standbild (pausieren) */
    var fv = document.querySelector("[data-formvid]"); if (fv && reduced) { fv.removeAttribute("autoplay"); var ph = function () { try { fv.pause(); } catch (e) {} }; fv.addEventListener("loadeddata", ph); ph(); }

    if (reduced) { prog = 0.9; draw(0.9); texte(0); intro.style.opacity = "1"; intro.style.transform = "translateY(-50%)"; outro.style.opacity = "0"; kopf.classList.add("ist-logo"); return; }

    var lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on("scroll", function () { if (window.ScrollTrigger) ScrollTrigger.update(); });
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); }); gsap.ticker.lagSmoothing(0);
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.create({
      trigger: filmSec, start: "top top", end: "bottom bottom", pin: stage, pinSpacing: true, scrub: true, invalidateOnRefresh: true,
      onUpdate: function (self) { draw(self.progress); texte(self.progress); }
    });
    texte(0);
  }

  window.__v59 = { draw: function (p) { draw(p); texte(p); }, geladen: function () { var c = 0; for (var i = 0; i < N; i++) if (loaded[i]) c++; return c; } };
  if (document.readyState === "complete") start(); else addEventListener("load", start);
})();
