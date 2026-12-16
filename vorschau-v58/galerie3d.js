/* v49t: Galerie in zwei Stufen. Abschnitt: Korridor nach Vorlage „Endless“ (21st) – Projekte fliegen links/rechts schräg auf einen zu.
   Antippen öffnet die 3D-Welt nach Vorlage „3D Orbit Gallery“: dort begrenzt umschauen (ziehen: drehen/neigen, Rad/zwei Finger: etwas zoomen), Projekt antippen öffnet es.
   (ursprünglich v49o) Galerie wie Vorlage „3D Orbit Gallery“ (21st): goldene Teilchen-Kugel (1500 Punkte, Radius 9), die Projekte als Bilder im Ring
   außen herum, nach außen gerichtet, Kamera wie in der Vorlage (-10, 1.5, 10), langsame Drehung – hier zusätzlich mit dem Scrollen.
   Eigenes WebGL statt three.js. Antippen öffnet ein Projekt: es wächst auf Vollbild, kurze Ladeanimation, dann kann man darin scrollen.
   Noch 10 Platzhalter – Emres 21st-Vorlagen kommen später (PROJEKTE: titel, url, bild). */
(function(){
var PROJEKTE=(window.__arbeiten||[]).map(function(a){return{titel:a.titel,url:a.url,bild:a.bild}});/* v50w: die 6 Beispielseiten statt Platzhalter */
var R=9,N_TEIL=1500,BILD=1.6,BB=2.9,BH=1.8125;/* v51: große Karten wie im Karussell *//* v50x: Bilder im Format der Vorschauen (16:10) */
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
var welt=null,offen=false,yaw=0,yawZ=0,yawV=0,pitch=0,pitchZ=0,dist=1,vorn=-1,radT=0,ziehen=null,bewegt=0,NQ=0;
function bau(){if(gl)return true;welt=document.createElement("div");welt.className="welt";welt.setAttribute("role","dialog");welt.setAttribute("aria-label","Designs zur Auswahl in 3D");
 welt.innerHTML='<p class="welt-kopf">Designs zur Auswahl</p><p class="welt-name" aria-live="polite"></p><p class="welt-hinweis">Ziehen zum Drehen · Design antippen</p><button type="button" class="welt-zu">Zurück ✕</button>';
 cv=document.createElement("canvas");cv.className="welt-cv";welt.insertBefore(cv,welt.firstChild);document.body.appendChild(welt);
 welt.querySelector(".welt-zu").addEventListener("click",schliesseWelt);
 gl=cv.getContext("webgl",{antialias:true,alpha:true,premultipliedAlpha:false});if(!gl)return true;
 /* Teilchen auf der Kugel (Fibonacci wie in der Vorlage), warm golden */
 var d=[];for(var i=0;i<N_TEIL;i++){var ph=Math.acos(-1+2*i/N_TEIL),th=Math.sqrt(N_TEIL*Math.PI)*ph,rv=R+(Math.random()-.5)*4,c=hsl(Math.random()*.1+.05,.8,.6+Math.random()*.3);
  d.push(rv*Math.cos(th)*Math.sin(ph),rv*Math.cos(ph),rv*Math.sin(th)*Math.sin(ph),.005+Math.random()*.005,c[0],c[1],c[2])}
 bufT=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bufT);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);
 pT=prog("attribute vec3 p;attribute float s;attribute vec3 c;uniform mat4 M;uniform float k;varying vec3 vc;void main(){gl_Position=M*vec4(p,1.);gl_PointSize=max(2.2*1.0,s*k/gl_Position.w);vc=c;}",
  "precision mediump float;varying vec3 vc;void main(){vec2 q=gl_PointCoord-.5;float r=length(q);if(r>.5)discard;gl_FragColor=vec4(vc,smoothstep(.5,.25,r));}");
 /* Bilder im Ring, nach außen gerichtet */
 var n=PROJEKTE.length,v=[];quads=[];NQ=n>=12?n:n*Math.ceil(12/n);/* v51: jedes Design einmal, nur bei wenigen wird wiederholt *//* wie die Vorlage: Ring voll, Arbeiten wiederholen sich */
 for(var j=0;j<NQ;j++){var a=j/NQ*Math.PI*2,x=R*Math.cos(a),z=R*Math.sin(a),ox=Math.cos(a),oz=Math.sin(a),tx=-oz,tz=ox,h=BB/2,hv=BH/2;
  var P=[[x-tx*h,-hv,z-tz*h],[x+tx*h,-hv,z+tz*h],[x+tx*h,hv,z+tz*h],[x-tx*h,hv,z-tz*h]];quads.push({P:P,n:[ox,0,oz],c:[x,0,z],a:a,ph:j*1.7});
  [[0,1,1],[1,0,1],[2,0,0],[0,1,1],[2,0,0],[3,1,0]].forEach(function(e){var q=P[e[0]];v.push(q[0],q[1],q[2],e[1],e[2])})}
 bufB=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bufB);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);
 pB=prog("attribute vec3 p;attribute vec2 u;uniform mat4 M;uniform float dy;varying vec2 vu;void main(){gl_Position=M*vec4(p+vec3(0.,dy,0.),1.);vu=u;}",
  "precision mediump float;uniform sampler2D t;uniform float hv;varying vec2 vu;void main(){if(gl_FrontFacing)discard;vec4 c=texture2D(t,vu);gl_FragColor=vec4(c.rgb*(1.+hv*.12),1.);}");
 PROJEKTE.forEach(function(pr,i){var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,platzBild(i));
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);texs.push(t);
  if(pr.bild){var im=new Image();im.onload=function(){var c=document.createElement("canvas");c.width=960;c.height=600;var W0=im.naturalWidth,H0=im.naturalHeight,sw=Math.min(W0,H0/.625),sh=sw*.625;c.getContext("2d").drawImage(im,(W0-sw)/2,0,sw,sh,0,0,960,600);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c)};im.src=pr.bild}/* v50y: oben bündig auf 16:10 zugeschnitten */});
 gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 cv.addEventListener("pointerdown",function(e){ziehen={x:e.clientX,y:e.clientY,yaw:yaw,pitch:pitch,lx:e.clientX,lt:performance.now()};yawV=0;bewegt=0;cv.setPointerCapture(e.pointerId)});
 cv.addEventListener("pointermove",function(e){if(ziehen){var dx=e.clientX-ziehen.x,dy=e.clientY-ziehen.y;bewegt=Math.max(bewegt,Math.hypot(dx,dy));
   yaw=yawZ=ziehen.yaw+dx*.005;pitch=pitchZ=Math.max(-.14,Math.min(.24,ziehen.pitch+dy*.002));var tn=performance.now();yawV=yawV*.6+((e.clientX-ziehen.lx)*.005/Math.max(8,tn-ziehen.lt))*16*.4;ziehen.lx=e.clientX;ziehen.lt=tn}
  hover=treffer(e.clientX,e.clientY);cv.style.cursor=ziehen&&bewegt>6?"grabbing":hover>=0?"pointer":"grab"});
 cv.addEventListener("pointerup",function(e){var war=ziehen;ziehen=null;if(war&&bewegt>=7){einrasten(yawZ+yawV*16);return}if(war&&bewegt<7){yawV=0;var i=treffer(e.clientX,e.clientY);if(i>=0&&i!==vorn){dreheZu(i);return}if(i>=0){var pi=i%PROJEKTE.length;dreheZu(i);if(window.__linse)setTimeout(function(){window.__linse.auf(pi)},200);else oeffne(pi,e.clientX,e.clientY)}}});/* v50x: Arbeit antippen dreht sie nach vorn und öffnet das Linsen-Karussell */
 cv.addEventListener("pointercancel",function(){ziehen=null});
 cv.addEventListener("pointerleave",function(){hover=-1});
 cv.addEventListener("wheel",function(e){e.preventDefault();var d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;yawZ+=d*.0016;yawV=0;clearTimeout(radT);radT=setTimeout(function(){einrasten(yawZ)},140)},{passive:false});/* Rad dreht wie im Karussell */
 return true}
