/* Hintergrund hinter der Erde bei „Lassen Sie uns reden“: Sterne fliegen in 3D auf einen zu (nach Vorlage „Starfield“, Yad Hakim).
   Fluchtpunkt ist die Mitte der Erde, Maus lenkt leicht, Scrollen beschleunigt etwas. */
(function(){
var hero=null,cv=null,cx=null,W=0,H=0,dpr=1,N=600,S=[],letzt=0,mx=0,my=0,sx=0,sy=0,altY=scrollY,schub=0,vx=.5,vy=.5;
function neu(s,weit){s.x=(Math.random()-.5)*2;s.y=(Math.random()-.5)*2;s.z=weit?Math.random():1;s.pz=s.z;s.h=.6+Math.random()*.4}
function bau(){hero=document.querySelector(".ic-hero");if(!hero)return false;
 cv=document.createElement("canvas");cv.className="nacht-cv";hero.insertBefore(cv,hero.firstChild);cx=cv.getContext("2d");
 for(var i=0;i<N;i++){var s={};neu(s,true);S.push(s)}return true}
addEventListener("pointermove",function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
function k(v){return v<0?0:v>1?1:v}
function lauf(z){requestAnimationFrame(lauf);if(!hero&&!bau())return;
 var tr=hero.parentElement.getBoundingClientRect(),vh=innerHeight,prog=k((-tr.top+vh*.35)/(vh*.75));prog=prog*prog*(3-2*prog);
 if(tr.bottom<0||tr.top>vh)prog=0;
 hero.style.setProperty("--nacht",prog.toFixed(3));var bl=hero.querySelector(".ic-ball");hero.style.setProperty("--erde",bl?(parseFloat(bl.style.opacity||"1")).toFixed(3):"0");
 cv.style.opacity=prog.toFixed(3);
 if(prog<=0.001){altY=scrollY;return}
 var dt=letzt?Math.min(50,z-letzt):16;letzt=z;
 dpr=Math.min(1.5,devicePixelRatio||1);var w=Math.round(innerWidth*dpr),h=Math.round(vh*dpr);if(w!==W||h!==H){W=cv.width=w;H=cv.height=h}
 schub+=(Math.min(3,Math.abs(scrollY-altY)/40)-schub)*.08;altY=scrollY;
 if(!matchMedia("(pointer: fine)").matches){var q=z/1000;mx=Math.sin(q*.25)*.15;my=Math.cos(q*.2)*.1}
 sx+=(mx-sx)*.05;sy+=(my-sy)*.05;
 if(bl){var r=bl.getBoundingClientRect();if(r.width>0){vx=(r.left+r.width/2)/innerWidth;vy=(r.top+r.height/2)/vh}}
 var ox=W*k(vx)-sx*W*.25,oy=H*k(vy)-sy*H*.25,f=Math.max(W,H)*.55,sp=(.0016+.0026*schub)*dt/16;
 cx.fillStyle="#020308";cx.fillRect(0,0,W,H);
 var g=cx.createRadialGradient(ox,oy,0,ox,oy,Math.max(W,H)*.7);g.addColorStop(0,"rgba(30,50,110,.18)");g.addColorStop(1,"rgba(0,0,0,0)");cx.fillStyle=g;cx.fillRect(0,0,W,H);
 cx.lineCap="round";
 for(var i=0;i<N;i++){var s=S[i];s.pz=s.z;s.z-=sp;if(s.z<=.02){neu(s,false);continue}
  var X=ox+s.x/s.z*f,Y=oy+s.y/s.z*f,PX=ox+s.x/s.pz*f,PY=oy+s.y/s.pz*f;
  if(X<-50||X>W+50||Y<-50||Y>H+50){neu(s,false);continue}
  var nah=1-s.z,a=Math.min(1,nah*1.4)*s.h,lw=Math.max(.6,nah*2.6)*dpr;
  var dx=X-PX,dy=Y-PY,lang=Math.sqrt(dx*dx+dy*dy);
  cx.strokeStyle="rgba(235,242,255,"+a.toFixed(3)+")";cx.lineWidth=lw;cx.beginPath();cx.moveTo(PX-dx*(1+schub*2),PY-dy*(1+schub*2));cx.lineTo(X+.01,Y+.01);cx.stroke()}
}
requestAnimationFrame(lauf)})();
