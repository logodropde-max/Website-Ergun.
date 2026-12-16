/* v49d: Erde wie Vorlage „Globe“ (ruixen.ui, 21st): flache Weltkarte zieht hinter einem Kreis vorbei, Schattierung nur über die Innenschatten der Vorlage
   (kühler Lichtrand links, dunkel nach rechts). Statt des kleinen Vorlagenbilds (500×313) die scharfe NASA-Karte, damit sie auch bildfüllend scharf bleibt.
   Ohne Leuchten außen. Beim Aufgehen löst sich das Innere weich von der Mitte aus auf. Sitzt genau auf der Kugel des Kontakts. */
(function(){
var licht=null,sonne=null,sOp="",sx=null,sy=null,altD=0,altOp="",hero,ball,wrap,karte,schatten,inv=null,orig=null,altC="",t0=performance.now(),handy=matchMedia("(pointer: coarse), (max-width: 820px)").matches,gross=false,altR=0,altM="";
var Q2="bilder/berg/erde-vorlage.jpg",Q4=Q2;/* v49z: genau das Bild der Vorlage (Wolken, natürliche Farben) */
function bau(){hero=document.querySelector("section.ic-hero");ball=hero&&hero.querySelector(".ic-ball");if(!ball)return false;
 wrap=document.createElement("div");wrap.className="erde-gl";wrap.innerHTML='<i class="erde-gl-karte"></i><i class="erde-gl-licht"></i><i class="erde-gl-schatten"></i>';
 ball.parentNode.insertBefore(wrap,ball.nextSibling);sonne=document.createElement("i");sonne.className="erde-sonne";sonne.setAttribute("aria-hidden","true");wrap.parentNode.insertBefore(sonne,wrap);karte=wrap.firstChild;schatten=wrap.lastChild;karte.style.backgroundImage="url("+Q2+")";
 if(!handy){var im=new Image();im.onload=function(){(im.decode?im.decode():Promise.resolve()).then(function(){gross=true})};setTimeout(function(){im.src=Q4},3000)}
 orig=hero.querySelector(".ic-dark");if(orig){inv=orig.cloneNode(true);inv.classList.add("ic-inv");inv.setAttribute("aria-hidden","true");inv.removeAttribute("id");
  inv.querySelectorAll("[id]").forEach(function(n){n.removeAttribute("id")});orig.parentNode.insertBefore(inv,orig.nextSibling)}
 return true}
function maskAuf(lo,cx,cy,R){var L=lo*130,a=Math.max(0,L-30);return "radial-gradient(circle "+R.toFixed(1)+"px at "+cx.toFixed(1)+"px "+cy.toFixed(1)+"px,transparent "+a.toFixed(1)+"%,#000 "+L.toFixed(1)+"%)"}
function k(v){return v<0?0:v>1?1:v}function sm(v){v=k(v);return v*v*(3-2*v)}
function lauf(z){requestAnimationFrame(lauf);if(!wrap&&!bau())return;
 var tr=hero.parentElement.getBoundingClientRect(),vh=innerHeight;if(tr.bottom<0||tr.top>vh){wrap.style.visibility="hidden";return}
 var f=parseFloat(hero.style.getPropertyValue("--auf-f"))||0,op=1-f,lo=0;
 var r=ball.getBoundingClientRect(),hr=hero.getBoundingClientRect(),cx=r.left+r.width/2-hr.left,cy=r.top+r.height/2-hr.top,R=r.width/2,ar=parseFloat(hero.style.getPropertyValue("--auf-r"))||0;
 if(ar>0){R=ar/.995;cx=parseFloat(hero.style.getPropertyValue("--auf-x"))||cx;cy=parseFloat(hero.style.getPropertyValue("--auf-y"))||cy}
 /* v50h: Lage weich nachführen – die Erde gleitet hoch und runter statt mit jedem Scroll-Ruck zu springen */
 if(sx===null||Math.abs(cx-sx)>innerHeight*1.4||Math.abs(cy-sy)>innerHeight*1.4){sx=cx;sy=cy}else{sx+=(cx-sx)*.14;sy+=(cy-sy)*.14;if(Math.abs(cx-sx)<.25)sx=cx;if(Math.abs(cy-sy)<.25)sy=cy}cx=sx;cy=sy;
 if(inv){var c=R<2||op<=0?"circle(0px at 0 0)":"circle("+(R*(1-lo*.999)).toFixed(1)+"px at "+cx.toFixed(1)+"px "+cy.toFixed(1)+"px)";
  /* Schrift über der Erde dunkel (wie Inversion Circle); folgt dem Auflösen, damit sie im Loch wieder hell ist */
  
  var cs=orig.style.cssText.replace(/clip-path:[^;]*;?/g,"").replace(/opacity:[^;]*;?/g,"");if(inv.__cs!==cs){inv.__cs=cs;inv.style.cssText=cs;inv.__o=null;altC=""}var io=(op).toFixed(3);if(inv.__o!==io){inv.__o=io;inv.style.setProperty("opacity",io)}
  if(c!==altC||inv.style.clipPath===""){altC=c;inv.style.clipPath=c;inv.style.webkitClipPath=c}
  }
 if(R<2||op<=0){wrap.style.visibility="hidden";return}
 if(wrap.style.visibility!=="visible")wrap.style.visibility="visible";var o3=op.toFixed(3);if(o3!==altOp){altOp=o3;wrap.style.opacity=o3}
 /* v55: Sterne richten sich nicht mehr nach der Erde – der Winkel bleibt fest, die Erde zieht von unten nach oben durchs Bild */
 /* v50o: Sonne wie in der 21st-Vorlage „Earth“ (VGPU): heller Kern mit gelbem Schein, kreist oben über der Erde (hinter ihr vorbei), sobald die Erde in der Mitte steht */
 if(sonne){var vhh=innerHeight,mitte=1-Math.min(1,Math.abs((cy+hr.top)-vhh*.5)/(vhh*.32)),so=Math.max(0,Math.min(1,(mitte-.15)/.6))*op,th=(so>0&&!sonne.__t0?(sonne.__t0=z):0,Math.PI*.78+((z-(sonne.__t0||z))/36000)*Math.PI*2),/* startet hinter der Erde und steigt nach wenigen Sekunden links über sie auf, wie wenn sich der Blick dreht */
  sxp=cx+Math.cos(th)*R*2.35,syp=cy-R*.55+Math.sin(th)*R*.95,sr=R*1.15;
  sonne.style.width=sonne.style.height=(sr*2).toFixed(1)+"px";sonne.style.transform="translate3d("+(sxp-sr).toFixed(1)+"px,"+(syp-sr).toFixed(1)+"px,0)";
  if(so<=0&&mitte<=0)sonne.__t0=0;var s3=so.toFixed(3);if(s3!==sOp){sOp=s3;sonne.style.opacity=s3}
  /* Licht kommt von der Sonne: die Tag-Seite der Erde dreht sich mit ihr mit */
  var wink=Math.atan2(syp-cy,sxp-cx)*180/Math.PI-180,wr=Math.atan2(syp-cy,sxp-cx),lx=50+Math.cos(wr)*34,ly=50+Math.sin(wr)*34;if(!licht)licht=wrap.querySelector(".erde-gl-licht");if(licht){licht.style.setProperty("--lx",lx.toFixed(1)+"%");licht.style.setProperty("--ly",ly.toFixed(1)+"%")}schatten.style.transform="translate(-50%,-50%) rotate("+wink.toFixed(1)+"deg) scale("+(2*R/250).toFixed(4)+")"}
 var D=2*R;if(Math.abs(D-altD)>.4){altD=D;wrap.style.width=wrap.style.height=D.toFixed(1)+"px"}wrap.style.transform="translate3d("+(cx-R).toFixed(1)+"px,"+(cy-R).toFixed(1)+"px,0)";
 /* Drehung wie Vorlage: eine Runde in 30 s, Karte ist doppelt so breit wie der Kreis */
 /* Drehung: langsam von selbst und deutlich mit dem Scrollen – so ändert sich der Blick auf die Erde */
 /* v50b: Drehung ruhig und flüssig wie die Vorlage – nur noch per CSS-Animation (GPU), nicht mehr mit dem Scrollen gekoppelt */
 var bw=D*500/313,bk=Math.round(bw)+"x"+Math.round(D);if(karte.__bk!==bk){karte.__bk=bk;karte.style.width=(bw*2).toFixed(1)+"px";karte.style.backgroundSize=bw.toFixed(1)+"px "+D.toFixed(1)+"px";karte.style.setProperty("--bw",bw.toFixed(1)+"px")}
 
 /* Innenschatten der Vorlage gelten für 250 px – mitskaliert */
 if(Math.abs(R-altR)>.5){altR=R;if(!sonne)schatten.style.transform="translate(-50%,-50%) scale("+(D/250).toFixed(4)+")";wrap.style.boxShadow="0 0 "+(20*D/250).toFixed(1)+"px rgba(255,255,255,.2)"}
 /* Auflösen von innen */
 var m;if(lo>0){var L=Math.min(97,lo*130),a=Math.max(0,lo*130-30);m=lo*130>=127?"linear-gradient(transparent,transparent)":"radial-gradient(circle closest-side,transparent "+a.toFixed(1)+"%,#000 "+L.toFixed(1)+"%,#000 96%,transparent 100%)"}else m="none";
 if(m!==altM){altM=m;wrap.style.webkitMaskImage=m;wrap.style.maskImage=m}}
requestAnimationFrame(lauf)})();
