/* v55: Kontakt im Weltall. Schlanke, dunkle Karte: „Kostenlosen Entwurf anfragen" + kurzes Formular, das per POST JSON an
   KONTAKT_ENDPUNKT geht (Telegram-Meldung an Emre). Bei Erfolg Dankeskarte, bei Fehler Hinweis auf WhatsApp. Darunter E-Mail-
   und WhatsApp-Knopf als Alternative. Sitzt im vorhandenen Kontakt-Panel (section.kt .kt-innen); „Kontakt" oben rechts oeffnet es. */
(function () {
  "use strict";
  var KONTAKT_ENDPUNKT = "https://mindprime.de/api/ergun-kontakt";
  var MAIL = "hallo@ergun-webdesign.de", WA = "4915906344961";
  var IC_WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 12 12 0 0 0 4.6 4c.6.3 1.1.4 1.5.5a3.6 3.6 0 0 0 1.7.1 2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>';
  var IC_MAIL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6 8.5-6"/></svg>';

  var CSS =
    ".kk{width:min(100%,560px);margin:0 auto;text-align:left;background:rgba(10,16,28,.55);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.12);border-radius:22px;padding:clamp(22px,3.4vw,38px);color:#eef3fb}" +
    ".kk h3{margin:0;font:700 clamp(24px,3.4vw,34px)/1.1 inherit;letter-spacing:-.02em}" +
    ".kk .kk-sub{margin:.6em 0 1.4em;opacity:.78;font-size:15px;line-height:1.5}" +
    ".kk .kk-feld{margin-bottom:14px}" +
    ".kk label{display:block;font-size:13px;letter-spacing:.02em;opacity:.8;margin-bottom:6px}" +
    ".kk input,.kk textarea{width:100%;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.16);border-radius:12px;color:#fff;font:inherit;font-size:16px;padding:12px 14px;transition:border-color .2s}" +
    ".kk input:focus,.kk textarea:focus{outline:none;border-color:#8fb4ff}" +
    ".kk .kk-zwei{display:flex;gap:12px}.kk .kk-zwei .kk-feld{flex:1;margin-bottom:14px}" +
    "@media(max-width:520px){.kk .kk-zwei{display:block}}" +
    ".kk .kk-haken{display:flex;gap:10px;align-items:flex-start;font-size:13px;opacity:.85;cursor:pointer;margin:2px 0 16px}" +
    ".kk .kk-haken input{width:18px;height:18px;flex:0 0 auto;margin-top:1px;accent-color:#8fb4ff}" +
    ".kk .kk-haken a{color:#cfe0ff}" +
    ".kk .kk-btn{width:100%;border:0;border-radius:12px;background:#eef3fb;color:#0b1220;font:600 16px/1 inherit;padding:15px;cursor:pointer;transition:opacity .2s}" +
    ".kk .kk-btn:hover{opacity:.9}.kk .kk-btn[disabled]{opacity:.5;cursor:default}" +
    ".kk .kk-status{margin:12px 0 0;font-size:14px;min-height:1.2em}.kk .kk-status.err{color:#ff9b9b}.kk .kk-status.ok{color:#9ee6b4}" +
    ".kk .kk-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}" +
    ".kk .kk-alt{display:flex;gap:12px;margin-top:18px}@media(max-width:520px){.kk .kk-alt{flex-direction:column}}" +
    ".kk .kk-alt a{flex:1;display:flex;align-items:center;justify-content:center;gap:9px;padding:13px;border-radius:12px;border:1px solid rgba(255,255,255,.18);color:#eef3fb;text-decoration:none;font-size:15px;font-weight:600;background:rgba(255,255,255,.04)}" +
    ".kk .kk-alt a:hover{background:rgba(255,255,255,.1)}.kk .kk-alt svg{width:19px;height:19px}" +
    ".kk .kk-alt .wa{color:#25d366}.kk .kk-danke{text-align:center;padding:10px 0}.kk .kk-danke h3{margin-bottom:.4em}";

  var HTML =
    '<form class="kk" id="kk-form" novalidate>' +
    '<h3>Kostenlosen Entwurf anfragen</h3>' +
    '<p class="kk-sub">Sie bekommen innerhalb von 48 Stunden einen ersten Entwurf Ihrer neuen Website, unverbindlich.</p>' +
    '<div class="kk-zwei"><div class="kk-feld"><label for="kk-name">Name</label><input id="kk-name" name="name" type="text" autocomplete="name" required></div>' +
    '<div class="kk-feld"><label for="kk-betrieb">Betrieb</label><input id="kk-betrieb" name="betrieb" type="text" autocomplete="organization"></div></div>' +
    '<div class="kk-zwei"><div class="kk-feld"><label for="kk-tel">Telefon</label><input id="kk-tel" name="telefon" type="tel" autocomplete="tel" inputmode="tel" placeholder="+49 …"></div>' +
    '<div class="kk-feld"><label for="kk-mail">E-Mail</label><input id="kk-mail" name="email" type="email" autocomplete="email" inputmode="email" placeholder="name@firma.de"></div></div>' +
    '<div class="kk-feld"><label for="kk-nachricht">Kurze Nachricht <span style="opacity:.6">(optional)</span></label><textarea id="kk-nachricht" name="nachricht" rows="3" placeholder="Worum geht es? Ein, zwei Sätze genügen."></textarea></div>' +
    '<label class="kk-haken"><input type="checkbox" name="datenschutz" required><span>Ich habe die <a href="datenschutz.html" target="_blank" rel="noopener">Datenschutzerklärung</a> gelesen und bin einverstanden, dass ich zu meiner Anfrage kontaktiert werde.</span></label>' +
    '<button class="kk-btn" type="submit">Kostenlosen Entwurf anfragen</button>' +
    '<p class="kk-status" data-status aria-live="polite"></p>' +
    '<div class="kk-hp"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>' +
    '<div class="kk-alt"><a href="mailto:' + MAIL + '">' + IC_MAIL + ' E-Mail</a>' +
    '<a class="wa" href="https://wa.me/' + WA + '" target="_blank" rel="noopener">' + IC_WA + ' WhatsApp</a></div>' +
    '</form>';

  function bau() {
    var k = document.querySelector("section.kt .kt-innen");
    if (!k) return false;
    if (k.querySelector("#kk-form")) return true;
    if (!document.getElementById("kk-css")) { var st = document.createElement("style"); st.id = "kk-css"; st.textContent = CSS; document.head.appendChild(st); }
    k.querySelectorAll(".kt-karte, #anfrage").forEach(function (f) { f.remove(); });
    var w = document.createElement("div"); w.innerHTML = HTML; var form = w.firstChild; k.appendChild(form);
    los(form); return true;
  }

  function los(form) {
    var status = form.querySelector("[data-status]"), btn = form.querySelector(".kk-btn");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      status.className = "kk-status"; status.textContent = "";
      if (form.elements.website.value) { erfolg(form); return; }   /* Honeypot: still Erfolg vortaeuschen */
      var name = form.elements.name.value.trim(), tel = form.elements.telefon.value.trim(), mail = form.elements.email.value.trim();
      if (name.length < 2) { return fehler("Bitte geben Sie Ihren Namen ein."); }
      if (!tel && !mail) { return fehler("Bitte Telefon oder E-Mail angeben, damit wir antworten können."); }
      if (mail && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) { return fehler("Bitte geben Sie eine gültige E-Mail ein."); }
      if (!form.elements.datenschutz.checked) { return fehler("Bitte stimmen Sie der Datenschutzerklärung zu."); }
      var daten = { name: name, betrieb: form.elements.betrieb.value.trim(), telefon: tel, email: mail, nachricht: form.elements.nachricht.value.trim(), datenschutz: true, website: "" };
      btn.disabled = true; status.className = "kk-status"; status.textContent = "Wird gesendet …";
      fetch(KONTAKT_ENDPUNKT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(daten) })
        .then(function (r) { if (!r.ok) throw new Error("status " + r.status); return r.json().catch(function () { return {}; }); })
        .then(function () { erfolg(form); })
        .catch(function () { btn.disabled = false; fehler('Das hat gerade nicht geklappt. Schreiben Sie uns direkt über WhatsApp (<a href="https://wa.me/' + WA + '" target="_blank" rel="noopener" style="color:#9ee6b4">Chat öffnen</a>) oder ' + MAIL + '.'); });
    });
    function fehler(t) { status.className = "kk-status err"; status.innerHTML = t; }
  }

  function erfolg(form) {
    var vn = (form.elements.name.value.trim().split(/\s+/)[0] || "");
    form.innerHTML = '<div class="kk-danke"><h3>Danke' + (vn ? ", " + vn : "") + "!</h3>" +
      '<p class="kk-sub">Ihre Anfrage ist angekommen. Sie bekommen innerhalb von 48 Stunden einen ersten Entwurf, unverbindlich.</p>' +
      '<div class="kk-alt"><a href="mailto:' + MAIL + '">' + IC_MAIL + ' E-Mail</a>' +
      '<a class="wa" href="https://wa.me/' + WA + '" target="_blank" rel="noopener">' + IC_WA + ' WhatsApp</a></div></div>';
  }

  (function warte() { if (!bau()) setTimeout(warte, 400); })();
})();
