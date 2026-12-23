/* „Lassen Sie uns reden.“: nach der Erde scrollt man durch den Punkt von „reden.“ hindurch (Vorlage „Glyph Portal“, 21st).
   Die Buchstaben von „reden.“ sind Fenster in den nächsten Raum (Weltall mit Sternenflug), der Punkt wird zum Tor; dahinter das Formular. */
(function(){
var MAIL="hallo@ergun-webdesign.de",NS="http://www.w3.org/2000/svg";
function k(v){return v<0?0:v>1?1:v}
function sm(a,b,v){var t=k((v-a)/(b-a));return t*t*(3-2*t)}
var hero,track,em,box,feld,cv,cx,karte,svg,clipT,txt,F=null,N=600,S=[],letzt=0,schub=0,altY=scrollY,mx=.5,my=.5;
function neu(s,w){s.x=(Math.random()-.5)*2;s.y=(Math.random()-.5)*2;s.z=w?Math.random():1;s.pz=s.z;s.h=.6+Math.random()*.4}
for(var i=0;i<N;i++){var s0={};neu(s0,true);S.push(s0)}
addEventListener("pointermove",function(e){mx=e.clientX/innerWidth;my=e.clientY/innerHeight},{passive:true});
/* Innenpunkt eines Zeichens wie in der Vorlage: größtes Quadrat, das ganz in der Tinte liegt */
function innen(ctx,ch,font){var c=ctx.canvas;ctx.font=font;var m=ctx.measureText(ch),P=8,L=Math.ceil(m.actualBoundingBoxLeft),A=Math.ceil(m.actualBoundingBoxAscent);
 c.width=Math.max(1,Math.ceil(m.actualBoundingBoxLeft+m.actualBoundingBoxRight)+P*2);c.height=Math.max(1,Math.ceil(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent)+P*2);
 ctx.font=font;ctx.fillText(ch,P+L,P+A);var w=c.width,h=c.height,d=ctx.getImageData(0,0,w,h).data,row=new Uint16Array(w+1),best=0,bx=0,by=0;
 for(var y=0;y<h;y++){var dg=0;for(var x=0;x<w;x++){var up=row[x+1];row[x+1]=d[(y*w+x)*4+3]>245?Math.min(up,row[x],dg)+1:0;dg=up;if(row[x+1]>best){best=row[x+1];bx=x;by=y}}}
 return best<3?null:{x:bx+1-best/2-P-L,y:by+1-best/2-P-A,r:best/2-1}}
function bau(){hero=document.querySelector(".ic-hero");track=document.querySelector(".ic-track");em=hero&&hero.querySelector(".ic-dark h2 em");if(!em)return false;
 box=document.createElement("div");box.className="gp";box.setAttribute("aria-hidden","true");
 feld=document.createElement("div");feld.className="gp-feld";cv=document.createElement("canvas");cx=cv.getContext("2d");feld.appendChild(cv);
 karte=document.createElement("div");karte.className="gp-karte";
 karte.innerHTML='<p class="gp-k">Kostenloses Erstgespräch</p><h3>Erzählen Sie uns davon.</h3>'+
 '<form class="gp-form" novalidate><label><span>Ihr Name</span><input name="name" autocomplete="name" required></label>'+
 '<label><span>E-Mail-Adresse</span><input name="mail" type="email" autocomplete="email" required></label>'+
 '<label><span>Was haben Sie vor? (optional)</span><textarea name="text" rows="3"></textarea></label>'+
 '<label class="gp-c"><input type="checkbox" name="ok"><span>Ich habe die <a href="datenschutz.html" target="_blank">Datenschutzerklärung</a> gelesen und bin einverstanden, dass ich zu meiner Anfrage kontaktiert werde.</span></label>'+
 '<p class="gp-f" role="alert"></p><button type="submit">Anfrage senden</button></form>';
 feld.appendChild(karte);
 svg=document.createElementNS(NS,"svg");svg.setAttribute("class","gp-svg");svg.setAttribute("width","0");svg.setAttribute("height","0");
 var defs=document.createElementNS(NS,"defs"),cp=document.createElementNS(NS,"clipPath");cp.setAttribute("id","gp-clip");cp.setAttribute("clipPathUnits","userSpaceOnUse");
 txt=document.createElementNS(NS,"text");txt.textContent=em.textContent.trim();clipT=txt;cp.appendChild(txt);defs.appendChild(cp);svg.appendChild(defs);
 box.appendChild(svg);box.appendChild(feld);hero.appendChild(box);
 var f=karte.querySelector("form"),fe=karte.querySelector(".gp-f");
 f.addEventListener("submit",function(e){e.preventDefault();var n=f.name.value.trim(),m=f.mail.value.trim();
  if(!n)return fe.textContent="Bitte geben Sie Ihren Namen an.";
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m))return fe.textContent="Bitte prüfen Sie Ihre E-Mail-Adresse.";
  if(!f.ok.checked)return fe.textContent="Bitte bestätigen Sie die Datenschutzerklärung.";
  fe.textContent="";var b=["Hallo ERGUN.,","","Name: "+n,"E-Mail: "+m,f.text.value.trim()?"\n"+f.text.value.trim():""].join("\n");
  location.href="mailto:"+MAIL+"?subject="+encodeURIComponent("Erstgespräch: Anfrage von "+n)+"&body="+encodeURIComponent(b);
  karte.classList.add("gesendet");karte.querySelector("h3").textContent="Danke, "+n.split(" ")[0]+". Ihr Mailprogramm hat sich geöffnet, bitte dort noch auf Senden tippen."});
 return true}
