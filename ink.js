/* ERGUN. v65 – Ink-Reveal zwischen rotem Schluss und Kontaktformular.
   Eigene Umsetzung (nicht aus fremdem Code kopiert) der in der 21st-Vorlage
   „Ink Reveal" beschriebenen Wirkung: Beim Weiterscrollen zerläuft das Rot
   wie Tinte auf Papier, zieht sich organisch zurück und gibt das Papier mit
   dem Formular frei. Scroll-gesteuert (rückwärts = Rot kommt zurück). Farben
   exakt wie im Comic (#711a11 / #efe8da). Ohne WebGL oder bei reduced-motion:
   weiche Überblendung von Rot zu Papier. */
(function () {
  "use strict";

  function clamp(v, a, b) { return Math.min(b === undefined ? 1 : b, Math.max(a === undefined ? 0 : a, v)); }
  function smooth(e0, e1, x) { var t = clamp((x - e0) / (e1 - e0)); return t * t * (3 - 2 * t); }

  function init() {
    var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var section = document.getElementById("ink");
    var stage = document.getElementById("ink-stage");
    var canvas = document.getElementById("ink-canvas");
    var red = document.getElementById("ink-red");
    var outro = document.getElementById("ink-outro");
    if (still || !section || !stage || !canvas) return;  // reduced-motion: Zone ist ausgeblendet

    var W = 0, H = 0, lastW = -1;
    var gl = null, prog = null, uRes = null, uT = null;

    function tryGL() {
      try {
        gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: false, antialias: false })
          || canvas.getContext("experimental-webgl", { alpha: true, premultipliedAlpha: false });
      } catch (e) { gl = null; }
      if (!gl) return false;

      var vs = "attribute vec2 p; void main(){ gl_Position = vec4(p,0.0,1.0); }";
      var fs = [
        "precision highp float;",
        "uniform vec2 uRes; uniform float uT;",
        "float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }",
        "float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f);",
        "  float a=hash(i),b=hash(i+vec2(1.0,0.0)),c=hash(i+vec2(0.0,1.0)),d=hash(i+vec2(1.0,1.0));",
        "  return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }",
        "float fbm(vec2 p){ float v=0.0,a=0.55; for(int i=0;i<5;i++){ v+=a*noise(p); p*=2.03; a*=0.5; } return v; }",
        "void main(){",
        "  vec2 uv = gl_FragCoord.xy / uRes;",
        "  vec2 q = uv; q.x *= uRes.x/uRes.y;",
        "  float n = fbm(q*3.4 + 7.0);",
        "  // zuerst dort öffnen, wo der rote Kreis saß (Mitte, etwas oberhalb)",
        "  float center = 1.0 - smoothstep(0.0, 0.8, distance(uv, vec2(0.5,0.44)));",
        "  n -= center * 0.22 * uT;",
        "  float thr = mix(-0.18, 1.18, uT);",   // t=0: alles rot · t=1: alles weg
        "  float e = 0.07;",
        "  float ink = smoothstep(thr - e, thr + e, n);",   // 1 = Rot bleibt
        "  vec3 red = vec3(0.4431, 0.1020, 0.0667);",       // #711a11
        "  float rim = smoothstep(0.0, e*2.2, abs(n - thr));",
        "  vec3 col = mix(red*0.62, red, rim);",            // nasser, dunklerer Rand
        "  gl_FragColor = vec4(col, ink);",
        "}"
      ].join("\n");

      function sh(type, src) {
        var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { return null; }
        return s;
      }
      var v = sh(gl.VERTEX_SHADER, vs), f = sh(gl.FRAGMENT_SHADER, fs);
      if (!v || !f) return false;
      prog = gl.createProgram(); gl.attachShader(prog, v); gl.attachShader(prog, f); gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
      gl.useProgram(prog);
      var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      var loc = gl.getAttribLocation(prog, "p");
      gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      uRes = gl.getUniformLocation(prog, "uRes"); uT = gl.getUniformLocation(prog, "uT");
      gl.disable(gl.DEPTH_TEST);
      return true;
    }

    var useGL = tryGL();
    if (!useGL) {                 // Fallback: weiche Rot→Papier-Überblendung
      canvas.style.display = "none";
      if (red) red.style.display = "block";
    }

    function resize() {
      var r = stage.getBoundingClientRect();
      W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
      if (outro) outro.style.top = (H * 0.40) + "px";
      if (useGL) {
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
    }

    function targetT() {
      var total = section.offsetHeight - stage.offsetHeight;
      var sc = clamp(-section.getBoundingClientRect().top, 0, total);
      return total > 0 ? sc / total : 0;
    }

    var t = 0, last = performance.now(), raf = 0;
    function frame(now) {
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      var tt = targetT();
      t = t + (tt - t) * (1 - Math.exp(-dt / 0.12));   // weich, kein Überschwingen

      // nur zeichnen, wenn die Zone (fast) sichtbar ist
      var r = section.getBoundingClientRect();
      var sichtbar = r.bottom > -40 && r.top < (window.innerHeight + 40);

      if (outro) {
        var o = clamp(1 - t * 1.95);
        outro.style.opacity = String(o);
        outro.style.visibility = o > 0.01 ? "visible" : "hidden";
      }
      if (sichtbar) {
        if (useGL) {
          gl.uniform2f(uRes, canvas.width, canvas.height);
          gl.uniform1f(uT, t);
          gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        } else if (red) {
          red.style.opacity = String(clamp(1 - smooth(0, 1, t) * 1.08));
        }
      }
      raf = requestAnimationFrame(frame);
    }

    function onResize() {
      if (window.innerWidth !== lastW) { lastW = window.innerWidth; resize(); }
    }
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("orientationchange", resize);
    lastW = window.innerWidth;
    resize();
    if (document.fonts) document.fonts.ready.then(resize);
    raf = requestAnimationFrame(frame);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
