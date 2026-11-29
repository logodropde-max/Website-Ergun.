/* Ein einziger Sternenflug für die ganze Strecke nach den Wolken (Vorlage „Starfield“): in den Buchstaben von ERGUN., im Punkt, hinter dem Kontakt und der Erde, hinter dem Formular.
   Fluchtpunkt kommt von window.__sternPunkt (Punkt von ERGUN. bzw. Mitte der Erde). */
(function(){
var cv=document.createElement("canvas");cv.className="sterne-cv";var cx=cv.getContext("2d"),N=650,S=[],letzt=0,schub=0,altY=scrollY,ox=-1,oy=-1;
function neu(s,w){s.x=(Math.random()-.5)*2;s.y=(Math.random()-.5)*2;s.z=w?Math.random():1;s.pz=s.z;s.h=.6+Math.random()*.4}
for(var i=0;i<N;i++){var s0={};neu(s0,true);S.push(s0)}

var GB=document.createElement("canvas"),gbW=0,gbH=0,KOS=new Image(),kosOk=false;KOS.onload=function(){kosOk=true;gbW=0};KOS.src="bilder/berg/kosmos.webp";
function galaxie(W,H,d){if(gbW===W&&gbH===H)return;gbW=W;gbH=H;GB.width=W;GB.height=H;var g=GB.getContext("2d");
 g.fillStyle="#020308";g.fillRect(0,0,W,H);
 if(kosOk){var s=Math.max(W,H)*1.35/900;g.save();g.translate(W/2,H/2);g.rotate(-.32);g.globalAlpha=.62;g.drawImage(KOS,-450*s,-450*s,900*s,900*s);g.restore();g.globalAlpha=1;
  var v=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.2,W/2,H/2,Math.max(W,H)*.75);v.addColorStop(0,"rgba(2,3,8,0)");v.addColorStop(1,"rgba(2,3,8,.75)");g.fillStyle=v;g.fillRect(0,0,W,H)}
 var n=Math.round(W*H/(2600*d*d)),zf=Math.random;for(var i=0;i<n;i++){var x=zf()*W,y=zf()*H,b=Math.pow(zf(),3),r=(.35+b*1.1)*d,t=zf();
  g.fillStyle=t<.12?"rgba(255,214,170,"+(.25+b*.75)+")":t<.24?"rgba(170,200,255,"+(.25+b*.75)+")":"rgba(240,244,255,"+(.2+b*.8)+")";g.beginPath();g.arc(x,y,r,0,6.2832);g.fill();
  if(b>.75){var h=g.createRadialGradient(x,y,0,x,y,r*6);h.addColorStop(0,"rgba(200,220,255,.18)");h.addColorStop(1,"rgba(200,220,255,0)");g.fillStyle=h;g.fillRect(x-r*6,y-r*6,r*12,r*12)}}}
function k(v){return v<0?0:v>1?1:v}
function lauf(z){requestAnimationFrame(lauf);
 if(!cv.parentNode){var ziel0=document.querySelector(".ergun-schluss");if(!ziel0)return;ziel0.insertBefore(cv,ziel0.firstChild)}
 var mg=document.querySelector(".mg"),tr=document.querySelector(".ic-track");if(!mg||!tr)return;
 var vh=innerHeight,m=mg.getBoundingClientRect(),t=tr.getBoundingClientRect();
 var an=k((-m.top+vh*.02)/(vh*.08)),aus=k((vh*.95-t.bottom)/(vh*.5)),op=an;/* v49: Sterne bleiben bis ganz unten (auch hinter der Fußzeile) */
 cv.style.opacity=op.toFixed(3);if(op<=0){altY=scrollY;letzt=0;return}
 var d=Math.min(1.5,devicePixelRatio||1),W=Math.round(innerWidth*d),H=Math.round(vh*d);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
 var dt=letzt?Math.min(50,z-letzt):16;letzt=z;schub+=(Math.min(3,Math.abs(scrollY-altY)/40)-schub)*.08;altY=scrollY;
 var ziel=window.__sternPunkt||{x:innerWidth/2,y:vh/2};if(ox<0){ox=ziel.x*d;oy=ziel.y*d}ox+=(ziel.x*d-ox)*.12;oy+=(ziel.y*d-oy)*.12;
 var f=Math.max(W,H)*.55,sp=(.0016+.0026*schub)*dt/16;
 galaxie(W,H,d);var gx=(ox/W-.5)*-18*d,gy=(oy/H-.5)*-12*d-(scrollY*.006*d)%(H*.08);cx.drawImage(GB,-W*.04+gx,-H*.04+gy,W*1.08,H*1.08);
 var g=cx.createRadialGradient(ox,oy,0,ox,oy,Math.max(W,H)*.7);g.addColorStop(0,"rgba(40,60,130,.14)");g.addColorStop(1,"rgba(0,0,0,0)");cx.fillStyle=g;cx.fillRect(0,0,W,H);cx.lineCap="round";
 for(var i=0;i<N;i++){var s=S[i];s.pz=s.z;s.z-=sp;if(s.z<=.02){neu(s,false);continue}
  var X=ox+s.x/s.z*f,Y=oy+s.y/s.z*f,PX=ox+s.x/s.pz*f,PY=oy+s.y/s.pz*f;if(X<-50||X>W+50||Y<-50||Y>H+50){neu(s,false);continue}
  var nah=1-s.z,a=Math.min(1,nah*1.4)*s.h,dx=X-PX,dy=Y-PY;cx.strokeStyle="rgba(235,242,255,"+a.toFixed(3)+")";cx.lineWidth=Math.max(.6,nah*2.6)*d;
  cx.beginPath();cx.moveTo(PX-dx*(1+schub*2),PY-dy*(1+schub*2));cx.lineTo(X+.01,Y+.01);cx.stroke()}}
requestAnimationFrame(lauf)})();
