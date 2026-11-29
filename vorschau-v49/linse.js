/* v50w: Galerie nach der Erde. Startbildschirm = 21st „Portfolio Gallery" (galerie3d.js), Antippen öffnet diese Ansicht:
   nachgebaut nach 21st „3D Curved Lens Carousel": die Arbeiten laufen auf einer gebogenen Fläche (wie eine Trommel), außen kleiner und dunkler,
   beim schnellen Ziehen leichte Farbsäume wie bei einer Linse. Ziehen, Wischen, Mausrad, Pfeiltasten. Mittlere Arbeit antippen öffnet die Seite.
   Eigenes WebGL, ohne three.js. Ohne WebGL: einfaches Bild mit denselben Knöpfen. */
(function(){
var BASIS=/\/vorschau[^/]*\//.test(location.pathname)?"../beispiele/":"beispiele/";
var ARBEITEN=[
 {id:"elektro-rehder",kicker:"Elektrobetrieb",titel:"Elektro Rehder",text:"Notdienst, Zählerschrank, Wallbox und Photovoltaik auf einer klaren Seite."},
 {id:"praxis-lindhorst",kicker:"Physiotherapie",titel:"Praxis Lindhorst",text:"Terminvergabe, Kassenzulassung und Hausbesuche, ruhig und übersichtlich."},
 {id:"voltiq",kicker:"Online-Shop",titel:"Voltiq Mag",text:"Produktseite für eine Magnet-Powerbank, direkt bestellbar."},
 {id:"yilmaz-realty",kicker:"Beratung",titel:"Yilmaz & Co. Realty",text:"Persönliche Begleitung beim Auswandern nach Nordzypern."},
 {id:"lumora",kicker:"Streaming",titel:"Lumora",text:"Kino für überall, dunkel und filmisch inszeniert."},
 {id:"orbis",kicker:"Luxusuhren",titel:"Orbis",text:"Edles Produktdesign für Uhren aus einer anderen Welt."}
];
ARBEITEN.forEach(function(a){a.bild=BASIS+a.id+"/vorschau.webp";a.url=BASIS+a.id+"/"});
window.__arbeiten=ARBEITEN;

var N=ARBEITEN.length,COLS=3,ROWS=Math.ceil(N/COLS),CW=800,CH=500;
var ov,cv,gl,prog,tex,loc={},pos=0,ziel=0,altPos=0,vel=0,offen=false,aktiv=-1,bilder=[],geladen=0,ohneGL=false,raf=0;
var drag=null,radT=0;
function $(s,r){return(r||document).querySelector(s)}
function mod(a,n){return((a%n)+n)%n}
var PF='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
var LI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>';
var RE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';

var VS="attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}";
var FS=[
"precision highp float;varying vec2 v;uniform sampler2D t;uniform vec2 res;uniform float off,n,cols,rows,W,H,G,R,vel;",
"vec3 slide(float s,float y,out float a){float P=W+G;float i=floor((s+P*.5)/P);float lx=s-i*P;a=0.;",
" vec2 q=abs(vec2(lx,y))-vec2(W,H)*.5+.022;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.022;",
" a=1.-smoothstep(-.0015,.0015,d);float k=mod(i,n);float cx=mod(k,cols),cy=floor(k/cols);",
" vec2 uv=vec2(lx/W+.5,.5-y/H);uv=clamp(uv,.001,.999);uv=(vec2(cx,cy)+uv)/vec2(cols,rows);return texture2D(t,uv).rgb;}",
"void main(){vec2 p=(v-.5)*vec2(res.x/res.y,1.);float x=clamp(p.x/R,-.999,.999);float th=asin(x);float z=1.-cos(th);",
" float arc=R*th;float y=p.y*(1.+z*1.15);float ab=(.0025+abs(vel)*.06)*x;",
" float a1,a2,a3;float s=arc+off*(W+G);",
" vec3 c;c.r=slide(s+ab,y,a1).r;c.g=slide(s,y,a2).g;c.b=slide(s-ab,y,a3).b;float al=max(a2,max(a1,a3));",
" float sh=1.-z*1.35;c*=clamp(sh,0.,1.);float fade=smoothstep(.999,.8,abs(x));",
" gl_FragColor=vec4(c*al*fade,al*fade);}"].join("\n");

function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o}
function glBau(){try{gl=cv.getContext("webgl",{alpha:true,premultipliedAlpha:true,antialias:true})}catch(e){gl=null}
 if(!gl)return false;prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);
 if(!gl.getProgramParameter(prog,gl.LINK_STATUS))return false;gl.useProgram(prog);
 var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
 var al=gl.getAttribLocation(prog,"a");gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
 ["t","res","off","n","cols","rows","W","H","G","R","vel"].forEach(function(k){loc[k]=gl.getUniformLocation(prog,k)});
 tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
 [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(function(w){gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE)});
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([20,24,34,255]));
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);return true}
function atlas(){var c=document.createElement("canvas");c.width=CW*COLS;c.height=CH*ROWS;var x=c.getContext("2d");x.fillStyle="#141822";x.fillRect(0,0,c.width,c.height);
 bilder.forEach(function(im,i){if(im&&im.complete&&im.naturalWidth)x.drawImage(im,(i%COLS)*CW,Math.floor(i/COLS)*CH,CW,CH)});
 if(gl){gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c)}}
