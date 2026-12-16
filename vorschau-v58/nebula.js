// Nebel-Hintergrund der Galerie (Vorlage „Nebula“, 21st), als reines WebGL ohne three.js. Hängt sich in .mg-himmel und
// zeichnet nur, solange die Galerie ihn zeigt (data-g="1"). Am Handy weniger Pixel, immer höchstens 30 Bilder pro Sekunde.
(function () {
  var FRAG = "precision highp float;uniform vec2 uRes;uniform float uTime;uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;" +
    "float rnd(vec2 st){return fract(sin(dot(st,vec2(12.9898,78.233)))*43758.5453123);}" +
    "float noise(vec2 st){vec2 i=floor(st),f=fract(st);float a=rnd(i),b=rnd(i+vec2(1.,0.)),c=rnd(i+vec2(0.,1.)),d=rnd(i+vec2(1.,1.));vec2 u=f*f*(3.-2.*f);return mix(a,b,u.x)+(c-a)*u.y*(1.-u.x)+(d-b)*u.x*u.y;}" +
    "float fbm(vec2 st){float v=0.,a=.5;for(int i=0;i<6;i++){v+=a*noise(st);st*=2.;a*=.5;}return v;}" +
    "void main(){vec2 vUv=gl_FragCoord.xy/uRes;vec2 st=vUv*3.;st.x*=uRes.x/uRes.y*.75;float time=uTime*2.;" +
    "vec2 q=vec2(fbm(st),fbm(st+vec2(1.)));" +
    "vec2 r=vec2(fbm(st+q+vec2(1.7,9.2)+.15*time),fbm(st+q+vec2(8.3,2.8)+.126*time));" +
    "float f=fbm(st+r);" +
    "vec3 color=mix(uC3,uC2,clamp(f*f*4.,0.,1.));color=mix(color,uC1,clamp(length(q),0.,1.));color=mix(color,vec3(1.),clamp(length(r.x),0.,1.));" +
    "color*=1.-smoothstep(.5,1.5,length(vUv-.5));" +
    "gl_FragColor=vec4((f*f*f+.6*f*f+.5*f)*color,1.);}";
  var VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
  function hex(h) { return [parseInt(h.substr(1, 2), 16) / 255, parseInt(h.substr(3, 2), 16) / 255, parseInt(h.substr(5, 2), 16) / 255]; }
  function los(himmel) {
    var cv = document.createElement("canvas");
    cv.className = "mg-nebel"; cv.setAttribute("aria-hidden", "true");
    himmel.insertBefore(cv, himmel.firstChild);
    var gl = cv.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) return;
    function sh(t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; }
    var p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return;
    gl.useProgram(p);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var l = gl.getAttribLocation(p, "a"); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
    gl.uniform3fv(gl.getUniformLocation(p, "uC1"), hex("#5efff4"));
    gl.uniform3fv(gl.getUniformLocation(p, "uC2"), hex("#763b65"));
    gl.uniform3fv(gl.getUniformLocation(p, "uC3"), hex("#1a0b2e"));
    var uRes = gl.getUniformLocation(p, "uRes"), uT = gl.getUniformLocation(p, "uTime");
    var grob = matchMedia("(pointer: coarse), (max-width: 820px)").matches;
    var ruhe = matchMedia("(prefers-reduced-motion: reduce)").matches;
    var an = false, raf = 0, zeit = 0, last = 0, zuletzt = 0;
    function groesse() {
      var r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
      var w0 = Math.max(1, Math.round(r.width * dpr)), h0 = Math.max(1, Math.round(r.height * dpr));
      var k = Math.min(1, Math.sqrt((grob ? 450000 : 1400000) / (w0 * h0)));
      var w = Math.max(1, Math.round(w0 * k)), h = Math.max(1, Math.round(h0 * k));
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
    }
    function draw() { gl.uniform2f(uRes, cv.width, cv.height); gl.uniform1f(uT, zeit); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    function tick(now) {
      raf = 0;
      if (!an || document.hidden) { last = 0; return; }
      if (!ruhe) zeit += last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      if (now - zuletzt >= 32) { zuletzt = now; groesse(); draw(); }
      raf = requestAnimationFrame(tick);
    }
    function pruef() {
      var v = himmel.dataset.g === "1";
      if (v === an) return;
      an = v;
      if (v) { groesse(); draw(); if (!raf) raf = requestAnimationFrame(tick); }
    }
    new MutationObserver(pruef).observe(himmel, { attributes: true, attributeFilter: ["data-g"] });
    document.addEventListener("visibilitychange", function () { if (an && !raf) raf = requestAnimationFrame(tick); });
    zeit = 4; groesse(); draw(); pruef();
  }
  function suche() { var h = document.querySelector(".mg-himmel"); if (h) los(h); else setTimeout(suche, 400); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", suche); else suche();
})();
