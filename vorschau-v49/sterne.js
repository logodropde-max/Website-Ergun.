/* Ein einziger Sternenflug für die ganze Strecke nach den Wolken (Vorlage „Starfield“): in den Buchstaben von ERGUN., im Punkt, hinter dem Kontakt und der Erde, hinter dem Formular.
   Fluchtpunkt kommt von window.__sternPunkt (Punkt von ERGUN. bzw. Mitte der Erde). */
(function(){
var cv=document.createElement("canvas");cv.className="sterne-cv";var cx=cv.getContext("2d"),N=matchMedia("(pointer: coarse), (max-width: 820px)").matches?500:800,S=[],letzt=0,schub=0,altY=scrollY,ox=-1,oy=-1;
function neu(s,w){s.x=(Math.random()-.5)*3.6;s.y=(Math.random()-.5)*3.6;s.z=w?.05+Math.random()*.95:1;s.pz=s.z;s.h=.6+Math.random()*.4;s.a=w?0:1}
for(var i=0;i<N;i++){var s0={};neu(s0,true);S.push(s0)}

/* v49q: Unter dem Sternenflug die kreisende Galaxie nach Vorlage „Stars Canvas“ (21st): Sterne ziehen auf Bahnen um die Bildmitte,
   funkeln, leichte Schweife. Dreht beim Scrollen und beim Öffnen des Pfau-Kreises schneller – so sieht man die Bewegung schon im Kreis. */
var GH=217,GN=matchMedia("(pointer: coarse), (max-width: 820px)").matches?520:1000,GS=[],gW=0,gH=0,spr=document.createElement("canvas");
(function(){spr.width=spr.height=100;var g=spr.getContext("2d"),gr=g.createRadialGradient(50,50,0,50,50,50);gr.addColorStop(.025,"#fff");gr.addColorStop(.1,"hsl("+GH+",61%,33%)");gr.addColorStop(.25,"hsl("+GH+",64%,6%)");gr.addColorStop(1,"transparent");g.fillStyle=gr;g.beginPath();g.arc(50,50,50,0,Math.PI*2);g.fill()})();
function rnd(a,b){if(b===undefined){b=a;a=0}if(a>b){var t=a;a=b;b=t}return Math.floor(Math.random()*(b-a+1))+a}
function galaxieBau(W,H){gW=W;gH=H;GS=[];var mo=Math.round(Math.sqrt(2*Math.pow(Math.max(W,H),2))/2);
 for(var i=0;i<GN;i++){var or=rnd(mo);GS.push({or:or,r:rnd(60,Math.max(60,or))/12,t:rnd(0,GN),sp:rnd(or)/50000,a:rnd(2,10)/10})}}
function galaxie(W,H,d,dt,mult){if(W!==gW||H!==gH)galaxieBau(W,H);var mx=W/2,my=H/2;cx.globalCompositeOperation="lighter";
 for(var i=0;i<GS.length;i++){var s=GS[i],x=Math.sin(s.t)*s.or+mx,y=Math.cos(s.t)*s.or+my,tw=rnd(20);if(tw===1&&s.a>0)s.a-=.05;else if(tw===2&&s.a<1)s.a+=.05;
  cx.globalAlpha=Math.max(0,Math.min(1,s.a))*.9;var rr=s.r*d;cx.drawImage(spr,x-rr/2,y-rr/2,rr,rr);s.t+=s.sp*mult*dt/16}
 cx.globalAlpha=1;cx.globalCompositeOperation="source-over"}
/* v49s: Tempo je nach Stelle – beim Einsaugen schnell, im All ruhig, zwischen Erde und Galerie schnell (Perspektivwechsel), Galerie/Kontakt/Fußzeile ruhig */
var tAkt=1;function tempo(){var vh=innerHeight,z=1,q=function(s){var e=document.querySelector(s);return e?e.getBoundingClientRect():null},tr=q(".ic-track"),ga=q("section.gal"),kt=q("#kontakt"),fu=q("footer.ergun-jagd");
 var tor=window.__sterneTor||0,t=window.__altoT||0;
 if(t<6.3&&tor>0&&tor<1)z=2.4;else if(tr&&tr.top>0)z=.6;else if(tr&&tr.bottom>vh*.2)z=.55;else if(ga&&ga.top>vh*.05)z=1.6;/* v52: im All ruhiger, nichts rast mehr */else if(ga&&ga.bottom>0)z=.5;else z=.35;
 tAkt+=(z-tAkt)*.03;return tAkt}
function k(v){return v<0?0:v>1?1:v}
function lauf(z){requestAnimationFrame(lauf);
 if(!cv.parentNode){var ziel0=document.querySelector(".ergun-schluss");if(!ziel0)return;ziel0.insertBefore(cv,ziel0.firstChild)}
 var mg=document.querySelector(".mg"),tr=document.querySelector(".ic-track");if(!mg||!tr)return;
 var vh=innerHeight,m=mg.getBoundingClientRect(),t=tr.getBoundingClientRect();
 var an=k((-m.top+vh*.02)/(vh*.08)),aus=k((vh*.95-t.bottom)/(vh*.5)),op=Math.max(an,window.__sterneTor||0);/* v49p: der Kreis des Pfaus öffnet direkt die Galaxie *//* v49: Sterne bleiben bis ganz unten (auch hinter der Fußzeile) */
 cv.style.opacity=op.toFixed(3);if(op<=0&&!window.__sterneTitel){altY=scrollY;letzt=0;return}
 var d=Math.min(1.25,devicePixelRatio||1),W=Math.round(innerWidth*d),H=Math.round(vh*d);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
 var dt=letzt?Math.min(50,z-letzt):16;letzt=z;schub+=(Math.min(2,Math.abs(scrollY-altY)/45)-schub)*.1;/* v52: Tempo kommt vom Scrollen */altY=scrollY;
 var ziel=(window.__sterneTitel&&window.__sternPunkt)||{x:innerWidth/2,y:vh/2};/* v55: im All ein fester Blickwinkel (Mitte), nur in ERGUN. und im Punkt folgt er dem Punkt */if(ox<0){ox=ziel.x*d;oy=ziel.y*d}ox+=(ziel.x*d-ox)*.12;oy+=(ziel.y*d-oy)*.12;
 var f=Math.max(W,H)*.55,sp=(.0006+.002*schub)*tempo()*dt/16;
 cx.fillStyle="#020308";cx.fillRect(0,0,W,H);
 var g=cx.createRadialGradient(ox,oy,0,ox,oy,Math.max(W,H)*.7);g.addColorStop(0,"rgba(30,50,110,.2)");g.addColorStop(1,"rgba(0,0,0,0)");cx.fillStyle=g;cx.fillRect(0,0,W,H);cx.lineCap="round";
 for(var i=0;i<N;i++){var s=S[i];s.pz=s.z;s.z-=sp;if(s.z<=.02){neu(s,false);continue}
  var X=ox+s.x/s.z*f,Y=oy+s.y/s.z*f,PX=ox+s.x/s.pz*f,PY=oy+s.y/s.pz*f;if(X<-50||X>W+50||Y<-50||Y>H+50){neu(s,true);continue}
  if(s.a<1)s.a=Math.min(1,s.a+dt/600);var nah=1-s.z,a=Math.min(1,nah*1.4)*s.h*s.a,dx=X-PX,dy=Y-PY,b=Math.min(5,Math.floor(a*6)),gr=nah<.5?0:1,k2=b*2+gr;
  if(!E[k2])E[k2]=[];E[k2].push(PX-dx*(1+schub*1.2),PY-dy*(1+schub*1.2),X+.01,Y+.01)}
 /* v53: gebündelt zeichnen (12 Striche-Gruppen statt 800 einzelne) = flüssiger */
 for(var q=0;q<12;q++){var L=E[q];if(!L||!L.length)continue;cx.strokeStyle="rgba(235,242,255,"+(((q>>1)+.5)/6).toFixed(3)+")";cx.lineWidth=((q&1)?2:.9)*d;cx.beginPath();for(var j=0;j<L.length;j+=4){cx.moveTo(L[j],L[j+1]);cx.lineTo(L[j+2],L[j+3])}cx.stroke();L.length=0}}
var E=[];
requestAnimationFrame(lauf)})();
