/* v49o: Galerie wie Vorlage „3D Orbit Gallery“ (21st): goldene Teilchen-Kugel (1500 Punkte, Radius 9), die Projekte als Bilder im Ring
   außen herum, nach außen gerichtet, Kamera wie in der Vorlage (-10, 1.5, 10), langsame Drehung – hier zusätzlich mit dem Scrollen.
   Eigenes WebGL statt three.js. Antippen öffnet ein Projekt: es wächst auf Vollbild, kurze Ladeanimation, dann kann man darin scrollen.
   Noch 10 Platzhalter – Emres 21st-Vorlagen kommen später (PROJEKTE: titel, url, bild). */
(function(){
var PROJEKTE=[];for(var i=1;i<=10;i++)PROJEKTE.push({titel:"Projekt "+(i<10?"0":"")+i,url:"",bild:""});
var R=9,N_TEIL=1500,BILD=1.6;
function m4(){return new Float32Array(16)}
function persp(f,a,n,fa){var t=1/Math.tan(f/2),m=m4();m[0]=t/a;m[5]=t;m[10]=(fa+n)/(n-fa);m[11]=-1;m[14]=2*fa*n/(n-fa);return m}
function mul(a,b){var o=m4();for(var c=0;c<4;c++)for(var r=0;r<4;r++){var s=0;for(var k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s}return o}
function look(e,c,u){var z=[e[0]-c[0],e[1]-c[1],e[2]-c[2]],l=Math.hypot(z[0],z[1],z[2]);z=[z[0]/l,z[1]/l,z[2]/l];var x=[u[1]*z[2]-u[2]*z[1],u[2]*z[0]-u[0]*z[2],u[0]*z[1]-u[1]*z[0]];l=Math.hypot(x[0],x[1],x[2]);x=[x[0]/l,x[1]/l,x[2]/l];var y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]];
 var m=m4();m[0]=x[0];m[4]=x[1];m[8]=x[2];m[1]=y[0];m[5]=y[1];m[9]=y[2];m[2]=z[0];m[6]=z[1];m[10]=z[2];m[12]=-(x[0]*e[0]+x[1]*e[1]+x[2]*e[2]);m[13]=-(y[0]*e[0]+y[1]*e[1]+y[2]*e[2]);m[14]=-(z[0]*e[0]+z[1]*e[1]+z[2]*e[2]);m[15]=1;return m}
function rotY(a){var m=m4(),c=Math.cos(a),s=Math.sin(a);m[0]=c;m[2]=-s;m[5]=1;m[8]=s;m[10]=c;m[15]=1;return m}
function xf(m,p){var x=p[0],y=p[1],z=p[2],w=m[3]*x+m[7]*y+m[11]*z+m[15];return[(m[0]*x+m[4]*y+m[8]*z+m[12])/w,(m[1]*x+m[5]*y+m[9]*z+m[13])/w,(m[2]*x+m[6]*y+m[10]*z+m[14])/w,w]}
function hsl(h,s,l){var a=s*Math.min(l,1-l),f=function(n){var k=(n+h*12)%12;return l-a*Math.max(-1,Math.min(k-3,9-k,1))};return[f(0),f(8),f(4)]}
function platzBild(i){var c=document.createElement("canvas");c.width=c.height=512;var g=c.getContext("2d"),h=(0.58+i*0.037)%1,a=hsl(h,.45,.22),b=hsl((h+.08)%1,.55,.42);
 var gr=g.createLinearGradient(0,0,512,512);gr.addColorStop(0,"rgb("+a.map(function(v){return v*255|0})+")");gr.addColorStop(1,"rgb("+b.map(function(v){return v*255|0})+")");g.fillStyle=gr;g.fillRect(0,0,512,512);
 g.strokeStyle="rgba(255,255,255,.35)";g.lineWidth=4;g.strokeRect(14,14,484,484);g.fillStyle="#fff";g.font="800 150px HjSans, Inter, Arial, sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText((i<9?"0":"")+(i+1),256,236);
 g.font="600 26px HjSans, Inter, Arial, sans-serif";g.globalAlpha=.75;g.fillText("VORLAGE FOLGT",256,350);return c}
var sec,cv,gl,pT,pB,bufT,bufB,texs=[],vb,winkel=0,altW=0,altH=0,dpr=1,VP=null,quads=[],start=performance.now();
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.warn(gl.getShaderInfoLog(o));return o}
function prog(v,f){var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);return p}
function bau(){sec=document.querySelector("section.gal");if(!sec)return false;var b=sec.querySelector(".gal-buehne");
 b.querySelectorAll(".gal-reihe,.gal-hinweis").forEach(function(e){e.remove()});
 cv=document.createElement("canvas");cv.className="gal-cv";b.appendChild(cv);
 var hin=document.createElement("p");hin.className="gal-hinweis";hin.textContent="Projekt antippen zum Öffnen";b.appendChild(hin);
 gl=cv.getContext("webgl",{antialias:true,alpha:true,premultipliedAlpha:false});if(!gl)return true;
 /* Teilchen auf der Kugel (Fibonacci wie in der Vorlage), warm golden */
 var d=[];for(var i=0;i<N_TEIL;i++){var ph=Math.acos(-1+2*i/N_TEIL),th=Math.sqrt(N_TEIL*Math.PI)*ph,rv=R+(Math.random()-.5)*4,c=hsl(Math.random()*.1+.05,.8,.6+Math.random()*.3);
  d.push(rv*Math.cos(th)*Math.sin(ph),rv*Math.cos(ph),rv*Math.sin(th)*Math.sin(ph),.005+Math.random()*.005,c[0],c[1],c[2])}
 bufT=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bufT);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);
 pT=prog("attribute vec3 p;attribute float s;attribute vec3 c;uniform mat4 M;uniform float k;varying vec3 vc;void main(){gl_Position=M*vec4(p,1.);gl_PointSize=max(1.6,s*k/gl_Position.w);vc=c;}",
  "precision mediump float;varying vec3 vc;void main(){vec2 q=gl_PointCoord-.5;float r=length(q);if(r>.5)discard;gl_FragColor=vec4(vc,smoothstep(.5,.25,r));}");
 /* Bilder im Ring, nach außen gerichtet */
 var n=PROJEKTE.length,v=[];quads=[];
 for(var j=0;j<n;j++){var a=j/n*Math.PI*2,x=R*Math.cos(a),z=R*Math.sin(a),ox=Math.cos(a),oz=Math.sin(a),tx=-oz,tz=ox,h=BILD/2;
  var P=[[x-tx*h,-h,z-tz*h],[x+tx*h,-h,z+tz*h],[x+tx*h,h,z+tz*h],[x-tx*h,h,z-tz*h]];quads.push({P:P,n:[ox,0,oz],c:[x,0,z]});
  [[0,1,1],[1,0,1],[2,0,0],[0,1,1],[2,0,0],[3,1,0]].forEach(function(e){var q=P[e[0]];v.push(q[0],q[1],q[2],e[1],e[2])})}
 bufB=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bufB);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);
 pB=prog("attribute vec3 p;attribute vec2 u;uniform mat4 M;varying vec2 vu;void main(){gl_Position=M*vec4(p,1.);vu=u;}",
  "precision mediump float;uniform sampler2D t;uniform float hv;varying vec2 vu;void main(){vec4 c=texture2D(t,vu);gl_FragColor=vec4(c.rgb*(1.+hv*.25),1.);}");
 PROJEKTE.forEach(function(pr,i){var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,platzBild(i));
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);texs.push(t);
  if(pr.bild){var im=new Image();im.onload=function(){gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im)};im.src=pr.bild}});
 gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 cv.addEventListener("pointermove",function(e){hover=treffer(e.clientX,e.clientY);cv.style.cursor=hover>=0?"pointer":""});
 cv.addEventListener("pointerleave",function(){hover=-1});
 cv.addEventListener("click",function(e){var i=treffer(e.clientX,e.clientY);if(i>=0)oeffne(i,e.clientX,e.clientY)});
 return true}