function messen(){var cs=getComputedStyle(em),fs=parseFloat(cs.fontSize),font=cs.fontStyle+" "+cs.fontWeight+" "+fs+"px "+cs.fontFamily;
 var mk=document.createElement("span");mk.style.cssText="display:inline-block;width:0;height:0;vertical-align:baseline";em.insertBefore(mk,em.firstChild);
 var mr=mk.getBoundingClientRect(),hr=hero.getBoundingClientRect();em.removeChild(mk);
 var ctx=document.createElement("canvas").getContext("2d",{willReadFrequently:true});ctx.font=font;
 var wort=txt.textContent,punkt=wort.length-1,vor=ctx.measureText(wort.slice(0,punkt)).width,
  big=cs.fontStyle+" "+cs.fontWeight+" "+fs*3+"px "+cs.fontFamily,ip=innen(ctx,wort.slice(punkt),big);
 var lsp=parseFloat(cs.letterSpacing)||0;
 txt.setAttribute("x",mr.left-hr.left);txt.setAttribute("y",mr.top-hr.top);txt.setAttribute("font-family",cs.fontFamily);txt.setAttribute("font-size",fs);
 txt.setAttribute("font-style",cs.fontStyle);txt.setAttribute("font-weight",cs.fontWeight);txt.setAttribute("letter-spacing",lsp);
 F=ip?{x:mr.left-hr.left+vor+lsp*punkt+ip.x/3,y:mr.top-hr.top+ip.y/3,r:ip.r/3}:{x:mr.left-hr.left+vor,y:mr.top-hr.top-fs*.08,r:fs*.06}}
