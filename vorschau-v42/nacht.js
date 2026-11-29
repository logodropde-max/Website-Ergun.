/* Hintergrund hinter der Erde bei „Lassen Sie uns reden“: dunkler Mesh-Verlauf mit Körnung und Lichtkegel (nach Vorlage „Weltall“) */
(function(){
var hero=null,cv=null,gl=null,pr,u={},t0=performance.now(),mx=.5,my=.5,sx=.5,sy=.5,letzt=0,n=0;
var VS="attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
var FS="precision mediump float;uniform vec2 r;uniform float t;uniform vec2 m;"+
"float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}"+
"float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}"+
"float fb(vec2 p){float v=0.,a=.5;for(int k=0;k<5;k++){v+=a*no(p);p=p*2.03+7.1;a*=.5;}return v;}"+
"float st(vec2 p,float s){vec2 g=floor(p*s),f=fract(p*s)-.5;float n=h(g);if(n<.965)return 0.;vec2 o=vec2(h(g+3.1),h(g+7.7))-.5;float d=length(f-o*.6);float tw=.55+.45*sin(t*(1.+n*3.)+n*40.);return smoothstep(.09,.0,d)*tw*(n-.965)*28.;}"+
"void main(){vec2 uv=gl_FragCoord.xy/r;vec2 q=uv;q.x*=r.x/r.y;vec2 pa=(m-.5)*.03;"+
"vec2 w=vec2(fb(q*1.4+t*.012),fb(q*1.4+5.2-t*.01));float n=fb(q*1.8+w*1.8+pa*2.);"+
"vec3 c=vec3(.006,.008,.018);"+
"c+=vec3(.10,.22,.55)*pow(smoothstep(.45,.95,n),2.)*.9;"+
"c+=vec3(.45,.20,.55)*pow(smoothstep(.62,1.,fb(q*2.6-w+3.)),3.)*.35;"+
"c+=vec3(.9,.95,1.)*(st(q+pa,90.)+st(q+pa*.5,45.)*1.2+st(q+pa*.25,22.)*1.5);"+
"c*=1.-.55*length((uv-.5)*vec2(1.,1.15));"+
"c+=(h(gl_FragCoord.xy+fract(t)*91.)-.5)*.035;gl_FragColor=vec4(c,1.);}";
function bau(){hero=document.querySelector(".ic-hero");if(!hero)return false;
 cv=document.createElement("canvas");cv.className="nacht-cv";hero.insertBefore(cv,hero.firstChild);
 gl=cv.getContext("webgl",{antialias:false,alpha:false});if(!gl)return true;
 function sh(ty,s){var o=gl.createShader(ty);gl.shaderSource(o,s);gl.compileShader(o);return o}
 pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
 var bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 var l=gl.getAttribLocation(pr,"p");gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 ["r","t","m"].forEach(function(k){u[k]=gl.getUniformLocation(pr,k)});
 cv.addEventListener("webglcontextlost",function(e){e.preventDefault()});return true}
addEventListener("pointermove",function(e){mx=e.clientX/innerWidth;my=1-e.clientY/innerHeight},{passive:true});
function k(v){return v<0?0:v>1?1:v}
function lauf(z){requestAnimationFrame(lauf);if(!hero&&!bau())return;
 var tr=hero.parentElement.getBoundingClientRect(),vh=innerHeight,prog=k((-tr.top+vh*.35)/(vh*.75));prog=prog*prog*(3-2*prog);
 if(tr.bottom<0||tr.top>vh)prog=0;
 hero.style.setProperty("--nacht",prog.toFixed(3));var bl=hero.querySelector(".ic-ball");hero.style.setProperty("--erde",bl?(parseFloat(bl.style.opacity||"1")).toFixed(3):"0");cv.style.opacity=prog.toFixed(3);
 if(!gl||prog<=0.001||z-letzt<33)return;letzt=z;
 var s=Math.min(1.5,devicePixelRatio||1)*.75,W=Math.round(innerWidth*s),H=Math.round(vh*s);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;gl.viewport(0,0,W,H)}
 if(!matchMedia("(pointer: fine)").matches){var q=(z-t0)/1000;mx=.5+Math.sin(q*.3)*.25;my=.55+Math.cos(q*.23)*.2}
 sx+=(mx-sx)*.08;sy+=(my-sy)*.08;
 gl.uniform2f(u.r,W,H);gl.uniform1f(u.t,(z-t0)/1000);gl.uniform2f(u.m,sx,sy);gl.drawArrays(gl.TRIANGLES,0,3)}
requestAnimationFrame(lauf)})();
