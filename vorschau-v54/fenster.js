/* v54: Startbereich als Flugzeugfenster-Szene (nach Vorlage „Window Seat Depth Hero"), ersetzt Berge/Wolken und den Partikel-Moment.
   Eine helle Kabinenwand mit einer Fensterreihe; im mittleren Fenster sieht man die vorhandene Erde. Beim Scrollen faehrt die Kamera auf das
   mittlere Fenster zu, die Rollos gehen hoch, Wolken ziehen durch. Der Schriftzug „ERGUN. Webdesign" ist von Anfang an da und wird dabei Schritt
   fuer Schritt groesser, schaerfer und deutlicher in der Mitte. Am Ende fliegt die Kamera in seinen Punkt und kommt im vorhandenen Weltall mit
   Erde an (sterne.js + erde.js wie in v53), danach der Kontakt. Haengt an window.__altoT. Rueckwaerts spielt sauber zurueck. */
(function () {
  "use strict";
  var clamp01 = function (x) { return x <= 0 ? 0 : x >= 1 ? 1 : x; };
  function smooth(a, b, x) { var t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); }
  function inOut(t) { t = clamp01(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SANS = 'Satoshi, "Inter Tight", Inter, system-ui, sans-serif';
  var NACHT = "#16233b";   /* Ueberschrift auf heller Wand: tiefes Nachtblau */

  /* Fensterreihe: Hoehenblicke, Mitte = Erde */
  var FENSTER = [
    { bild: "bilder/berg/kette-dunst.webp", pos: "50% 50%" },
    { bild: "bilder/berg/wolke-vorn3.webp", pos: "50% 60%" },
    { erde: true },
    { bild: "bilder/berg/abendhimmel.webp", pos: "50% 50%" },
    { bild: "bilder/berg/everest.webp", pos: "50% 40%" }
  ];
  var MITTE = 2;
  var OEFFNEN = [2, 1, 0, 1, 2];   /* Rollos: Mitte zuerst, dann nach aussen */

  (function () {
    var st = document.createElement("style");
    st.textContent = [
      "html body .ac-hero{height:calc(var(--h) * 5.1)!important}",
      ".fs-root{position:absolute;inset:0;z-index:5;overflow:hidden;font-family:" + SANS + ";pointer-events:none}",
      ".fs-root.fs-fix{position:fixed;z-index:9500}",
      ".fs-wall{position:absolute;inset:0;transform-origin:0 0;background:radial-gradient(120% 80% at 50% 0%,#f4f6f7 0%,rgba(244,246,247,0) 60%),linear-gradient(180deg,#eceff1 0%,#dde2e5 100%)}",
      ".fs-grain{position:absolute;inset:0;pointer-events:none;opacity:.3;mix-blend-mode:multiply;background-image:var(--korn);background-size:150px 150px}",
      ".fs-row{position:absolute;left:0;right:0;bottom:12svh;display:flex;justify-content:center;gap:clamp(40px,5vw,110px)}",
      ".fs-win{position:relative;flex:0 0 auto;width:clamp(200px,20vw,360px);aspect-ratio:.7}",
      "@media (max-width:760px){.fs-row{gap:20px;bottom:16svh}.fs-win{width:min(58vw,32svh)}}",
      ".fs-frame{position:absolute;inset:0;border-radius:50%/36%;background:linear-gradient(160deg,#fdfdfd 0%,#eff1f3 52%,#e1e5e8 100%);box-shadow:inset 0 2px 0 rgba(255,255,255,.95),inset 0 0 0 1px rgba(28,36,44,.05),inset 0 -6px 14px rgba(28,36,44,.06)}",
      ".fs-reveal{position:absolute;inset:7%;border-radius:50%/37%;background:linear-gradient(180deg,#d6dbdf 0%,#e8ebee 45%,#f3f5f6 100%);box-shadow:inset 0 6px 14px rgba(20,30,40,.2),inset 0 -1px 0 rgba(255,255,255,.9)}",
      ".fs-pane{position:absolute;inset:11.5%;overflow:hidden;border-radius:50%/38%;background:#b7c3cd;isolation:isolate}",
      ".fs-view{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover}",
      ".fs-glass{position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 14px rgba(20,30,40,.16);background:linear-gradient(125deg,rgba(255,255,255,.1) 0%,rgba(255,255,255,0) 38%)}",
      ".fs-blind{position:absolute;inset:0;overflow:hidden;border-radius:inherit}",
      ".fs-shade{position:absolute;inset:0;background:linear-gradient(180deg,#f6f7f8 0%,#e7eaed 90%,#d9dde1 100%);will-change:transform}",
      /* Erde im mittleren Fenster: dunkles All oben, Erdkugel mit Horizont unten */
      ".fs-erde{position:absolute;inset:0;overflow:hidden;background:linear-gradient(180deg,#05070e 0%,#0a1324 42%,#122a4e 100%)}",
      ".fs-erde i.fs-stern{position:absolute;width:2px;height:2px;border-radius:50%;background:#dce6f6;opacity:.8}",
      ".fs-erde .fs-kugel{position:absolute;left:50%;bottom:-62%;width:150%;aspect-ratio:1;transform:translateX(-50%);border-radius:50%;background:center/cover no-repeat;box-shadow:0 -10px 60px rgba(120,170,255,.45),inset 18px 10px 60px rgba(0,0,0,.55)}",
      ".fs-erde .fs-rand{position:absolute;left:50%;bottom:-62%;width:150%;aspect-ratio:1;transform:translateX(-50%);border-radius:50%;box-shadow:0 0 44px 10px rgba(130,180,255,.5)}",
      /* Wolken beim Durchflug */
      ".fs-clouds{position:absolute;inset:0;pointer-events:none;opacity:0}",
      ".fs-clouds b{position:absolute;left:50%;top:50%;width:140%;aspect-ratio:2400/900;transform:translate(-50%,-50%);background:center/cover no-repeat;will-change:transform,opacity}",
      /* Schriftzug */
      ".fs-wort{position:absolute;left:0;right:0;top:50%;text-align:center;transform:translateY(-50%);color:" + NACHT + ";will-change:transform,filter,opacity}",
      ".fs-wort .fs-zeile{display:block;font-weight:700;line-height:.98;letter-spacing:-.03em;font-size:clamp(40px,9vw,130px);white-space:nowrap}",
      ".fs-wort .fs-sub{display:block;margin-top:.5em;font-weight:500;letter-spacing:.42em;text-indent:.42em;font-size:clamp(11px,1.5vw,18px);opacity:.75}",
      ".fs-dot{color:inherit}",
      /* Hook-Ueberschrift + Scrollhinweis */
      ".fs-hook{position:absolute;left:0;right:0;top:max(6rem,12svh);text-align:center;color:" + NACHT + ";padding:0 20px}",
      ".fs-hook .a{display:block;font-weight:300;font-size:clamp(30px,6vw,72px);line-height:1.04;letter-spacing:-.03em}",
      ".fs-hook .b{display:block;font-weight:700;font-size:clamp(30px,6vw,72px);line-height:1.04;letter-spacing:-.03em}",
      ".fs-hook p{margin:.9em auto 0;max-width:30rem;font-size:clamp(14px,1.6vw,17px);line-height:1.5;opacity:.72;font-weight:500}",
      ".fs-scroll{position:absolute;left:0;right:0;bottom:5svh;text-align:center;color:" + NACHT + ";font-size:13px;font-weight:600;letter-spacing:.2em;opacity:.7}",
      ".fs-scroll i{display:block;width:1px;height:26px;margin:8px auto 0;background:currentColor;opacity:.5}"
    ].join("");
    document.head.appendChild(st);
    var auf = function () { try { window.ScrollTrigger && window.ScrollTrigger.refresh(); } catch (e) { } };
    setTimeout(auf, 60); addEventListener("load", auf);
  })();

  var KORN = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='150' height='150'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E\")";

  var root, wall, row, wort, dotEl, hook, scrollHint, clouds, wins = [], shades = [];
  var buehneRef, altRef, reparented = false, built = false, vorY = 0, flug = null, geflogen = false;

  var sperre = function (e) { if (flug) e.preventDefault(); };
  addEventListener("wheel", sperre, { passive: false });
  addEventListener("touchmove", sperre, { passive: false });
  addEventListener("keydown", function (e) { if (flug && ["ArrowDown", "ArrowUp", "PageDown", "PageUp", " ", "Home", "End"].indexOf(e.key) >= 0) e.preventDefault(); });

  function winHTML(f, i) {
    var inhalt;
    if (f.erde) {
      var sterne = "";
      var r = 1; for (var s = 0; s < 26; s++) { r = (r * 9301 + 49297) % 233280; var x = (r / 233280); r = (r * 9301 + 49297) % 233280; var y = (r / 233280) * 0.62; sterne += '<i class="fs-stern" style="left:' + (x * 100).toFixed(1) + '%;top:' + (y * 100).toFixed(1) + '%"></i>'; }
      inhalt = '<div class="fs-erde">' + sterne + '<div class="fs-kugel" style="background-image:url(bilder/berg/erde-echt.webp)"></div><div class="fs-rand"></div></div>';
    } else {
      inhalt = '<img class="fs-view" src="' + f.bild + '" alt="Blick aus dem Fenster" style="object-position:' + f.pos + '" decoding="async">';
    }
    return '<figure class="fs-win" data-win>' +
      '<div class="fs-frame"></div><div class="fs-reveal"></div>' +
      '<div class="fs-pane">' + inhalt + '<div class="fs-glass"></div>' +
      '<div class="fs-blind"><div class="fs-shade"></div></div></div></figure>';
  }

  function bau() {
    var buehne = document.querySelector(".ac-hero-stage");
    if (!buehne) return false;
    root = document.createElement("div");
    root.className = "fs-root";
    root.setAttribute("aria-hidden", "false");
    var rowHTML = ""; for (var i = 0; i < FENSTER.length; i++) rowHTML += winHTML(FENSTER[i], i);
    root.innerHTML =
      '<div class="fs-wall"><div class="fs-grain" style="--korn:' + KORN + '"></div><div class="fs-row" data-row>' + rowHTML + '</div></div>' +
      '<div class="fs-clouds"><b style="background-image:url(bilder/berg/wolke-vorn3.webp)"></b><b style="background-image:url(bilder/berg/wolke-vorn3.webp)"></b><b style="background-image:url(bilder/berg/wolke-vorn3.webp)"></b></div>' +
      '<div class="fs-hook"><span class="a">Sie brauchen</span><span class="b">eine Website?</span><p>Wir bauen sie. Den ersten Entwurf bekommen Sie kostenlos.</p></div>' +
      '<div class="fs-wort"><span class="fs-zeile">ERGUN<span class="fs-dot">.</span></span><span class="fs-sub">WEBDESIGN</span></div>' +
      '<div class="fs-scroll">Scrollen<i></i></div>';
    var alt = buehne.querySelector(".ac-alt-cap");
    if (alt) buehne.insertBefore(root, alt); else buehne.appendChild(root);
    buehneRef = buehne; altRef = alt;
    wall = root.querySelector(".fs-wall");
    row = root.querySelector("[data-row]");
    wort = root.querySelector(".fs-wort");
    dotEl = root.querySelector(".fs-dot");
    hook = root.querySelector(".fs-hook");
    scrollHint = root.querySelector(".fs-scroll");
    clouds = root.querySelector(".fs-clouds");
    wins = Array.prototype.slice.call(root.querySelectorAll("[data-win]"));
    shades = Array.prototype.slice.call(root.querySelectorAll(".fs-shade"));
    /* grosse Prozentzahl der Bergszene ausblenden – gibt es im neuen Anfang nicht */
    if (altRef) altRef.style.setProperty("opacity", "0", "important");
    built = true;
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
    var W = clamp01((t - 0.15) / 4.65);        /* Anflug + Schriftzug waechst: 0..1 bis t=4.8 */
    var sicht = t < 5.3 || gP < 1;

    /* automatischer Flug in den Punkt, sobald der Anflug fertig ist (kurz, ohne langes Scrollen) */
    if (flug) flugSchritt(now);
    else {
      if (t < 4.5) geflogen = false;
      if (!reduced && !geflogen && t >= 4.95 && gP < 0.04 && scrollY >= vorY - 1) flug = { t0: now, dauer: 1600, von: scrollY, bis: portalEnd };
    }
    vorY = scrollY;

    /* im Portal/Flug ueber die ganze Seite legen, damit der Sternenflug (sterne.js, z8990) dahinter frei wird */
    if (t >= 5.0 && !reparented) { root.classList.add("fs-fix"); document.body.appendChild(root); reparented = true; }
    if (t < 5.0 && reparented && buehneRef) { root.classList.remove("fs-fix"); buehneRef.insertBefore(root, altRef); reparented = false; }

    window.__sterneTor = gP > 0 ? smooth(0, 0.14, gP) : 0;
    window.__sterneTitel = gP > 0.02;
    var trk = document.querySelector(".ic-track");
    if (trk) { var o = gP >= 0.88 ? "1" : "0"; if (trk.style.opacity !== o) trk.style.opacity = o; }

    /* Prozentzahl/Beschriftung der Bergszene bleibt aus (gibt es im neuen Anfang nicht) */
    if (altRef) altRef.style.setProperty("opacity", "0", "important");

    root.style.display = sicht ? "block" : "none";
    if (!sicht) return;

    /* ---------- Kamerafahrt auf das mittlere Fenster ---------- */
    var mid = wins[MITTE];
    if (mid && wall) {
      var e = inOut(W);
      var mr = mid.getBoundingClientRect();
      /* aktuelle Wand-Transform entfernen, um die Ruhelage der Mitte zu messen? -> wir messen roh und rechnen in Bildkoordinaten */
      // Mittelpunkt des mittleren Fensters in der (untransformierten) Wand:
      var cx0 = mid.offsetLeft + row.offsetLeft + mid.offsetWidth / 2;
      var cy0 = mid.offsetTop + row.offsetTop + mid.offsetHeight / 2;
      var paneW = mid.offsetWidth * 0.77;
      var Zcover = Math.max(innerWidth / Math.max(1, paneW), innerHeight / Math.max(1, mid.offsetHeight * 0.77)) * 1.25;
      var z = 1 + (Zcover - 1) * e;
      var dx = (innerWidth / 2 - cx0) * e, dy = (innerHeight * 0.5 - cy0) * e;
      wall.style.transformOrigin = cx0.toFixed(1) + "px " + cy0.toFixed(1) + "px";
      wall.style.transform = "translate(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px) scale(" + z.toFixed(4) + ")";
    }

    /* Rollos hoch: Mitte zuerst, dann nach aussen */
    for (var i = 0; i < shades.length; i++) {
      var ord = OEFFNEN[i] || 0, s0 = 0.03 + ord * 0.08;
      var up = reduced ? 1 : smooth(s0, s0 + 0.22, W);
      shades[i].style.transform = "translateY(" + (-101 * up).toFixed(1) + "%)";
    }

    /* Hook-Ueberschrift + Scrollhinweis gehen, sobald die Fahrt beginnt */
    var weg = smooth(0.02, 0.16, W);
    if (hook) { hook.style.opacity = (1 - weg).toFixed(3); hook.style.transform = "translateY(" + (-18 * weg).toFixed(1) + "px)"; }
    if (scrollHint) scrollHint.style.opacity = (0.7 * (1 - smooth(0.02, 0.12, W))).toFixed(3);

    /* Wolken ziehen durch (spaet im Anflug und im Portal) */
    if (clouds) {
      var pass = Math.max(smooth(0.6, 1, W), gP > 0 ? 1 - smooth(0.3, 0.8, gP) : 0) * (gP < 0.85 ? 1 : 1 - smooth(0.85, 1, gP));
      clouds.style.opacity = (0.0 + 0.9 * Math.sin(Math.PI * clamp01(Math.max(smooth(0.55, 1, W) * (1 - (gP > 0 ? 0 : 0)), gP)))).toFixed(3);
      var cb = clouds.children, base = reduced ? 0 : (W * 1.1 + gP * 1.6);
      for (var c = 0; c < cb.length; c++) {
        var life = ((base + c / cb.length) % 1), grow = Math.pow(7, life), fade = Math.sin(Math.PI * life);
        cb[c].style.transform = "translate(-50%,-50%) scale(" + grow.toFixed(3) + ")";
        cb[c].style.opacity = (fade * 0.5).toFixed(3);
      }
    }

    /* ---------- Schriftzug „ERGUN. Webdesign" waechst, wird schaerfer ---------- */
    if (wort) {
      var ws = 0.44 + 0.56 * inOut(W);            /* von klein auf voll */
      var blur = (1 - smooth(0.0, 0.5, W)) * 3.0;
      var wo = smooth(0.0, 0.1, W);                /* von Anfang an sichtbar, schnell voll */
      wort.style.opacity = (0.72 + 0.28 * wo).toFixed(3);
      wort.style.filter = blur > 0.02 ? "blur(" + blur.toFixed(2) + "px)" : "none";
      /* Farbe: dunkles Nachtblau auf der hellen Wand -> hell, sobald das dunkle Fenster uebernimmt */
      var lm = smooth(0.22, 0.52, W), cr = Math.round(22 + 216 * lm), cg = Math.round(35 + 208 * lm), cb = Math.round(59 + 192 * lm);
      wort.style.color = "rgb(" + cr + "," + cg + "," + cb + ")";
      /* im Portal: in den Punkt fliegen (ganze Szene um den Punkt skalieren, ausblenden) */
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

    /* reduzierte Bewegung: stehende Fensterreihe mit Ueberschrift, dann weich zur Erde ueberblenden (kein Flug) */
    if (reduced) {
      if (wall) wall.style.transform = "none";
      if (wort) { wort.style.transform = "translateY(-50%)"; wort.style.filter = "none"; }
      root.style.transform = "none";
      root.style.opacity = (1 - smooth(0.25, 0.85, W)).toFixed(3);
      window.__sterneTor = Math.max(window.__sterneTor || 0, smooth(0.3, 0.85, W));
    }
  }
  requestAnimationFrame(frame);
})();
