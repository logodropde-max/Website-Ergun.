/* Ein einziger Sternenflug für die ganze Strecke nach den Wolken (Vorlage „Starfield“): in den Buchstaben von ERGUN., im Punkt, hinter dem Kontakt und der Erde, hinter dem Formular.
   Fluchtpunkt kommt von window.__sternPunkt (Punkt von ERGUN. bzw. Mitte der Erde). */
(function(){
var cv=document.createElement("canvas");cv.className="sterne-cv";var cx=cv.getContext("2d"),N=matchMedia("(pointer: coarse), (max-width: 820px)").matches?700:1100,S=[],letzt=0,schub=0,altY=scrollY,ox=-1,oy=-1;
function neu(s,w){s.x=(Math.random()-.5)*3.6;s.y=(Math.random()-.5)*3.6;s.z=w?.05+Math.random()*.95:1;s.pz=s.z;s.h=.6+Math.random()*.4;s.a=w?0:1}
for(var i=0;i<N;i++){var s0={};neu(s0,true);S.push(s0)}
function k(v){return v<0?0:v>1?1:v}
function lauf(z){requestAnimationFrame(lauf);
 if(!cv.parentNode){var ziel0=document.querySelector(".ergun-schluss");if(!ziel0)return;ziel0.insertBefore(cv,ziel0.firstChild)}
 var mg=document.querySelector(".mg"),tr=document.querySelector(".ic-track");if(!mg||!tr)return;
 var vh=innerHeight,m=mg.getBoundingClientRect(),t=tr.getBoundingClientRect();
 var an=k((-m.top+vh*.02)/(vh*.08)),aus=k((vh*.95-t.bottom)/(vh*.5)),op=Math.max(an,window.__sterneTor||0);/* v49p: der Kreis des Pfaus öffnet direkt die Galaxie *//* v49: Sterne bleiben bis ganz unten (auch hinter der Fußzeile) */
 cv.style.opacity=op.toFixed(3);if(op<=0){altY=scrollY;letzt=0;return}
 var d=Math.min(1.5,devicePixelRatio||1),W=Math.round(innerWidth*d),H=Math.round(vh*d);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
 var dt=letzt?Math.min(50,z-letzt):16;letzt=z;schub+=(Math.min(3,Math.abs(scrollY-altY)/40)-schub)*.08;altY=scrollY;
 var ziel=window.__sternPunkt||{x:innerWidth/2,y:vh/2};if(ox<0){ox=ziel.x*d;oy=ziel.y*d}ox+=(ziel.x*d-ox)*.12;oy+=(ziel.y*d-oy)*.12;
 var f=Math.max(W,H)*.55,sp=(.0016+.0026*schub)*dt/16;
 cx.fillStyle="#020308";cx.fillRect(0,0,W,H);
 var g=cx.createRadialGradient(ox,oy,0,ox,oy,Math.max(W,H)*.7);g.addColorStop(0,"rgba(30,50,110,.2)");g.addColorStop(1,"rgba(0,0,0,0)");cx.fillStyle=g;cx.fillRect(0,0,W,H);cx.lineCap="round";
 for(var i=0;i<N;i++){var s=S[i];s.pz=s.z;s.z-=sp;if(s.z<=.02){neu(s,false);continue}
  var X=ox+s.x/s.z*f,Y=oy+s.y/s.z*f,PX=ox+s.x/s.pz*f,PY=oy+s.y/s.pz*f;if(X<-50||X>W+50||Y<-50||Y>H+50){neu(s,true);continue}
  if(s.a<1)s.a=Math.min(1,s.a+dt/600);var nah=1-s.z,a=Math.min(1,nah*1.4)*s.h*s.a,dx=X-PX,dy=Y-PY;cx.strokeStyle="rgba(235,242,255,"+a.toFixed(3)+")";cx.lineWidth=Math.max(.6,nah*2.6)*d;
  cx.beginPath();cx.moveTo(PX-dx*(1+schub*2),PY-dy*(1+schub*2));cx.lineTo(X+.01,Y+.01);cx.stroke()}}
requestAnimationFrame(lauf)})();
