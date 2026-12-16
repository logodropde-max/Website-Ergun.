/* v49l: Zwischen „100 %“ und dem Pfau zwei Aussagen, die ERGUN. ausmachen – jede mit eigenem Auftritt, beim Scrollen:
   1 „24 h“ – Buchstaben kommen einzeln aus der Unschärfe; 2 „Kostenlos“ – Buchstaben schieben sich von unten aus einer Maske.
   Beide lösen sich danach unscharf und leicht wachsend auf. Deutsch/Englisch über window.__sprache. */
(function(){
var T={de:[["24 h","Antwortzeit auf jede Anfrage"],["Kostenlos","Ihr Erstgespräch"]],en:[["24 h","Reply time on every request"],["Free","Your first consultation"]]};
var el,items=[],sprache="";
function k(v){return v<0?0:v>1?1:v}function sm(v){v=k(v);return v*v*(3-2*v)}
function bau(){var w=document.querySelector(".ergun-schluss");if(!w)return false;el=document.createElement("div");el.className="aus";el.setAttribute("aria-hidden","true");document.body.appendChild(el);setze();return true}
function setze(){var s=window.__sprache==="en"?"en":"de";if(s===sprache)return;sprache=s;el.innerHTML="";items=[];
 T[s].forEach(function(z,i){var d=document.createElement("div");d.className="aus-i aus-"+(i+1);var g=document.createElement("p");g.className="aus-gross";
  z[0].split("").forEach(function(c){var sp=document.createElement("span");sp.textContent=c===" "?" ":c;g.appendChild(sp)});
  var kl=document.createElement("p");kl.className="aus-klein";kl.textContent=z[1];d.appendChild(g);d.appendChild(kl);el.appendChild(d);items.push({d:d,ch:[].slice.call(g.children),kl:kl})})}
function lauf(){requestAnimationFrame(lauf);if(!el&&!bau())return;setze();
 var hero=document.querySelector(".ac-hero"),mg=document.querySelector(".mg");if(!hero||!mg)return;
 var vh=innerHeight,hr=hero.getBoundingClientRect(),u=(hr.height-vh)/7,s0=-hr.top-5.95*u,ende=mg.getBoundingClientRect().top;
 /* s0: Scrollweg seit „100 %“ verschwunden ist; ende: Abstand bis der Pfau-Abschnitt oben ankommt */
 var span=s0+ende;var q=span>0?k(s0/span):0;var sicht=s0>0&&ende>0;
 el.style.display=sicht?"block":"none";if(!sicht)return;
 items.forEach(function(it,i){var a=i/items.length,b=(i+1)/items.length,t=k((q-a)/(b-a)),ein=t/.38,aus=k((t-.72)/.26);
  it.d.style.visibility=t>0&&t<1?"visible":"hidden";
  var n=it.ch.length;it.ch.forEach(function(c,j){var tj=k(ein*1.35-j/Math.max(1,n)*.35),e=sm(tj);
   if(i===0){c.style.opacity=e.toFixed(3);c.style.filter="blur("+((1-e)*14).toFixed(1)+"px)";c.style.transform="scale("+(0.7+0.3*e).toFixed(3)+")"}
   else{c.style.opacity="1";c.style.transform="translateY("+((1-e)*110).toFixed(1)+"%)"}});
  it.kl.style.opacity=(sm(k(ein-.45)/.55)).toFixed(3);it.kl.style.transform="translateY("+((1-sm(k(ein-.45)/.55))*12).toFixed(1)+"px)";
  var ae=sm(aus);it.d.style.opacity=(1-ae).toFixed(3);it.d.style.filter=ae>0?"blur("+(ae*12).toFixed(1)+"px)":"none";it.d.style.transform="translate(-50%,-50%) scale("+(1+ae*.18).toFixed(3)+")"})}
requestAnimationFrame(lauf)})();