function lade(){if(bilder.length)return;ARBEITEN.forEach(function(a,i){var im=new Image();im.decoding="async";im.onload=im.onerror=function(){geladen++;atlas()};im.src=a.bild;bilder[i]=im})}

function masse(){var w=cv.clientWidth,h=cv.clientHeight,asp=w/Math.max(1,h);var Wd=Math.min(.6*1.6,asp*(asp<1?.84:.74)),He=Wd/1.6;
 return{w:w,h:h,asp:asp,W:Wd,H:He,G:Wd*.07,R:Math.max(asp*.5*1.18,Wd*1.1)}}
function zeichne(){raf=offen?requestAnimationFrame(zeichne):0;if(!offen)return;
 if(!drag){pos+=(ziel-pos)*.11;if(Math.abs(ziel-pos)<.0005)pos=ziel}
 vel=vel*.8+(pos-altPos)*.2;altPos=pos;
 var a=mod(Math.round(pos),N);if(a!==aktiv)zeige(a);
 if(ohneGL)return;var m=masse(),d=Math.min(devicePixelRatio||1,2),W=Math.round(m.w*d),H=Math.round(m.h*d);
 if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}gl.viewport(0,0,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
 gl.uniform1i(loc.t,0);gl.uniform2f(loc.res,W,H);gl.uniform1f(loc.off,pos);gl.uniform1f(loc.n,N);gl.uniform1f(loc.cols,COLS);gl.uniform1f(loc.rows,ROWS);
 gl.uniform1f(loc.W,m.W);gl.uniform1f(loc.H,m.H);gl.uniform1f(loc.G,m.G);gl.uniform1f(loc.R,m.R);gl.uniform1f(loc.vel,Math.max(-.3,Math.min(.3,vel)));
 gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}

function zeige(i){aktiv=i;var a=ARBEITEN[i],info=$(".ln-info",ov);info.classList.remove("an");void info.offsetWidth;
 $(".ln-k",ov).textContent=a.kicker+" · Beispiel";$(".ln-t",ov).textContent=a.titel;$(".ln-x",ov).textContent=a.text;
 $(".ln-nr",ov).textContent=(i<9?"0":"")+(i+1)+" / "+(N<10?"0":"")+N;$(".ln-ansehen",ov).href=a.url;$(".ln-ansehen",ov).setAttribute("aria-label",a.titel+" ansehen (neuer Tab)");
 if(ohneGL){var im=$(".ln-ersatz",ov);im.src=a.bild;im.alt=a.titel}info.classList.add("an")}
function geh(d){ziel=Math.round(ziel)+d}

