/* v49o: Nach der Erde: Galerie „Unsere Arbeiten“ (10 Platzhalter, die 21st-Vorlagen kommen später) als waagrechte Reihe beim Scrollen,
   dann Kontakt „Lassen Sie uns reden.“ mit zwei klaren Wegen: Nachricht schreiben oder Termin vereinbaren (Tag + Uhrzeit, Mo–Fr 16–19 Uhr).
   Beides öffnet das Mailprogramm mit fertigem Text an hallo@ergun-webdesign.de (keine automatische Buchung). Text bei der Erde: „Für Betriebe überall.“ */
(function(){
var MAIL="hallo@ergun-webdesign.de",ANZ=10,ZEITEN=["16:00","16:30","17:00","17:30","18:00","18:30"];
function $(s,r){return(r||document).querySelector(s)}
function pfeil(){return'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'}
function erdeText(){var n=0;document.querySelectorAll("section.ic-hero .ic-layer").forEach(function(l){var h=l.querySelector("h2");if(!h)return;n++;
 if(h.dataset.neu)return;h.dataset.neu="1";h.innerHTML='<span class="lw-z"><span>Sprechen wir über</span></span><span class="lw-z lw-z2"><span><em>Ihr Projekt.</em></span></span>';var k=l.querySelector(".ic-k");if(k)k.innerHTML='<span class="lw-punkt" aria-hidden="true"><i></i><i></i></span>Kostenloses Erstgespräch';/* v50u: Erd-Überschrift = 21st „Lets Work Together“ */var p=l.querySelector("p");if(p)p.textContent=""});return n>0}
function tage(){var out=[],d=new Date(),n=["So","Mo","Di","Mi","Do","Fr","Sa"];d.setHours(12,0,0,0);while(out.length<10){d.setDate(d.getDate()+1);var w=d.getDay();if(w>0&&w<6)out.push({kurz:n[w],tag:d.getDate()+"."+(d.getMonth()+1)+".",lang:["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"][w]+", "+d.getDate()+"."+(d.getMonth()+1)+"."+d.getFullYear()})}return out}
function bau(){var fuss=$("footer.ergun-jagd"),wirt=$(".ergun-schluss");if(!fuss||!wirt||!erdeText())return false;
 /* Galerie */
 var g=document.createElement("section");g.className="gal";g.id="galerie";
 var karten="";for(var i=1;i<=ANZ;i++)karten+='<article class="gal-karte"><div class="gal-bild"><span class="gal-nr">'+(i<10?"0":"")+i+'</span><span class="gal-platz">Vorlage folgt</span></div><p class="gal-name">Projekt '+(i<10?"0":"")+i+'</p></article>';
 g.innerHTML='<div class="gal-buehne"><header class="gal-kopf"><p class="gal-k">Unsere Arbeiten</p><h2>Seiten, die man<br><em>gern anschaut.</em></h2></header><div class="gal-reihe">'+karten+'</div><p class="gal-hinweis">Weiterscrollen</p></div>';
 /* Kontakt */
 var k=document.createElement("section");k.className="kt";k.id="kontakt";
 var tg=tage().map(function(t,i){return'<button type="button" class="kt-tag" data-i="'+i+'" data-lang="'+t.lang+'"><b>'+t.kurz+'</b>'+t.tag+'</button>'}).join("");
 var zt=ZEITEN.map(function(z){return'<button type="button" class="kt-zeit" data-z="'+z+'">'+z+'</button>'}).join("");
 var felder='<label><span>Ihr Name</span><input name="name" autocomplete="name"></label><label><span>E-Mail-Adresse</span><input name="mail" type="email" autocomplete="email"></label>';
 var ok='<label class="kt-ok"><input type="checkbox" name="ok"><span>Ich habe die <a href="datenschutz.html" target="_blank">Datenschutzerklärung</a> gelesen und bin einverstanden, dass ich zu meiner Anfrage kontaktiert werde.</span></label><p class="kt-f" role="alert"></p>';
 k.innerHTML='<div class="kt-innen"><p class="kt-k">Kostenloses Erstgespräch</p><h2>Lassen Sie uns <em>reden.</em></h2><p class="kt-sub">Sie brauchen eine Website oder haben eine Idee? Schreiben Sie uns oder wählen Sie direkt einen Termin.</p>'+
  '<div class="kt-wege"><button type="button" class="kt-weg" data-w="termin"><span>Termin vereinbaren</span>'+pfeil()+'</button><button type="button" class="kt-weg kt-weg2" data-w="nachricht"><span>Nachricht schreiben</span>'+pfeil()+'</button></div>'+
  '<form class="kt-karte" data-w="termin" novalidate hidden><p class="kt-frage">Worum geht es?</p><div class="kt-chips">'+["Neue Website","Website erneuern","Online-Shop","Noch unsicher"].map(function(x){return'<button type="button" class="kt-chip" data-v="'+x+'">'+x+'</button>'}).join("")+'</div>'+felder+'<label><span>Wann passt es Ihnen? <small>(optional)</small></span><input name="wunsch" autocomplete="off" placeholder="z. B. Dienstag ab 17 Uhr"></label><label><span>Kurz zu Ihrem Vorhaben <small>(optional)</small></span><textarea name="vorhaben" rows="2" placeholder="z. B. Friseursalon, Seite mit Preisen und Online-Termin"></textarea></label>'+ok+'<button type="submit" class="kt-senden">Absenden '+pfeil()+'</button></form>'+
  '<form class="kt-karte" data-w="nachricht" novalidate hidden>'+felder+'<label><span>Was haben Sie vor? (optional)</span><textarea name="text" rows="3"></textarea></label>'+ok+'<button type="submit" class="kt-senden">Nachricht senden '+pfeil()+'</button></form></div>';
 wirt.insertBefore(g,fuss);wirt.insertBefore(k,fuss);
 k.querySelectorAll(".kt-weg").forEach(function(b){b.addEventListener("click",function(){var w=b.dataset.w;k.querySelectorAll(".kt-weg").forEach(function(x){x.classList.toggle("an",x===b)});
  k.querySelectorAll(".kt-karte").forEach(function(f){f.hidden=f.dataset.w!==w});var f=k.querySelector('.kt-karte[data-w="'+w+'"]');setTimeout(function(){if(!document.documentElement.classList.contains("kt-offen"))f.scrollIntoView({behavior:"smooth",block:"center"})},60)})});
 var wahl={tag:null,zeit:null,art:[]};
 k.querySelectorAll(".kt-chip").forEach(function(c){c.addEventListener("click",function(){c.classList.toggle("an");wahl.art=[].map.call(k.querySelectorAll(".kt-chip.an"),function(x){return x.dataset.v})})});
 k.querySelectorAll(".kt-tag").forEach(function(b){b.addEventListener("click",function(){wahl.tag=b.dataset.lang;k.querySelectorAll(".kt-tag").forEach(function(x){x.classList.toggle("an",x===b)})})});
 k.querySelectorAll(".kt-zeit").forEach(function(b){b.addEventListener("click",function(){wahl.zeit=b.dataset.z;k.querySelectorAll(".kt-zeit").forEach(function(x){x.classList.toggle("an",x===b)})})});
 k.querySelectorAll(".kt-karte").forEach(function(f){var fe=f.querySelector(".kt-f");f.addEventListener("submit",function(e){e.preventDefault();var n=f.name.value.trim(),m=f.mail.value.trim(),termin=f.dataset.w==="termin";
  var wu=termin&&f.wunsch?f.wunsch.value.trim():"";
  
  if(!n)return fe.textContent="Bitte geben Sie Ihren Namen an.";
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m))return fe.textContent="Bitte prüfen Sie Ihre E-Mail-Adresse.";
  if(!f.ok.checked)return fe.textContent="Bitte bestätigen Sie die Datenschutzerklärung.";
  fe.textContent="";var betreff,b;
  if(termin){betreff="Terminwunsch Erstgespräch – "+n;b=["Hallo ERGUN.,","","ich hätte gern ein kostenloses Erstgespräch.","Worum es geht: "+(wahl.art.length?wahl.art.join(", "):"noch offen"),"Wunschtermin: "+(wu||"egal, bitte Vorschlag"),(f.vorhaben&&f.vorhaben.value.trim()?"Vorhaben: "+f.vorhaben.value.trim():""),"","Name: "+n,"E-Mail: "+m].join("\n")}
  else{betreff="Erstgespräch: Anfrage von "+n;b=["Hallo ERGUN.,","","Name: "+n,"E-Mail: "+m,f.text.value.trim()?"\n"+f.text.value.trim():""].join("\n")}
  location.href="mailto:"+MAIL+"?subject="+encodeURIComponent(betreff)+"&body="+encodeURIComponent(b);
  fe.classList.add("ok");fe.textContent="Danke, "+n.split(" ")[0]+". Bitte in Ihrem Mailprogramm noch auf Senden tippen – wir melden uns innerhalb eines Tages."})});
 /* Galerie: Reihe wandert beim Scrollen nach links */
 var reihe=g.querySelector(".gal-reihe");
 (function lauf(){requestAnimationFrame(lauf);var r=g.getBoundingClientRect(),vh=innerHeight,weg=r.height-vh;if(r.bottom<0||r.top>vh)return;
  var p=Math.min(1,Math.max(0,-r.top/Math.max(1,weg))),max=Math.max(0,reihe.scrollWidth-innerWidth+innerWidth*.08);
  reihe.style.transform="translate3d("+(-max*p).toFixed(1)+"px,0,0)"})();
 /* v49z: Kontakt sitzt direkt bei der Erde – zwei Pfeil-Knöpfe unter „Ihre Website. Wie Sie sie wollen.“, das Formular öffnet sich darüber als Fenster */
 var zu=document.createElement("button");zu.type="button";zu.className="kt-zu";zu.setAttribute("aria-label","Schließen");zu.innerHTML="Schließen ✕";document.body.appendChild(zu);/* v50l: Schließen liegt außerhalb des Fensters, bleibt immer sichtbar */
 function auf(w){document.documentElement.classList.add("kt-offen");k.scrollTop=0;var b=k.querySelector('.kt-weg[data-w="'+(w||"termin")+'"]');if(b)b.click();addEventListener("keydown",esc)}
 function schliess(){document.documentElement.classList.remove("kt-offen");removeEventListener("keydown",esc)}
 function esc(e){if(e.key==="Escape")schliess()}
 zu.addEventListener("click",schliess);k.addEventListener("click",function(e){if(e.target===k)schliess()});
 /* v50u: statt Pfeil-Knopf die 21st-Vorlage „Lets Work Together“: Kreis-Pfeil unter „Lassen Sie uns reden.“ – Klick lässt alles wegfliegen,
    dann „Super – Dann sprechen wir“ mit Knopf „Erstgespräch anfragen“, der das bisherige Formular-Fenster öffnet. Zustand als Klasse am Abschnitt, damit die Eisblau-Ebene (.ic-inv) deckungsgleich mitläuft. */
 var PF='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  KAL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>';
 var ew=document.createElement("div");ew.className="erde-wege lw";
 ew.innerHTML='<button type="button" class="lw-kreis" aria-label="Erstgespräch vereinbaren"><i class="lw-ring"></i>'+PF+'</button>'+
  '<div class="lw-text"><span>Erzählen Sie uns, was Sie vorhaben. Im Erstgespräch klären wir Ziel, Umfang und Preis.</span></div>'+
  '<div class="lw-ok"><span class="lw-ok-k">Der erste Schritt</span><span class="lw-ok-h">Wann passt es Ihnen?</span>'+
  '<button type="button" class="lw-knopf" tabindex="-1"><i class="lw-strich"></i><span class="lw-pille">'+KAL+'<span>Termin anfragen</span>'+PF+'</span><i class="lw-strich"></i></button>'+
  '<span class="lw-ok-u">Kostenlos · Unverbindlich · Antwort in 24 h</span></div>';
 var held=null;function zustand(c,an){if(!held)held=document.querySelector("section.ic-hero");if(held)held.classList.toggle(c,an)}
 function klick(){if(!held)held=document.querySelector("section.ic-hero");if(!held||held.classList.contains("lw-weg"))return;zustand("lw-ueber",false);zustand("lw-weg",true);
  setTimeout(function(){zustand("lw-da",true);var b=ew.querySelector(".lw-knopf");b.removeAttribute("tabindex");ew.querySelector(".lw-kreis").setAttribute("tabindex","-1");try{b.focus({preventScroll:true})}catch(e){}},500)}
 var kreis=ew.querySelector(".lw-kreis");
 kreis.addEventListener("mouseenter",function(){zustand("lw-ueber",true)});kreis.addEventListener("mouseleave",function(){zustand("lw-ueber",false)});kreis.addEventListener("click",klick);
 ew.querySelector(".lw-knopf").addEventListener("click",function(){auf("termin")});
 (function ueberschrift(){var h=document.querySelector("section.ic-hero .ic-dark:not(.ic-inv) h2");if(!h){setTimeout(ueberschrift,300);return}
  h.addEventListener("mouseenter",function(){zustand("lw-ueber",true)});h.addEventListener("mouseleave",function(){zustand("lw-ueber",false)});h.addEventListener("click",klick)})();
 (function setz(){var h=document.querySelector("section.ic-hero .ic-dark:not(.ic-inv)"),iv=document.querySelector("section.ic-hero .ic-inv");if(!h||!iv){setTimeout(setz,300);return}h.appendChild(ew);var c=ew.cloneNode(true);c.setAttribute("aria-hidden","true");c.querySelectorAll("button").forEach(function(b){b.tabIndex=-1});iv.appendChild(c)})();/* Platzhalter in der Inversions-Ebene, damit beide Schriften deckungsgleich bleiben */
 window.__ktAuf=auf;
 document.querySelectorAll('a[href="#kontakt"]').forEach(function(a){a.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();auf("termin")},true)});
 return true}
(function warte(){if(!bau())setTimeout(warte,400)})();
})();