var hover=-1,sichtQ=[];
function treffer(x,y){var r=cv.getBoundingClientRect(),px=x-r.left,py=y-r.top,best=-1,bz=1e9;
 sichtQ.forEach(function(q,i){if(!q)return;var c=q.s,inn=true;for(var k=0;k<4;k++){var a=c[k],b=c[(k+1)%4];if(((b[0]-a[0])*(py-a[1])-(b[1]-a[1])*(px-a[0]))*q.dir<0){inn=false;break}}if(inn&&q.z<bz){bz=q.z;best=i}});return best}
function zeichne(now){requestAnimationFrame(zeichne);if(!offen||!gl)return;
 if(cv.clientWidth!==altW||cv.clientHeight!==altH){altW=cv.clientWidth;altH=cv.clientHeight;dpr=Math.min(devicePixelRatio||1,2);cv.width=altW*dpr;cv.height=altH*dpr;gl.viewport(0,0,cv.width,cv.height)}
 var dtF=Math.min(4,Math.max(.25,(now-(zeichne.t||now))/16.7));zeichne.t=now;var ke=1-Math.pow(.92,dtF);
 if(!ziehen){if(Math.abs(yawV)>.00005){yawZ+=yawV*dtF;yawV*=Math.pow(.94,dtF)}yaw+=(yawZ-yaw)*ke;pitch+=(pitchZ-pitch)*ke}/* gleich schnell bei jeder Bildrate */
 winkel=yaw;/* v51: keine Eigendrehung, rastet wie ein Karussell ein */var zt=(now-start)/1000;
 var asp=altW/Math.max(1,altH),tf=2*Math.tan(25*Math.PI/180),abst=BB/((asp<1?.8:.52)*tf*asp),dd=(R+abst)*dist,cam=[-dd*Math.cos(pitch)*.7071,dd*Math.sin(pitch),dd*Math.cos(pitch)*.7071];/* Augenhöhe, vordere Karte füllt etwa 60 % der Breite */
 var st=Math.PI*2/Math.max(1,NQ),vn=((Math.round((yaw+Math.PI*.75)/st)%NQ)+NQ)%NQ;if(vn!==vorn){vorn=vn;var wn=welt.querySelector(".welt-name");if(wn&&PROJEKTE.length)wn.textContent=PROJEKTE[vn%PROJEKTE.length].titel}
 var Pm=persp(50*Math.PI/180,asp,.1,100),V=look(cam,[0,0,0],[0,1,0]),Mo=rotY(winkel),M=mul(Pm,mul(V,Mo));
 gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 var k=altH*dpr/(2*Math.tan(25*Math.PI/180))*6;
 gl.useProgram(pT);gl.bindBuffer(gl.ARRAY_BUFFER,bufT);var lp=gl.getAttribLocation(pT,"p"),ls=gl.getAttribLocation(pT,"s"),lc=gl.getAttribLocation(pT,"c");
 gl.enableVertexAttribArray(lp);gl.enableVertexAttribArray(ls);gl.enableVertexAttribArray(lc);gl.vertexAttribPointer(lp,3,gl.FLOAT,false,28,0);gl.vertexAttribPointer(ls,1,gl.FLOAT,false,28,12);gl.vertexAttribPointer(lc,3,gl.FLOAT,false,28,16);
 gl.uniformMatrix4fv(gl.getUniformLocation(pT,"M"),false,M);gl.uniform1f(gl.getUniformLocation(pT,"k"),k);gl.depthMask(false);gl.drawArrays(gl.POINTS,0,N_TEIL);gl.depthMask(true);
 gl.disableVertexAttribArray(ls);gl.disableVertexAttribArray(lc);
 gl.useProgram(pB);gl.bindBuffer(gl.ARRAY_BUFFER,bufB);var bp=gl.getAttribLocation(pB,"p"),bu=gl.getAttribLocation(pB,"u");gl.enableVertexAttribArray(bp);gl.enableVertexAttribArray(bu);
 gl.vertexAttribPointer(bp,3,gl.FLOAT,false,20,0);gl.vertexAttribPointer(bu,2,gl.FLOAT,false,20,12);gl.uniformMatrix4fv(gl.getUniformLocation(pB,"M"),false,M);
 var uh=gl.getUniformLocation(pB,"hv"),udy=gl.getUniformLocation(pB,"dy");gl.activeTexture(gl.TEXTURE0);gl.uniform1i(gl.getUniformLocation(pB,"t"),0);
 for(var i=0;i<quads.length;i++){gl.bindTexture(gl.TEXTURE_2D,texs[i%texs.length]);gl.uniform1f(uh,i===hover?1:0);gl.uniform1f(udy,Math.sin(zt*.7+quads[i].ph)*.16);gl.drawArrays(gl.TRIANGLES,i*6,6)}/* schwebt sanft auf und ab */
 gl.disableVertexAttribArray(bu);
 /* Bildschirm-Ecken für das Antippen (nur vorne liegende Bilder) */
 var MV=mul(V,Mo);sichtQ=quads.map(function(q){var c=xf(MV,q.c),nn=[Mo[0]*q.n[0]+Mo[8]*q.n[2],0,Mo[2]*q.n[0]+Mo[10]*q.n[2]],cw=[q.c[0]*Mo[0]+q.c[2]*Mo[8],0,q.c[0]*Mo[2]+q.c[2]*Mo[10]],
  zu=[cam[0]-cw[0],cam[1],cam[2]-cw[2]],dot=nn[0]*zu[0]+nn[2]*zu[2];if(dot<=0)return null;
  var bob=Math.sin(zt*.7+q.ph)*.16,s=q.P.map(function(pp){var t=xf(M,[pp[0],pp[1]+bob,pp[2]]);return[(t[0]*.5+.5)*altW,(1-(t[1]*.5+.5))*altH]});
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
 function zu(){if(!ov)return;var o=ov;ov=null;o.classList.add("zu");if(!offen)document.documentElement.classList.remove("gal-offen");setTimeout(function(){o.remove()},450);removeEventListener("keydown",esc)}
 function esc(e){if(e.key==="Escape")zu()}
 ov.querySelector("button").addEventListener("click",zu);addEventListener("keydown",esc)}
requestAnimationFrame(zeichne);
function oeffneWelt(i){if(!bau())return;if(!gl){if(window.__linse)window.__linse.auf(i||0);return}offen=true;if(typeof i==="number"){dreheZu(i);yaw=yawZ-.9}welt.classList.add("an");document.documentElement.classList.add("gal-offen");addEventListener("keydown",escW)}
function schliesseWelt(){offen=false;welt.classList.remove("an");document.documentElement.classList.remove("gal-offen");removeEventListener("keydown",escW)}
function escW(e){if(document.documentElement.classList.contains("ln-offen")||ov)return;if(e.key==="Escape")schliesseWelt();else if(e.key==="ArrowRight")schritt(-1);else if(e.key==="ArrowLeft")schritt(1);else if(e.key==="Enter"&&vorn>=0&&window.__linse)window.__linse.auf(vorn%PROJEKTE.length)}
/* Kamera steht bei 135°: Bild j kommt nach vorn, wenn winkel = a − 135° */
function dreheZu(j){if(!quads[j])return;var w=quads[j].a-Math.PI*.75,d=w-yawZ;d=Math.atan2(Math.sin(d),Math.cos(d));yawZ+=d;yawV=0;pitchZ=0}
function einrasten(y){var st=Math.PI*2/Math.max(1,NQ),o=-Math.PI*.75;yawZ=o+Math.round((y-o)/st)*st;yawV=0}
function schritt(k){var st=Math.PI*2/Math.max(1,NQ);einrasten(yawZ+k*st)}
/* v49w: Startbildschirm nach Vorlage „Portfolio Gallery“ (21st): Titel, Knopf mit Pfeil, Karten schräg hintereinander (rotateY −45°, in der Mitte am höchsten),
   Hover hebt eine Karte an. Antippen (Karte oder Knopf) öffnet dahinter die 3D-Galaxie. Auf dem Handy läuft die Reihe als Laufband. */
var pg=null;
function portfolio(){var sec=document.querySelector("section.gal");if(!sec)return false;var b=sec.querySelector(".gal-buehne");if(!b)return false;
 b.querySelectorAll(".gal-reihe,.gal-hinweis,.gal-kopf,.kor").forEach(function(e){e.remove()});
 pg=document.createElement("div");pg.className="pg";
 pg.innerHTML='<div class="pg-box"><div class="pg-kopf"><h2 class="pg-titel">Designs zur Auswahl</h2><button type="button" class="pg-knopf"><span>Alle Designs ansehen</span><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></button></div><div class="pg-fan"><div class="pg-reihe"></div></div><div class="pg-band"><div class="pg-lauf"></div></div></div>';
 b.appendChild(pg);
 var FAN=PROJEKTE.slice(0,10),reihe=pg.querySelector(".pg-reihe"),lauf=pg.querySelector(".pg-lauf"),n=FAN.length,/* v50y: Fächer zeigt 10 wie die Vorlage, im Museum alle */mid=Math.floor(n/2),karten=[];
 function karte(i){var d=document.createElement("button");d.type="button";d.className="pg-karte";d.setAttribute("aria-label",PROJEKTE[i].titel+" ansehen");
  var inn=document.createElement("div");inn.className="pg-bild";var c;if(PROJEKTE[i].bild){c=document.createElement("img");c.src=PROJEKTE[i].bild;c.alt="";c.loading="lazy"}else c=platzBild(i);inn.appendChild(c);d.appendChild(inn);
  d.addEventListener("click",function(){oeffneWelt(i)});return d}/* v50x: öffnet das 3D-Museum, die angetippte Arbeit schwebt nach vorn */
 FAN.forEach(function(pr,i){var d=karte(i),st=120-Math.abs(i-mid)*20;d.style.zIndex=String(n-i);d.__st=st;d.style.transitionDelay=(i*.05)+"s";reihe.appendChild(d);karten.push(d);
  d.addEventListener("mouseenter",function(){karten.forEach(function(k){k.dataset.h=k===d?"an":"aus"})});
  d.addEventListener("mouseleave",function(){karten.forEach(function(k){delete k.dataset.h})})});
 for(var r=0;r<4;r++){var g=document.createElement("div");g.className="pg-gruppe";FAN.forEach(function(pr,i){g.appendChild(karte(i))});lauf.appendChild(g)}
 pg.querySelector(".pg-knopf").addEventListener("click",function(){oeffneWelt(0)});
 function setz(){karten.forEach(function(k){var y=k.dataset.h==="an"?-120:k.dataset.h==="aus"?0:-k.__st;k.style.setProperty("--y",(pg.classList.contains("da")?y:200)+"px")})}
 pg.__setz=setz;setz();
 new MutationObserver(setz).observe(reihe,{attributes:true,subtree:true,attributeFilter:["data-h"]});
 var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){pg.classList.add("da");setz();setTimeout(function(){karten.forEach(function(k){k.style.transitionDelay="0s"})},1200);io.disconnect()}},{threshold:.25});io.observe(pg);
 return true}
(function warte(){if(!portfolio())requestAnimationFrame(warte)})();
})();