var hover=-1,sichtQ=[];
function treffer(x,y){var r=cv.getBoundingClientRect(),px=x-r.left,py=y-r.top,best=-1,bz=1e9;
 sichtQ.forEach(function(q,i){if(!q)return;var c=q.s,inn=true;for(var k=0;k<4;k++){var a=c[k],b=c[(k+1)%4];if(((b[0]-a[0])*(py-a[1])-(b[1]-a[1])*(px-a[0]))*q.dir<0){inn=false;break}}if(inn&&q.z<bz){bz=q.z;best=i}});return best}
function zeichne(now){requestAnimationFrame(zeichne);if(!gl&&!bau())return;if(!gl)return;
 var r=sec.getBoundingClientRect(),vh=innerHeight;if(r.bottom<0||r.top>vh)return;
 if(cv.clientWidth!==altW||cv.clientHeight!==altH){altW=cv.clientWidth;altH=cv.clientHeight;dpr=Math.min(devicePixelRatio||1,2);cv.width=altW*dpr;cv.height=altH*dpr;gl.viewport(0,0,cv.width,cv.height)}
 var p=Math.min(1,Math.max(0,-r.top/Math.max(1,r.height-vh)));if(r.top<vh*.6)window.__sternPunkt={x:innerWidth*.5,y:vh*.58};
 winkel=(now-start)*0.0005*0.06+p*Math.PI*1.6;
 var asp=altW/Math.max(1,altH),schmal=asp<.8,cam=schmal?[-15,1.8,15]:[-10,1.5,10];
 var Pm=persp(50*Math.PI/180,asp,.1,100),V=look(cam,[0,0,0],[0,1,0]),Mo=rotY(winkel),M=mul(Pm,mul(V,Mo));
 gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 var k=altH*dpr/(2*Math.tan(25*Math.PI/180))*2.2;
 gl.useProgram(pT);gl.bindBuffer(gl.ARRAY_BUFFER,bufT);var lp=gl.getAttribLocation(pT,"p"),ls=gl.getAttribLocation(pT,"s"),lc=gl.getAttribLocation(pT,"c");
 gl.enableVertexAttribArray(lp);gl.enableVertexAttribArray(ls);gl.enableVertexAttribArray(lc);gl.vertexAttribPointer(lp,3,gl.FLOAT,false,28,0);gl.vertexAttribPointer(ls,1,gl.FLOAT,false,28,12);gl.vertexAttribPointer(lc,3,gl.FLOAT,false,28,16);
 gl.uniformMatrix4fv(gl.getUniformLocation(pT,"M"),false,M);gl.uniform1f(gl.getUniformLocation(pT,"k"),k);gl.depthMask(false);gl.drawArrays(gl.POINTS,0,N_TEIL);gl.depthMask(true);
 gl.disableVertexAttribArray(ls);gl.disableVertexAttribArray(lc);
 gl.useProgram(pB);gl.bindBuffer(gl.ARRAY_BUFFER,bufB);var bp=gl.getAttribLocation(pB,"p"),bu=gl.getAttribLocation(pB,"u");gl.enableVertexAttribArray(bp);gl.enableVertexAttribArray(bu);
 gl.vertexAttribPointer(bp,3,gl.FLOAT,false,20,0);gl.vertexAttribPointer(bu,2,gl.FLOAT,false,20,12);gl.uniformMatrix4fv(gl.getUniformLocation(pB,"M"),false,M);
 var uh=gl.getUniformLocation(pB,"hv");gl.activeTexture(gl.TEXTURE0);gl.uniform1i(gl.getUniformLocation(pB,"t"),0);
 for(var i=0;i<quads.length;i++){gl.bindTexture(gl.TEXTURE_2D,texs[i]);gl.uniform1f(uh,i===hover?1:0);gl.drawArrays(gl.TRIANGLES,i*6,6)}
 gl.disableVertexAttribArray(bu);
 /* Bildschirm-Ecken für das Antippen (nur vorne liegende Bilder) */
 var MV=mul(V,Mo);sichtQ=quads.map(function(q){var c=xf(MV,q.c),nn=[Mo[0]*q.n[0]+Mo[8]*q.n[2],0,Mo[2]*q.n[0]+Mo[10]*q.n[2]],cw=[q.c[0]*Mo[0]+q.c[2]*Mo[8],0,q.c[0]*Mo[2]+q.c[2]*Mo[10]],
  zu=[cam[0]-cw[0],cam[1],cam[2]-cw[2]],dot=nn[0]*zu[0]+nn[2]*zu[2];if(dot<=0)return null;
  var s=q.P.map(function(pp){var t=xf(M,pp);return[(t[0]*.5+.5)*altW,(1-(t[1]*.5+.5))*altH]});
  var ar=0;for(var k2=0;k2<4;k2++){var a=s[k2],b=s[(k2+1)%4];ar+=a[0]*b[1]-b[0]*a[1]}return{s:s,z:-c[2],dir:ar>0?1:-1}})}
