// Blaues Meer-Muster (Vorlage „Blue Meshy Background“, 21st), etwas langsamer, als Hintergrund der Galerie „Unsere Arbeiten“.
// Zeichnet nur, solange die Galerie ihn zeigt. WebGL2, ohne Pakete.
(function () {
  var farben = [[0,.02,.05],[0,.04,.08],[0,.06,.12],[0,.08,.18],[0,.1,.24],[0,.14,.32],[0,.2,.4],[0,.24,.48],[0,.3,.55],[.05,.35,.6],[.08,.4,.65],[.1,.45,.7],[.15,.5,.75],[.2,.58,.8],[.25,.65,.85],[.3,.72,.9],[.4,.78,.92],[.5,.85,.95],[.7,.9,.97],[.85,.95,1]];
  var pal = farben.map(function (c) { return "vec3(" + c.map(function (v) { return v.toFixed(2); }).join(",") + ")"; }).join(",");
  var grob = matchMedia("(pointer: coarse), (max-width: 820px)").matches;
  var FS = "#version 300 es\nprecision highp float;out vec4 o;uniform vec2 uRes;uniform float uTime;\n#define N 20\n" +
    "vec3 P[N]=vec3[](" + pal + ");" +
    "vec3 permute(vec3 x){return mod(((x*34.)+1.)*x,289.);}" +
    "float n2(vec2 v){const vec4 C=vec4(.211324865405187,.366025403784439,-.577350269189626,.024390243902439);vec2 i=floor(v+dot(v,C.yy));vec2 x0=v-i+dot(i,C.xx);vec2 i1=(x0.x>x0.y)?vec2(1.,0.):vec2(0.,1.);vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=mod(i,289.);vec3 p=permute(permute(i.y+vec3(0.,i1.y,1.))+i.x+vec3(0.,i1.x,1.));vec3 m=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);m=m*m;m=m*m;vec3 x=2.*fract(p*C.www)-1.;vec3 h=abs(x)-.5;vec3 ox=floor(x+.5);vec3 a0=x-ox;m*=1.792843-.853734*(a0*a0+h*h);vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;return 130.*dot(m,g);}" +
    "float fbm(vec2 st){float v=0.,a=.5,f=1.;for(int i=0;i<" + (grob ? 6 : 8) + ";i++){v+=a*n2(st*f);f*=2.;a*=.5;}return v;}" +
    "void main(){vec2 uv=(gl_FragCoord.xy/uRes)*2.-1.;uv.x*=uRes.x/uRes.y;uv*=.3;" +
    "float t=uTime*.12;" +   // Vorlage .25: langsamer
    "float wa=.2+.15*n2(vec2(t,27.7));uv.x+=wa*sin(uv.y*4.+t);uv.y+=wa*sin(uv.x*4.-t);" +
    "float r=length(uv);float ang=atan(uv.y,uv.x);ang+=1.2*(1.-smoothstep(0.,1.,r))*sin(uTime*.5+r*5.);uv=vec2(cos(ang),sin(ang))*r;" +
    "float n=fbm(uv);n+=.2*sin(t+n*3.);float nv=.5*(n+1.);" +
    "float idx=clamp(nv,0.,1.)*float(N-1);int lo=int(floor(idx));int hi=int(min(float(lo+1),float(N-1)));" +
    "o=vec4(mix(P[lo],P[hi],fract(idx)),1.);}";
  var VS = "#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
  var cv, gl, uRes, uT, zeit = 6, last = 0, zuletzt = 0, raf = 0, host = null;
  function baue() {
    cv = document.createElement("canvas"); cv.className = "meer-cv"; cv.setAttribute("aria-hidden", "true");
    gl = cv.getContext("webgl2", { antialias: false, alpha: false });
    if (!gl) return false;
    function sh(t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; }
    var p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return false;
    gl.useProgram(p);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var l = gl.getAttribLocation(p, "a"); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
    uRes = gl.getUniformLocation(p, "uRes"); uT = gl.getUniformLocation(p, "uTime");
    return true;
  }
  function groesse() {
    var w0 = Math.round(innerWidth * Math.min(devicePixelRatio || 1, 2)), h0 = Math.round(innerHeight * Math.min(devicePixelRatio || 1, 2));
    var k = Math.min(1, Math.sqrt((grob ? 320000 : 1000000) / (w0 * h0)));
    var w = Math.max(1, Math.round(w0 * k)), h = Math.max(1, Math.round(h0 * k));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
  }
  var ruhe = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function lauf(now) {
    raf = requestAnimationFrame(lauf);
    var hi = document.querySelector(".mg-himmel");
    if (!hi) return;
    var ziel = hi.dataset.g === "1" ? hi : null;
    if (ziel !== host) { host = ziel; if (ziel) ziel.insertBefore(cv, ziel.firstChild); else if (cv.parentElement) cv.parentElement.removeChild(cv); }
    if (!host || document.hidden) { last = 0; return; }
    if (!ruhe) zeit += last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    if (now - zuletzt < 32) return;
    zuletzt = now; groesse();
    gl.uniform2f(uRes, cv.width, cv.height); gl.uniform1f(uT, zeit); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function los() { if (baue()) raf = requestAnimationFrame(lauf); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", los); else los();
})();
