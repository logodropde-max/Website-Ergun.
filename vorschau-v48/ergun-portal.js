/* Nach den Wolken: „ERGUN.“ steigt Buchstabe für Buchstabe von unten auf (Vorlage „Bottom Up Letters“), die Buchstaben sind Fenster ins All.
   Dann scrollt man durch den Punkt hindurch (Vorlage „Glyph Portal“); der Punkt ist ein echter Kreis. */
(function(){
var NS="http://www.w3.org/2000/svg",WORT="ERGUN";
function k(v){return v<0?0:v>1?1:v}
function sm(a,b,v){var t=k((v-a)/(b-a));return t*t*(3-2*t)}
function el(n,a){var e=document.createElementNS(NS,n);for(var x in a)e.setAttribute(x,a[x]);return e}
var svg,gZoom,loch,buch=[],punkt,linie,F=null,cap=0,altW=0,altH=0,bereit=false;
function bau(){var wirt=document.querySelector(".ergun-schluss");if(!wirt)return false;
 svg=el("svg",{"class":"ep-papier","aria-hidden":"true"});
 var defs=el("defs",{}),cl=el("clipPath",{id:"ep-linie",clipPathUnits:"userSpaceOnUse"});linie=el("rect",{x:-1e5,y:-1e5,width:2e5,height:1e5});cl.appendChild(linie);
 var m=el("mask",{id:"ep-m",maskUnits:"userSpaceOnUse",x:-1e5,y:-1e5,width:2e5,height:2e5});
 m.appendChild(el("rect",{x:-1e5,y:-1e5,width:2e5,height:2e5,fill:"#fff"}));
 gZoom=el("g",{});var gl=el("g",{"clip-path":"url(#ep-linie)"});
 for(var i=0;i<WORT.length;i++){var t=el("text",{fill:"#000"});t.textContent=WORT[i];gl.appendChild(t);buch.push(t)}
 punkt=el("circle",{fill:"#000"});gl.appendChild(punkt);gZoom.appendChild(gl);m.appendChild(gZoom);
 loch=el("circle",{fill:"#000",r:0});m.appendChild(loch);
 defs.appendChild(cl);defs.appendChild(m);svg.appendChild(defs);
 svg.appendChild(el("rect",{x:0,y:0,width:"100%",height:"100%",fill:"#fff",mask:"url(#ep-m)"}));
 wirt.insertBefore(svg,wirt.firstChild);return true}
function messen(W,H){var family='HjSans,"Inter Tight",Inter,"Helvetica Neue",Arial,sans-serif',weight="800";
 var c=document.createElement("canvas").getContext("2d");c.font=weight+" 100px "+family;
 var m=c.measureText(WORT+"."),bw=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,asc=m.actualBoundingBoxAscent;
 var ls=-4,breit=bw+ls*WORT.length,sc=Math.min(W*.84/breit,H*.28/asc),fs=100*sc,x0=W/2-breit*sc/2,base=H*.47+asc*sc/2;
 cap=asc*sc;
 for(var i=0;i<WORT.length;i++){var vor=c.measureText(WORT.slice(0,i)).width+ls*i;var t=buch[i];
  t.setAttribute("x",x0+vor*sc);t.setAttribute("y",base);t.setAttribute("font-family",family);t.setAttribute("font-weight",weight);t.setAttribute("font-size",fs)}
 var pv=c.measureText(WORT).width+ls*WORT.length,pm=c.measureText(".");
 var pr=(pm.actualBoundingBoxAscent+pm.actualBoundingBoxDescent)/2*sc*1.02,pcx=x0+(pv+(pm.actualBoundingBoxRight-pm.actualBoundingBoxLeft)/2)*sc,pcy=base-(pm.actualBoundingBoxAscent-pm.actualBoundingBoxDescent)/2*sc;
 punkt.setAttribute("cx",pcx);punkt.setAttribute("cy",pcy);punkt.setAttribute("r",pr);
 linie.setAttribute("height",1e5+base+fs*.02);
 F={x:pcx,y:pcy,r:pr}}
function lauf(){requestAnimationFrame(lauf);if(!svg&&!bau())return;
 if(!bereit){if(document.fonts&&document.fonts.status!=="loaded"&&!lauf.warte){lauf.warte=1;document.fonts.ready.then(function(){bereit=true;altW=0})}else bereit=true}
 var mg=document.querySelector(".mg");if(!mg)return;
 var vh=innerHeight,W=innerWidth,H=vh,r=mg.getBoundingClientRect(),y=-r.top;
 if(W!==altW||H!==altH){altW=W;altH=H;messen(W,H)}
 /* Einstieg: während die 100 % verschwinden, steigen die Buchstaben auf */
 var A=k((y-vh*.04)/(vh*.5)),P=k((y-vh*.85)/(vh*1.5));
 var sicht=A>0&&P<1;svg.style.display=sicht?"block":"none";
 if(!sicht){if(P>=1)window.__sternPunkt=null;return}
 for(var i=0;i<=WORT.length;i++){var t=sm(i*.09,i*.09+.5,A),dy=(1-t)*cap*1.15,e=i<WORT.length?buch[i]:punkt;e.setAttribute("transform","translate(0 "+dy.toFixed(2)+")")}
 /* Zoom durch den Punkt wie in der Vorlage: exponentiell, leichtes Kippen, Drehpunkt wandert in die Mitte */
 var E=k(P/.85),Y=E<.5?4*E*E*E:1-Math.pow(-2*E+2,3)/2,Zm=Math.hypot(W,H)/(2*F.r)*1.04,Z=Math.exp(Math.log(Zm)*Y),
  J=Zm===1?0:(1/Z-1)/(1/Zm-1),px=F.x+(W/2-F.x)*J,py=F.y+(H*.5-F.y)*J,rot=-4*sm(.06,.5,E)*(1-sm(.62,.92,E));
 var rr=F.r*Z;
 if(rr>180){gZoom.style.display="none";loch.setAttribute("cx",px);loch.setAttribute("cy",py);loch.setAttribute("r",rr)}
 else{gZoom.style.display="";loch.setAttribute("r",0);gZoom.setAttribute("transform","translate("+px+" "+py+") rotate("+rot+") scale("+Z+") translate("+(-F.x)+" "+(-F.y)+")")}
 window.__sternPunkt={x:px,y:py}}
requestAnimationFrame(lauf)})();