/* Öffnen: wächst vom angetippten Bild auf Vollbild, Ladeanimation, dann scrollbar */
var ov=null;
function oeffne(i,x,y){var pr=PROJEKTE[i];if(ov)ov.remove();ov=document.createElement("div");ov.className="gal-ov";
 var q=sichtQ[i],xs=q.s.map(function(p){return p[0]}),ys=q.s.map(function(p){return p[1]}),r=cv.getBoundingClientRect(),
  l=r.left+Math.min.apply(0,xs),t=r.top+Math.min.apply(0,ys),w=Math.max.apply(0,xs)-Math.min.apply(0,xs),h=Math.max.apply(0,ys)-Math.min.apply(0,ys);
 ov.style.clipPath="inset("+t+"px "+(innerWidth-l-w)+"px "+(innerHeight-t-h)+"px "+l+"px round 10px)";
 ov.innerHTML='<div class="gal-ov-leiste"><span>'+pr.titel+'</span>'+(pr.url?'<a href="'+pr.url+'" target="_blank" rel="noopener">Neuer Tab</a>':'')+'<button type="button" aria-label="Schließen">Schließen ✕</button></div>'+
  '<div class="gal-ov-laden"><i class="gal-ov-punkt"></i><span class="gal-ov-balken"><b></b></span></div><div class="gal-ov-inhalt"></div>';
 document.body.appendChild(ov);document.documentElement.classList.add("gal-offen");
 requestAnimationFrame(function(){requestAnimationFrame(function(){ov.style.clipPath="inset(0 0 0 0 round 0px)"})});
 var inh=ov.querySelector(".gal-ov-inhalt");
 setTimeout(function(){if(pr.url){var f=document.createElement("iframe");f.src=pr.url;f.title=pr.titel;f.onload=function(){ov.classList.add("geladen")};inh.appendChild(f);setTimeout(function(){ov.classList.add("geladen")},4000)}
  else{inh.innerHTML='<div class="gal-ov-platz"><p class="gal-ov-nr">'+pr.titel+'</p><h3>Hier kommt die Vorlage hin.</h3><p>Sobald die 21st-Vorlage da ist, sieht man hier die echte Seite und kann darin scrollen.</p>'+'<div class="gal-ov-block"></div>'.repeat(6)+'</div>';setTimeout(function(){ov.classList.add("geladen")},900)}},650);
 function zu(){if(!ov)return;var o=ov;ov=null;o.classList.add("zu");document.documentElement.classList.remove("gal-offen");setTimeout(function(){o.remove()},450);removeEventListener("keydown",esc)}
 function esc(e){if(e.key==="Escape")zu()}
 ov.querySelector("button").addEventListener("click",zu);addEventListener("keydown",esc)}
requestAnimationFrame(zeichne);
})();