function sterne(z,W,H,ox,oy){var dt=letzt?Math.min(50,z-letzt):16;letzt=z;schub+=(Math.min(3,Math.abs(scrollY-altY)/40)-schub)*.08;altY=scrollY;
 var f=Math.max(W,H)*.55,sp=(.0016+.0026*schub)*dt/16;cx.fillStyle="#020308";cx.fillRect(0,0,W,H);
 var g=cx.createRadialGradient(ox,oy,0,ox,oy,Math.max(W,H)*.7);g.addColorStop(0,"rgba(30,50,110,.2)");g.addColorStop(1,"rgba(0,0,0,0)");cx.fillStyle=g;cx.fillRect(0,0,W,H);cx.lineCap="round";
 var d=Math.min(1.5,devicePixelRatio||1);for(var i=0;i<N;i++){var s=S[i];s.pz=s.z;s.z-=sp;if(s.z<=.02){neu(s,false);continue}
  var X=ox+s.x/s.z*f,Y=oy+s.y/s.z*f,PX=ox+s.x/s.pz*f,PY=oy+s.y/s.pz*f;if(X<-50||X>W+50||Y<-50||Y>H+50){neu(s,false);continue}
  var nah=1-s.z,a=Math.min(1,nah*1.4)*s.h,dx=X-PX,dy=Y-PY;cx.strokeStyle="rgba(235,242,255,"+a.toFixed(3)+")";cx.lineWidth=Math.max(.6,nah*2.6)*d;
  cx.beginPath();cx.moveTo(PX-dx*(1+schub*2),PY-dy*(1+schub*2));cx.lineTo(X+.01,Y+.01);cx.stroke()}}
var altW=0,altH=0,erst=true;
function lauf(z){requestAnimationFrame(lauf);if(!box&&!bau())return;
 var ball=hero.querySelector(".ic-ball");hero.style.setProperty("--erde",ball?(parseFloat(ball.style.opacity||"1")).toFixed(3):"1");
 var vh=innerHeight,W=hero.clientWidth,H=hero.clientHeight,tr=track.getBoundingClientRect(),C=-tr.top;
 var P=k((C-vh*1.25)/(vh*2.1));if(tr.bottom<0||tr.top>vh)P=P>0?P:0;
 if(W!==altW||H!==altH||erst){altW=W;altH=H;erst=false;box.style.display="block";messen()}
 var an=P>0;if(hero.dataset.gp!==(an?"1":"0"))hero.dataset.gp=an?"1":"0";
 box.style.display=an?"block":"none";if(!an||!F)return;
 /* Zoom wie in der Vorlage: exponentiell, Drehpunkt wandert vom Punkt in die Bildmitte, leichtes Kippen in der Mitte */
 var E=k(P/.78),Y=E<.5?4*E*E*E:1-Math.pow(-2*E+2,3)/2,Zm=Math.hypot(W,H)/(F.r*1.35),Z=Math.exp(Math.log(Zm)*Y),
  J=Zm===1?0:(1/Z-1)/(1/Zm-1),px=F.x+(W/2-F.x)*J,py=F.y+(H*.5-F.y)*J,rot=-4*sm(.06,.5,E)*(1-sm(.62,.92,E));
 clipT.setAttribute("transform","translate("+px+" "+py+") rotate("+rot+") scale("+Z+") translate("+(-F.x)+" "+(-F.y)+")");
 var rr=F.r*Z*1.12;feld.style.clipPath=E>=1?"none":(rr>260?"circle("+rr.toFixed(1)+"px at "+px.toFixed(1)+"px "+py.toFixed(1)+"px)":"url(#gp-clip)");feld.style.webkitClipPath=feld.style.clipPath;
 var ein=sm(.8,.93,P);karte.style.opacity=ein.toFixed(3);karte.style.transform="translateY("+((1-ein)*24).toFixed(1)+"px)";
 var akt=P>.9;if(karte.dataset.an!==(akt?"1":"0")){karte.dataset.an=akt?"1":"0";box.setAttribute("aria-hidden",akt?"false":"true")}
 hero.style.setProperty("--gp-rest",(1-sm(.01,.14,P)).toFixed(3));
 var dpr=Math.min(1.5,devicePixelRatio||1),cw=Math.round(W*dpr),ch=Math.round(H*dpr);if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch}
 var sx=E>=1?(cw*(.5+(mx-.5)*.15)):px*dpr,sy=E>=1?(ch*(.5+(my-.5)*.15)):py*dpr;sterne(z,cw,ch,sx,sy)}
requestAnimationFrame(lauf)})();
