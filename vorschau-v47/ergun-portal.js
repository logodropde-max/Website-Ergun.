/* Nach den Wolken: „ERGUN.“ groß auf Weiß, die Buchstaben sind Fenster ins All. Man scrollt durch den Punkt hindurch (Vorlage „Glyph Portal“, 21st). */
(function(){
var NS="http://www.w3.org/2000/svg",WORT="ERGUN.";
function k(v){return v<0?0:v>1?1:v}
function sm(a,b,v){var t=k((v-a)/(b-a));return t*t*(3-2*t)}
var stage,mg,box,feld,cv,cx,txt,F=null,N=600,S=[],letzt=0,schub=0,altY=scrollY,mx=.5,my=.5,altW=0,altH=0;
function neu(s,w){s.x=(Math.random()-.5)*2;s.y=(Math.random()-.5)*2;s.z=w?Math.random():1;s.pz=s.z;s.h=.6+Math.random()*.4}
for(var i=0;i<N;i++){var s0={};neu(s0,true);S.push(s0)}
addEventListener("pointermove",function(e){mx=e.clientX/innerWidth;my=e.clientY/innerHeight},{passive:true});
function innen(ctx,ch,font){var c=ctx.canvas;ctx.font=font;var m=ctx.measureText(ch),P=8,L=Math.ceil(m.actualBoundingBoxLeft),A=Math.ceil(m.actualBoundingBoxAscent);
 c.width=Math.max(1,Math.ceil(m.actualBoundingBoxLeft+m.actualBoundingBoxRight)+P*2);c.height=Math.max(1,Math.ceil(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent)+P*2);
 ctx.font=font;ctx.fillText(ch,P+L,P+A);var w=c.width,h=c.height,d=ctx.getImageData(0,0,w,h).data,row=new Uint16Array(w+1),best=0,bx=0,by=0;
 for(var y=0;y<h;y++){var dg=0;for(var x=0;x<w;x++){var up=row[x+1];row[x+1]=d[(y*w+x)*4+3]>245?Math.min(up,row[x],dg)+1:0;dg=up;if(row[x+1]>best){best=row[x+1];bx=x;by=y}}}
 return best<3?null:{x:bx+1-best/2-P-L,y:by+1-best/2-P-A,r:best/2-1}}
function bau(){stage=document.querySelector(".mg-stage");mg=document.querySelector(".mg");if(!stage||!mg)return false;
 box=document.createElement("div");box.className="ep";box.setAttribute("aria-hidden","true");
 feld=document.createElement("div");feld.className="ep-feld";cv=document.createElement("canvas");cx=cv.getContext("2d");feld.appendChild(cv);
 var svg=document.createElementNS(NS,"svg");svg.setAttribute("class","ep-svg");svg.setAttribute("width","0");svg.setAttribute("height","0");
 var defs=document.createElementNS(NS,"defs"),cp=document.createElementNS(NS,"clipPath");cp.setAttribute("id","ep-clip");cp.setAttribute("clipPathUnits","userSpaceOnUse");
 txt=document.createElementNS(NS,"text");txt.textContent=WORT;cp.appendChild(txt);defs.appendChild(cp);svg.appendChild(defs);
 box.appendChild(svg);box.appendChild(feld);document.body.appendChild(box);return true}
function messen(W,H){var fam=getComputedStyle(document.body).getPropertyValue("--hj-sans")||"";
 var family='HjSans,"Inter Tight",Inter,"Helvetica Neue",Arial,sans-serif',weight="800";
 var ctx=document.createElement("canvas").getContext("2d",{willReadFrequently:true});ctx.font=weight+" 100px "+family;
 var m=ctx.measureText(WORT),bw=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,bh=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;
 var sc=Math.min(W*.84/bw,H*.3/bh),fs=100*sc,ls=-.04*fs;
 var breite=(bw+(-.04*100)*(WORT.length-1))*sc,x0=W/2-breite/2,base=H*.46+(m.actualBoundingBoxAscent-bh/2)*sc;
 txt.setAttribute("x",x0);txt.setAttribute("y",base);txt.setAttribute("font-family",family);txt.setAttribute("font-weight",weight);txt.setAttribute("font-size",fs);txt.setAttribute("letter-spacing",ls);
 var punkt=WORT.length-1;ctx.font=weight+" 100px "+family;var vor=ctx.measureText(WORT.slice(0,punkt)).width+(-.04*100)*punkt;
 var ip=innen(ctx,".",weight+" 300px "+family);
 F=ip?{x:x0+(vor+ip.x/3)*sc,y:base+(ip.y/3)*sc,r:(ip.r/3)*sc}:{x:x0+vor*sc,y:base-fs*.06,r:fs*.05}}
function sterne(z,W,H,ox,oy){var dt=letzt?Math.min(50,z-letzt):16;letzt=z;schub+=(Math.min(3,Math.abs(scrollY-altY)/40)-schub)*.08;altY=scrollY;
 var f=Math.max(W,H)*.55,sp=(.0016+.0026*schub)*dt/16;cx.fillStyle="#020308";cx.fillRect(0,0,W,H);
 var g=cx.createRadialGradient(ox,oy,0,ox,oy,Math.max(W,H)*.7);g.addColorStop(0,"rgba(30,50,110,.2)");g.addColorStop(1,"rgba(0,0,0,0)");cx.fillStyle=g;cx.fillRect(0,0,W,H);cx.lineCap="round";
 var d=Math.min(1.5,devicePixelRatio||1);for(var i=0;i<N;i++){var s=S[i];s.pz=s.z;s.z-=sp;if(s.z<=.02){neu(s,false);continue}
  var X=ox+s.x/s.z*f,Y=oy+s.y/s.z*f,PX=ox+s.x/s.pz*f,PY=oy+s.y/s.pz*f;if(X<-50||X>W+50||Y<-50||Y>H+50){neu(s,false);continue}
  var nah=1-s.z,a=Math.min(1,nah*1.4)*s.h,dx=X-PX,dy=Y-PY;cx.strokeStyle="rgba(235,242,255,"+a.toFixed(3)+")";cx.lineWidth=Math.max(.6,nah*2.6)*d;
  cx.beginPath();cx.moveTo(PX-dx*(1+schub*2),PY-dy*(1+schub*2));cx.lineTo(X+.01,Y+.01);cx.stroke()}}
function lauf(z){requestAnimationFrame(lauf);if(!box&&!bau())return;
 var vh=innerHeight,W=innerWidth,H=vh,r=mg.getBoundingClientRect(),tr=document.querySelector(".ic-track"),tt=tr?tr.getBoundingClientRect().top:1e9;
 /* sichtbar ab dem Moment, in dem die weiße Fläche steht, bis der Kontakt (ebenfalls All) fest steht; dann weich ausblenden */
 var aus=k((-tt)/(vh*.3)),sicht=(-r.top>=vh*.62)&&aus<1;
 if(!sicht){box.style.display="none";return}
 box.style.display="block";box.style.opacity=(1-aus).toFixed(3);
 if(W!==altW||H!==altH||!F){altW=W;altH=H;messen(W,H)}
 var P=k((-r.top-vh*.7)/(vh*1.7));
 var E=k(P/.82),Y=E<.5?4*E*E*E:1-Math.pow(-2*E+2,3)/2,Zm=Math.hypot(W,H)/(F.r*1.35),Zz=Math.exp(Math.log(Zm)*Y),
  J=Zm===1?0:(1/Zz-1)/(1/Zm-1),px=F.x+(W/2-F.x)*J,py=F.y+(H*.5-F.y)*J,rot=-4*sm(.06,.5,E)*(1-sm(.62,.92,E));
 txt.setAttribute("transform","translate("+px+" "+py+") rotate("+rot+") scale("+Zz+") translate("+(-F.x)+" "+(-F.y)+")");
 var rr=F.r*Zz*1.12;feld.style.clipPath=E>=1?"none":(rr>260?"circle("+rr.toFixed(1)+"px at "+px.toFixed(1)+"px "+py.toFixed(1)+"px)":"url(#ep-clip)");feld.style.webkitClipPath=feld.style.clipPath;
 var dpr=Math.min(1.5,devicePixelRatio||1),cw=Math.round(W*dpr),ch=Math.round(H*dpr);if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch}
 sterne(z,cw,ch,E>=1?cw*(.5+(mx-.5)*.15):px*dpr,E>=1?ch*(.5+(my-.5)*.15):py*dpr)}
requestAnimationFrame(lauf)})();
