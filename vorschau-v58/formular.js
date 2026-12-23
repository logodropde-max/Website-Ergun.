/* Formular in der geöffneten Erde (auf dem hellen Schwarz-Weiß-Verlauf). Öffnet das Mailprogramm mit der fertigen Anfrage. */
(function(){
var MAIL="hallo@ergun-webdesign.de";
function bau(){var w=document.querySelector(".ic-welle3"),hero=document.querySelector("section.ic-hero");if(!w||!hero)return false;
 w.removeAttribute("aria-hidden");var karte=document.createElement("div");karte.className="kf";
 karte.innerHTML='<p class="kf-k">Kostenloses Erstgespräch</p><h3>Lassen Sie uns reden.</h3>'+
 '<form class="kf-form" novalidate><label><span>Ihr Name</span><input name="name" autocomplete="name" required></label>'+
 '<label><span>E-Mail-Adresse</span><input name="mail" type="email" autocomplete="email" required></label>'+
 '<label><span>Was haben Sie vor? (optional)</span><textarea name="text" rows="3"></textarea></label>'+
 '<label class="kf-c"><input type="checkbox" name="ok"><span>Ich habe die <a href="datenschutz.html" target="_blank">Datenschutzerklärung</a> gelesen und bin einverstanden, dass ich zu meiner Anfrage kontaktiert werde.</span></label>'+
 '<p class="kf-f" role="alert"></p><button type="submit">Anfrage senden</button></form>';
 w.appendChild(karte);var f=karte.querySelector("form"),fe=karte.querySelector(".kf-f");
 f.addEventListener("submit",function(e){e.preventDefault();var n=f.name.value.trim(),m=f.mail.value.trim();
  if(!n)return fe.textContent="Bitte geben Sie Ihren Namen an.";
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m))return fe.textContent="Bitte prüfen Sie Ihre E-Mail-Adresse.";
  if(!f.ok.checked)return fe.textContent="Bitte bestätigen Sie die Datenschutzerklärung.";
  fe.textContent="";var b=["Hallo ERGUN.,","","Name: "+n,"E-Mail: "+m,f.text.value.trim()?"\n"+f.text.value.trim():""].join("\n");
  location.href="mailto:"+MAIL+"?subject="+encodeURIComponent("Erstgespräch: Anfrage von "+n)+"&body="+encodeURIComponent(b);
  karte.classList.add("gesendet");karte.querySelector("h3").textContent="Danke, "+n.split(" ")[0]+". Bitte in Ihrem Mailprogramm noch auf Senden tippen."});
 return true}
(function warte(){if(!bau())setTimeout(warte,300)})();
})();
