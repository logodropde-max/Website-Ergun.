/* v55: Berge und Wolken wie v53 bleiben der Hintergrund (dieses Overlay ist durchsichtig). Von Anfang an steht oben „Sie brauchen eine Website?"
   und der Schriftzug „ERGUN. Webdesign". Beim Scrollen durch die Wolken wandert der Schriftzug in die Mitte und wird groesser, schaerfer, deutlicher.
   Ist er gross, fliegt die Kamera von selbst in seinen Punkt (kurz, weich) und kommt im vorhandenen Weltall mit Erde an (sterne.js/erde.js).
   Kein Partikel-Schriftzug, keine Prozentzahl. Haengt an window.__altoT; rueckwaerts spielt sauber zurueck. */
(function () {
  "use strict";
  var clamp01 = function (x) { return x <= 0 ? 0 : x >= 1 ? 1 : x; };
  function smooth(a, b, x) { var t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); }
  function inOut(t) { t = clamp01(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SANS = 'Satoshi, "Inter Tight", Inter, system-ui, sans-serif';
  var NACHT = "#16233b";

  (function () {
    var st = document.createElement("style");
    st.textContent = [
      "html body .ac-hero{height:calc(var(--h) * 5.1)!important}",
      ".wm-root{position:absolute;inset:0;z-index:5;overflow:hidden;pointer-events:none;font-family:" + SANS + "}",
      ".wm-root.wm-fix{position:fixed;z-index:9500}",
      ".wm-hook{position:absolute;left:0;right:0;top:max(5.5rem,11svh);text-align:center;color:" + NACHT + ";padding:0 20px}",
      ".wm-hook .a{display:block;font-weight:300;font-size:clamp(28px,5.2vw,62px);line-height:1.05;letter-spacing:-.03em}",
      ".wm-hook .b{display:block;font-weight:700;font-size:clamp(28px,5.2vw,62px);line-height:1.05;letter-spacing:-.03em}",
      ".wm-wort{position:absolute;left:0;right:0;top:20%;text-align:center;transform:translateY(-50%);will-change:transform,filter,opacity,top}",
      ".wm-wort .z{display:block;font-weight:700;line-height:.98;letter-spacing:-.03em;font-size:clamp(40px,9vw,132px);white-space:nowrap}",
      ".wm-wort .s{display:block;margin-top:.5em;font-weight:500;letter-spacing:.42em;text-indent:.42em;font-size:clamp(11px,1.5vw,18px);opacity:.75}",
      ".wm-scroll{position:absolute;left:0;right:0;bottom:5svh;text-align:center;color:" + NACHT + ";font-size:13px;font-weight:600;letter-spacing:.2em;opacity:.7}",
      ".wm-scroll i{display:block;width:1px;height:26px;margin:8px auto 0;background:currentColor;opacity:.5}"
    ].join("");
    document.head.appendChild(st);
    var auf = function () { try { window.ScrollTrigger && window.ScrollTrigger.refresh(); } catch (e) { } };
    setTimeout(auf, 60); addEventListener("load", auf);
  })();

  var root, wort, dotEl, scrollHint, buehneRef, altRef, reparented = false, vorY = 0, flug = null, geflogen = false;
  var sperre = function (e) { if (flug) e.preventDefault(); };
  addEventListener("wheel", sperre, { passive: false });
  addEventListener("touchmove", sperre, { passive: false });
  addEventListener("keydown", function (e) { if (flug && ["ArrowDown", "ArrowUp", "PageDown", "PageUp", " ", "Home", "End"].indexOf(e.key) >= 0) e.preventDefault(); });

  function bau() {
    var buehne = document.querySelector(".ac-hero-stage");
    if (!buehne) return false;
    root = document.createElement("div");
    root.className = "wm-root";
    /* Die Frage „Sie brauchen eine Website?" rendert bereits die Bergszene (v53) – wir setzen keine zweite. */
    root.innerHTML =
      '<div class="wm-wort"><span class="z">ERGUN<span class="wm-dot">.</span></span><span class="s">WEBDESIGN</span></div>' +
      '<div class="wm-scroll">Scrollen<i></i></div>';
    var alt = buehne.querySelector(".ac-alt-cap");
    if (alt) buehne.insertBefore(root, alt); else buehne.appendChild(root);
    buehneRef = buehne; altRef = alt;
    wort = root.querySelector(".wm-wort");
    dotEl = root.querySelector(".wm-dot");
    scrollHint = root.querySelector(".wm-scroll");
    return true;
  }

  function flugSchritt(now) {
    var k = clamp01((now - flug.t0) / flug.dauer), e = inOut(k);
    window.scrollTo(0, flug.von + (flug.bis - flug.von) * e);
    if (k >= 1) { flug = null; geflogen = true; }
  }

  function frame(now) {
    requestAnimationFrame(frame);
    if (!root && !bau()) return;
    var t = window.__altoT || 0;
    var heroEl = document.querySelector(".ac-hero"), uPx = heroEl ? (heroEl.offsetHeight - innerHeight) / 7 : innerHeight * 0.43;
    var portalEnd = uPx * 5.3 + innerHeight * 1.15 + 4;
    var gP = clamp01((scrollY - uPx * 5.3) / (innerHeight * 1.15));
    var W = clamp01((t - 0.15) / 4.65);
    var sicht = t < 5.3 || gP < 1;

    if (flug) flugSchritt(now);
    else {
      if (t < 4.5) geflogen = false;
      if (!reduced && !geflogen && t >= 4.95 && gP < 0.04 && scrollY >= vorY - 1) flug = { t0: now, dauer: 1600, von: scrollY, bis: portalEnd };
    }
    vorY = scrollY;

    if (t >= 5.0 && !reparented) { root.classList.add("wm-fix"); document.body.appendChild(root); reparented = true; }
    if (t < 5.0 && reparented && buehneRef) { root.classList.remove("wm-fix"); buehneRef.insertBefore(root, altRef); reparented = false; }

    /* vorhandenes Weltall + Erde uebernehmen */
    window.__sterneTor = gP > 0 ? smooth(0, 0.14, gP) : 0;
    window.__sterneTitel = gP > 0.02;
    var trk = document.querySelector(".ic-track");
    if (trk) { var o = gP >= 0.88 ? "1" : "0"; if (trk.style.opacity !== o) trk.style.opacity = o; }
    /* Prozentzahl der Bergszene bleibt aus (keine Prozentzahl im neuen Ablauf) */
    if (altRef) altRef.style.setProperty("opacity", "0", "important");

    root.style.display = sicht ? "block" : "none";
    if (!sicht) return;

    if (scrollHint) scrollHint.style.opacity = (0.7 * (1 - smooth(0.02, 0.14, W))).toFixed(3);

    /* Schriftzug wandert in die Mitte, waechst, wird schaerfer */
    if (wort) {
      var e2 = inOut(W);
      var topPct = 14 + 36 * e2;                     /* von oben (14%) in die Mitte (50%) */
      var ws = 0.42 + 0.58 * e2;                     /* waechst */
      var blur = (1 - smooth(0.0, 0.5, W)) * 2.6;
      wort.style.top = topPct.toFixed(2) + "%";
      wort.style.opacity = smooth(0.05, 0.32, W).toFixed(3);  /* blendet beim Scrollen ein (Start zeigt die Bundle-Marke), waechst dann zur Mitte */
      wort.style.filter = blur > 0.02 ? "blur(" + blur.toFixed(2) + "px)" : "none";
      /* Farbe: dunkles Nachtblau auf den hellen Wolken -> hell, sobald das dunkle Weltall uebernimmt */
      var lm = gP > 0 ? 1 : smooth(4.6, 5.2, t), cr = Math.round(22 + 216 * lm), cg = Math.round(35 + 208 * lm), cb = Math.round(59 + 192 * lm);
      wort.style.color = "rgb(" + cr + "," + cg + "," + cb + ")";
      if (gP > 0.0005 && dotEl) {
        var dr = dotEl.getBoundingClientRect(), fx = dr.left + dr.width / 2, fy = dr.top + dr.height / 2;
        var Z = 1 + Math.pow(gP, 1.5) * 26;
        root.style.transformOrigin = fx.toFixed(1) + "px " + fy.toFixed(1) + "px";
        root.style.transform = "scale(" + Z.toFixed(3) + ")";
        root.style.opacity = (1 - smooth(0.25, 0.75, gP)).toFixed(3);
        window.__sternPunkt = { x: fx, y: fy };
      } else {
        root.style.transform = "none"; root.style.opacity = "1";
        wort.style.transform = "translateY(-50%) scale(" + ws.toFixed(3) + ")";
      }
    }

    /* reduzierte Bewegung: keine Fahrt, einfaches Ueberblenden zur Erde */
    if (reduced) {
      if (wort) { wort.style.transform = "translateY(-50%)"; wort.style.top = "42%"; wort.style.filter = "none"; }
      root.style.transform = "none";
      root.style.opacity = (1 - smooth(0.3, 0.9, W)).toFixed(3);
      window.__sterneTor = Math.max(window.__sterneTor || 0, smooth(0.35, 0.9, W));
    }
  }
  requestAnimationFrame(frame);
})();
