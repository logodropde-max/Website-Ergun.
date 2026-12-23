/* v56: Kontaktformular verdrahten. Das Markup steht in index.html (#kk-form). Dieses Skript fuellt die Alternativ-Knoepfe
   (E-Mail/WhatsApp) und sendet per POST JSON an KONTAKT_ENDPUNKT (Telegram-Meldung an Emre). Bei Erfolg Dankeskarte,
   bei Fehler Hinweis auf WhatsApp. Felder: name, betrieb, telefon, email, nachricht, datenschutz, website (Honeypot). */
(function () {
  "use strict";
  var KONTAKT_ENDPUNKT = "https://mindprime.de/api/ergun-kontakt";
  var MAIL = "hallo@ergun-webdesign.de", WA = "4915906344961";
  var IC_WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 12 12 0 0 0 4.6 4c.6.3 1.1.4 1.5.5a3.6 3.6 0 0 0 1.7.1 2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>';
  var IC_MAIL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6 8.5-6"/></svg>';
  var ALT = '<a href="mailto:' + MAIL + '">' + IC_MAIL + ' E-Mail</a><a class="wa" href="https://wa.me/' + WA + '" target="_blank" rel="noopener">' + IC_WA + ' WhatsApp</a>';

  function start() {
    var form = document.getElementById("kk-form");
    if (!form) { setTimeout(start, 300); return; }
    var alt = form.querySelector("[data-alt]"); if (alt) alt.innerHTML = ALT;
    var status = form.querySelector("[data-status]"), btn = form.querySelector(".kk-btn");
    function fehler(t) { status.className = "kk-status err"; status.innerHTML = t; }
    form.addEventListener("submit", function (e) {
      e.preventDefault(); status.className = "kk-status"; status.textContent = "";
      if (form.elements.website.value) { erfolg(form); return; }
      var name = form.elements.name.value.trim(), tel = form.elements.telefon.value.trim(), mail = form.elements.email.value.trim();
      if (name.length < 2) return fehler("Bitte geben Sie Ihren Namen ein.");
      if (!tel && !mail) return fehler("Bitte Telefon oder E-Mail angeben, damit wir antworten können.");
      if (mail && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) return fehler("Bitte geben Sie eine gültige E-Mail ein.");
      if (!form.elements.datenschutz.checked) return fehler("Bitte stimmen Sie der Datenschutzerklärung zu.");
      var daten = { name: name, betrieb: form.elements.betrieb.value.trim(), telefon: tel, email: mail, nachricht: form.elements.nachricht.value.trim(), datenschutz: true, website: "" };
      btn.disabled = true; status.className = "kk-status"; status.textContent = "Wird gesendet …";
      fetch(KONTAKT_ENDPUNKT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(daten) })
        .then(function (r) { if (!r.ok) throw new Error("status " + r.status); return r.json().catch(function () { return {}; }); })
        .then(function () { erfolg(form); })
        .catch(function () { btn.disabled = false; fehler('Das hat gerade nicht geklappt. Schreiben Sie uns direkt über WhatsApp (<a href="https://wa.me/' + WA + '" target="_blank" rel="noopener" style="color:#9ee6b4">Chat öffnen</a>) oder ' + MAIL + '.'); });
    });
  }
  function erfolg(form) {
    var vn = (form.elements.name.value.trim().split(/\s+/)[0] || "");
    form.innerHTML = '<div class="kk-danke"><h2>Danke' + (vn ? ", " + vn : "") + "!</h2>" +
      '<p class="kk-sub">Ihre Anfrage ist angekommen. Sie bekommen innerhalb von 48&nbsp;Stunden einen ersten Entwurf, unverbindlich.</p>' +
      '<div class="kk-alt">' + ALT + "</div></div>";
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
