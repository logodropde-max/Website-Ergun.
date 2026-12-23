/* v50i: Fragebogen wie auf der alten ERGUN.-Seite (Sonnen-Version), nur ohne Bild:
   Name · Antwort per WhatsApp oder E-Mail · passende Nummer/Adresse · Nachricht · Datenschutz-Haken · „Anfrage senden“ · Danke-Karte.
   Sitzt im Fenster „Lassen Sie uns reden.“ (section.kt) statt der alten Formulare. */
(function(){
var WA_NUMMER="4915906344961",MAIL="hallo@ergun-webdesign.de";
var IC_WA='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 12 12 0 0 0 4.6 4c.6.3 1.1.4 1.5.5a3.6 3.6 0 0 0 1.7.1 2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>';
var IC_MAIL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6 8.5-6"/></svg>';
var IC_PFEIL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>';
var HTML='<form class="anfrage" id="anfrage" novalidate>'+
 '<div class="anfrage__punkte" aria-hidden="true"></div>'+
 '<div class="field"><label for="f-name">Name <span class="pflicht" aria-hidden="true">*</span></label><input id="f-name" name="name" type="text" autocomplete="name" required aria-required="true" aria-describedby="f-name-err"><span class="field__error" id="f-name-err" aria-live="polite"></span></div>'+
 '<fieldset class="anfrage__gruppe" aria-describedby="f-weg-err"><legend>Antwort per <span class="pflicht" aria-hidden="true">*</span></legend><div class="weg">'+
  '<label class="weg__option"><input type="radio" name="weg" value="whatsapp"><span>'+IC_WA+' WhatsApp</span></label>'+
  '<label class="weg__option"><input type="radio" name="weg" value="mail"><span>'+IC_MAIL+' E-Mail</span></label>'+
 '</div><span class="field__error" id="f-weg-err" aria-live="polite"></span></fieldset>'+
 '<div class="field" data-feld-tel hidden><label for="f-tel">Telefonnummer <span class="pflicht" aria-hidden="true">*</span></label><input id="f-tel" name="tel" type="tel" autocomplete="tel" inputmode="tel" placeholder="+49 …" aria-describedby="f-tel-err"><span class="field__error" id="f-tel-err" aria-live="polite"></span></div>'+
 '<div class="field" data-feld-mail hidden><label for="f-mail">E-Mail-Adresse <span class="pflicht" aria-hidden="true">*</span></label><input id="f-mail" name="email" type="email" autocomplete="email" inputmode="email" placeholder="name@firma.de" aria-describedby="f-mail-err"><span class="field__error" id="f-mail-err" aria-live="polite"></span></div>'+
 '<div class="field"><label for="f-text">Nachricht <small>(optional)</small></label><textarea id="f-text" name="text" rows="3" placeholder="Was machen Sie? Ein, zwei Sätze genügen."></textarea></div>'+
 '<p class="form__hint">Logo oder Fotos können Sie uns danach einfach per WhatsApp oder E-Mail schicken.</p>'+
 '<div class="field"><label class="anfrage__haken"><input type="checkbox" name="datenschutz" aria-describedby="f-ds-err"><span class="haken__box" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5.5 12.5l4.5 4.5L18.5 7.5"/></svg></span><span>Ich habe die <a href="datenschutz.html" target="_blank">Datenschutzerklärung</a> gelesen und bin einverstanden, dass ich zu meiner Anfrage kontaktiert werde, und bestätige, dass ich als Unternehmer anfrage. <span class="pflicht" aria-hidden="true">*</span></span></label><span class="field__error" id="f-ds-err" aria-live="polite"></span></div>'+
 '<button class="anfrage__senden" type="submit"><span>Anfrage senden</span><span class="anfrage__pfeil" aria-hidden="true">'+IC_PFEIL+'</span></button>'+
 '<p class="form__status" data-status aria-live="polite"></p>'+
 '<p class="form__hint">Felder mit * sind Pflicht. „Anfrage senden“ öffnet WhatsApp bzw. Ihr Mailprogramm mit der fertigen Nachricht. Ihre Angaben speichert die Website nicht.</p>'+
 '<div class="anfrage__hp" aria-hidden="true"><label>Website <input type="text" name="webseite" tabindex="-1" autocomplete="off"></label></div>'+
 '<div class="anfrage__danke" data-danke hidden tabindex="-1"><span class="anfrage__check" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 12.5 4 4 8-9"/></svg></span>'+
  '<h3 class="anfrage__danke-titel" data-danke-titel>Danke!</h3><p data-danke-text>Wir melden uns persönlich bei Ihnen.</p>'+
  '<div class="anfrage__danke-knoepfe"><a class="anfrage__knopf anfrage__knopf--voll" href="#" data-nochmal>WhatsApp erneut öffnen</a><button class="anfrage__knopf" type="button" data-bearbeiten>Nachricht bearbeiten</button></div>'+
  '<p class="form__hint">Klappt es nicht? Schreiben Sie uns direkt an <a href="mailto:'+MAIL+'">'+MAIL+'</a>.</p></div>'+
'</form>';
function bau(){var k=document.querySelector("section.kt .kt-innen");if(!k)return false;if(k.querySelector("#anfrage"))return true;
 k.querySelectorAll(".kt-karte").forEach(function(f){f.remove()});
 var w=document.createElement("div");w.innerHTML=HTML;var form=w.firstChild;k.appendChild(form);los(form);return true}
/* v50t: Fragen nach Vorbild Emilion Builds (nur die Fragen, Design bleibt ERGUN.): 6 Schritte
   1 Wobei brauchen Sie Hilfe? (mehrere) · 2 Hauptziel (mehrere) · 3 Ideen (optional) · 4 Budget (Regler) · 5 Start · 6 Kontakt */
var FRAGEN=[
 {k:"bedarf",t:"Wobei brauchen Sie Hilfe?",u:"Wählen Sie alles aus, was zutrifft.",multi:1,o:["Neue Website erstellen","Meine Website erneuern","Online-Shop","Logo und Auftritt","Etwas anderes"]},
 {k:"ziel",t:"Was ist Ihr Hauptziel?",u:"Wählen Sie alles aus, was zutrifft.",multi:1,o:["Mehr Kunden oder Umsatz","Bei Google gefunden werden","Professioneller wirken","Neues Geschäft starten","Weiß ich noch nicht"]},
 {k:"ideen",t:"Was soll Ihre Website können? <small>(optional)</small>",u:"Kein Muss, Sie können direkt weiter.",frei:1},
 {k:"budget",t:"Mit welchem Budget planen Sie?",u:"Ziehen Sie den Regler auf Ihr Budget.",regler:1},
 {k:"start",t:"Wann soll es losgehen?",o:["So schnell wie möglich","In den nächsten Wochen","Ich schaue mich erst um"]}];
var ANZ=FRAGEN.length+1,B_MIN=250,B_MAX=2000;
function euro(v){return v>=B_MAX?"2.000 €+":String(v).replace(/\B(?=(\d{3})+(?!\d))/g,".")+" €"}
var CSS='.schritt-unter{margin:-4px 0 14px;opacity:.7;font-size:.95em}'+
 '.schritt-weiter{margin-top:16px;width:100%}.schritt-weiter[disabled]{opacity:.4;pointer-events:none}'+
 '.schritt-budget{font-size:clamp(34px,7vw,52px);font-weight:600;letter-spacing:-.02em;margin:6px 0 14px;font-variant-numeric:tabular-nums}'+
 '.schritt-regler{width:100%;accent-color:#c3f4ff;height:28px;cursor:pointer}.schritt-skala{display:flex;justify-content:space-between;opacity:.6;font-size:.85em;margin-top:4px}'+
 '.schritt .field{margin-bottom:12px}';
function schritte(form){
 if(!document.getElementById("anfrage-v50t")){var st=document.createElement("style");st.id="anfrage-v50t";st.textContent=CSS;document.head.appendChild(st)}
 var letzt=document.createElement("div");letzt.className="schritt";letzt.dataset.s=String(ANZ);
 [].slice.call(form.children).forEach(function(c){if(!c.matches(".anfrage__hp,.anfrage__danke,.anfrage__punkte"))letzt.appendChild(c)});
 var kopf=document.createElement("div");kopf.className="schritt-kopf";kopf.innerHTML='<button type="button" class="schritt-zurueck" aria-label="Zurück">← Zurück</button><span class="schritt-zahl">1 / '+ANZ+'</span><i class="schritt-balken"><b></b></i>';
 form.insertBefore(letzt,form.querySelector(".anfrage__hp"));form.insertBefore(kopf,form.firstChild);
 var wahl={};
 var PF='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>';
 FRAGEN.forEach(function(f,i){var d=document.createElement("div");d.className="schritt";d.dataset.s=String(i+1);var h='<p class="schritt-frage">'+f.t+'</p><p class="schritt-unter">'+(f.u||"")+'</p>';
  if(f.o)h+='<div class="schritt-wahl">'+f.o.map(function(o){return'<button type="button" class="schritt-option" data-v="'+o+'" aria-pressed="false"><span>'+o+'</span>'+(f.multi?'':PF)+'</button>'}).join("")+'</div>';
  if(f.frei)h+='<div class="field"><label for="f-ideen" class="sr-only" style="position:absolute;left:-9999px">Ihre Ideen</label><textarea id="f-ideen" rows="3" placeholder="z. B. Online-Termine, mehr Bilder, eine Seite, die Ihnen gefällt …"></textarea></div>';
  if(f.regler)h+='<p class="schritt-budget" aria-live="polite">590 €</p><input class="schritt-regler" type="range" min="'+B_MIN+'" max="'+B_MAX+'" step="50" value="590" aria-label="Budget"><div class="schritt-skala"><span>'+euro(B_MIN)+'</span><span>'+euro(B_MAX)+'</span></div>';
  if(f.multi||f.frei||f.regler)h+='<button type="button" class="anfrage__senden schritt-weiter"'+(f.multi?' disabled':'')+'><span>'+(f.frei?"Überspringen":"Weiter")+'</span><span class="anfrage__pfeil" aria-hidden="true">'+PF+'</span></button>';
  d.innerHTML=h;var weiter=d.querySelector(".schritt-weiter");
  if(f.o)d.querySelectorAll(".schritt-option").forEach(function(b){b.addEventListener("click",function(){
   if(f.multi){var an=!b.classList.contains("an");b.classList.toggle("an",an);b.setAttribute("aria-pressed",an?"true":"false");
    wahl[f.k]=[].slice.call(d.querySelectorAll(".schritt-option.an")).map(function(x){return x.dataset.v});weiter.disabled=!wahl[f.k].length;return}
   wahl[f.k]=b.dataset.v;d.querySelectorAll(".schritt-option").forEach(function(x){x.classList.toggle("an",x===b)});setTimeout(function(){zeige(i+2)},220)})});
  if(f.frei){var ta=d.querySelector("#f-ideen");ta.addEventListener("input",function(){weiter.querySelector("span").textContent=ta.value.trim()?"Weiter":"Überspringen";wahl.ideen=ta.value.trim()})}
  if(f.regler){var rg=d.querySelector(".schritt-regler"),az=d.querySelector(".schritt-budget");wahl.budget=euro(590);rg.addEventListener("input",function(){var v=+rg.value;az.textContent=euro(v);wahl.budget=euro(v)})}
  if(weiter)weiter.addEventListener("click",function(){zeige(i+2)});
  form.insertBefore(d,letzt)});

 function zeige(n){form.dataset.s=String(n);kopf.querySelector(".schritt-zahl").textContent=n+" / "+ANZ;kopf.querySelector(".schritt-balken b").style.width=(n/ANZ*100)+"%";
  kopf.querySelector(".schritt-zurueck").style.visibility=n>1?"visible":"hidden";
  form.querySelectorAll(".schritt").forEach(function(x){var an=x.dataset.s===String(n);x.hidden=!an;if(an){x.classList.remove("rein");void x.offsetWidth;x.classList.add("rein")}});
  if(n===ANZ){var z=form.querySelector("#f-name");if(z&&matchMedia("(pointer:fine)").matches)setTimeout(function(){z.focus({preventScroll:true})},300)}}
 kopf.querySelector(".schritt-zurueck").addEventListener("click",function(){var n=+form.dataset.s||1;if(n>1)zeige(n-1)});
 zeige(1);form.__wahl=wahl;form.__zeige=zeige}
function los(form){schritte(form);
 var ruhig=matchMedia("(prefers-reduced-motion: reduce)").matches,status=form.querySelector("[data-status]"),danke=form.querySelector("[data-danke]");
 function wert(n){var e=form.elements[n];return e?String(e.value||"").trim():""}
 function weg(){var r=form.querySelector('input[name="weg"]:checked');return r?r.value:""}
 function wegFelder(){var x=weg();form.querySelector("[data-feld-tel]").hidden=x!=="whatsapp";form.querySelector("[data-feld-mail]").hidden=x!=="mail"}
 form.addEventListener("change",function(e){var t=e.target;
  if(t.name==="weg"){wegFelder();pruefeFeld("weg");status.textContent="";var n=t.value==="whatsapp"?form.elements.tel:form.elements.email;if(n&&!ruhig){var f=n.closest(".field");f.classList.add("ist-neu");setTimeout(function(){f.classList.remove("ist-neu")},600)}}
  if(t.name==="datenschutz")pruefeFeld("datenschutz")});
 var regeln={
  name:function(v){return v.length>=2?"":"Bitte geben Sie Ihren Namen ein."},
  weg:function(){return weg()?"":"Bitte wählen Sie, wie wir Ihnen antworten sollen."},
  tel:function(v){return !v?"Bitte geben Sie Ihre Telefonnummer ein.":(/^\+?[\d\s()\/.-]{6,20}$/.test(v)&&v.replace(/\D/g,"").length>=6?"":"Bitte geben Sie eine gültige Telefonnummer ein, z. B. +49 170 1234567.")},
  email:function(v){return !v?"Bitte geben Sie Ihre E-Mail-Adresse ein.":(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)?"":"Bitte geben Sie eine gültige E-Mail ein.")},
  datenschutz:function(){return form.elements.datenschutz.checked?"":"Bitte stimmen Sie der Datenschutzerklärung zu und bestätigen Sie, dass Sie als Unternehmer anfragen."}};
 var ORT={weg:"f-weg-err",name:"f-name-err",tel:"f-tel-err",email:"f-mail-err",datenschutz:"f-ds-err"};
 function pruefeFeld(k){var el=k==="weg"?null:form.elements[k],t=regeln[k](el?el.value.trim():""),out=document.getElementById(ORT[k]),wr=out&&out.closest(".field, .anfrage__gruppe");
  if(wr)wr.classList.toggle("hat-fehler",!!t);if(out)out.textContent=t||"";
  (el?[el]:[].slice.call(form.querySelectorAll('input[name="'+k+'"]'))).forEach(function(x){x.setAttribute("aria-invalid",t?"true":"false")});return !t}
 function pflicht(){var x=weg();return ["name","weg"].concat(x==="whatsapp"?["tel"]:x==="mail"?["email"]:[],["datenschutz"])}
 function pruefen(){var erster=null;pflicht().forEach(function(k){if(!pruefeFeld(k)&&!erster)erster=k});
  if(erster){var z=erster==="weg"?form.querySelector('input[name="weg"]'):form.elements[erster];z.focus({preventScroll:true});z.closest(".field, .anfrage__gruppe").scrollIntoView({behavior:ruhig?"auto":"smooth",block:"center"})}return !erster}
 ["name","email","tel"].forEach(function(k){var el=form.elements[k];
  el.addEventListener("blur",function(){if(el.value.trim()||el.getAttribute("aria-invalid")==="true")pruefeFeld(k)});
  el.addEventListener("input",function(){if(el.getAttribute("aria-invalid")==="true")pruefeFeld(k)})});
 function nachricht(){var text=wert("text"),wa=weg()==="whatsapp";
  var W=form.__wahl||{},L=function(x){return x&&x.length?(Array.isArray(x)?x.join(", "):x):"–"};var z=["Hallo, ich möchte ein kostenloses Erstgespräch.","","Wobei ich Hilfe brauche: "+L(W.bedarf),"Hauptziel: "+L(W.ziel),"Budget: "+L(W.budget),"Start: "+L(W.start)].concat(W.ideen?["Ideen: "+W.ideen]:[],W.vorbild?["Vorbilder: "+W.vorbild]:[],["","Name: "+wert("name"),"Antwort per: "+(wa?"WhatsApp":"E-Mail"),wa?"Telefon: "+wert("tel"):"E-Mail: "+wert("email")]);
  if(text)z.push("","Nachricht:",text);z.push("","Datenschutz: zugestimmt","Anfrage als Unternehmer bestätigt","Gesendet über die Website.");return z.join("\n")}
 function waLink(){return "https://wa.me/"+WA_NUMMER+"?text="+encodeURIComponent(nachricht())}
 function mailLink(){return "mailto:"+MAIL+"?subject="+encodeURIComponent("Erstgespräch über ERGUN.")+"&body="+encodeURIComponent(nachricht())}
 function oeffnen(){if(weg()==="whatsapp"){var l=waLink(),win=window.open(l,"_blank");if(win){try{win.opener=null}catch(e){}}else location.href=l}else location.href=mailLink()}
 var nochmal=danke.querySelector("[data-nochmal]");
 function dankeZeigen(echt){var vn=wert("name").split(/\s+/)[0]||"",wa=weg()==="whatsapp";
  danke.querySelector("[data-danke-titel]").textContent="Danke"+(vn?", "+vn:"")+"!";
  danke.querySelector("[data-danke-text]").textContent=(wa?"WhatsApp ist geöffnet, tippen Sie dort nur noch auf Senden.":"Ihr Mailprogramm ist geöffnet, bitte dort nur noch auf Senden tippen.")+" Wir melden uns persönlich bei Ihnen.";
  nochmal.textContent=wa?"WhatsApp erneut öffnen":"E-Mail erneut öffnen";nochmal.href=echt?(wa?waLink():mailLink()):"#";
  if(wa){nochmal.target="_blank";nochmal.rel="noopener"}else{nochmal.removeAttribute("target");nochmal.removeAttribute("rel")}
  form.classList.add("ist-weg");setTimeout(function(){danke.hidden=false;form.classList.remove("ist-weg");form.classList.add("ist-gesendet");danke.focus({preventScroll:true})},ruhig?0:280)}
 danke.querySelector("[data-bearbeiten]").addEventListener("click",function(){form.classList.remove("ist-gesendet");danke.hidden=true;form.__zeige(ANZ)});
 form.addEventListener("submit",function(e){e.preventDefault();status.textContent="";
  if(wert("webseite")){dankeZeigen(false);return}
  if(!pruefen()){status.textContent="Bitte prüfen Sie die markierten Felder.";return}
  try{oeffnen();dankeZeigen(true)}catch(err){status.textContent="Das hat leider nicht geklappt. Schreiben Sie uns gern direkt: "+MAIL}});
}
(function warte(){if(!bau())setTimeout(warte,400)})();
new MutationObserver(function(){var f=document.getElementById("anfrage");if(document.documentElement.classList.contains("kt-offen")&&f&&f.__zeige&&!f.classList.contains("ist-gesendet")&&!f.__offen){f.__offen=1;f.__zeige(1)}if(!document.documentElement.classList.contains("kt-offen")&&f)f.__offen=0}).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
})();