function bau(){if(ov)return;ov=document.createElement("div");ov.className="ln";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-label","Unsere Arbeiten");
 ov.innerHTML='<div class="ln-kopf"><span class="ln-label">ERGUN. · Unsere Arbeiten</span><button type="button" class="ln-zu" aria-label="Schließen"></button></div>'+
  '<div class="ln-buehne"><canvas class="ln-cv" aria-hidden="true"></canvas><img class="ln-ersatz" alt=""></div>'+
  '<div class="ln-fuss"><div class="ln-info" aria-live="polite"><span class="ln-k"></span><span class="ln-t"></span><span class="ln-x"></span></div>'+
  '<div class="ln-steuer"><span class="ln-nr"></span><button type="button" class="ln-pf" data-d="-1" aria-label="Vorherige Arbeit">'+LI+'</button><button type="button" class="ln-pf" data-d="1" aria-label="Nächste Arbeit">'+RE+'</button>'+
  '<a class="ln-ansehen" target="_blank" rel="noopener"><span>Seite ansehen</span>'+PF+'</a></div></div><p class="ln-tipp">Ziehen oder wischen</p>';
 document.body.appendChild(ov);cv=$(".ln-cv",ov);ohneGL=!glBau();if(ohneGL)ov.classList.add("ohne-gl");
 $(".ln-zu",ov).addEventListener("click",zu);
 ov.querySelectorAll(".ln-pf").forEach(function(b){b.addEventListener("click",function(){geh(+b.dataset.d)})});
 var st=$(".ln-buehne",ov);
 st.addEventListener("pointerdown",function(e){if(e.button>0)return;drag={x:e.clientX,y:e.clientY,p:pos,weg:0,id:e.pointerId};try{st.setPointerCapture(e.pointerId)}catch(_){}});
 st.addEventListener("pointermove",function(e){if(!drag)return;var m=masse(),dx=e.clientX-drag.x;drag.weg=Math.max(drag.weg,Math.abs(dx));pos=drag.p-dx/((m.W+m.G)*m.h)});
 function los(e){if(!drag)return;var war=drag;drag=null;if(war.weg<6){klick(e);return}var st0=Math.round(war.p);ziel=Math.round(pos+vel*6);if(ziel===st0&&war.weg>40)ziel=st0+(pos>war.p?1:-1)}/* schon ein kurzer Wisch springt eine Arbeit weiter */
 st.addEventListener("pointerup",los);st.addEventListener("pointercancel",function(){if(drag){drag=null;ziel=Math.round(pos)}});
 st.addEventListener("wheel",function(e){e.preventDefault();var m=masse(),d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;ziel+=d/((m.W+m.G)*m.h*1.2);clearTimeout(radT);radT=setTimeout(function(){ziel=Math.round(ziel)},140)},{passive:false});
 ov.addEventListener("keydown",function(e){if(e.key==="ArrowRight"){geh(1);e.preventDefault()}else if(e.key==="ArrowLeft"){geh(-1);e.preventDefault()}});
}
function klick(e){var r=cv.getBoundingClientRect(),m=masse();if(ohneGL){window.open(ARBEITEN[aktiv].url,"_blank","noopener");return}
 var px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5,x=px*m.asp/m.R;if(Math.abs(x)>=1)return;var th=Math.asin(x),z=1-Math.cos(th),y=py*(1+z*1.15);
 if(Math.abs(y)>m.H/2)return;var P=m.W+m.G,s=m.R*th+pos*P,i=Math.floor((s+P/2)/P);if(Math.abs(s-i*P)>m.W/2)return;
 if(i===Math.round(pos))window.open(ARBEITEN[mod(i,N)].url,"_blank","noopener");else ziel=i}
function esc(e){if(e.key==="Escape")zu()}
var vorher=null;
function auf(i){bau();lade();i=mod(i||0,N);pos=altPos=i-1.6;ziel=i;aktiv=-1;offen=true;vorher=document.activeElement;
 document.documentElement.classList.add("ln-offen");ov.classList.add("an");addEventListener("keydown",esc);if(!raf)raf=requestAnimationFrame(zeichne);
 setTimeout(function(){try{$(".ln-zu",ov).focus({preventScroll:true})}catch(_){}},60)}
function zu(){if(!ov)return;offen=false;ov.classList.remove("an");document.documentElement.classList.remove("ln-offen");removeEventListener("keydown",esc);
 if(vorher&&vorher.focus)try{vorher.focus({preventScroll:true})}catch(_){}}
window.__linse={auf:auf,zu:zu};
})();
