# Agentur-Website ERGUN. · Webdesign

## v57 LIVE seit 13.12.2026 (Emres OK): Inhalt von `vorschau-v50/` liegt im Hauptordner. Rückweg Tag `vor-v57-live`. Basis `vorschau-v49/`
- Pfau: ganzes Rad auf einem Bildschirm (`layout()` in `pfau.js`: Mitte 0,56 h, Reichweite min(0,47 w, 0,44 h)).
- „ERGUN.“ steht im Halbkreis innen am oberen Rand des Kreises über dem Pfau (`messeTitel()`/`zeichneZeichen()`), kommt Buchstabe für Buchstabe mit dem Pfau. Unten kein ERGUN./WEBDESIGN mehr.
- Flug geht direkt vom Bogen in den Punkt (kein Wachsen in die Mitte, keine Versprechen); der Pfau fliegt mit und blendet aus.
- All: Lücke weg, man landet direkt im All und sieht die Erde unten am Rand (`erde-takt.js` setzt `margin-top` der `.ic-track` auf das Flug-Ende, `ergun-berg.js`: Startlage `p/2+oi*.1`). Beim Scrollen steigt die Erde, Überschrift kommt bei 35–75 %, Knopf ↗ bei 82–100 % des Aufstiegs.

## Zurückgeholte Stände (28.11.2026 abends, auf Emres Wunsch)
- `vorschau-v24/` = Stand v43 (27.11., 16:35): Punkt in der Mitte, Kugel, echte Erde, noch ohne automatisches Weiterscrollen.
- `vorschau-v25/` = Stand v71 (28.11., 15:27): letzter Stand vor v72 (ohne automatisches Weiterscrollen). Auf Emres Wunsch ohne die Halbkreise von oben nach der Galerie (`.mg-welle` aus), ohne die Kreise von unten beim Kontakt (`.ic-welle1/2` aus, `.ic-welle3` ohne Kreis) und die Erde ohne Ring außen herum (`.ic-halo` aus, ruhigere Schattierung). Die Erde geht auf wie der Punkt: `erde-auf.js` lässt den Sternenhimmel als Kreis aus der Erde wachsen (`--auf-r/x/y` auf `.ic-welle3` und `.ic-light2`), die Erde blendet dabei aus. Teilchen nach den Wolken länger sichtbar, die Kugel bildet sich langsam aus ihnen (in `ergun-berg.js`: Formen 2.75–4.2 statt 2.2–3.5, Verdichten 3.85–4.45, Teilchen weg 4.25–4.65, fester Kern 4.1–4.6).

- `vorschau-v26/` = v25 + Sonne: Teilchen glühen warm wie Funken und formen die Kugel, die feste Kugel ist die Fire Sphere (21st, Rahil Vahora) als eigener WebGL-Shader ohne three.js (`sonne.js`, Bloom als weich gezeichnete Kopie `.so-glow`), Punkt und Übergang zur Galerie in Orange. Innen frei wie im Original (nur die Flammen, `.dk-kern` ohne Füllung). Hintergrund hinter den Wörtern: Light Speed (21st, chamaac) ohne three.js nachgebaut (`lichtspeed.js`), je Wort spürbar anders (geplant blau und ruhig, gestaltet violett und schneller, online gold mit voller Lichtgeschwindigkeit, Schub bei jedem Wechsel). Aus den Wolken öffnet sich ein Kreis aus der Mitte in den Lichtraum (`.dk` per `--ls-r` geclippt statt überblendet). Kugel raus (Emres Wunsch): Teilchen formen nichts mehr (`m.setze(0,…)`), `.dk-kugel` unsichtbar, `sonne.js` nicht mehr eingebunden; am Ende erscheint der Punkt bei „Schnell online.“ und wird groß zur Galerie. Teilchen ganz raus (`.tn-cv` aus), nur Light Speed hinter den Wörtern. Streifen schärfer (volle Pixeldichte, wenig Leuchten), Schrift und Punkt in der Farbe der Streifen (`--ls-farbe`), Punkt bei „Schnell online“ von Anfang an da. Tempo je Wort: am Anfang ein Schub, dann bremst es in Zeitlupe ab (Schub 2,5 / 4 / 6,5 / 11, Zeitlupe 0,12). „Schnell online“ hat den stärksten Schub. `zeitlupe.js` (ruhige Streifen in Galerie, Kontakt, Fußzeile) liegt bereit, ist aber nicht eingebunden.

- `vorschau-v27/` = v25 + Variante A (`licht-punkt.js`, Canvas), weißer Grund, Wörter unverändert: erstes Wort erst, wenn „100 %“ ganz weg ist (`body.lp-w`). Die Wörter wechseln normal (ohne gelben Punkt); erst bei „Schnell online“ erscheint der gelbe Punkt mit Abstand dahinter (`.ac-rdot-w` margin .3em). „Schnell online“ mit Punkt bleibt länger stehen (Timeline-Ende 1,6 statt 0,2 → 8,4 Einheiten, gf-Start bei 6,8/8,4, Bühne 4 statt 3,5 Bildschirmhöhen, Tempo davor gleich). Danach wächst die gelbe Kugel gerade aus dem Punkt heraus (Mitte bleibt am Punkt), einfarbig, bis sie den Bildschirm füllt, dann blendet sie in 0,55 s weg und die Galerie steht da. Gooey (`gooey.js`) und Feuerkugel (`feuerpunkt.js`) liegen bereit, sind nicht eingebunden.

- `vorschau-v29/` = Drachen-Design (28.11. spät, Emres Wunsch): Berg und Wolken bleiben (`start.js`, wie v28), danach die 21st-Vorlage „Dragon Type Specimen“ (WebGL-Drache, 7 Seiten) rot/gelb mit ERGUN.-Texten: Titel ERGUN. WEBDESIGN, Schritte 1–4 als große Ziffern, „Lassen Sie uns reden. Anfragen“ öffnet das Formular. Schrift um Ä Ö Ü und Komma erweitert. Handy: weniger Geometrie, kein MSAA, max. 0,42 MP, 30 Bilder/s, seltenere React-Updates, ohne Körnungsfilter. Danach Unsere Arbeiten (5 Beispiele), So läuft es ab, Kontakt, und der Fuß mit dem Gemälde der Wilden Jagd (wird ans Ende geholt). Quelle des Drachen: `drache-bau/` lokal, gebaut mit esbuild zu `drache.js`; Seite gebaut mit `baue_v29.py`.
- `vorschau-v28/` = Neu-Design (28.11. abends, Emres Wunsch: nur Berg und Wolken bleiben): Startseite läuft bis 100 % wie bisher (`v28.js` spielt die Start-Zeitleiste nur bis 2,75, gleiches Tempo, Bühne 1,98 Bildschirmhöhen), danach die 21st-Vorlage „Motion Design Studio“ (Inertia, 8B, MIT, Lizenz liegt bei) hell und minimal mit Scroll-Animationen: Einstieg „Wir machen Websites für jeden, der eine braucht.“, Unsere Arbeiten (5 Beispielseiten aus `beispiele/`), So läuft es ab (4 Schritte mit Abspielbalken), Lassen Sie uns reden (Knopf öffnet das vorhandene Anfrage-Formular), Fußzeile mit großem „ERGUN.“. CSS der Vorlage auf `.inz` begrenzt, gebaut mit `baue_v28.py` aus der Vorlage (github.com/8bsite/motion-design-studio-website-template).

## Vorschau v89 (28.11.2026) – neues Design aus ALTO + Onda (`vorschau-v23/`)
- Basis: v88 (`vorschau-v22/`, bleibt unverändert als Rückweg). Alles Neue steckt in `vorschau-v23/neu.css` und `vorschau-v23/neu.js`.
- Oben ALTO (Coffee Roaster): Everest + Wolken bleiben, fette weiße Schrift (Satoshi 900), Höhenangabe „8.849 m · Mount Everest“, Filmkorn, roter Ring oben rechts (öffnet die Anfrage), roter Punkt im Logo.
- Ab den Wolken Onda: dunkler Grund (#0b0b0e) statt Warp, fette Schrift, rote Punkte. Die Kugel hinter den Wörtern (wird zum Punkt) bleibt, jetzt rot.
- Galerie dunkel, „Ansehen“ rot. Kontakt: Erde steigt auf, darunter das große „Hallo.“ (Clash Display) mit roten Punkten; es geht, wenn die Erde aufgeht. Im aufgehenden Kreis der Warp in Rot.
- Akzentfarbe: ALTO-Rot `#e3261c`.

## Stand 22.11.2026 – „ERGUN.-Seite startklar“ (reine Webdesign-Seite, Auftrag `08 Projekte/Auftrag ERGUN-Seite startklar.md`)
- **Aufbau:** Hero „Webdesign“ (Glas) + Unterzeile „Websites, die auffallen und Kunden bringen.“ → **So läuft es ab** (`#ablauf`) → **Beispiele** (`#beispiele`) → **Preise** (`#angebote`, drei Paket-Karten aus `PREISE.stufen`) → Extras und Betreuung → Ihre Anfrage. Aussehen der neuen Teile: `ergun-abschnitte.css`.
- **Kein endo mehr:** Menü, Knöpfe, Fußzeile, Rechner (`PREISE.endo`, Schritt „endo für Ihre Branche“), `js/empfang.js`, `empfang.css`, `ergun-werkbank.css` entfernt; Weiterleitungen in `vercel.json` raus. Altes endo-Zeichen: `_archiv/Bilder-aufgeraeumt/ergun-website/`.
- **Kein Datei-Upload mehr:** Feld, Upload-Logik, `api/` (Vercel Blob + täglicher Aufräum-Job) entfernt. Logo und Fotos schickt der Kunde per WhatsApp oder E-Mail. Das Formular speichert nichts.
- **Nur für Unternehmen:** Satz unter den Preisen (`LEITFADEN.unternehmen`) und im Formular, Einwilligung mit „als Unternehmer“, `agb.html` (verlinkt in Fußzeile, `js/glas.quelle.js`, Impressum, Datenschutz).
- **Beispiele:** `beispiele/<name>/` = statische Kopien (Originale bleiben unverändert), je mit `vorschau.webp` (800 × 500). Aufbereiten: `node _code/werkzeuge/beispiel-aufbereiten.mjs beispiele/<name>/index.html` (noindex, Balken „Beispielseite von ERGUN.“ aus `beispiele/beispiel-balken.css/.js`, Rechtsseiten-Links weg, Links nach draußen und Formulare = „Nur Beispiel“, fremde Schriften/Skripte weg → Schriften lokal ablegen).
- **Next.js-Beispiele (Orbis, Lumora):** in einer Kopie mit `basePath: "/beispiele/<name>"` und `images.unoptimized` bauen (ohne `app/api` und Bestellung), `next start`, dann `node _code/werkzeuge/beispiel-spiegeln.mjs <port> <name> <public-ordner>` und `beispiel-aufbereiten.mjs --next`. Der Körper bleibt unverändert, Links und Rechtsseiten regelt `beispiel-balken.js` beim Klick. Neue Fassung = einfach den Ordner neu erzeugen.
- **Domain:** canonical, og:url und ein absolutes og:image kommen mit der eigenen Domain (IONOS). Impressum/Datenschutz: Adresse als Platzhalter `[ADRESSE IMPRESSUM-SERVICE]`.
- Test: `ergun-startklar.test.mjs` (+ `ergun-preise.test.mjs`).

> **Aufgeräumt 07.10.2026:** Es gibt nur noch das Titelbild „Glas“. Gezeichnete Landschaft mit Figur + Hund, Maschine/Dschungel, Kristall,
> Blume, Lycoris, Lebensbaum, Lycoris 3 und All liegen in `_archiv/ERGUN-Titelbilder (entfernt 07.10.)/` (Tag `vor-aufraeumen-2026-10-07`).
> Abschnitte unten zu diesen Fassungen sind Geschichte. Fest eingebaut (ohne Rückweg): Karten premium, Glas fein + nahtlos, Schriftzug löst sich auf.

## Blatt im Glas-Look (LIVE seit Emres „a und ok“, 04.10.2026; `BLATT_GLAS_STANDARD = true` in `index.html` UND `404.html`; `?start=papier` = helles Papier-Blatt, `?hinten=b` = Illustration; Rückweg Tag `vor-blatt-glas-live`)
- Blatt = unscharfer Glas-Verlauf mit dem großen Glas-„ERGUN.“ (`bilder/glas/glas-wort.webp`, als SVG-`<image>` an der Lage aus `bilder/glas/glas-wort.json`), hinter dem Riss derselbe Verlauf klar: `a` = Glas-Bühne mit Zeichnung (`u_detail`), `b` = Illustration (`bilder/glas/hinten-quer|hoch.webp`). Titelbild „Webdesign und Automatisierung“ (versteckt „ERGUN.“ im h1), Regeln in `glas-marke.css`.
- Alle Bilder entstehen **einmal** mit `python _code/werkzeuge/glas-wort.py` (Server 8791 an) aus dem echten Shader – nie von Hand zeichnen. Vier Aufnahmen: `?glasfeld=schwarz` + `?glasfeld=weiss` (daraus Deckkraft und Farbe: `A = (W − B) / 0,8`), der Verlauf ohne Wort und die Zeichen-Maske `?glasdbg=g`.

## Marke als echtes Glas (VORSCHAU, wartet auf Emres OK – 04.10.2026; `MARKE_ECHT_STANDARD = ''` in `index.html` UND `404.html`, `?marke=a|b`, `?marke=milch` = Stand 03.10.)
- Ziel: „ERGUN.“ in Kopfzeile, Fußzeile und 404 soll aussehen wie das große Glas-Wort auf dem Blatt. Zwei Fassungen aus demselben Shader-Lauf: **a** `glas-marke-a.webp` (echtes Glas, durchsichtig) · **b** `glas-marke-b.webp` (dasselbe Glas mit seinem eigenen Verlauf = Miniatur des großen Worts). Beide 481 × 96 px.
- In `glas-marke.css` steht die Datei in `--marke-bild`; `html.marke-a` / `html.marke-b` tauschen **nur** die Datei. Größe (98 px Kopf · 84 px Fuß), Schatten, Fokus und der versteckte Text für Screenreader bleiben gleich; weiterhin kein WebGL und kein `backdrop-filter` je Logo. CSS-Version `?v=2`.
- **a ist in der Kopfzeile fast unsichtbar** (Kontrast 1,07 : 1): echtes Glas lebt davon, dass es den Grund verzerrt – vor einem fast einfarbigen Grund bleibt nichts übrig. **b** liegt bei 3,06 : 1 (Desktop) / 3,58 : 1 (Handy) und damit über dem Milchglas von gestern (2,84 / 3,23 : 1). Empfehlung: **b**.
- `glas-marke.webp` (Milchglas) bleibt als Rückweg **Bit für Bit** erhalten – `glas-wort.py` baut diese eine Datei absichtlich weiter auf dem alten Weg (ohne Vormultiplizieren). Test: `blatt-glas.test.mjs`.

## Blatt hell + Schriftzug löst sich auf (LIVE seit Emres OK, 03.10.2026 spät; Rückweg Tags `vor-schrift-weg-live` / `vor-blatt-hell`)
- Blatt ganz hell: `theme-color` bleibt `#F2F1EE`, solange `html.papier-an` (Ladezustand-`leiste()` setzt dann nichts; `window.ERGUN_LEISTE` ruft das Blatt am Ende auf), beim Aufreißen weich gemischt (`mischen()` in `js/papier.quelle.js`). `html`/`body` in Papierfarbe, `.papier` und `.papier__svg` mit `overflow: visible` (Hälften reichen 30 % über den Rand), `overscroll-behavior: none`.
- Zwei Wischer: `STUFEN = [TEASER]`, `losReissen()` (2. Wisch, langer Wisch > 0,4 Fensterhöhen, Mausrad nach dem Teaser > 0,2 Fensterhöhen, Taste im Teaser), dann `SCHNELL = 160` ms statt `VERWEILEN = 700` ms. Bauen: `node _code/werkzeuge/papier-vorlage-ziehen.mjs` (Datei < 24 KB, Test).
- Schriftzug (`SCHRIFT_WEG_STANDARD = true` → `html.schrift-weg`; `?schrift=alt` = vorher): `WEG` in `js/glas.quelle.js` – `schriftJetzt()` (Ziel aus Scroll-Lage mit Schwellen 8 % / 3,5 %, Wert nach Zeit 600 ms weich, „Bewegung reduzieren“ 250 ms linear nur Deckkraft), Uniforms `glass`/`form` = Wert, Maske mit eigener Lage `u_maske` (steht still, sobald ganz weg), `u_ohne` = Verlauf ohne Glas-Rechnung, `buildMask()` wird im Zustand „weg“ aufgeschoben. Kein `lageSetzen`-Verschieben mehr (`.ghr-content` wieder `position: relative`). Unter dem Titelbild ~30 Bilder/s. `glas-fein.css`: am Handy/Sparmodus kein `backdrop-filter`, Tönung etwas deckender. Prüfgriffe: `window.__glasSchrift`, `__glas.zustand().schrift`.

## Papier-Start (LIVE seit Emres OK, 03.10.2026; `PAPIER_STANDARD = true` im Kopf von index.html; `?start=ohne` = ohne; Rückweg Tag `vor-papier-live`)
- Blatt (`#papier`, direkt nach `#lader`) mit Papier, „WEBDESIGN & AUTOMATISIERUNG“ und „ERGUN.“ steht fertig im HTML, Stil im Kopf (`.papier…`, nur mit `html.papier-an`). Kein Blatt bei `#`-Sprung, Zurückblättern, Rückkehr von Impressum/Datenschutz.
- Bewegung: `js/papier.js` = gebaut von `_code/werkzeuge/papier-vorlage-ziehen.mjs` (Rechnung wörtlich aus der 21st-Vorlage „Tiger Tear Reveal“ ohne Tiger) + `js/papier.quelle.js` (Steuerung). Riss/Teaser folgen dem Scrollen (Mausrad, Wischen, Tasten), Öffnen erst nach dem Ladezustand + erstem Glas-Bild, dann Aufreißen 1,4 s (Weg je Fenster gerechnet: `endLage`, Prüfgriff `ERGUN_PAPIER.draussen`). Danach Ebene + Zuhörer weg. Prüfgriffe für Aufnahmen: `__papier.anhalten(q)`, `__papier.fertigMachen()`.

## Ladezustand „Glas“ (LIVE seit Emres OK, 02.10.2026; `LADEN_STANDARD = true` in `index.html`, `?laden=alt` = ohne; Rückweg Tag `vor-lader-live`)
- Stil am Ende des `<head>` (nicht das erste `<style>` – Tests lesen es), `#lader` + Steuerung als erstes Element im `<body>`. Klassen: `lader-an` (Schalter an), `glas-laden` (lädt: Seite unsichtbar, Verlauf in `glas.js` steht still), `lader-deckt` (Seite wird darunter gemalt), `lader-geht` (Überblendung). Prüfgriff `window.__lader` (Zeiten), `__laderHalt = true` hält ihn fest (nur Prüfungen).
- Farben NIE von Hand: `python _code/werkzeuge/lader-farben.py` (Server 8791 an) nimmt das erste Glas-Bild je Format mit Grafikkarte auf und trägt Kleinbild, Grundfläche und `theme-color` ein – nach jeder Änderung an Shader, Farben oder Schriftzug-Lage neu laufen lassen.
- Prüfen: `node _code/werkzeuge/lade-aufnahme.mjs plan.json` (`netz: normal|langsam`, `besuch: erst|wieder`, `reduziert`, `gpu`) + `python _code/werkzeuge/lade-blatt.py <ordner>`; Bericht `08 Projekte/Lader-2026-10-02/`.

## Ruhe (LIVE seit Emres OK, 01.10.2026 spät; `?ruhe=alt` = vorher; Rückweg Tag `vor-ruhe-live`)
- Kopf-Skript (Ende von `<head>`, gleich wie auf endo): Klasse `html.ruhe`, Viewport ohne Zoom, Gesten/Strg+Rad abgefangen; CSS in `glas-fein.css` (16 px Felder/Fließtext am Handy, `overflow-x: clip`, `touch-action`).
- `js/glas.quelle.js` (`RUHE`, Klasse `glas-ruhe`): `.ghr-content` fest + `lageSetzen()` verschiebt es im selben Takt wie das Glas (`u_shift`), Start erst nach `document.fonts.ready` (Klasse `glas-schrift-da`), kein Glas-Wachsen, nur Breitenänderung zählt, `.glas-buehne` 100lvh. Prüfgriff `__glas.zustand()` meldet `masken` (Neuaufbauten) und `versatz`.

## endo-Preise (01.10.2026 spät, neues Modell – LIVE seit Emres OK; Rückweg Tag `vor-endo-preise`)
- `PREISE.endo` in `js/preise.js` = einzige Quelle (je Fähigkeit `einmalig`, `monat`, `hinweis`; `komplett`, `whatsapp`, `erklaer`, `grenze`). `PREISE.mehr` wird daraus berechnet (Karten/ältere Fassungen), `P.monatText()` setzt „ab“ vor den Monatsbetrag. `P.endoPaket(ids, whatsapp)`: Summen je Fähigkeit, komplett bei allen fünf oder wenn nicht teurer, WhatsApp obendrauf. `P.rechnen()` liefert zusätzlich `betreuungMonat` und `endoMonat`.
- Schritt ② endo: `.mf-eliste`/`.mf-ezeile` (Grundform in `index.html`, Glas in `glas-fein.css`), Symbole `ESYM`. Betreuung gehört nur zur Website (kein `mehrStufe` mehr).
- Test `ergun-preise.test.mjs` vergleicht `PREISE.endo` mit `_code/endo-studio/js/endo-preise.js` und `02 Preise`.

## Glas fein (Standard seit Emres OK 01.10.2026 spät, `GLAS_FEIN_STANDARD = true`; `?glas=alt` = vorher; Rückweg Tag `vor-glas-fein-live`)
- Schalter `GLAS_FEIN_STANDARD` in `index.html` (Klasse `html.glas-fein`, lädt zusätzlich `glas-fein.css`); `?glas=alt` = vorher. In `js/glas.quelle.js` hinter `FEIN`: `kanteAusAbstand()` (Abstandstransformation → Kanal R mit dem Kantenprofil der Vorlage, Innenräume bleiben offen), `maskeFein()` (Zeichen einzeln per Range, Maske in Fenstergröße auf Dokument-Lage), `abstaende()` (optisch gleiche Lücken 0,06 em), `einpassen()` (≥ 6 % Rand je Seite). Shader der Vorlage nur per Textersetzung zur Laufzeit (Weichzeichner bis 3 σ, `u_shift` für die Scroll-Lage) – `glas-vorlage.gen.js` bleibt wörtlich.
- Leinwand liegt in `.glas-buehne` (fixed, am Anfang von `<body>`; `.ghr-root` hat container-type = eigener Bezugsrahmen für fixed). Unter dem Hero: Zeit × bis 0,3, Leinwand mit dpr 0,35 (weich), höchstens ~24 Bilder/s. Prüfschalter `?glasdbg=r|g|b` zeigt die Kanäle der Höhenkarte.

## Startseite „Glas“ (Standard seit 01.10.2026 spät nach Emres OK, `window.ERGUN_TITEL = 'glas'`; „All“ per `?titel=all`; Rückweg Tag `vor-glas-live`)
- 21st.dev-Vorlage „Glass Headline Hero“ als neues Design-Konzept (Ausnahme auf Emres Wunsch). Original: `_code/vorlagen-21st/glass-headline-hero/glass-headline-hero.tsx` (unverändert). `_code/werkzeuge/glas-vorlage-ziehen.py` erzeugt `js/glas-vorlage.gen.js` (Konstanten + Shader + CSS wörtlich) und `glas-vorlage.gen.css` (CSS, im `<head>` geladen) – nie von Hand ändern, sondern Skript laufen lassen.
- `js/glas.quelle.js` → `js/glas.js` (esbuild wie `all.js`, Befehl im Kopf): Vanilla-Port der Komponente (Logik 1:1, `start()` = useEffect, Neuaufbau nach Context-Restored), dazu Leiste/Angebote/Fußzeile. `glas.css` (Präfix `glas-`): Leiste, Grund, Glas-Karten (volle Reihen: Container ≥ 760 px → 3 nebeneinander, sonst Liste, gleich hoch), Formular über `--f-…`/`--k-…`, Schleier hinter der Beschreibung (Kontrast ≥ 4,5 : 1). Seitenschrift Clash Display (Glas-Titel 700 = höchste lokale Stärke). Wenn `glas` aktiv: kein three.js, keine All-/Kristall-Szene. Test `glas.test.mjs`.

## Startseite „All“ (01.10.2026, Standard seit Emres OK – `window.ERGUN_TITEL = 'all'`; Lycoris 3 per `?titel=lycoris3`; Rückweg Tags `vor-all-live` / `vor-all`)
- Eigene Szene ohne kristall.js: `js/all.quelle.js` → `js/all.js` (esbuild + three 0.186.1 aus `C:\Users\emrer\endo-bau`, Befehl im Kopf der Quelle), `all.css` (+ Formular-Look aus `kristall.css` über `titel-kristall`), Angebote = `#angebote` aus `preise.js` (ERGUN_ORDNUNG). Drei Folien (`#start`, `#angebote-bereich`, `#kontakt-bereich`), ein Impuls = ein Flug (Logik wie endo `ethereal.quelle.js`).
- **Bildquellen (`bilder/all/`):** Erde Tag – NASA Visible Earth „Blue Marble: Next Generation“ `world.topo.bathy.200412.3x5400x2700` (gemeinfrei) · Erde Nacht – NASA „Black Marble 2016“ `BlackMarble_2016_3km` (gemeinfrei) · Wolken – NASA `cloud_combined_2048` (gemeinfrei) · Wasser-Maske aus Blue Marble berechnet (Maske: R = Wolken, G = Wasser) · Saturn + Ringe – Solar System Scope (solarsystemscope.com/textures) `8k_saturn`, `8k_saturn_ring_alpha`, 2k-Fassungen, über Wikimedia Commons, **CC BY 4.0** → Namensnennung in der Fußleiste (Pflicht). Standbilder `stand-{0,1,2}-{quer,hoch}.webp` aus der Szene gerendert.
- endo-Mond: `js/endo-form-shader.quelle.js` = 1:1 Kopie aus `endo-studio/js/ethereal-shader.quelle.js` (Test vergleicht) – bei Änderungen dort neu kopieren und `all.js` neu bauen.

## Blume fein (01.10.2026, Standard seit Emres OK – `FEIN_STANDARD` in `kristall.js`; vorher `?blume=voll`, Rückweg Tag `vor-blume-fein`)
- `blume.js`: `feineDahlie()` (Arten `fein`/`feinOhneTau`), `FRAG_FEIN` (Verlauf, Perlmutt, Ränder über `v_q`, Gold `v_k`≈1, Tau `v_k`≈0,7, Adern im Grün), `u_fein` (Tau/Gold wiegen kaum). `kristall.js`: `FEIN`, `hintergrundFein()` (`.k-stich` SVG-Stich, `.k-pollen` Canvas). CSS-Abschnitt „feine Blume“ (Lichthof, Angebote-Linie, Karten-Schein). Seite ohne Blume pixelgleich. Test `blume-fein.test.mjs`.

## Ablauf der Blume (01.10.2026 abends, Standard seit Emres OK; vorher `?ablauf=alt`, Rückweg Tag `vor-ablauf`)
- `ABLAUF_STANDARD` / `window.ERGUN_ABLAUF` / Klasse `ablauf-neu` (nur mit Aufräumen). `kristall.js` (`ABL`): `angeboteBauen()` holt `#angebote` als `.k-angebote-ebene` in die Bühne (Bild 02, `data-sc=1`, gestaffelt 0/0,15/0,3); `ordnungLage()`: Bild 02 = Rosette von oben (el 88, ≤ +10 %), Desktop rechts in der freien Fläche (Angebote links), schmal oben mit `--k-ang-oben` für die Angebote darunter; `zuAngeboten()` = Bild 02. Prüfwert `zustand().rosette` = [x, y, Radius].

## Aufräumen „Lycoris 3“ (01.10.2026, Standard seit Emres OK; vorher `?ordnung=alt`, Rückweg Tag `vor-aufraeumen`)
- Schalter `ORDNUNG_STANDARD` / `window.ERGUN_ORDNUNG` / Klasse `ordnung-neu` (nur Lycoris 3 mit voller Blume). `kristall.js` (`ORD`): entfernt Altlasten (alte Leiste/Fußzeile/Szene, Vorlagen, Bühnenbilder 02–05, Cover-Dopplungen, rechte Navigation, `.mf-agentur`), Leiste ohne Menü (`zuAngeboten()`, `zumKontakt()`, aktiver Bereich nach Lage), Kamera aus `ordnungLage()`: Ausmaß der Blume je Blickwinkel → Start mittig ganz, Bild 2 genau von oben (el 88, ≤ +10 %), Bild 3 rechts neben der Spalte (`data-k-lage="seite"`) oder schmal oben mit Text darunter (`"oben"`, `--k-oben`, Formular als Blatt, Blume blendet beim Überdecken aus). Kein Wachsen (`wachsen = 1`), Stiel fest (`STIEL = 2.6`, `blume.js bauen(…, stiel)`).
- `preise.js` (`ORD`): `#angebote` (3 × `.k-angebot`, Preise aus `artPreise()`) = Schritt ①, Start mit „Ihre Anfrage“ (allgemein), kein „Zurück“ zu ①, `P.zeigeSchritt('art')` scrollt zu den Angeboten. Test `aufraeumen.test.mjs`.

## Volle Blume (01.10.2026, Rückweg Tag `vor-volle-blume`)
- **Seit Emres Wahl Standard in Lycoris/Lycoris 3: Dahlie in Lila** (`lila` = `#9B6BCB`, Faktor 1,9). `?blume=lilie` = rote Spinnenlilie der Vorlage; `?blume=voll` (alter Vorschau-Link) zeigt dasselbe wie ohne.
- Nur in Lycoris/Lycoris 3 (`VOLL` in `kristall.js`). `js/blume.js`: Netz-Baustein `schale` (dicke, gewölbte Fläche mit Rändern) und `kugel`; `vollBluete(m, art, seed, fein)` (Dahlie 96 / Pfingstrose 74 Blätter im goldenen Winkel, Lotus 3 Kränze + Fruchtknoten), `gruenTeile()` (Blütenboden, Kelch, Stiel, 2 Stielblätter mit Falz). Art 2 = Stiel (grün, `u_stem`), Art 3 = grüne Blätter (wachsen/wiegen; Stielblätter wandern mit dem gekürzten Stiel). `FRAG_VOLL` = Shader der Vorlage, Blütenfarbe ↔ Grün (`u_gruen`, `u_gruenHot`). Farben in `FARBEN` (kristall.js) mit Helligkeitsfaktor; Handy `BFEIN = 0.82`.

## Startseite „Lycoris 3“ (01.10.2026, seit Emres „Ok“ Standard `window.ERGUN_TITEL = 'lycoris3'`; Rückweg Tag `vor-lycoris3-live`, davor `vor-lycoris3`)
- Lycoris (`LYCORIS` in `kristall.js`) + `DREI`: `KEYS` = [Cover, Fächer-Fahrt (spin 3.1, el −30, size 0.52, oy −0.8), Bild 06 der Vorlage]; `sammeln()` zeigt nur Bild-0-Schrift und die Angebote (`data-k-drei`), der Rest bekommt Szene 99 (bleibt im HTML); `angeboteBauen()` liest Titel/Satz/Preis aus `#preise .mf-karte` (Klick → Karte im Formular + `springe(2)`); Kopfleiste (Start/Angebote/Kontakt/endo), Cover-Wort fällt in die Lilie (`gruppen = {}`). CSS `html.titel-drei` (Strecke 240svh, Fächer-Größen). Test `lycoris3.test.mjs`.

## Startseite „Lebensbaum“ – Vorschau `?titel=baum` (01.10.2026, Rückweg Tag `vor-baum`)
- **Seit 01.10. Startseite** (Emres OK): `window.ERGUN_TITEL = 'baum'`.
- Gleiche Vorlage + `kristall.css` wie Kristall/Blume (`titel-kristall` + `titel-blume` für Rand/Lichthof + `titel-baum`); `index.html` lädt `js/baum.js` vor `js/kristall.js`.
- `js/baum.js`: `ERGUN_BAUM.bauen({ fein, seed })` → Netz (14 Werte: Lage, Normale, aux = s · Phase · Art · Start, Basis, Ende), Arten 0 Röhre (wächst entlang s, Basis = Mittelpunkt → spitze Wachstumsspitze) · 1 Blatt · 2 Blüte · 3 Ring (s von unten nach oben auf beiden Seiten) · 4 Ring-Andeutung · 5 Leuchtpunkt · 6 Samen; `linien` für den 2D-Ersatz. Formwerte: Stamm `OBEN/UNTEN`, Hauptäste/-wurzeln in `zweig(...)`-Aufrufen, `INNEN` (Abstand zum Ring), Blattgröße in `blattStellen`, Blüten `lilie()` (S = 0,17 × Platz).
- `js/kristall.js` (`BAUM`): Programm `progT` (statischer Puffer), Uniforms `u_grow` = Bild-Koordinate, `u_ring` = Bild/5, `u_seed`, `u_glow`; Kamera `KEYS`/`KEYS_TALL`/`KEYS_ENG` (< 1100 quer)/`KEYS_TAB` (Tablet hoch)/`KEYS_KURZ` (Handy < 720 hoch); Baum wiegt sich statt zu drehen; Kopfleiste `.k-kopf` (Links mit `data-sprung` → `springe()`), Titel/Kicker, `formularHerein()` (Formular gleitet beim Übergang 05→06 herein), 2D-Ersatz `zeichne2dBaum`. `?farbe=vorlage` = Karmin.
- Tests: `baum.test.mjs`.

## Startseite „Lycoris“ = Vorlage 1:1 (seit 01.10.2026 Startseite, `window.ERGUN_TITEL = 'lycoris'`)
- Läuft über dieselbe Technik wie die Blume (`titel-kristall` + `titel-blume` + `titel-lycoris`, `js/blume.js` + `js/kristall.js`); in `kristall.js` schaltet `LYCORIS`: Art immer `lilie`, offen = 1, kein Diamant, Aufblühen über die Zeit (`geboren`, 2,6 s wie die Vorlage), Farben Karmin (`FARBE = rot × 2,2`, `HEISS = (1, 0,55 + g, 0,5 + b)`), Fragment-Shader `B.FRAG_VORLAGE` (wörtlich aus der Vorlage), Bild 06 = `KEYS[5]` der Vorlage, Handy Bild 04 `KEYS_TALL[3] = { size 0.82, oy −0.44 }`. CSS am Ende von `kristall.css` (`html.titel-lycoris`: Akzent Karmin, Lichthof, Formular-Abstand oben).

## Startseite „Blume“ – Vorschau `?titel=blume`- **Seit 01.10. Startseite** (Emres OK): `window.ERGUN_TITEL = 'blume'`, Rose, Federant als Standard-Schrift (Schalter im Kopf von `index.html` setzt `data-schrift="vorlage"` + Vorlader, wenn kein `?schrift=` da ist; `?schrift=clash` = Clash Display).
 (01.10.2026, Rückweg Tag `vor-blume`, live erst nach Emres OK)
- Ausnahme auf Emres Wunsch: näher an die Vorlage „Lycoris Specimen“. Gleiche Vorlage (`<template id="kristall-vorlage">`) und `kristall.css` wie die Kristall-Seite; `index.html` setzt `titel-kristall` + `titel-blume` und lädt `js/blume.js` vor `js/kristall.js`.
- `js/blume.js`: `ERGUN_BLUME.bauen(art, offen, seed)` → Netz im Format der Vorlage (Lage · Normale · aux · Basis, 13 Werte), Arten `lilie` (buildCurves der Vorlage mit „offen“), `rose`, `tulpe` (gewölbte Flächen über `blatt()`: Mittellinie mit θ(u), Querschnitt als Kreisbogen, Normale aus dem Gitter); Shader `VERT`/`FRAG` = Chrom der Vorlage in Pink (`u_red`, `u_tief`, `u_hot`), Herz je Art in `HERZ`.
- `js/kristall.js` (wenn `BLUME`): Diamant = `geometrie(0, DIAMANT)`, Öffnen = `zerfall(daten, t)` (je Facette kippen, gleiten, schrumpfen), Blüte = zweites Programm `progB` mit Index-Puffer, `offenBei(c)` (Werte `OFFEN`), Wachsen `smooth(0.14, 0.85, c)`, Kamera `KEYS` der Vorlage (+ `stem`), Abweichungen: Rose/Tulpe Bild 04 `el 6`, Bild 06 rechts neben dem Formular, `KEYS_ENG` (< 1100 px quer) / `KEYS_TALL` / `KEYS_KURZ` klein oben. Attribute je Programm über `binde()` (vorher alle aus). 2D-Ersatz `zeichne2dBlume`. Prüf-Schalter: `?k=0…5` (Bild fest), `?offen=0…1`.
- Schalter: `?blume=rose|tulpe|lilie`, `?schrift=vorlage` (Federant lokal), `?krone=teile` (alte ERG|UN.-Krone), `?muster=b`.
- Tests: `blume.test.mjs`.

## Startseite „Kristall“ – Vorschau `?titel=kristall` (01.10.2026, live erst nach Emres OK, Rückweg Tag `vor-kristall`)
- Ausnahme auf Emres Wunsch: Aufbau der Vorlage „Lycoris Specimen“ 1:1. Dateien: `js/kristall.js` (Bühne, WebGL-Stein, 2D-Ersatz, Inhalte aus `PREISE`), `kristall.css` (Tokens `--k-…`, Container-Abfragen auf die Bühne `k`), Markup `<template id="kristall-vorlage">` in `index.html` (wird nur bei `ERGUN_WAHL === 'kristall'` eingesetzt; CSS/Skript lädt nur dann). `kristall-vorschau.html` leitet auf `./?titel=kristall`.
- Bild 06 = das echte Formular: `kristall.js` hängt `<main id="inhalt">` in `.k-root` (margin-top −100svh), dazu die Fußleiste `.k-fussleiste`.
- Stein: `PROFIL_0`/`PROFIL_1` (Brillant-Maße), `bauplan(seed)` (Begleitsteine, Funken, Keim), `geometrie(c)` je Bild-Koordinate 0…5. Kamera `KEYS` / `KEYS_TALL` (Hochformat) / `KEYS_KURZ` (Handy < 720 px hoch). Schalter: `?seed=`, `?krone=rand`, `?farbe=orange`, `?knopf=pink`, `?schrift=b`, `?webgl=aus`. Prüfgriff `window.__kristall.{zustand, geometrie, springe}`.
- Prüfen: Einzelbilder je Bild mit `cdp-shot.mjs` (Scroll auf `strecke.offsetHeight * a`, a = 0 · 0.2 … 1), Tests `kristall.test.mjs`.
- Freischalten nach OK: `window.ERGUN_TITEL = 'kristall';` + Tests `auftrag44` (Standard) anpassen.
- **Muster seit 01.10. Standard** (`MUSTER_STANDARD = true`, Emres OK; `?muster=aus` = ohne).
- **Schrift seit 01.10. nachts: Clash Display** (Emres Wahl B) als `--k-display`; `?schrift=a` = Instrument Serif. Größen-Anpassungen für die breitere Schrift am Ende von `kristall.css` (`:not([data-schrift="a"])`).
- **Seit 01.10. nachts Standard** (Emres OK). Hintergrund-Muster `bilder/kristall/muster-b.webp` (Higgsfield-Abo, kachelbar) nur mit `?muster=b` bzw. `MUSTER_STANDARD = true` in `js/kristall.js` (`?muster=aus` schaltet ab); wandert mit `coord` (−18 px je Bild), hinter dem Formular auf 35 %.

## Titelbild „Maschine“ – tropisches Büro LIVE auf der Startseite (Auftrag 44, 01.10.2026, Rückweg Tag `vor-titel-maschine`)
- `index.html`: Schalter `window.ERGUN_TITEL = 'maschine'` im Kopf (`?titel=alt`/`?titel=a` = alte Szene, dann laden `szene.js`, `wolken.js` und die Figur-Vorlader), Markup `.m-strecke#titel` vor `<main>`, Skripte über einen kleinen Lader (`async = false`). `#preise` hat `data-maschine-ziel` und `margin-top: -100svh` (nur ohne „Bewegung reduzieren“) – `maschine-foto.js` hält ihn oben fest und öffnet ihn per clip-path aus dem Laptop-Bildschirm. Gemeinsames CSS `maschine.css` (auch für `maschine-vorschau.html`). Nav-Marke „nach oben“ zeigt auf `#titel`.

## Titelbild „Maschine“ – Vorschau v3 tropisches Büro (Auftrag 44, 30.09./01.10.2026)
- `maschine-vorschau.html` + `js/maschine-foto.js` (v2 bleibt als `maschine-vorschau-v2.html` + `js/maschine.js`). Fotos `bilder/hero/tropen/` (quer-/hoch-{morgen,gold,abend}-{Breite}.avif/.webp, `*-weich.webp` 192 px für den Unschärfe-Wechsel, `blaetter-900/1400.webp`, `tropen-loop-720.mp4`, `bildschirm.json`) aus `bilder/hero/4k/tropen/` (`ecken.py` misst die Bildschirm-Ecken, `bilder.py` baut die Größen, `blaetter.py` stellt die Blätter über die Farbe frei). Bildschirm-Inhalt per `matrix3d` (Homographie in `matrix3d()`), `.t-foto` im cover-Zuschnitt (Anker x 0.58/0.5), Kamera `kamera(s, zx, zy)` hält immer den Rand bedeckt. Zeitplan oben in `maschine-foto.js`. Prüfen: `window.__maschine.p(x)`.

## Titelbild „Maschine“ – Vorschau v2 (30.09.2026, nicht live, Rückweg Tag `vor-maschine-v2`)
- `maschine-vorschau.html` + `js/maschine.js?v=14`: Studio-Bühne (Spotlight `--sx/--sy`, Boden `--by` mit Raster, Schatten, Spiegelung, Vignette, Körnung; Stimmung `[data-stimmung]` warm/kühl/orange), Laptop in HTML/CSS (`.m-deckel`, `.m-basis`, Tastatur baut das Skript; die Bilder `bildschirm.webp`/`unterteil.webp` werden nicht mehr genutzt), vier Karten `[data-karte=1…4]` mit `container-type: size` (Schrift in `cqw`), Handlungen über CSS-Variablen je Karte (`--neu`, `--e1/--e2/--weg`, `--slot/--haken`, `--blase/--flug/--status`, Faden `--faden/--punkt`). Zeitplan: Website 0.12–0.35, Brief 0.35–0.41, Stufen ab 0.45/0.55/0.65/0.75 (je 0.07), einrasten 0.85–0.90, gerade + Mitte 0.905–0.945, Mini-Formular im Bildschirm 0.928–0.95, Formular öffnet sich per clip-path vom Bildschirm-Rechteck 0.955–0.995. Variante B `?figuren=ja` (flache SVG-Figuren, Arm über `--arm`). Kein „endo“ in der Szene. Prüfen: `window.__maschine.p(x)` / `.zustand()`. Bericht: `08 Projekte/Titelbild-Maschine-2026-09-30/Bericht Titelbild Maschine (Vorschau v2).md`.

## Titelbild „Maschine“ – Vorschau v1 (30.09.2026, nicht live)
- `maschine-vorschau.html` + `js/maschine.js` (nicht verlinkt, noindex): Laptop an der Stelle von Figur + Hund, Schichten fahren beim Scrollen auseinander (CSS-3D, Kamerafahrt durch die Schichten), Website auf dem Bildschirm = echtes HTML, am Ende Sprung in „Was brauchen Sie?“. Prüfgriff `window.__maschine.p(x)`.
- Teile: `bilder/hero/maschine/*.webp` aus `bilder/hero/4k/maschine/teile.py` (Quelle: Higgsfield `api_*_maschine-*`). Einbau in die Startseite folgt hinter `?titel=maschine`.

## 30.09.2026 – Auftrag 36: Figur blendet nach der Wahl aus + Auswahl premium (Rückweg Tag `vor-auftrag-36`) – LIVE seit 30.09. (Emres OK, Standard = Variante A)
- **Schalter:** `window.ERGUN_A36` im Kopf von `index.html`. Steht seit dem OK auf `true` = Neues ist Standard, `?karten=alt` zeigt den bisherigen Look, `?ausblenden=b` die andere Variante. `false` würde alles zurückstellen (Neues dann nur mit `?karten=neu` / `?ausblenden=a|b`).
- **Figur (`js/szene.js`, Abschnitt „Auftrag 36“):** `js/preise.js` meldet jeden Schritt als Ereignis `preise:schritt` (`detail.schritt`: art · website · endo · anfrage). `aus.erledigt` = Schritt ist nicht mehr „art“. `ausPruefen()`: weg, wenn erledigt + runtergescrollt + die Figur das Titelbild nach oben verlässt (`halten.drueber`); wieder da bei Schritt ① oder ganz oben. `ausSetzen()` schaltet nur Klassen (`.szene__figur.ist-weg`, `.szene--figur-weg`) – Zeiten und Aussehen stehen im CSS neben `.szene__vorn`. Variante A spielt dazu die Bildfolge rückwärts (`AUS_A_TEMPO`, `AUS_A_ZURUECK`), Variante B hellt beim Zeichnen auf (`AUS_B_HELL`, Schritt 4b in `figurZeichnen`). `figurLage()` misst die Figur ohne die Verwandlung der Hülle; solange sie weg ist, wird das Halten nicht nachgeführt.
- **Prüfen:** `window.__szene.aus(true|false)` blendet von Hand aus/ein (geht auch mit `?nacht=0&gehen=1`), `window.__szene.zustand().aus`. Messung: `CDP_PORT=9444 node _code/werkzeuge/figur-aus-check.mjs [url] [ziel.json]`.
- **Karten (CSS-Abschnitt „Auftrag 36“ am Ende des `<style>`):** alle Werte als `--k-…` in einem `:root`-Block (Fläche, Kante, Glanz, Tiefe, Schein, Körnung, Trennlinie, Dauer, Versatz), alle Regeln hängen an `[data-karten="neu"]`. `js/preise.js`: `preisEl()` (große Zahl + kleine Beschriftung, Text bleibt gleich), `reihe()` (`--i` für das gestaffelte Erscheinen), `.hat-wahl` an Gruppen mit einer Wahl, `.ist-frisch` nur am gerade gewählten Element (die Schritte werden bei jeder Wahl neu gebaut – ohne diese Marke würde jedes Häkchen bei jeder Änderung neu zeichnen), Licht: `--mx`/`--my` per `pointermove` (nur Maus, einmal pro Bild), `.ist-impuls` beim Antippen.
- `cdp-shot.mjs` kann neu: `"cpu": 4` (Prozessor bremsen) und Schritt `{ "hoverSel": "…", "bei": [0.8, 0.1] }` (Maus über ein Element).

## 30.09.2026 – Auftrag 34: Figur einmal ausgelöst, Videotempo, bleibt im Bild bis zur Auswahl (Rückweg Tag `vor-auftrag-34`)
- **Ablauf:** `zeichne()` → erstes Runterscrollen von oben `gehenZiel(1)`, ganz oben `gehenZiel(0)`; `animLauf` bewegt `fig.phase` mit `FIG3D_DAUER = 3.9` s (beide Richtungen, Richtungswechsel aus der aktuellen Pose). Bildfolge noch nicht dekodiert → startet, sobald sie da ist. Mitten geladen = Zeigepose. Die alte Scroll-Kopplung (`gehenPhase`) ist weg.
- **Halten:** `figurHalten(rohY)` liest die Leinwand-Lage (CSS-Scroll-Animation) und schiebt sie per `transform` so, dass der Kopf ≥ 3 % unter der Fensterkante bleibt (weicher Einsatz), bis `halten.bis`: Karten ganz im Bild – oder, wenn der Titelbild-Streifen dann kleiner als 55 % der Figurenzelle wäre (`halten.klein`, z. B. 375 × 667), Überschrift + 48 px der ersten Karte. Danach scrollt sie mit. Fußgras wandert mit (`fussMitgehen` + `halten.dy`).
- **Ebene:** `.szene__vorn` (nach `.szene__erde`, `z-index: 3`, Tiefe wie die Wiese, CSS `vorn-nah` = `wiese-nah` ohne `scale`). Mondschein bleibt in der Wiese (über der Erde wäre er ein heller Kasten). `figurMaske` rechnet die Lage von `.szene__fade` in Leinwand-Pixel um, `figurZeichnen` malt den Verlauf per `source-atop` auf die Figur; gehalten wird er auf ein Drittel zusammengezogen (Kopf/Arm/Hand hell, Beine laufen ins Dunkel).
- Prüfen: `CDP_PORT=9444 node _code/werkzeuge/figur-ablauf.mjs <url> <b> <h> [mobil]` (langsam/schnell/zurück/erneut/mitten, Sichtbarkeit), `figur-sicht.mjs` (Endpose an den Karten, 4 Größen). `__szene.zustand().gehen` = { ziel, laeuft, gegangen, halten, bis, klein }, `__szene.figurLw()`. `szene.js?v=60`.

## 30.09.2026 nachts – Auftrag 31: 3D-Figur geht beim Scrollen nach vorn und zeigt auf die mittlere Karte (Rückweg Tag `vor-figur-3d`) – LIVE seit 30.09. nachts (Emres OK)
- **Stand:** neue Figur ist Standard (`var FIGUR_NEU_STANDARD = true;` in `js/szene.js`, Preloads `emre3d-folge-1/2.webp?v=19`, `szene.js?v=56`), alte Figur mit `?figur=alt`. Zurück zur alten als Standard: Schalter auf `false` + Preloads wieder `emre-folge.webp`/`emre-grund.webp`.
- **Figur:** Higgsfield `marketing-studio/image` V3 (leicht stilisiert, Körper/Kleidung wie die bisherige Figur, Gesicht/Frisur nach Emres Fotos `05 Higgsfield-Assets/Referenz Emre 2026-09-29/`), Endpose „zeigt nach unten links“, Kling 3.0 pro Start → Ende (Start auf 84 % verkleinert = weiter hinten). Prompts: `Higgsfield-Prompts.md`.
- **Bildfolge:** `bilder/hero/4k/szene2/gehen_masken.py video/gehen-zeigen-a24d0f0d.mp4` (isnet, ~10 Bilder/min; BiRefNet bräuchte hier ~70 s je Bild) → `python gehen_zeigen.py` (Bilder 10–104 → 80, Alpha hart, Hintergrund örtlich entmischt, gemeinsamer Rahmen 226 × 600, zwei Raster à 40 Bilder = 1,4 MB) → `figuren/emre3d.webp`, `emre3d-ende.webp`, `emre3d-folge-1/2.webp`, `emre3d.json` und trägt die Werte selbst in `szene.js` ein (`/*EMRE3D*/…/*EMRE3D*/`).
- **Scroll:** Bild = `gehenPhase(weichY)` (dieselbe Feder wie Licht/Gestirne), 0 bei 1,5 % des Titelbilds, 1, wenn die Karten „Was brauchen Sie?“ (`#preise [data-mf-dyn]`) bei 88 % der Fensterhöhe sind (1440 × 900: 13–306 px). Rückwärts beim Hochscrollen. `?gehen=0…1` stellt die Figur fest ein (mit `?nacht=`). „Bewegung reduzieren“: nur `emre3d-ende.webp` (Endpose als Standbild).
- **Fußgras wandert mit:** eigene Leinwand je Licht für ERGUN., `transform` aus `emre3d.json` `fuesse` (je Bild Fußmitte x, Fußlinie y, Größe – wächst nur). Die Figur steht jetzt VOR dem Hund (geht nach vorn).
- Prüfen: `__szene.zustand()` liefert `gehen` [von, bis] und `fussN` (Bild). Test `auftrag31.test.mjs`. Aufnahmen: `08 Projekte/Auftrag31-2026-09-30/`. `FIG_VERSION` 19, `szene.js?v=56`.

## Stand 29.09.2026 – Auftrag 28: Farbwelt aus dem Titelbild, Schritt ① auf einen Blick, Betreuung abwählbar, Extras als Liste (Rückweg Tag `vor-auftrag-28`)
- **Farben nur an EINER Stelle:** `:root` in `index.html`, Variablen `--f-grund-oben/-grund/-grund-tief`, `--f-blau`, `--f-flaeche(-hover)`, `--f-kante` (Verlauf für die 1-px-Kante), `--f-linie`, `--f-text`, `--f-gedaempft`, `--f-gold(-hell)`, `--f-bernstein`, `--f-rosa`/`--f-hof`, `--f-wahl` (Gewählt), `--f-schein`, `--f-tiefe`, `--f-knopf`/`--f-knopf-text`, `--f-fehler`, `--f-marke` (Orange nur im Logo-Punkt). `--bg/--text/--muted/--accent/--line` zeigen darauf. Variante B: `html[data-farbe="b"]` (gesetzt vom Kopf-Skript bei `?farbe=b`).
- Kartenkante = `::before` mit Maske (`mask-composite: exclude`), weil `border-image` keine Rundung kann. CSS-Block „Auftrag 28“ am Ende des `<style>`.
- `js/preise.js`: Extras = `A.extras` (Liste mit `hakenKnopf`, `role="checkbox"`, `data-fokus="ex-<id>"`), `LEITFADEN.fragen` gibt es nicht mehr. Betreuung: `A.betreuungAn` (Haken `data-fokus="betreuung-an"`), `betreuungAn()` = mit endo immer an; `auswahl().betreuung` = `null` → „ohne Betreuung“ (`PREISE.rechnen` rechnet 0 € monatlich, `anfrageText` schreibt „ohne Betreuung (…)“, das Formular zeigt `.auswahl__ohne`). Schritt ①: Pfeiltasten wandern zwischen `.mf-karte`.
- Prüfen im Browser: `node _code/werkzeuge/ergun-ansicht-check.mjs` (braucht `node werkzeuge/range-server.mjs ee-design-website 8793`).

## Stand 29.09.2026 – Auftrag 25 minimal: ein Ablauf „Website · Automatisierung · Beides“ → Ihre Anfrage (Rückweg Tag `vor-minimal`)
- EIN Abschnitt `section.preise.mf#preise` (mit `span#kontakt` als Anker für Schritt ③). Markup in `index.html`: `.mf__oben` (`[data-mf-zurueck]`, `[data-mf-stand]`, `[data-mf-linie]`), `[data-mf-dyn]` (Schritte ① ② baut `js/preise.js`), `[data-mf-anfrage]` (Schritt ③ = Kopf + bisheriges Formular `#anfrage`), `[data-mf-weiter]`, `aside[data-mf-summe]` (Desktop klebend, unter 1024 px feste Leiste unten, nur in Schritt ②).
- `js/preise.js`: `PREISE` (Zahlen, unverändert) · `BEGRIFFE` · `LEITFADEN` (nur Texte: `art`, `website`, `stufenKurz`, `fragen`, `betreuung`, `endo.faehigkeiten` mit Stand, `anfrage`) · Rechnen · Oberfläche „Ein Ablauf“. Schritte: `['art'] + website|endo|website+endo + ['anfrage']`. `PREISE.zeigeSchritt(id)` (ohne id = Schritt ②), `PREISE.auswahlJetzt()` + Ereignis `preise:auswahl` für die Zusammenfassung im Formular. Betreuung vorausgewählt über `PREISE.betreuungStandard` (meist Basis, mit endo Rundum); beim Schrittwechsel wieder zugeklappt.
- Formular-Skript: Zusammenfassung mit Posten + zwei Summen (`.auswahl__summen`) + erstes Jahr klein (`.auswahl__jahr`); `[data-auswahl-aendern]` → Schritt ②, `[data-auswahl-treffen]` → Schritt ①. Upload = `<details class="anfrage__mehr">`.
- CSS `mf-…` (und Hilfsklassen `lf-chip`, `lf-schalter`, `lf-frage`, `lf-zahl`) im `<style>` von `index.html`; Wechsel `mf-rein` 200 ms, bei „Bewegung reduzieren“ aus. Tests: `_code/werkzeuge/endo-datenbank/ergun-preise.test.mjs` (linkedom; `form.elements` und `:checked` werden dort nachgebildet).

## Stand 29.09.2026 – Auftrag 27: „Ihr Preis in 4 Fragen“ (Rückweg Tag `vor-auftrag-27`)
- `#preise` ist ein Fragen-Leitfaden: Markup schlank in `index.html` (`[data-lf]`), alles andere baut `js/preise.js` (unten: Leitfaden-Oberfläche; oben `PREISE` = Zahlen, `BEGRIFFE` = ⓘ-Texte, `LEITFADEN` = Fragen und Texte ohne Zahlen). Rechnen: `PREISE.rechnen({ stufe, extras, anzahl: { unterseite }, endo: [...], betreuung, selbst })`, `PREISE.endoPaket`, `PREISE.betreuungEmpfehlung`. Formular liest `PREISE.auswahlJetzt()` + Ereignis `preise:auswahl`; „ändern“ ruft `PREISE.zeigeSchritt('art')`. CSS `lf-…` im `<style>` von `index.html`.

> Überblick für eine neue Sitzung: Vault-Notiz `08 Projekte/Neustart – hier weitermachen.md`. Hier stehen die technischen Details, neuester Abschnitt oben.

## 29.09.2026 nachts – Auftrag 9b: Preis-Assistent (ein Schritt nach dem anderen) + Formular ohne Themen-Karten
- **Assistent** (`js/preise.js`, Teil „Bereich auf der Seite“): Panels `[data-panel="1…4"]` in `[data-buehne]` (Höhe gleitet), Fortschritt `[data-schritt]`, `[data-weiter]`/`[data-zurueck]`, Zusammenfassung `.passi__kurz` (`[data-kurz]`, `[data-summe]`), Handy-Leiste `.preise-leiste`. Kein vorgewählter Schritt-Inhalt: Stufe muss gewählt werden, Betreuung erst danach vorgewählt. `PREISE.auswahlJetzt()` / Ereignis `preise:auswahl` für das Formular, `PREISE.zeigeSchritt(n)`.
- **Formular:** `[data-ihre-auswahl]` (wird aus `preise:auswahl` gefüllt), `[data-endo-hilfe]` (Chips aus `PREISE.endoHilfe`, Name `endo`), Pflicht nur Name, Antwort-Weg, Telefon/E-Mail, Datenschutz. Nachricht: `P.anfrageText(e)` + „endo soll helfen bei: …“.
- CSS-Block „Preis-Bereich als geführter Assistent (Auftrag 9b …)“ – Klassen `passi…`, `pst`, `pex`, `pbe`, `pmehr`, `peinsch`, `pkurz`, `auswahl`, `chip-wahl`.

## 29.09.2026 nachts – Auftrag 10: ERGUN. = Website, endo = Automatisierung & KI
- `PREISE.mehr` = endo-Optionen (`faehigkeit` ab 1.000 €, `komplett` ab 4.000 €, je `monat` 200), `mehrTitel`, `mehrSatz`, `endoKarte` („Automatisierung & KI mit endo“ = EINE Formular-Karte, Preis der günstigsten Option), `endoStart`/`endoSeite` für „endo ansehen“.
- Formular: `THEMEN` = Website + endo-Karte (`.thema` zwei Spalten), `TIPPS['Automatisierung & KI mit endo']`. Keine Karte/kein Tipp „Automatisierung“ mehr.

## 29.09.2026 nachts – Auftrag 9: Arm-Fix (Figur v18) + Preis-Bereich in 4 Schritten
- **Preise ändern:** `js/preise.js` ganz oben – `PREISE.stufen` (Name, Preis, ab, für, punkte mit `b` = Begriff fürs ⓘ), `PREISE.extras` (Gruppen), `PREISE.aufAnfrage`, `PREISE.betreuung` (Satz, `selbst` = Rabatt bei eigenem Hosting, `stufen` Basis/Aktiv/Rundum), `PREISE.mehr` (+ `mehrStufe` = Betreuung, die „Für mehr“ setzt), `klein`, `steuer`; darunter `BEGRIFFE` (Erklärungen). Danach `npm test` in `_code/werkzeuge/endo-datenbank` (vergleicht mit der Obsidian-Notiz) und veröffentlichen.
- **Rechnen:** `PREISE.rechnen({ stufe, extras, betreuung, selbst, mehr, anfrage })` → einmalig, monatlich, jahr, ab; `betreuungStandard()` (Start/Business → Basis, Pro + Terminbuchung/Funktion → Aktiv, Für mehr → Rundum); `anfrageText()` für das Formular.
- **Markup** in `index.html` (`.preise` mit `.preise__innen`, `.schritte`, `#p-website`, `#p-extras`, `#p-betreuung`, `#p-einschaetzung`, `.pbegriffe`, `.preise-leiste`), CSS-Block „Preis-Bereich (Auftrag 9 …)“ (Klassen `pst`, `pex`, `pbe`, `pmehr`, `pzeilen`, `pschalter`, `pinfo`). Verlauf aus dem Titelbild liegt jetzt auf `.preise`.
- **Figur v18:** `winken_fest.py` angepasst (Schleier hart statt 80 % durchsichtig, Handgelenk-Stücke bleiben, W = 1 wo Bild 0 leer ist). Neu bauen: `PLATTE=0 WINKEN_Q=80 WINKEN_QA=100 python winken_fest.py` (braucht `%TEMP%/winken-zellen.npz` aus `winken_neu.py`). Sicherung `bilder/hero/figuren/emre-*-vor-armfix.*`. `FIG_VERSION` 18, Preloads `?v=18`.

## 28.09.2026 nachts – Auftrag 7: Preis-Bereich `#preise` mit Rechner
- **`js/preise.js`** – ganz oben `window.PREISE` (die EINE Preisstelle: `stufen`, `ueberall`, `module`, `betreuung`, `mehr`, `endoSeiteOeffentlich`, `klein`, `steuer`), darunter `rechnen(auswahl)` → `{ einmalig, monatlich, jahr }`, `anfrageText()`, dann der Aufbau des Abschnitts (Karten = echte Radio/Checkbox-Felder, Summe, Leiste unten am Handy, „Anfrage mit dieser Auswahl“).
- **Preis ändern:** Zahl in `PREISE` ändern (z. B. `{ id: 'termin', …, preis: 250 }`), Obsidian-Notiz `02 Preise/Webdesign-Pakete (Erstgespräch)` gleich anpassen, `npm test` in `_code/werkzeuge/endo-datenbank`, veröffentlichen.
- Abschnitt-Markup in `index.html` vor `#kontakt` (`[data-preise]`, `[data-stufen]`, `[data-module]`, `[data-betreuung]`, `[data-mehr]`, `[data-summe]`), CSS-Block „Preis-Bereich (Auftrag 7 …)“ (`.preise`, `.pk`, `.preise-leiste`). `THEMEN` im Formular-Skript wird aus `PREISE` gebaut; `preise.js` lädt direkt davor.

## 28.09.2026 nachts – Auftrag 6: feste Preise im Kontaktformular, Redesign raus
- `THEMEN` (Skript im Kontakt-Teil von `index.html`) = **die Preisstelle**: `{ wert, titel, preis: 'ab 1.000 €', monat: '50 €/Monat' }` × 3 (Website · Automatisierung · endo für Ihr Unternehmen). Karten-Markup `.thema__text` mit `b` (Titel), `.thema__preis`, `.thema__monat`; `preisVon()` schreibt den Preis in die Nachricht. CSS `.thema`: Liste, ab 480 px Formularbreite (Container-Abfrage) drei nebeneinander, Höhe 96 px. Kleingedrucktes `.thema__klein` unter den Karten.
- `TIPPS` neu; `ENDO_DEMO_OEFFENTLICH = false` → Tipp-Link auf die endo-Startseite; auf `true` stellen, sobald `/unternehmen` öffentlich ist.

## 28.09.2026 nachts – Neue Figur v17 (Higgsfield, Emres Wunsch)
- Emre: „Mach einfach ein Hero, das dazu passt – nimm mein Gesicht aus Higgsfield … es sieht nicht gut aus auf der Seite.“ Vorlage fürs Gesicht: Foto mit blauem Hemd (Emres Wahl; große Fassung `bilder/hero/4k/emre-portrait-blau-gross.jpg`), Körper wie vorher. In Emres Higgsfield-Konto gab es keinen gespeicherten Charakter/Element.
- Higgsfield-API (Cashback): 2 Bilder `marketing-studio/image` 4k (je 0,33 $) → Emre wählt **V1**; Winken `kling-video/v3.0/pro/image-to-video` 5 s, Start = Ende = V1 (0,28 $). Zusammen 0,94 $. Prompts: `05 Higgsfield-Assets/Higgsfield-Prompts.md`.
- Aufbereitung: `bilder/hero/4k/szene2/winken_neu.py video/neue-figur-winken-9306a5ff.mp4 0.5 3.9` (BiRefNet, Kopf fest aus Bild 0 mit Naht am Kragen, Hintergrund örtlich entmischt) → `PLATTE=0 WINKEN_Q=80 WINKEN_QA=100 python winken_fest.py` (Rumpf per ECC fest, keine Seitenplatte, weicher Zonenrand).
- Gemessen (`winken_pruefen.py`): Rumpf 0,02 px, Kopf 0,5 px, 0 Einbrüche, 0 am Zellrand, keine losen Stücke, Sprung max 6,1 %. Zelle 215 × 600, 163 Bilder, Ausschnitt [0, 8, 151, 374], `emre-folge.webp` 735 KB. `szene.js`: `FIGUREN.emre` neu, `FIG_DAUER` 3,4, `FIG_VERSION` 17, `szene.js?v=53`, `og.jpg?v=7`.
- Sicherung der alten Figur (v16): `bilder/hero/figuren/emre-*-vor-neu.*`; Zwischendaten v16 `%TEMP%/winken-zellen-v16-alt.npz`. Bilder: `08 Projekte/Neue-Figur-2026-09-28/`.

## 28.09.2026 nachts – Titel mit Wolken in einer Zeile + Winken v16 (Oberkörper fest)
- **Titel:** Emre: „nebeneinander, mit einem eleganten Punkt, der zur Welt passt – ein Wolken-Punkt“. `.titel__punkt` enthält jetzt ein kleines Wolken-SVG (`fill: currentColor`, 78 % Deckkraft, leichter Schatten), das mit `wolke-zieht` (7 s, ±7 %, nur `transform`) sanft hin und her zieht; zweite Wolke versetzt; bei „Bewegung reduzieren“ still. Für Vorleseprogramme steht zwischen den Wörtern ein verstecktes Komma. **Immer eine Zeile**: `font-size: min(7rem, calc((100vw - 2 * clamp(18px, 5vw, 80px)) / 15.2))` – gemessen 375/390/768/1280/1440 px: je 1 Zeile, links = rechts Abstand (22/23/45/76/85 px), keine waagerechte Scrollleiste. Auf dem Handy ist die Zeile damit ~22 px hoch. Vorschaubild `og.jpg?v=6`. Bilder: `08 Projekte/KI-Angebot-2026-09-28/titel-wolke-*.png`.
- **Winken v16 (`winken_fest.py`):** Emre zu v15: „Körper wackelt mit, dazu ein Sonnenstrahl, wenn die Hand oben ist / beim Runternehmen links mittig am Bauch“. Jetzt: Rumpf jedes Videobilds per ECC (affin) auf Bild 0 ausgerichtet und dort, wo es passt, direkt Bild 0 genommen; hinter dem Ruhe-Arm eine feste, einmal bereinigte Platte (kein Streiflicht, kein Flackern); nur der Arm kommt aus dem Video. Gemessen (`winken_pruefen.py`): Rumpf 0,53 px (v15: 2,7), Kopf 0,5 px, 0 Einbrüche, 0 am Zellrand. Sprite nur noch Armzone 172 × 490 → `emre-folge.webp` 753 KB (v15: 1,45 MB). `FIG_VERSION` 16, `szene.js?v=52`. Sicherung v15: `emre-*-vor-fest.*`. Aufnahmen: `08 Projekte/Winken-Vergleich-2026-09-28/nachher-v16-*`.

## 28.09.2026 nachts – ohne Name und Ort
- Emre: „Nicht erwähnen, dass ich aus Elmshorn komme, und meinen Namen auch nicht.“ Entfernt aus `<title>`, Meta-/OG-Beschreibung, Titelzeile (jetzt „Digitalstudio für Unternehmen“), Kontakt-Porträt (`alt` „Porträt Ihres Ansprechpartners“, Beschriftung „Ihr Ansprechpartner · online“), Einwilligung („dass ich zu meiner Anfrage kontaktiert werde“), Agentur-Text („ERGUN. ist ein Digitalstudio für Unternehmen: …“), Fußzeile. `og.jpg?v=5` neu gerendert.
- **Bleibt (Pflicht):** Name und Anschrift in `impressum.html` (§ 5 DDG) und Verantwortlicher in `datenschutz.html` (Art. 13 DSGVO).

## 28.09.2026 spätabends – Titel „Websites · Automatisierung · KI“ + Winken v15 aus einem Guss
- **Titel:** `[data-titel-klein]` „Digitalstudio für Unternehmen“ (erst „Emre Ergun · Elmshorn“, dann auf Emres Wunsch ohne Name/Ort), h1 `.titel__haupt--drei` mit drei `.titel__zeile` („Websites“, „Automatisierung“, „KI“) und `.titel__punkt` (·, 55 % Deckkraft); Desktop/Tablet eine Zeile (`clamp(2.4rem, 6.4vw, 7rem)`), unter 640 px drei Zeilen ohne Punkte (`clamp(2.3rem, 11.2vw, 3.6rem)`). Gemessen 375/768/1280/1440 px: 3/1/1/1 Zeilen, nichts abgeschnitten, Emre/Hund nicht verdeckt. Alte Fassung `?titel=a`. Vorschaubild `og.jpg?v=4` neu. Screenshots `08 Projekte/KI-Angebot-2026-09-28/titel-neu-*`.
- **Winken v15 (`winken_ganz.py`):** Emre zu v14: „links unvollständig, Schulter passt nicht, am Bauch Streifen – Hauptsache einheitliche saubere Bewegung“. Jetzt ganzer Oberkörper (Schultern, Brust, Arm) aus demselben Videobild, Emres echter Kopf fest; Beine zeilenweise festgehalten (6 Bänder, Rest 0,2 px), Naht in der Hose; Lichtkante links und halbdurchsichtige Randpixel von innen gefüllt; heller Rest am rechten Schuh entfernt. `emre-folge.webp` 1,45 MB (Ausschnitt 248 × 494, q72, `alpha_quality` 60), `FIG_VERSION` 15, `szene.js?v=51`.
- Gemessen: 0 Einbrüche, 0 am Zellrand, Kopf 0,5 px, Oberkörper bewegt sich natürlich mit (max 2,7 px), Sprung max 8,7 % (vorher 17,4 %).

## 28.09.2026 abends – Winken v14: nur der Arm bewegt sich (feste Körperplatte)
- Emre zu v13: „links an mir ist etwas Weißes, und meine linke Hälfte dreht sich zu viel – es soll nur die Armbewegung sein“. Ursache: die Armzone reichte bis zum Kopf (linke Brust/Schulter aus dem Video, das sich mitdreht), und unter dem gehobenen Arm wurde die Körperseite mit dem Streiflicht aus dem Video sichtbar (nachts + Mond-Lichtsaum = weiß).
- **Neu `bilder/hero/4k/szene2/winken_platte.py`** (nach `NUR_ZELLEN=1 python winken_fluss.py video/winken2-v1-4c32d096.mp4 0.75 4.45 birefnet-general`, Zwischenspeicher `%TEMP%/winken-zellen.npz`): Platte = Ruhebild; nur der Streifen, den der Ruhe-Arm an der Körperseite verdeckt, aus dem Bild mit höchstem Arm (Bild 24), Streiflicht von innen übermalt. Grenze Arm/Körper anatomisch: unter der Achsel die echte Körperkante (dort pro Bild Haut + Ärmelsaum, schmale Kantenstreifen < 5 px gefiltert), zwischen Kinn und Achsel ~10 % rechts der Achsel (Schulterkappe hebt sich mit), über dem Kinn bis an den Kopf (Hand). Ruhe-Ärmel außerhalb des Körpers gehört zur Arm-Ebene (keine „Lasche“). Zusammensetzen additiv: Platte · (1 − w) + Arm-Ebene (mit Platte ohne Arm als Ersatz, wo kein Arm ist) = genau 100 % Deckung, keine Linie am Übergang.
- Dateien: `emre-grund.webp` 20 KB, `emre-folge.webp` 942 KB (Ausschnitt 135 × 488, 177 Bilder, 48/s), `emre.json` (`ausschnitt` [2, 2, 135, 488]); `FIG_VERSION` 14, `szene.js?v=50`, Vorladen `?v=14`.
- Gemessen: 0 Einbrüche, 0 am Zellrand, weißer Rand max. 6 px je Bild, Kopf/Oberkörper ≤ 0,5 px, Echtzeit 3,8 s bei ~48 Bildern/s, 0 Konsolenfehler. GIFs: `08 Projekte/Winken-Vergleich-2026-09-28/nachher-v14-handy-*.gif`.

## 28.09.2026 später – Winken v13: flüssig (48/s), vollständig, Kopf/Oberkörper still (Rückweg: Tag `vor-ki-angebot`)
- **Video:** alle 5 Winken-Videos gemessen (`bilder/hero/4k/szene2/winken_vergleich.py`) → `winken2-v1-4c32d096.mp4` (schärfster Arm, bester Übergang Anfang/Ende). Zeitfenster **0,75–4,45 s** (danach bewegt sich der Arm im Video noch einmal). Tabelle: `08 Projekte/Winken-Vergleich-2026-09-28/Winken-Vergleich.md`.
- **Bau:** `winken_fluss.py <video> 0.75 4.45 birefnet-general` – BiRefNet-Freistellung (lokal, Cache `video/winken-masken-winken2-v1-4-89-birefnet.npz`, ~40 s/Bild beim ersten Lauf), Oberkörper ausgerichtet, Masken per optischem Fluss aus beiden Nachbarbildern repariert, Emres echter Kopf fest, Füße vom weißen Video-Hintergrund befreit, Ränder entmischt, Armzone aus Umriss- UND Farbänderung (nur Winkseite links vom Kopf, bis unter die Ruhe-Hand), echte Zwischenbilder (Fluss, vormultipliert) → **177 Bilder, 48/s**.
- **Dateien:** `figuren/emre.webp` (Standbild), `emre-grund.webp` (Figur ohne Armzone, 23 KB), `emre-folge.webp` (nur Armzone 149 × 479 je Bild, 12 Spalten, 1,29 MB), `emre.json` (`ausschnitt`, `grund`, `bps`). Vorher-Kopien `emre-*-vor-fluss.*` (= v12), `emre-*-vor-voll.*` (= v11 live).
- **`js/szene.js`:** `FIGUREN.emre = { b: 248, h: 600, anzahl: 177, spalten: 12, …, einzeln: true, ausschnitt: [0, 0, 149, 479] }`; `figurZeichnen` zeichnet Grundbild und darüber den Ausschnitt mit `'lighter'` (ergibt exakt das Einzelbild, keine Naht), keine Überblendung; `FIG_DAUER` 3,7 s linear, `FIG_VERSION` 13, `szene.js?v=49`, Vorladen `?v=13` nur ohne „Bewegung reduzieren“ (`media`), Grundbild wird bei „Bewegung reduzieren“ nicht geladen. Prüf-Schnittstelle `window.__szene.emre(x)` (Stand 0–1).
- **Gemessen (`winken_pruefen.py`):** v11 live: 64 Bilder, Arm in 35 Bildern am Zellrand abgeschnitten, Sprung bis 36,6 % → v13: 177 Bilder, 0 am Zellrand, 0 Einbrüche, Sprung max 14,3 % (Median 0,6 %), weißer Rand 18 Pixel (v12: 30.341), Kopf/Rumpf ≤ 0,5 px. Echtzeit: 3,8 s, ~48 Bilder/s. Aufnahmen: `node _code/werkzeuge/winken-aufnahme.mjs <url> <ordner>`; GIFs in `08 Projekte/Winken-Vergleich-2026-09-28/`.

## 28.09.2026 später – „Websites, Automatisierung & KI“ (Rückweg: Tag `vor-ki-angebot`)
- **Texte:** `<title>`/Meta/OG „ERGUN. – Websites, Automatisierung & KI · Emre Ergun“, Titelzeile `[data-titel-klein]` „Websites, Automatisierung & KI“ (Handy 375 px: eine Zeile, 11 px, 223 px breit), Kontakt-Intro, Agentur-Text, Fußzeile, `impressum.html`. Variante `?titel=b` samt CSS entfernt. Vorschaubild `bilder/og.jpg?v=3` neu aus dem Titelbild (`?nacht=0.3`, 1200 × 630, Nav/Pfeil ausgeblendet).
- **Kontakt-Karten (`THEMEN`):** Neue Website · Website-Redesign · Automatisierung · KI für Ihr Unternehmen („Betreuung & Änderungen“ raus, Emre). Tipps in `TIPPS`. Nachricht/Betreff übernehmen die Wahl („Worum es geht: …“, geprüft).
- **Anordnung (Emres Regel „volle, gleichmäßige Reihen“):** `.anfrage` ist Container (`container-name: anfrage`); `.thema` = 4 nebeneinander ab 630 px Inhaltsbreite (jede Karte ≥ 150 px), 2 × 2 ab 280 px, darunter Liste mit Auswahlkreis. Gemessen: 375 px → 2 × 2 (147 × 61), 768/1024/1280/1440 px → 1 Reihe (152–156 × 65). Screenshots: `08 Projekte/KI-Angebot-2026-09-28/`.

## 28.09.2026 nachts – Winken v12 (108 Bilder, `winken_voll.py`) – gebaut, NICHT live
- Live ist weiter **v11** (`winken_ruhig.py`: Ruhebild + Armzone aus 64 Bildern, `szene.js?v=47`, `FIG_VERSION` 11).
- Im Vault: `bilder/hero/4k/szene2/winken_voll.py` → `figuren/emre-folge.webp` (108 Bilder = jedes Videobild aus `winken2-v1-4c32d096.mp4` 0,4–4,9 s, Zelle 250 × 600, 8 Spalten, 2,2 MB), `emre.json`, `emre.webp`; `js/szene.js`: `FIGUREN.emre = { b: 250, h: 600, anzahl: 108, …, einzeln: true }` (keine Überblendung, `figurZeichnen` rundet auf ein Bild), `FIG_DAUER` 4,5 s linear (Trapez-Kurve `winkKurve` entfernt), `FIG_VERSION` 12, `szene.js?v=48`, Vorladen `?v=12`. Masken-Cache `video/winken-masken-winken2-v1-4-108.npz`. Vorher-Kopien `figuren/emre-*-vor-voll.*`.
- Offen: weißliche Fingerspitzen in schnellen Bildern (Entmischen vom weißen Video-Hintergrund im Skript vorbereitet, Lauf abgebrochen).

## 27.09.2026 abends – Winken zurück zur Fassung vor Feinschliff 2 (live, `422aa80`)
- Emre: das v9-Winken (Higgsfield `winken3-ruhig`, 96 Bilder, 5,5 s) passt nicht → zurück auf den Stand von `c06a890`: `bilder/hero/figuren/emre-folge.webp` (64 Bilder aus `winken2-v1-4c32d096.mp4`), `emre.webp`, `emre.json`; `FIGUREN.emre = { b: 245, h: 600, anzahl: 64, spalten: 8, … }`, `FIG_DAUER = 4.4`, `FIG_VERSION = 10`, Trapez-Kurve `winkKurve` (Rampe 0,16), weiche Überblendung zwischen Einzelbildern in `figurZeichnen` wieder an. Vollständiges Dekodieren vor dem Start (aus v9) bleibt.
- `index.html`: `js/szene.js?v=45`, Vorab-Laden `emre-folge.webp?v=10` (lud vorher doppelt).
- Die v9-Abschnitte unten sind damit Geschichte (Wolken, Farbverläufe, Sterne, Tipps aus Feinschliff 2 bleiben live).

## Feinschliff 2, Runde 2 (28.09.2026 später) – Higgsfield-Winken v9, Teilverdeckung, mehr Farbverläufe, ruhigere Sterne
- **Winken v9:** Quelle `bilder/hero/4k/szene2/video/winken3-ruhig.mp4` (Higgsfield Kling 3.0 Pro, 0,28 $, Prompt in `05 Higgsfield-Assets/Higgsfield-Prompts.md`), `python figuren.py winken video/winken3-ruhig.mp4 0.0 5.0 96` + `stabil.py` → `emre-folge.webp` (8 × 12, 250 × 600, Werte in `emre.json` → `FIGUREN.emre`). `FIG_DAUER` 5,5 s, `WINK_PHASEN` [[0,0],[16,0.12],[80,0.88],[95,1]] (Heben/Senken kurz, Winken lang). Alte Folgen: `emre-folge-v8.webp` (Kling-Video vom 25.09.), `*-original-*`.
- **Teilverdeckung:** `.wolken--hoch` deckt voll (opacity 1), `deckenAb/Bis` 0,01/0,08 → der Wolkenkern wird dicht, sobald die Scheibe die Wolke berührt; Scheibe + enger Schein werden nicht mehr per `--verdeckt-*` ausgeblendet, nur Hof (× 0,85) und Abendglut.
- **Farbverläufe:** Himmel-Gradienten in `index.html` mit 9–12 Stufen; `wolken.py` `VERLAUF` (oben/unten/Lichtseite je Fassung), Bilder `?v=5`.
- **Sterne:** 46 / 32, drei Helligkeitsklassen, weiche Kerne, Höfe nur bei mittleren/hellen.

## Feinschliff 2 (28.09.2026, Claude Code) – Winken 96 Bilder, Wolken 4 Stufen, Gestirne verdeckt, Sterne, Tipps
- **Figuren (`js/szene.js` v42, Bildfolgen v8):** `bilder/hero/figuren/emre-folge.webp` = **96 Bilder** (8 × 12, 244 × 600) aus `bilder/hero/4k/szene2/video/winken2-v1-4c32d096.mp4` (0,3–4,3 s, `python figuren.py winken <mp4> 0.3 4.3 96`, Kopf = echtes Foto), danach `stabil.py` (Stabilisierung, Finger). `FIG_DAUER` 4,2 s, **keine Überblendung** zwischen Bildern mehr (`figurZeichnen`: Bild = `Math.round(nr)`); Bildfolgen werden in `index.html` vorgeladen (`<link rel="preload" … fetchpriority="low">`) und in `figurLaden` erst nach `createImageBitmap`/`decode()` freigegeben – das Winken wartet, bis alles dekodiert ist. `FIG_VERSION` steuert die `?v=`. Alte Folgen: `*-folge-original-64.webp` (64 Bilder), `*-folge-original.webp` (96 unstabilisiert).
- **Wolken (`js/wolken.js` v5, `bilder/wolken/wolken.py`):** je Wolke **vier deckende Farb-Fassungen** `<name>-{tag,gold,blau,nacht}-{d,h}.webp` (Farbe außerhalb der Wolke = nächste Wolkenfarbe) + Form-Maske `<name>-form-*.webp` (Alpha) + Körpermaske. CSS: `.wolke__atem` trägt die Form als `mask-image` (`--form`), darin Tag immer sichtbar, Gold `--gold`, blaue Stunde `--blau`, Nacht `--himmel-nacht` – exakt die Kurve des Himmels, keine Ränder-Verdichtung. Paletten in `wolken.py` (`KARTEN`), Nacht = mondbeschienen mit Silbersaum. Verdeckung: `deckenAb` 0,03 / `deckenBis` 0,22; `LICHT` Sonne/Mond Alpha 0,85–1; Saum `--la` × 1,8. Sonne/Mond: Kern, Schein, Hof **und Glut** blenden mit `--verdeckt-*` ganz aus (`index.html`).
- **Sterne:** `sterneZeichnen()` → `.szene__sternhuelle` mit 3 Leinwänden (74 Desktop / 54 Handy; Leinwand 1 und 2 funkeln per CSS 5,6 s / 7,9 s, versetzt), Hülle bekommt in `licht()` eine kleine Parallaxe (5 % des Scrollwegs). **Sternschnuppe** `.szene__schnuppe`: `schnuppePlanen()` alle 25–50 s, nur bei `lichtP/ZEIT > 0,46`, sichtbarem Titelbild, nicht bei „Bewegung reduzieren“; Test `window.__szene.schnuppe()`.
- **Tipps im Formular:** `TIPPS` oben im Formular-Skript (`index.html`), Element `.anfrage__tipp` mit `.tipp__pille`, immer im Fluss (`min-height`), `endoTipp()` blendet weich um.
- Prüfbilder/GIFs: `08 Projekte/Feinschliff-2026-09-28/`. Rückweg: Tag `vor-feinschliff-2`.

## Nachtlauf 27./28.09.2026 – Wolken verdecken Gestirne, Sterne, Figuren stabil (Claude Code)
- **`js/wolken.js` (v4, neu geschrieben):** Bewegung per JS (`lauf(t)`: x = von + ((start − von + tempo·s) mod strecke) → Endlosschleife, Wiedereintritt mit leichtem dy/Skalierungs-Jitter, `EINST.tempo` 1.08 = 8 % schneller). Je Wolke drei Ebenen: `.wolke__koerper` (Bild, Maske `--maske` = `bilder/wolken/<name>-koerper-{d,h}.webp`), `.wolke__licht` (Screen-Verlauf: Sonnen-/Mondlicht von hinten, CSS-Variablen `--sx/--sy/--sr/--sf/--sa` bzw. `--mx…`), `.wolke__rand` (heller Saum zur Lichtseite, `mask-composite: subtract`). **Deckung** wird aus dem Raster in `wolken.json` (40 Spalten, Ziffern 0–9, von `wolken.py` erzeugt) abgetastet und über `ergunSzene.verdeckt(sonne, mond)` an die Szene gemeldet → `--verdeckt-sonne`/`--verdeckt-mond` blenden Kern, Schein und Hof aus. Testfeld `?wolken=test` (Tempo, Ebenen an/aus, Licht wie Szene/Tag/Gold/Nacht, Gestirn hinter Wolke: Sonne/Mond/frei), `window.__wolken` (`wolken()`, `verdeckt()`, `tempo(v)`).
- **`js/szene.js` (v41):** Schnittstelle `window.ergunSzene` um `gestirne()` (Sonne/Mond mit Position, Radius, Sichtbarkeit, Parallaxe-Wege), `verdeckt(vS, vM)` (setzt Variablen, dämpft die Lichtkante der Figuren bis 35 %) und `gestirnTest(t)` erweitert. **Sterne:** `sterneZeichnen()` zeichnet zwei Canvas-Schichten `.szene__sterne` (scharfe Punkte mit feinem Hof; Schicht 1 funkelt per CSS 4,8 s, nur ohne „Bewegung reduzieren“), Sichtbarkeit `opacity: var(--himmel-nacht)`. `.szene__mondlicht` je Figur. Figuren-Bildfolgen **v7** (`bilder/hero/figuren/emre-folge.webp` 8×8 245×600, `hund-folge.webp` 6×6 318×360), Handy-Stand 0.138.
- **Figuren stabilisieren:** `bilder/hero/4k/szene2/stabil.py` (Originale `*-folge-original.webp` bleiben): Phasenkorrelation auf Bein-/Rumpf-Fenster (Emre 0,42–0,97 H, x > 0,42 B; Hund 0,62–0,99 H), dx auf ±8 begrenzt; Finger-Zone (< 0,55 H, < 0,62 B) Alpha `a**0.42·1.22` + Inpainting heller Säume. Ergebnis: Bein-Mitte streut 150,4–151,8 px (vorher 150,6–155,3). Restunschärfe in den schnellsten Hebe-Bildern stammt aus dem Quellvideo.
- **Formular:** Karten ohne Etikett; Tipp `<p class="anfrage__tipp" data-endo-tipp>` **nach** „Anfrage senden“, `endoTipp()` schaltet `.ist-an` (320 ms) bei Website-Redesign / Neue Website.
- Tests: `?nacht=0…1` (Licht fest), `?p=` (Scrollstand), `?figuren=test`, `?wolken=test`. Prüfbilder/GIFs: `08 Projekte/Nachtlauf-2026-09-27/`. Rückweg: Tag `vor-nachtlauf-2026-09-27`.

> **Aktuell live:** die Seite von 138c7c9 (Hero mit Parallax → Kontaktformular → Footer), plus **endo.ai als Pille oben rechts** (`.nav__pille`, CSS-Block am Ende des `<style>`).
> Die Scroll-Szene „Sonnenuntergang → endo.ai“ (Abschnitt unten) war am 25.09. von 00:22 bis 00:28 live und wurde auf Emres Wunsch zurückgenommen.
> Ihr Code liegt in `_code/archiv/index-sonnenuntergang-endo-2026-09-25.html` (Vault-Commits beebffe, 007bc5b); die Bilder `sonne*`, `layer-1-sky-ohne-sonne*`, `layer-1-sky-blaue-stunde*` und `4k/sonnenuntergang.py` bleiben im Projekt (unbenutzt).











## endo Phase C – Schritt 5: Oberfläche (26.09.2026, Claude Code)
- `ki/js/agent.js` (v=12): Start im KI-Modus (`schritt = 'ki'`), Antworten von `/api/agent` mit `elemente` → `lookKarten`, `bestaetigung` (Auftrags-ID per `crypto.randomUUID`, bleibt je Karte gleich), `starteAuftrag`, `fortschritt` (Status-Abfrage 3→8 s, `#auftrag=` in der Adresse, `endoZufluss.erzeugen`), `ergebnis` (Bild/Video, Download `?download=1`, Rückfall wenn die Vorschau nicht lädt), `kontakt`. Testmodus: Eingabe `/test` → Codewort (Passwortfeld, nur im Arbeitsspeicher) → `x-endo-code` an alle endo-Aufrufe; Foto dann über `/api/endo/foto`. Ohne Claude: altes Drehbuch.
- `ki/endo-elemente.css` (neu, auf beiden Seiten eingebunden): Look-Karten mit Farbmustern je Look-ID (bis echte Vorschaubilder da sind), Karte/Ergebnis mit Chrom-Verlaufsrand, Fortschrittsbalken nur transform, „Bewegung reduzieren“ ohne Animation.
- `js/endo-zufluss.js` (v=5): `window.endoZufluss.erzeugen(an)` – mehr Pakete zur Kugel, solange ein Auftrag läuft.
- `api/_lib/endo/ablauf.js`: Karte enthält `ueberschrift`.

## endo Phase C – Schritt 4: Gehirn (26.09.2026, Claude Code)
- `api/agent.js`: Claude Opus 5 (effort low, Fallbacks) mit Werkzeugen `looks_zeigen`, `auftrag_vorbereiten` (nur Testmodus + Foto; Foto-Adresse setzt der Server), `kontakt_emre`. Antwort `{ antwort, elemente: [looks|karte|kontakt], stand }` – die Seite liest bisher nur `antwort`, die Elemente nutzt Schritt 5. Feste Regeln im Code, trainierbarer Teil aus `api/_lib/endo/wissen.js`.
- `wissen.js` wird von `_code/werkzeuge/endo-wissen/baue-wissen.mjs` aus dem Vault-Ordner `11 endo Agent/` erzeugt (Notizen mit `endo: anweisung|wissen|beispiele`), prüft Credits gegen `werkzeuge.js`; läuft in `jetzt-veroeffentlichen.ps1` vor dem Sync (Abbruch bei Widerspruch).
- Besucher-Zähler: Tabelle `endo_chat_zaehler` + `endo_chat_zaehlen` (40/Tag, Hash aus IP + Server-Schlüssel), Tageslimit über `endo_chatkosten`.
- Werbeanzeige mit Überschrift (`pruefeUeberschrift`), Produktfoto-Vorlage: Produkt ~60 % der Bildhöhe.
- Seite: `ki/js/endo-daten.js` (Credits 12/10/5/20/12/40, Werbeanzeige neu, 3D/Parallax ohne Credits = auf Anfrage), Antworten in `ki/js/agent.js`, FAQ/Meta in `ki/index.html`, Satz in `index.html`. Test prüft Gleichheit mit `werkzeuge.js`.

## endo Phase C – Schritt 3: Werkzeuge, Prüfungen, Higgsfield, Ablauf (26.09.2026, Claude Code)
- `api/_lib/endo/werkzeuge.js`: **eine** Tabelle – Modell, feste englische Prompt-Vorlagen, erlaubte Looks/Formate, Credits (foto 12, anzeige 10, shop 5, video 20, web 12, video10 40), Listenpreis und Preisgrenze `maxUsd`. Gesperrt: Preset-Gruppe „Social Proof“.
- `pruefen.js`: Testcode (`ENDO_TEST_CODE`, Header `x-endo-code`), Foto (echter Typ über `image-size`, ≥ 800 px, ≤ 4 MB), Auftrag (nur erlaubte Felder/Werte, Foto nur aus eigenem Blob), signierte Karten (HMAC aus dem Supabase-Schlüssel, 10 min), Webhook-Schlüssel je Auftrag.
- `higgsfield.js` (API: estimate, starten mit `hf_webhook`, status, cancel, Presets 1 h Cache), `ablauf.js` (vorbereiten → starten → pruefen), `blob.js` (Fotos/Ergebnisse), `inhalt.js` (Claude-Bildcheck, ~1 Cent), `http.js`.
- Schnittstellen `api/endo/`: foto, looks, vorbereiten, auftrag, status, webhook, konto. `api/aufraeumen.js` löscht zusätzlich `endo/fotos/` + `endo/ergebnisse/` nach 30 Tagen und schließt hängende Aufträge ab.
- Datenbank: neue Funktionen `endo_neuversuch` (nur ein Neuversuch, auch bei gleichzeitigen Aufrufen) und `endo_auftrag_intern` – `schema.sql` in Supabase erneut ausgeführt.
- Tests: `_code/werkzeuge/endo-datenbank` → `npm test` (37). Neue Abhängigkeit: `image-size` 2.0.4.
- Noch nicht sichtbar: Oberfläche folgt in Schritt 5, Gehirn in Schritt 4. Ohne `HF_CREDENTIALS`/`ENDO_TEST_CODE` antworten die Schnittstellen mit „noch nicht eingerichtet“ bzw. „nur Testmodus“.

## endo Phase C – Schritt 2: Speicher + Credit-Logik (26.09.2026, Claude Code)
- Neu: `api/_lib/endo/speicher.js` (Konten, Credits, Aufträge über Supabase-RPC) und `api/_lib/endo/limits.js` (10 Aufträge/h, 30/Tag, Chat 40/Tag, Tageslimit 10 $ bzw. `ENDO_TAGESLIMIT_USD`). `api/_lib` = keine Vercel-Funktion, nicht öffentlich.
- Die Logik (Sperren, Reservieren, Abbuchen, Zurückgeben, Doppelbuchen, Limits) steckt in Postgres-Funktionen: `_code/werkzeuge/endo-datenbank/schema.sql` (einmal im Supabase-SQL-Editor ausführen; Funktionen nur für den Server-Schlüssel freigegeben).
- Tests: `_code/werkzeuge/endo-datenbank/` → `npm test` (16 Tests gegen echtes Postgres im Speicher, PGlite).
- Noch nicht eingebunden – wird ab Schritt 3 von den neuen Funktionen `api/endo/*` genutzt. Bauplan: Vault `08 Projekte/endo Phase C – Bauplan.md`.

## Kugel-Einsammeln als Impuls (26.09.2026, Claude Code) – ersetzt die Arm-Logik im Abschnitt darunter
`ki/js/orb.js?v=9`, `js/endo-zufluss.js?v=4`. Einstellwerte: `KUGEL` oben in `orb.quelle.js` (breite, umfeld, maxLaenge, hinMs, daempfung, frequenz, welle…, blitzMs, ring…, glanz), `PAKET` in `endo-zufluss.js` (anzug, greifen, halten, radius, takt, abstandTest).
- Shader: `uniform vec4 arm[3]` (Objekt-Richtung, Länge L als Radius-Anteil), `armInfo[3]` (x Welle, y Blitz), `puls[3]` (Ring-Phase), `sek` (Sekunden für die Welle); Form `kern = exp(−θ²/BREITE²)`, `form = kern + umfeld(1−kern)`, Verschiebung `dir · L · 1,2 · form + normal · Welle`; Helligkeit über `varying vHell` (≤ 1 · GLANZ). Konstanten als `defines`.
- Arm-Zustände `frei → hin → zurück`: hin `L = Lstart + (ziel − Lstart)(1 − (1 − p)⁴)`, `p ≥ 0` geklemmt, `ziel = clamp(d − 1, 0, maxLaenge)` folgt dem Paket; zurück `L0 e^(−ζωt)(cos ω_d t + ζω/ω_d sin ω_d t)`. Schnittstelle `window.endoKugel = { arme, reichweite, greifen(x,y,d) → Kennung, folgen(k,…), gefangen(k), fortschritt(k), puls(x,y), zustand() }`.
- `.endo__orb`-Maske `#000 78%` (vorher 62 %). `?kugel=test` = Testansicht. Aufnahme-Werkzeug `_code/werkzeuge/cdp-shot.mjs` kann jetzt auch Screencasts (`aufnahme: {ms, dir}`).

## Kugel saugt Pakete ein + Tipp-Pakete (26.09.2026, Claude Code)
`ki/js/orb.js?v=8` (beide Seiten), `js/endo-zufluss.js?v=3`. **Neu bauen** (three 0.186.1 + esbuild in einem Ordner außerhalb des Vaults, dann `NODE_PATH=<ordner>/node_modules esbuild ki/js/orb.quelle.js --bundle --minify --format=iife --target=es2018 --outfile=ki/js/orb.js`).
- Shader: `defines ARME` (3/Handy 2), `uniform vec4 zug[3]` (Objekt-Richtung xyz, Stärke w): `newPosition += mix(normal, dir, 0.55) · s · w²(0.45+0.55w) · 0.42` mit `w = smoothstep(0.52, 1, dot(n, dir))`. `uniform vec4 puls[3]` (Richtung, Phase 0…1): Ring `ang − ph·2.6`, Summe ≤ 0.26.
- `window.endoKugel = { arme, zuege[{x,y,s}], staerke[], puls(x,y) }`: Pakete geben Bildschirmrichtung (x rechts, y unten) + Zielstärke; Kugel dämpft (hinaus τ 0,12 s, zurück 0,26 s), rechnet jedes Bild über die inverse Mesh-Drehung in Objektkoordinaten um.
- Pakete: `.endo__daten` jetzt `position: fixed` (Viewport), Simulation in Seitenkoordinaten, Kugel per `getBoundingClientRect` alle 250 ms. Zug ab `2,4 R` (R = 0,56 · halbe Kugelbreite), dann `spd += 300 px/s²` (Handy 240), Richtung biegt radial ein; Aufnahme an der tatsächlichen Armspitze `R(1 + 0.32 · staerke)`. Arme bleiben einem Paket bis zur Aufnahme zugeordnet. Tipps: `click` (passiv, `detail > 0`) innerhalb `.endo` unterhalb von 30 % Viewporthöhe über seiner Oberkante; max. 12/8 gleichzeitig. Ohne WebGL-Kugel: altes Aufglimmen am Rand.

## Sonnenbahn + Winken-Timing (26.09.2026, Claude Code)
`szene.js?v=32`. `sonneStartSetzen()`: Titelunterkante über `offsetTop`-Kette bis `held` (ohne Parallaxe) + `2,4 · sonneR`, höchstens `sonneEnde − 3 · sonneR`; in `aufbauen()` nach `--titel-oben` und nach `document.fonts.ready`. Sonne mit `sanfter()` (smootherstep). `GLATT = 0.15`. Winken: `winkStartP` beim Start, in `figLauf` `phase = max(Zeit, (p − winkStartP)/WINK_WEG)`, `WINK_WEG = 0.55`.

## Lichtlinie nur beim Scrollen + Leuchtpunkt (26.09.2026, Claude Code)
`szene.js?v=31`, `endo-zufluss.js?v=2`. `.endo { --faden-bis-rand; --faden-h = bis-rand + 0,2 · Kugelbreite }` (Wortmarke nutzt `--faden-bis-rand`). Markup `.endo__faden.ist-still` + `.endo__funke.ist-still` (`i.endo__schein`, `b.endo__schweif`, `i.endo__kern`). `faden(y, tempo)` setzt `scaleY`, Punkt per `translate3d(0, f·fadenH)`, Schweif `scaleY(0.18 + |v|/2600)`, `.ist-null` bei f ≤ 0,002. `fadenBewegt(richtung)` aus dem Takt bei jeder Scrollbewegung: zeigen (außer runter und f ≥ 1), Timer 650 ms → `ist-still`. CSS-Übergänge: ein 150 ms, aus 400 ms. Reduced motion: Klassen beim Start entfernt. Pakete: `SCHEIN`/`KERN`-Sprites via `drawImage`.

## endo-Logo in Chrom (26.09.2026, Claude Code)
`.endo .endo__marke b` (Markup `data-text="endo"`): zwei Hintergrundebenen per `background-clip: text` – Glanzband (`background-size: 320%`) über Chrom-Verlauf, `background-origin: content-box`; Polsterung `0.5em 0.3em` (Platz für Schatten) mit waagerechtem Gegen-Margin (vertikal nicht, sonst verschiebt `translateY(-50%)`). Schatten über `b::before` (Textkopie, `color: transparent`, `text-shadow`, z-index −1) statt `filter`. Glanz wandert per `animation-timeline: view()` (`background-position` 92 % → 8 %), sonst steht er bei 46 %. `.endo__marke` ohne z-index.

## Sammelauftrag Himmel + endo (26.09.2026, Claude Code)
`szene.js?v=30`, `pakete.css?v=4`, `endo-daten.js?v=5`, `pakete.js?v=4`, `agent.js?v=11`.
1. Himmel: `.himmel--tag/--gold/--blau/--nacht` neue Verläufe; `.himmel--korn` (SVG-feTurbulence, Alpha 0,03) gegen Banding; `.sonne .sonne__glut` skaliert mit `--tief`; `.mond__hof` leiser. `?nacht=x` → `festP = x · 0.46 · ZEIT`.
2. Wortmarke: `<p class="endo__marke endo-marke">` direkt in `.endo` (vor dem Canvas), absolut bei `top: 30svh + --faden-h · 0.46`, `left: 50%`, `b` rechtsbündig / `span` linksbündig mit `--marke-luft` (20/15 px). `--faden-h` jetzt auf `.endo` definiert.
3. Pakete: `ENDO.abrechnung {standard, rabattJahr}`, je Paket `jahr {monat, gesamt}`, `kaufenJahr`. `pakete.js`: gemeinsamer `modus`, `umschalter()` (auch im Vormerken-Formular), `beiWechsel`-Liste, Preiswechsel über `.sp--wechsel` (opacity/transform 150 ms, ohne rAF), `.sp--jahr` zeigt Badges. CSS: `.sp__schalter/.sp__schieber/.sp__wahl`, Karten `--karte-rand` (Pro/Premium eigene), subgrid (`grid-row: span 4`), unter 860 px ohne subgrid. Vormerk-Nachricht nennt Abrechnung.
4. Leistungen: CSS-Zähler `decimal-leading-zero` in `li::before` (Geist Mono), `b` in `--serif`, Liste `width: min(960px, 100vw − 2·pad)` mittig über `margin-left`.
- Prüfwerkzeug (Scratchpad): `cdp-shot.mjs` steuert Edge headless über DevTools (Viewport, echtes Scrollen, Screenshots) – das Browser-Pane liefert nach Scrollen verschobene Standbilder, wenn es versteckt ist.

## Titelbild live am Scrollen (26.09.2026, Claude Code) – ersetzt Punkt 3/4 unten
`szene.js?v=29`, Commit `91b1062`.
- **Gemeinsamer Takt** `takt(t)`: per rAF, liest `leseY()` (scrollY); läuft solange sich `rohY`/`weichY` ändern + 300 ms, dann schläft er (`anfordern()` bei `scroll` weckt ihn). `fortschritt(y) = (y - heldOben)/m.H` – `heldOben` einmal in `aufbauen()` gemessen (keine `getBoundingClientRect` pro Bild mehr).
- `zeichne(immer)`: Parallaxe + Winken am echten `rohY`; bei `immer` Licht/Faden sofort (+ `fadenMessen()`). Glättung nur noch `weichY += (rohY-weichY)*(1-exp(-dt/GLATT))`, `GLATT = 0.06` s → `licht(fortschritt(weichY))` + `faden(weichY)`. Alte `nachfuehren()` (0,9 s + 0,2 H/s-Grenze), `ziel/weich/geplant` entfernt.
- **Winken:** `winken()` (startet nur, wenn nichts läuft; wartet via `winkenWartet` auf die Bildfolgen, `folgenDa()`), Auslöser `!gewunken && p > vorherP` sobald `p > 0.003`; Freigabe bei `p <= 0.003`; erster Aufbau: `gewunken = p > 0.003`. Hund in `figurenZeichnen()` mit `min(1, sin(π·e)·1.25)` (hin und zurück), Emre unverändert `e`.
- **Faden:** CSS-`view()`-Animation entfernt, `.js .endo__faden { transform: scaleY(0) }`; `faden(y)`: `scaleY = clamp((y + 0.62·innerHeight - fadenOben)/fadenH)`.
- Bewegung reduziert: `fortschritt` liefert jetzt auch dort die Position (Licht/Faden folgen), Parallaxe `s = 0`, kein Winken.
- Test-Helfer: `window.__szene.zustand()` (Phase, gewunken, rohY/weichY, Licht, Faden).

## endo Studio: Datenpakete zur Kugel (26.09.2026, Claude Code)
`js/endo-zufluss.js?v=1` + `<canvas class="endo__daten">` vor `.endo__orb` (z-index −1), Commit `55a665e`. Canvas nur als Streifen ±1,5 Kugelbreiten um die Kugelmitte (Layoutposition `offsetTop/Left`, gemessen bei Start/Resize), dpr ≤ 1,5. Teilchen: Start 1,5–2,6 × Kugelradius (ungemaskiert) in zufälliger Richtung, Bogen `sin(πt)·biege`, Beschleunigung `v += dt(0.10+0.35t)`, Ausblenden+Schrumpfen ab 1,3 R (sichtbarer R = 0,62 · halbe Breite), Entfernen bei 1,04 R mit Rand-Aufglimmen (0,55 s). Max 8/Handy 5, alle 0,8–2 s. IntersectionObserver + `visibilitychange`; reduced-motion: kein Start, Canvas `display:none`.

## Titelbild – 4 Punkte einzeln (26.09.2026, Claude Code)
Vier nummerierte Änderungen, je ein Commit. Basis: freigegebener Stand (CSS-Sonne, gezeichnete Landschaft, eine Lichtlinie).
1. **Wolken weg** (`3c67fce`, `szene.js?v=26`): `wolken()`, `F.wolke`, `F.wolkeSaum` und der Aufruf in `landschaft()` entfernt.
2. **Sterne/Milchstraße/Schnuppe weg** (`c84330f`, `?v=27`): kompletter Sterne-Block (`STERNFARBEN`, `sterne()`, `schnuppePlanen()`, `schnuppeTimer`) raus; in `aufbauen` `sterne(); zeichne(true)` → `zeichne(true)`; `schnuppePlanen()` aus `start()`; `--sterne*`/`--milch`-Zuweisungen und `szene--sterne`-Toggle aus `licht()`; CSS `.sterne/.milchstrasse/.schnuppe*`, Keyframes `funkeln*`/`schnuppe`, Markup `<div class="sterne">` und `--sterne:0` entfernt.
3. **Winken früher, nur runter, einmal** (`ac4699d`, `?v=28`): neues Flag `var gewunken=false`. In `zeichne()` Richtungserkennung `var vorherP = letztesP;` (vor dem Early-Return). Trigger ersetzt: bei `p<=0.02` `gewunken=false` + Figur auf Ruhe (`fig.phase=0`); sonst `!gewunken && pz>0.22 && p>vorherP` → `gewunken=true; figStart(1)`. Kein `figStart(0)` mehr (kein Rückwärts). `else if (ruhig)` leer = Figur ruht. `figLauf` läuft nur vorwärts auf `ziel=1`.
4. **endo-Faden an Scroll gekoppelt** (`69eaede`, nur `index.html`): Timer-Punkt entfernt (`faden-punkt`-Animation, Pause-Regel, Keyframes). `.endo__faden::after` von `top:0; opacity:0` → `bottom:-5px; opacity:0.9`, sodass der Punkt am unteren Ende (= Spitze) sitzt. Die Spitze folgt über die vorhandene scaleY-Kopplung (`faden-waechst` + `animation-timeline: view()`, Range `entry 0% cover 40%`) der Scrollposition. Reduced-motion: kein scaleY → statischer Faden, Punkt an der Kugel.

## Teil 7 Schritt 1: Kopf ruhig/größer, Winken-Halt (26.09.2026, Claude Code)
- `figuren.py winken`: Kopf um KF=1,09 um die Kopfmitte vergrößert (echt/ea aus `setz` + Skf). Nachführung in 2 Durchgängen: alle Tracks sammeln, in (tx,ty,winkel,skala) zerlegt, Gauß-geglättet (sigma 4) und auf 35 % um den Mittelwert gedämpft → kein Wackeln. `emre.h` 600, 64 Bilder.
- `js/szene.js` (`?v=27`, Figuren `?v=7`): `winkKurve()` (heben→oben halten→senken), in `figurenZeichnen` nur für Emre; Hund weiter smoothstep. Sterne-Guard bei 0-Breite.

## Winken mit 64 Bildern, ohne Überblenden (26.09.2026, 06:20, Claude Code)
- `python figuren.py winken video/winken2-v1-4c32d096.mp4 0.4 4.9 64` (5. Argument = Bildanzahl): `emre-folge.webp` = 8 Spalten × 8 Zeilen à 248×600 (Qualität 80). Masken-Cache `video/winken-masken-winken2-v1-4-64.npz`.
- `js/szene.js` (`?v=25`, Figuren `?v=6`): `figurZeichnen` nimmt `Math.round(nr)` (kein additives Zwischenbild mehr), `FIG_DAUER` 4,4 s, `FIGLICHT.nacht.mul` 0,27/0,32/0,45.

## Figuren: Licht zur Laufzeit (26.09.2026, 05:30, Claude Code)
- `figuren.py` schreibt jetzt `bilder/hero/figuren/<name>.webp` (Bild 0, neutral) und `<name>-folge.webp` (Raster, neutral, `figuren_stil.neutral`: nur Glätten + Korn); die alten `-tag/-gold/-nacht` sind gelöscht. `mitte`/`breite` stehen direkt im json. Weiße Bewegungsränder (außerhalb 9-px-Innenrand, mn > 175, Sättigung < 0,12) und das 3-px-Kantenband werden per `cv2.inpaint` mit der Haut gefüllt statt aus der Maske entfernt. `szene.js?v=24`, Figuren `?v=5`.
- `js/szene.js` (`?v=23`, Figuren `?v=4`): `FIGLICHT` (tag/gold/blau/nacht: `mul` multiplikativ, `lift` additiv, `rim` + `ra`), `figurLicht()` mischt sequentiell mit `lichtGold`, `lichtBlau` (= sanft 0,18–0,3), `lichtNacht` aus `licht()`. `figurZeichnen()`: Hilfsleinwände `lwA/lwB/lwC` – Bild (Zwischenbilder additiv) → Umriss merken → multiply + lighter + destination-in → Saum = Umriss minus versetzter Umriss (source-in Saumfarbe) mit Alpha `ra`. Cache-Schlüssel enthält die drei Lichtwerte (2 Stellen). `stand` 0,148 H (hoch 0,124).

## Teil 6: echtes Gesicht, Winken 2, Himmel (26.09.2026, 04:40, Claude Code)
- Video-Startbild `bilder/hero/4k/szene2/video/start-emre-echt.png` (1080×1920, `emre-ausschnitt.png` auf Weiß, 86 % Höhe). `figuren.py winken video/winken2-v1-4c32d096.mp4 0.4 4.9`: Kopfausrichtung sucht den Maßstab jetzt um Personenhöhe ± 6 %; Video-Kopfumriss wird mit 7 % Kopfhöhe dilatiert ausgeschlossen (kein Haar-Bogen); Emre-Zellen 720 px (`emre-nacht.webp` 692 KB). `figuren_stil.py`: Nacht belicht 0,3/saett 0,45, Stufung 10 %, Saum nachts 0,62 und dünner.
- `js/szene.js` (`?v=21`, Figuren `?v=3`): `FIGUREN.emre` = 298×720, 30 Bilder. Sterne: Dichte 1/950 und 1/5200, Alpha 0,45–1, Hof ×5, bis 70 helle; Milchstraße heller (`.milchstrasse` opacity = `--milch`). Wolken: `sonnig` (4 Schleier bei u 0,36–0,64) auf eigener Leinwand `.szene__wolken--vorn` zwischen Sonne und Mond, Lichtsaum aus `F.wolkeSaum` (tag oben, gold unten, nacht oben links). `index.html`: `.mond__hof` 18 × r, neu `.mond__schein` 4,6 × r.

## Figuren: echter Kopf, Licht, Stand, Überblendung (26.09.2026, 03:30, Claude Code)
- `figuren.py winken`: Kopf aus `bilder/hero/4k/emre-ausschnitt.png` (Studiokopf), per Körperumriss auf Bild 0 gesetzt (Maßstab mit bester Deckung), dann Kopfbewegung des Videos Bild 0 → i per SIFT (Ähnlichkeit). In der Kopfzone gilt nur der echte Umriss; Hand = Videobild außerhalb des Video-Kopfumrisses links vom Kopf. Masken-Zwischenspeicher `video/winken-masken-*.npz`.
- `figuren_stil.py`: neue Lichtwerte (Tag 0,86 · Abend 0,5 Gegenlicht · Nacht 0,24). Bilder `?v=2`.
- `js/szene.js` (`?v=19`): gemeinsamer Boden = tiefster Kammpunkt unter beiden + 2,2 % Bildhöhe; Schlagschatten je Licht; `figurZeichnen()` blendet gebrochene Bildnummern additiv über (Zwischenleinwand), Phase mit smoothstep, `FIG_DAUER` 3,6 s, Start p/ZEIT > 0,35 (zurück < 0,28).

## Emre + Hund als echte Figuren, Winken (26.09.2026, 02:30, Claude Code)
- `bilder/hero/4k/szene2/figuren.py` (+ `figuren_stil.py`): erzeugt `bilder/hero/figuren/{hund,emre}-{tag,gold}.webp` (Bild 0) und `-nacht.webp` (Raster 6 Spalten: Hund 36 Bilder 318×360, Emre 30 Bilder 268×560) + `.json` (Zelle, Fußlinie `fuss`, Kopflinie `oben`, `mitte`, `breite`). Hund: Farbbilder aus `video/v1-9493b609.mp4` + Masken aus `hund-film/`. Emre: `python figuren.py winken video/winken-v2-ca4f3250.mp4 0.4 3.9` – isnet-Freistellung, echter Kopf aus b305a018 per SIFT (nur Ähnlichkeitstransformation), Hand bleibt davor, weiße Bewegungsränder raus.
- `js/szene.js` (`?v=18`): `FIGUREN` (Werte aus den json), `figurenStellen()` (nebeneinander auf `ky('wiese')`, Emre = 1,95 × Hundehöhe), `fussgras()` (Schatten + Halme je Licht), `figurZeichnen()` (Tag/Abend/Nacht überblenden, Nachtbild = Bildnummer), `figStart()/figLauf()` (Phase 0–1 in 3,2 s, Start bei p/ZEIT > 0,38, zurück < 0,3; mit `?p=` gescrubbt). Hülle `.szene__figuren` (z-index 1) über den Wiesen-Fassungen. Alte Silhouetten (`hund-steht/-silhouette.webp`, `emre-silhouette.webp`) nicht mehr benutzt.

## Emre + Hund, Tageswechsel, Details (26.09.2026, 01:20, Claude Code)
- `bilder/hero/emre-silhouette.webp` (226×640, nur Alpha aus `bilder/hero/4k/emre-cut.png`, 11 KB). `js/szene.js`: `emre`-Objekt + `emreZeichnen()` (wie `hundZeichnen`, Farbe/Saum aus `F.hund`), Leinwand `.szene__hund.szene__emre` in der Wiesen-Ebene vor dem Hund eingefügt (Hund liegt davor). Größe `hh × 1,8`, x = Hund + 0,88 × Hundebreite (sonst links, falls kein Platz), Füße auf `ky('wiese')`.
- `ZEIT = 0.75` (vorher 0.6); `nachfuehren()`: Zeitkonstante 0,9 s + Höchsttempo 0,2/s.
- Details: `berg()`-Parameter (weit rippen 0,9/baender 20; fern schichten 4, rippen 1,7, baender 75, geroell 1000; mitte schichten 7, rippen 1,9, baender 120, geroell 1500), Wiese 1,5 × W Halme / 0,2 × W Blüten, Gras 0,85/0,55 × W, mehr Ähren. `szene.js?v=17`.

## Wurzeln zurückgenommen → Lichtfaden (26.09.2026, 00:30, Claude Code)
- `js/szene.js` wieder auf dem Stand von 8912bd2 (ohne `wurzeln()`), `?v=16`. In `index.html`: `.szene__grund`/`.szene__wurzeln` entfernt, `erde-steigt` läuft wieder, `.szene__fade` wieder 36 %, `.endo` hat wieder seinen Verlauf.
- Neu `.endo__faden`: 1 px Linie in der Mitte ab 30svh, endet weich bei Kugelmitte − 0,42 × Kugelbreite, also über dem sichtbaren Rand (seit 00:45; `--faden-h`, gleiche Maße wie `.endo__orb`), wächst per `animation-timeline: view()` (scaleY), Lichtpunkt `::after` alle 7 s; im Chat/außerhalb still, „Bewegung reduzieren“ = statisch.
- Wurzel-Version zum Nachschlagen: Commit 0327880.

## Wurzeln aus dem Gras (26.09.2026, 00:10, Claude Code)
- `js/szene.js`: neue Funktion `wurzeln()` (nach den Sternen, per `spaeter`). `gras()` merkt sich die Halme (`grasFuesse`); aus deren Füßen wachsen ca. W/5,5 Wurzeln, davon W/60 (mind. 8) lange, die zur Mitte der `.endo__orb` steuern (Ziel zurückgerechnet durch die End-Stellung von `gras-nah`: 10svh hoch, ×1,6). Farbe: Erd-Blau oben → Silber → hell, tiefer mit leichtem Schein und Lichtpunkten.
- Wachsen: jedes Stück kommt in einen von 8 Streifen nach „gewachsenem Weg ÷ Tempo der Wurzel“ → unregelmäßige Wachstumsfront. Je Streifen eine Leinwand mit eigener `animation-range` (exit 6 %…100 %), Keyframes `wurzel-waechst` (opacity).
- `index.html`: `.szene__grund` (dunkler Verlauf unter der Bühne) + `.szene__wurzeln` im `.szene`-Block (dort gilt die Zeitleiste `--szene`); `.szene__wurzeln` hat Animation `gras-nah` mit `transform-origin: 50% var(--wurzel-fuss)` = Unterkante der Bühne → Wurzeln bleiben an den Halmen. `.szene__fade` nur noch 22 %. `erde-steigt` läuft nicht mehr. `.endo` hat keinen Hintergrund mehr (durchsichtig), `.endo__daten` und `ki/js/daten.js` sind von der Startseite entfernt (bleiben auf /ki/).

## Teil 5: Daten statt Nebel + endo-Schrift (25.09.2026, 23:30, Claude Code)
- Neu `ki/studio.css` (auf Startseite und /ki/ eingebunden): Schrift **Geist Light** (`schriften/Geist-Light.woff2`) und **Geist Mono** (`schriften/GeistMono-Regular.woff2`, beide OFL aus dem `geist`-Paket), Variablen `--endo-schrift`, `--endo-mono`, `--endo-chrom`; Wortmarke `.endo-marke` (`<b>endo</b> <span>Studio</span>`, `--klein` für die Navigation); Daten-Ebenen `.daten` / `.daten__ebene` (`--wurzeln`, `--strom` mit Lichtimpuls `::after`, `--welle`, `--netz`, Deckkraft über `--deck`).
- Neu `ki/js/daten.js` (ersetzt `ki/js/nebel.js`, das nicht mehr eingebunden ist): setzt `.ist-bereit` auf `[data-daten]` erst nach dem Laden (dann werden die Bilder geholt) und `.daten-pause`, solange die Ebene nicht im Bild ist.
- Bilder `bilder/studio/`: `wurzeln-daten.webp`, `datenstrom.webp`, `datenstrom-welle.webp`, `netz.webp` (Higgsfield auf Schwarz, Helligkeit = Deckkraft, zusammen ca. 720 KB).
- Startseite: `.endo__daten` statt `.endo__nebel`; Wurzeln ab 30svh wachsen per `animation-timeline: view()` nach unten, Strom sitzt rechnerisch auf der Kugelmitte (gleiche Maße wie `.endo__orb`). /ki/: `.daten-feld` (fest, Netz) + `.hero__daten` (Welle durch die Kugel). Im Chat (`.endo-chat`) und bei „Bewegung reduzieren“ still.
- Schrift: `.endo__titel.endo-display`, `.endo__bereiche b`, Chat-Name, /ki/ `h1`, `.kopf h2`, `.kopf__label`/`.hero__marke` (Mono), Credit-Fenster, `pakete.css` (`.sp__titel`, `.sp-karte__preis`, `.sp__vm-titel`) → Geist Light. /ki/ lädt Instrument Serif nicht mehr.

## Nebel über der Unterkante des Titelbilds (25.09.2026, 22:40, Claude Code)
- Emre (iPhone-Screenshot): flache dunkle Fläche mit Kante zwischen Titelbild und Nebel. Lösung: `.endo` liegt jetzt mit `z-index: 2` über dem Titelbild, oben durchsichtig (Hintergrund erst ab 34svh), `pointer-events: none` außer `.endo__innen`/`.endo__pakete`. Der Nebel beginnt 12svh unter der Oberkante der Sektion und zieht damit schon über die versinkende Wiese (Lagen 1–3 höher gesetzt).

## Abstieg zur Erde + Abstand zu endo Studio (25.09.2026, 22:20, Claude Code)
- Emre: sauberer Übergang, endo Studio nicht direkt am Titelbild, passende Animation „zur Erde runter“.
- Neu `.szene__erde` (Verlauf in #070B16, steigt per Scroll-Animation `erde-steigt` von unten auf, exit 30–92 %). Gras (`gras-nah`, bis scale 1.6), Wiese mit Hund (`wiese-nah`, 1.28) und Wald (`wald-nah`, 1.1) kommen näher, der Titel blendet aus (`titel-aus`, exit 32–62 %). Nur bei CSS-Scroll-Animationen und ohne „Bewegung reduzieren“.
- `.endo` Abstand oben: `34svh + clamp(240px, 44svh, 440px)` – nach dem Titelbild erst eine ruhige Nebelzone, dann Kugel und Überschrift.
- Titelzeile: nur noch „Digitalstudio für Design“ (Emre).

## Blauer Streifen oben hinter der Navigation (25.09.2026, 21:55, Claude Code)
- Emre (iPhone): „oben über dem Namen, wo ERGUN/Pakete steht, wird es blau“. Ursache: der Himmel reichte beim Scrollen in Safari nicht ganz bis oben, dahinter schien die hellblaue Grundfarbe von `.szene__buehne` (#BFD6EA).
- Lösung: `.himmel { inset: -60% 0 0 0 }` – alle vier Himmelsverläufe reichen 60 % über den Rand, oben jeweils in ihrer eigenen obersten Farbe (Farbstopps umgerechnet, sichtbarer Verlauf unverändert). Grundfarbe der Bühne jetzt `#070B16`.

## Chat ruhig und im Stil der Seite, mehr Nebel (25.09.2026, 21:40, Claude Code)
- Emre (iPhone-Video, iOS 26.6): im Chat soll sich der Hintergrund nicht bewegen; Chatfenster „mehr im Einklang, nicht so generiert“; mehr Nebel im Hintergrund der Studio-Sektion.
- `ki/js/agent.js`: kein Mitscrollen der Seite mehr (`mittig()`/`eingabeImBild()` entfernt); beim Start des Chats `orb:halt` an alle `[data-orb]` → Kugel steht (neuer Haken in `orb.js`/`orb.quelle.js`: `data-halt`, Ereignisse `orb:halt`/`orb:weiter`). Nebel pausiert per `.endo-chat .nebel`.
- Chat-Aussehen (Startseite + /ki/): kein Avatar, „endo“ in Instrument Serif, endo-Nachrichten ohne Blase mit feiner Linie links, eigene Nachrichten in Haarlinie, Vorschläge als feine Pillen (Hauptvorschlag Chrom). Feste Verlaufshöhe `min(46svh, 420px)` sobald der Chat läuft – nur der Verlauf scrollt.
- Startseite: `.endo__nebel` über die ganze Studio-Sektion, 5 Lagen (neu `nebel--4/5`), kräftiger.

## Parallaxe wieder im Browser (25.09.2026, 21:05, Claude Code)
- Emre: auf dem iPhone ruckelt es oben weiterhin. Wahrscheinliche Ursache: Safari scrollt auf eigenem Weg, die per JavaScript verschobenen Ebenen kamen ein Bild zu spät (Zittern).
- Neu: `.szene { view-timeline: --szene }`, jede `.szene__ebene` läuft per `animation: ebene-weg` mit `animation-range: exit 0% exit 100%` bis `--weg` (vom Skript je Ebene gesetzt = Bildhöhe × Tiefe). Das Skript verschiebt nur noch, wenn der Browser keine Scroll-Animationen kann (`cssParallaxe`). Licht-Variablen werden nur geschrieben, wenn sie sich ändern (`wert()`).
- Braucht Safari 26 (iOS 26) für die flüssige Variante; ältere iPhones nutzen weiter den Skript-Weg.

## Start ohne Ruckeln + Nebel auf der ganzen Studio-Seite (25.09.2026, 20:40, Claude Code)
- `js/szene.js` zeichnet in Stufen: `landschaft()` mit `AKTIV = ['tag']` sofort (Aufbau 18 ms statt ca. 108 ms), danach per `requestIdleCallback` Gold, Nacht und zuletzt die Sterne. Gras-Windhüllen werden wiederverwendet (gleicher Takt), der Hund nur im ersten Durchgang angelegt. Die Landschaft blendet beim Start einmal weich ein (500 ms), Himmel und Titel stehen sofort.
- Nebel liegt jetzt in `ki/js/nebel.js` (für alle `[data-nebel]`, gerechnet erst nach dem Laden). Startseite: `.endo__nebel[data-nebel]`. /ki/: `.nebel-feld` fest hinter der ganzen Seite (drei Lagen, 120/170/230 s).
- Kugel (three.js): Startseite beobachtet erst 0,8 s nach dem Laden (Vorlauf 240 px), /ki/ lädt sie erst nach dem Laden der Seite.

## Scrollen oben auf dem iPhone (25.09.2026, 20:05, Claude Code)
- Emre: „ganz oben buggt es beim Scrollen“. Behoben (auf dem echten iPhone noch zu bestätigen):
  1. Zoom-Sperre: `touchmove`- und `touchend`-Sperren (nicht-passiv) entfernt – sie bremsten jedes Scrollen und brachen schnelles Nachwischen ab (Doppeltipp-Sperre). Jetzt nur Safari-Gesten + CSS `touch-action: pan-x pan-y` auf html und body.
  2. Maske über `.szene__buehne` entfernt (Safari flackert bei Masken über bewegten Ebenen); `.szene__fade` ist jetzt ein 36 % hoher Verlauf in `#070B16`, der Farbe, mit der die Studio-Sektion beginnt.
  3. Nebel der Studio-Sektion beginnt erst unter dem Titelbild (Maske ab 34svh), damit keine Linie entsteht.
- **Regel:** keine nicht-passiven `touchmove`/`touchend`-Listener auf `document` und keine `mask-image` über den Szene-Ebenen.

## Teil 4: Tageswechsel kürzer, „endo Studio“, Kontakt ohne Schritte (25.09.2026, 19:45, Claude Code)
- `js/szene.js`: `ZEIT = 0.6` – `licht(p)` rechnet mit `p / ZEIT`, der ganze Ablauf (Gold, Untergang, Nacht, Mond, Sterne, Hund) passiert auf 60 % der Strecke; volle Nacht und jaulender Hund, solange das Titelbild noch gut zu sehen ist. Sonnenende/Mondstart berücksichtigen `ZEIT`.
- **Name: „endo Studio“** (vorher kurz „ERGUN. Studio“, davor „endo.ai“) – Startseite, /ki/, `pakete.js`, `agent.js`, `api/agent.js`, `endo-daten.js` (`marke`), Datenschutz. Wortmarke: „endo“ (Serif) + „Studio“ (Chrom).
- Kontakt: Stepper entfernt. Neu `.wege` (Neue Website · Bestehende Website · Selbst mitarbeiten mit endo Studio → `#endo`) und darunter **eine** Karte `.anfrage`: Worum geht es? · Name · E-Mail · Land · Telefon · Nachricht · Dateien · Antwort per WhatsApp/E-Mail · Senden. Versand/Upload unverändert, Pflicht: Name + E-Mail.

## Linie am Übergang + Pakete auf Knopfdruck (25.09.2026, 19:10, Claude Code)
- Emre (iPhone-Screenshot): sichtbare Linie zwischen Titelbild und Studio. Ursache: In der ausblendenden Zone des Titelbilds (Maske ab 70 %) lag über der Studio-Sektion noch Seiten-Schwarz, darunter schon deren Blau – plus Mondschein-Hof mit voller Helligkeit an der Oberkante. Lösung: `.endo` schiebt sich jetzt 34svh unter das Titelbild (deckt die ganze Ausblend-Zone), Nebel und Mondschein blenden oben weich ein (Maske ab 10svh).
- Pakete auf der Startseite sind zu (`#pakete[hidden]`), bis man „Pakete ansehen“ (Knopf unter den drei Bereichen) oder oben „Pakete“ antippt; dann klappen sie auf und die Seite springt hin. Zweiter Druck: „Pakete schließen“. Adresse `#pakete` öffnet sie direkt.

## Teil 3 · Schritte 3+4: Pakete übersichtlich, auf der Startseite (25.09.2026, 18:45, Claude Code)
- Gemeinsames Modul `ki/js/pakete.js` + `ki/pakete.css` (Startseite `#pakete` in der Studio-Sektion, /ki/ `#pakete`). Einbinden: `<div data-studio-pakete data-kontakt="#kontakt">` nach `endo-daten.js`.
- Karten: Name, Preis, Credits, „Damit bekommen Sie zum Beispiel“ (ausgerechnet: Credits ÷ Kosten für Produktfoto, Werbevideo 5 s, Website-Titelbild; Mehrzahl-Namen in `endo-daten.js` → `mehrzahl`), Start/Pro „Enthalten“ als eine Zeile, Premium mit Extras (Premium-Punkt). Ein Hauptknopf (Pro, bzw. das gewählte Paket).
- Kosten pro Ergebnis einmal aufklappbar („So viele Credits braucht ein Ergebnis“). Vormerken öffnet sich unter den Karten (Paketwahl, E-Mail, WhatsApp/E-Mail). Unten „Kostenloses Erstgespräch“ → Kontakt.
- Die Funktionswahl mit +/− auf /ki/ ist entfernt (Emre: nicht für jedes Foto Credits sehen). /ki/-Hero: „Pakete ansehen“ + „Kostenloses Erstgespräch“ (`../#kontakt`); Navigation ohne „Funktionen“. Startseite: Navigation „Studio · Pakete · Erstgespräch“.

## Teil 3 · Schritt 2: Nebel statt Sterne im Studio-Bereich (25.09.2026, 18:15, Claude Code)
- `.endo__sterne` + Skript entfernt (Sterne unten ergaben keinen Sinn). Neu `.endo__nebel` mit drei Lagen `.nebel--1/2/3`: Streifen werden einmal per Canvas gerechnet (`nebelBild()`, nahtlos wiederholbar, als `--nebel-1..3` gesetzt) und ziehen per CSS (`nebel-zieht`, 110/160/220 s, eine Lage gegenläufig). Mondschein-Hof links oben (`::before`). Pausiert außerhalb des Bildes (`.endo--sichtbar`), bei „Bewegung reduzieren" still.

## Teil 3 · Schritt 1: Sonne und Mond flüssig (25.09.2026, 18:00, Claude Code)
- `zeichne()` setzt nur noch die Parallaxe direkt; Licht, Sonne, Mond, Sterne und Hund laufen in `licht(p)` über einen weich nachgeführten Wert (`nachfuehren()`, eigene rAF-Schleife, Zeitkonstante 0,2 s) – keine Sprünge mehr bei Mausrad-Schritten.
- Sonne: `SONNE_BIS = 0.31` (vorher 0,28), gleichmäßige Bahn mit sanftem Anfang/Ende; Mond 0,27–0,62, gleichmäßig. Transforms mit 2 Nachkommastellen.

## Teil 2 · Schritte 3–6: ERGUN. Studio in Chrom-Silber, Funktionswahl, Pakete (25.09.2026, 17:15, Claude Code)
- **Umbenannt (Emre): endo.ai → „ERGUN. Studio“.** Der Chat-Assistent heißt weiter **endo**. Adresse bleibt `/ki/`, dazu Weiterleitung `/studio` → `/ki/` (`vercel.json`, `redirects`).
- `ki/index.html` neu (alte Fassung: `_code/archiv/ki-index-vor-chrom-2026-09-25.html`): dunkel, Chrom-Verläufe (`--chrom`, `--chrom-kante`), Serifen-Überschriften, Orange nur als Premium-Punkt. Aufbau: Hero mit Kugel, 1 Satz + Chat → Vorher/nachher → **Funktionen wählen** (`#auswahl`) → **Pakete** (`#pakete`) → Vormerken → Fragen → Fuß. Credit-Fenster bleibt.
- Funktionswahl: Kacheln aus `window.ENDO` (antippen = an/aus, − / + = Menge), Bilanzleiste (sticky) rechnet Credits und das kleinste passende Paket (Premium-Funktion → Premium), die Paketkarte wird markiert und die Auswahl geht in die Vormerk-Nachricht.
- `ki/js/endo-daten.js`: Shop-Bild ist jetzt eine eigene Funktion (`shop`, 5 Credits), Abstimmung mit Emre gehört zu Premium (`kann`), **neues Feld `kaufen` je Paket** = Lemon-Squeezy-Checkout-Link. Leer → Knopf „… vormerken“; gesetzt → „… kaufen“ und Hinweis „Sicherer Kauf über Lemon Squeezy“.
- Startseite: Navigation „Studio“, Titelzeile „Digitalstudio für Webdesign, Produktfotos & Videos“, Studio-Sektion mit Chrom-Schrift, Link „Funktionen und Pakete“ → `ki/#auswahl`. Chat-Texte (`ki/js/agent.js`), Wissen des Assistenten (`api/agent.js`) und Datenschutz Abschnitt 7 auf „ERGUN. Studio“ umgestellt.

## Teil 2 · Schritt 2: weicher Übergang Titelbild → endo (25.09.2026, 16:30, Claude Code)
- `.szene__buehne` hat eine Maske (ab 70 % Höhe weich auslaufend) – keine harte Unterkante mehr, egal wie weit gescrollt ist. `.szene` liegt über der endo-Sektion (z-index 1).
- `.endo` schiebt sich 22svh unter die Szene (`margin-top: -22svh`, Hintergrund `#070B16` → Schwarz), `scroll-margin-top: -16svh` für den Link „endo.ai“.
- `.endo__sterne`: einmal gezeichneter Sternenhimmel, der nach unten verblasst. Kugel steigt beim Hereinscrollen auf (`animation-timeline: view()`, Rückfall: Klasse `.endo--da`).

## Teil 2 · Schritt 1: Titelbild detailreicher (25.09.2026, 16:10, Claude Code)
- Neue Ebene `weit` (sehr ferne, blasse Kette, Tiefe 0,8), zeigt sich in den Lücken der fernen Kette.
- `berg()` hat neue Optionen: `rippen` (Felsrippen/Rinnen schräg vom Grat, Schatten- + Lichtlinie, teils Schnee), `baender` (Felsbänder), `geroell` (Punkte am Fuß); `nebel()` legt flache Nebelschwaden über den Talboden jeder Kette.
- Wald: Bäume mit Volumen (abgewandte Seite dunkler), 3 % kahle Bäume (`kahl`), Büsche am Waldrand (`busch`). Wiese: Steine mit Licht und Kontaktschatten, vereinzelt Blüten; Gras vorne mit einzelnen Samenständen.
- Wolkenschleier (`wolken()`, 3 Lichtstimmungen, halbe Auflösung), halten Abstand zu Sonnenbahn und Mond.
- Messung: Aufbau 65 ms, ca. 21 MB (1024 px).

## Feinschliff Handy + Performance (25.09.2026, 15:40, Claude Code) – Schritt 7 von 7
- Messung (Vorschau-Browser): Szene zeichnen 70 ms (1024 px), 35 ms (Handy 375 px); Grafikspeicher der Leinwände ca. 20 MB; keine Konsolenfehler, kein seitliches Überlaufen. `__szene.bauzeit()` zeigt den Wert.
- Hund: zuerst nur `bilder/hero/hund-steht.webp` (6 KB), die Bildfolge (190 KB) nach dem Laden der Seite; bei „Bewegung reduzieren" gar nicht.
- Alles, was beim Scrollen überblendet wird, hat `will-change: opacity` (eigene Grafikebene, kein Neumalen des Himmels). Wiese und Gras reichen 15 % unter den Rand; neu gezeichnet wird ab 60 px Höhenänderung.
- `bilder/og.jpg` = neue Szene (Goldene Stunde, 1200×630).

## endo-Chat übersichtlicher (25.09.2026, 15:20, Claude Code) – Schritt 6 von 7
- `ki/js/agent.js` (gilt für Startseite und /ki/): Antworten von endo werden formatiert – Absätze, Listen (`-`, `1.`), `Code`, Codeblöcke, **fett**, Links –, nur über DOM-Knoten (`formatiert()`/`zeile()`), nie innerHTML mit fremdem Text. Logik und `/api/agent` unverändert.
- Startseite: beim ersten Antippen rückt der Chat in die Bildschirmmitte (`mittig()`); wächst der Verlauf, scrollt die Seite so weit mit, dass die Eingabe sichtbar bleibt (`eingabeImBild()`); Handy: sichtbare Höhe über `visualViewport` → `--sicht` begrenzt den Verlauf, die Eingabe bleibt über der Tastatur.
- Blasen: endo links (hell auf dunkel), eigene rechts (dunkel auf hell), weiches Einblenden, Tipp-Punkte.

## Titel im Himmel (25.09.2026, 15:05, Claude Code) – Schritt 5 von 7
- `.titel` in der Titel-Ebene: Zeile „Digitalstudio für Webdesign & endo.ai“ (Einordnung, beide Bereiche) und groß „Webdesigner“ (h1, Instrument Serif, bis 10rem). **Kein Slogan** (Emre, 25.09. nachmittags – gilt, auch wenn der Auftrag „Slogan bleibt“ sagte).
- Lage aus dem Skript: `--titel-oben` = 20 % der Bildhöhe (Handy 24 %). Die Sonne startet jetzt darüber (10 %, Handy 13 %) und sinkt durch den Schriftzug; Mond links oben (x 24 %, y 11 %).

## Sterne (25.09.2026, 14:50, Claude Code) – Schritt 4 von 7
- `sterne()` in `js/szene.js`: schwache Sterne (`data-stufe="3"`) und mittlere mit Hof (`"2"`) je auf einer Leinwand, die hellsten 18–46 als `<i>` in `.sterne__hell` mit eigenem Takt (`funkeln`/`funkeln-b`, Dauer 2,4–7 s, zufällige Verzögerung). Farben weiß, warmweiß, bläulich.
- Einblenden: `--sterne` (hellste, p 0,26–0,36) → `--sterne2` (0,32–0,44) → `--sterne3` (0,38–0,52), Milchstraße `--milch` ab 0,42 (körnig, dunkle Staubbahnen, max. 70 % Deckkraft).
- Sternschnuppe alle 18–40 s, nur in voller Nacht und solange das Startbild sichtbar ist. Funkeln pausiert außerhalb des Bildes, bei „Bewegung reduzieren" kein Funkeln und keine Schnuppen.

## Gezeichnete Szene statt Foto-Ebenen (25.09.2026, 14:30, Claude Code) – Schritt 2 + 3 von 7
- `js/szene.js` zeichnet die Landschaft beim Laden auf Canvas: ferne Kette mit Schneeresten und Gesteinsschichten (`fern`), mittlere Kette (`mitte`), Hügel mit fernem Waldsaum (`huegel`), Waldkante mit Nadelbäumen (gestufte Äste, jeder anders) und wenigen Laubbäumen (`wald`), Wiese mit Halmen und dem Schäferhund (`wiese`), Gras vorne in zwei Wind-Gruppen (`gras`, CSS `skewX`).
- Jede Ebene in **3 Lichtstimmungen** (Tag, Gold, Nacht), beim Scrollen nur `opacity`-Überblendung über `--gold`/`--nacht`/`--tag` + `translate3d` (Parallaxe `TIEFE`). Hänge zur Lichtquelle heller (Sonne mittig, nachts Mond links), Lichtkanten auf Graten, Bäumen, Grasspitzen; ferne Ketten heller/blauer (Luftperspektive), Dunst in den Tälern. Kanten bleiben im Umriss (clip), damit die Nacht die Abendfassung ganz deckt.
- Himmel: 4 CSS-Verläufe (Tag, Gold, blaue Stunde, Nacht). Sonne = Kern + Hof + Glut (ohne harten Rand), startet **mittig oben** und sinkt **senkrecht** (Bahn wie 00637db) hinter den Sattel, fertig bei p ≈ 0,26. Mond steigt links auf (p 0,27–0,6).
- Hund: `bilder/hero/hund-silhouette.webp` (Sprite 6×6 aus den 36 Kling-Bildern, 315×360 je Bild), Farbe/Saum folgen dem Licht, Kopf hebt sich bei p 0,40–0,58.
- Prüfen: `?p=0.3` stellt die Tageszeit fest ein (ohne Parallaxe). GSAP wird nicht mehr geladen. Die alten Foto-Ebenen (`bilder/hero/szene-*`, `hund-film/`) sind unbenutzt, liegen aber noch im Projekt.

## Onepager: Hero → endo.ai → Erstgespräch (25.09.2026, 13:45, Claude Code) – Schritt 1 von 7
- Emres Auftrag (Teil 1): ERGUN. = Digitalstudio mit zwei Bereichen, alles untereinander. Pfeil „endo entdecken“, iframe-Ebene (`.endo-ebene`) und Wisch-Skript sind raus.
- Neu `<section class="endo" id="endo">` direkt unter dem Hero: Kugel (`ki/js/orb.js`, wird erst 600 px vor dem Bereich nachgeladen), „Zeigen Sie mir Ihr Produkt.“, derselbe Chat wie auf /ki/ (`ki/js/agent.js`, Markup identisch), drei Bereiche **ohne Preise**, Link „Mehr zu endo.ai“ → `ki/` (bleibt die ausführliche Seite mit Paketen).
- `window.ENDO` liegt jetzt in `ki/js/endo-daten.js` (von /ki/ und der Startseite geladen) – weiterhin die EINE Stelle für Preise und Werkzeuge.
- Kontakt = Fragebogen „Kostenloses Erstgespräch“ in 4 Schritten (`#anfrage.bogen`, `[data-schritt]`): Worum geht es? (geht allein weiter) · Vorhaben + „Was gibt es schon?“ + Dateien · Kontakt + Weg · Übersicht + Senden. Ohne JS stehen alle Schritte untereinander. Versand/Upload wie vorher.
- Datenschutz Abschnitt 7 (`#endo`) nennt jetzt auch die Startseite. `jetzt-veroeffentlichen.ps1` nimmt optional `-Nachricht "…"`.
- Nächste Schritte: Sonne/Mond-Bahn + Licht, Szene als SVG/Canvas-Illustration, Sterne, „Webdesigner“ + Slogan, Chat-Feinschliff, Handy/Performance.

## Hund-Bildfolge statt Bildwechsel (25.09.2026, 07:10, Claude Code)
- Dateien: `bilder/hero/hund-film/NN.webp` (36 Bilder, 676×768, Leinwand-Position in `info.json`: x 1831, y 1894 im 3840×3024-Raster). Neu bauen: `python bilder/hero/4k/szene2/hund_video.py video/v1-9493b609.mp4 0.9 3.4 36` (braucht ffmpeg + rembg, ca. 45 min auf der CPU).
- `<canvas data-hund-film>` in `.hund-film[data-parallax-layer="wiese"]`. `filmLaden()` nach dem Seitenaufbau, `filmLage()` in `messen()` (gleiche Umrechnung wie Sonne/Mond), `zeigeBild(i)` in `render()`: Bild = (p − 0,46) / 0,18. Klasse `.film-an` blendet Tages-, Nacht- und Jaul-Standbild aus (Selektor mit `.parallax__visuals`, sonst gewinnt `.jault`).
- Hund am Handy jetzt an derselben Stelle wie am Desktop (2150 im 3840er Raster), damit eine Bildfolge für beide reicht.
- Tag/Nacht: Nachtbilder `opacity = min(1, n·1,25)`, Tagbilder blenden bei n 0,8–1 aus (sonst Lichtlinie an den Kanten), Tagbilder erst ausblenden, wenn alle Nachtbilder geladen sind.

## Pfeil statt Umschalter, endo mit 3 Bereichen (25.09.2026, 04:40, Claude Code)
- Startseite: `a.seitenpfeil[data-endo-pille]` (fixed, rechts mittig, „endo entdecken“, Linie `.seitenpfeil__linie` mit `linie-ziehen`), Handy: Lasche am Rand ohne Text. Klick → `oeffnen({ klick: true })` (wartet auf das iframe). Umschalter-HTML entfernt (CSS/JS dafür ohne Wirkung).
- endo: `a.seitenpfeil--links` → `../` (im iframe schließt der Klick die Ebene). `.orb` nur noch obere 58 % (Handy 52 %), Kugel füllt bis 66 % davon (`orb.js?v=6`). Hero-Text darunter, `clamp(44px, 6vw, 80px)`. Chat-Feld = Pille (Rand, Glas, weißer Senden-Knopf). `.abo` (Handy-Paketwahl) ausgeblendet und aus dem HTML entfernt, `.preise` auf jeder Breite.
- `window.ENDO`: Pakete 5/40, 20/200, 100/1000; Bereiche foto 5 (extra: Shop-Bild 5), video 20, web 10; Premium video10 40, 3d 50, parallax 30, emre. `api/agent.js` kennt dieselben Zahlen.
- Titelbild-Vorschau: `_test-titel.html?v=v1-d39df812|v2-a6ef78e8|v3-9c9456ed&f=emre|hund` (Dateien in `bilder/hero/4k/titel3/`).

## endo.ai ruhig + Umschalter (25.09.2026, 04:00, Claude Code)
- `ki/index.html`: `window.ENDO` im Kopf = einzige Stelle für Pakete (`credits: null` bis Emre die Higgsfield-Kosten nennt), Werkzeuge, Premium-Liste. Skript vor dem Fuß rendert Funktionen (`[data-funktionen-wahl]`, `[data-funktionen-detail]`), Premium-Ordner, Pakete (`[data-preise]`), Verbrauch und Credit-Fenster (`dialog[data-credit-fenster]`, Knopf `[data-credits-auf]`, Anker `#credits`).
- CSS-Block „Ruhig: Orange nur für Premium“ ersetzt den Neon-Block: `--akzent` ist jetzt Weiß, `--premium` #FF6A1A.
- Chat (`ki/js/agent.js?v=3`): kein Panel mehr (`handyMq` immer aus), höchstens 3 Nachrichten (`SICHTBAR`), ältere `.blase--alt`; Start bei Fokus/Antippen, setzt `html.endo-chat`.
- Kugel `ki/js/orb.js?v=5`: silberweiß.
- Startseite: Umschalter `[data-umschalter]` statt Pille; Klick wartet auf das geladene iframe (höchstens 1,2 s), Übergang 440 ms ohne Schatten. Wisch-Hinweis ohne localStorage.

## Tag → Nacht im Startbild (25.09.2026, 03:10, Claude Code)
- `html.nacht-an` (setzt das Skript „Tag → Nacht“ vor dem Kontaktformular-Skript): `.parallax__header` 250svh (Handy 230svh), `.parallax__visuals` sticky. Ein Wert p (0–1, GSAP ScrollTrigger scrub 0,6 über die angeheftete Strecke) steuert: Sonne `[data-sonne]` Bogen 40° → −14° (p 0,02–0,5), `--abend` (roter Schein), Nachtbilder `.parallax__nacht` Deckkraft (p 0,2–0,55), Mond `[data-mond]` Bogen 196° → 138° (p 0,42–0,8), Sterne (p 0,42–0,7), Sternschnuppen ab p 0,55, `.jault` ab p 0,74.
- Bogen: Mitte = Bildmitte, unten = Horizont (Lage der alten Sonne auf der Leinwand, über `messen()` aus object-fit/object-position gerechnet), Radius 34 % (Handy 36 %) der Breite.
- Parallax beim Wegscrollen: CSS `view-timeline` jetzt auf `.parallax__header`, Bereich `exit 0% exit 100%`.
- Bilder: `szene-<ebene>-nacht-*`, `szene-hund-*`, `szene-hund-jault-nacht-*`. Neu bauen: `ebenen.py` und danach `sonne_weg.py` (Reihenfolge wichtig: `ebenen.py` schreibt den Himmel mit Sonne).
- Intro aus (Kopfskript kehrt sofort zurück, `.loader` entfernt). `h1` ist jetzt `.parallax__claim`.

## endo Studio: Chat ohne Kasten, Galerie, Flüge, lebendige Kugel (26.09.2026 spät, Claude Code)
- `ki/js/agent.js` v15: Klasse `agent--frei` (Chat ohne Rahmen), Galerie (`.endo-galerie`, ab 1180 px rechts, sonst Leiste über der Eingabe, Großansicht `<dialog class="endo-ansicht">`), Flüge `inKugel()` / `ausKugel()` / `funke()`, Kugel wecken `kugelWecken()` (Ereignisse `orb:weiter`/`orb:halt`, Klasse `orb--wach`).
- `js/endo-zufluss.js` v6: auch auf `/ki/` (Canvas wird angelegt, dort nur bei Bedarf), `endoZufluss.schicken(x, y, n)`, `erzeugen(an, karte)`.
- `ki/js/orb.js` v10 aus `orb.quelle.js`: neue `KUGEL`-Werte drehen/drehStoss/flieh/schluck/atmen/feinNoise/schimmer; neue Uniforms `achse`, `flieh`, `schluck`. Bauen: three 0.186.1 + esbuild in einem Ordner außerhalb des Vaults (Befehl oben in der Quelle).
- `ki/endo-elemente.css` v4. Prüfen: echter Chrome auf `http://localhost:8791` (der Vorschau-Browser zeichnet die Startseite/WebGL oft schwarz).

## endo Studio: Kundenkonten (26.09.2026 abends, Claude Code)
- `api/konto.js` (eine Funktion): `GET ?aktion=ich|dateien`, `POST ?aktion=registrieren|anmelden|erneuern|abmelden|passwort-vergessen|passwort-neu|datei-loeschen`. Auth über Supabase (`api/_lib/endo/anmeldung.js`), Konto über `kontoOderNull`/`kontoPflicht` in `api/_lib/endo/http.js` (Test-Codewort `x-endo-code` oder Sitzung `x-endo-sitzung`).
- Chat (`ki/js/agent.js` v14, `ki/endo-elemente.css` v3): Knopf „Anmelden“/„Mein Konto“, Passwort als ••••, Sitzung in `localStorage` „endo-sitzung“ nur nach Anmeldung, Link aus der Supabase-Mail (`#access_token…&type=signup|recovery`) wird gelesen und aus der Adresse entfernt.
- Dateien 90 Tage (`api/aufraeumen.js`), neue Konten 0 Credits. Tests: `_code/werkzeuge/endo-datenbank/konto.test.mjs`, live: `kontotest.mjs`.

## Hero-Szene 2: Bergwiese mit Schäferhund, randlos (25.09.2026, 02:30, Claude Code)
- **Ebenen** (von hinten): `szene-himmel` · `szene-fern` · `szene-mitte` · Name (`data-parallax-layer="titel"`) · `szene-wald` · `szene-wiese` (mit Hund) · `szene-gras`. Je `-1920`, `-2560`, `-hoch` (Hochformat: mittlere Hälfte, Hund dort mittig).
- **Leinwand** aller Ebenen: 3840 × 3024 (Szene 3840 × 2160 unten, darüber 864 px Himmel-Überstand). Unten bündig (`object-position: 50% var(--bild-y)`), Breite 104 % (links −2 %). Jede Ebene ist unter ihrer Kante komplett gefüllt (Inpainting der eigenen Farben).
- **Name vor der Sonne:** `--sonne-y` in `.parallax__visuals` rechnet aus, wo die Sonne im Fenster steht (Sonne bei 43,4 % der Leinwand). Breite Fenster (≥ 17:10, ≥ 2:1) schneiden unten mehr ab (`--bild-y` 73 % / 61 %).
- **Parallax** (CSS `animation-timeline`, GSAP-Rückfall): Himmel 78 %, fern 66 %, mitte 52 %, Name 58svh, Wald 34 %, Wiese 14 %, Gras 0 (Handy etwas weniger). Einstieg: `scale` von vorne 1,18 bis hinten 1,03 → 1 (Ursprung unten Mitte).
- **Neu bauen:** `python bilder/hero/4k/szene2/ebenen.py` (braucht `~/.depth/da2s.onnx`, Depth Anything V2 small, und `a-depth.npy`). Grundlage Higgsfield b9cde240 (Szene ohne Hund), Hund aus 7b1ea6d7 (`hund-frei-crop.png`, rembg birefnet). Grenzen: fern 0,02 · mitte 0,3 · wald 0,55 · wiese 1,45 · gras 4,9.
- CSS-Block „Szene 2: Bergwiese mit Schäferhund, randlos“ am Ende des `<style>`. Die alten Ebenen `layer-*` und `--verschub`/`--rahmen` sind ohne Wirkung (Dateien bleiben liegen).
- **Wischen** nur im Einstieg (`imHero()`: Unterkante des Heros unter 45 % Fensterhöhe). endo-Pille oben rechts `[data-endo-pille]` mit Hinweis-Animation `endo-zupfen` (aus bei `html.endo-bekannt`, gemerkt in `localStorage`, und bei `.nav--unten`).
- **endo.ai (`ki/`):** CSS-Block „Neon-Orange“ am Ende; Kugel in `ki/js/orb.js` (und `orb.quelle.js`): Farbe im Shader fest neon, Kameraabstand nach Fenstergröße (`abstand()`), Aufruf `js/orb.js?v=3`.

## Wischen, endo-Pakete, Schäferhund (25.09.2026, 01:37, Claude Code)
- **Wischen:** `.endo-ebene` (fixed, z-index 95) mit `<iframe data-src="ki/">`, dazu `.endo-schatten`. Skript am Ende von `index.html` („Wischen zwischen ERGUN. und endo.ai“): lädt das iframe 2,5 s nach `load` (oder beim Berühren der Pille), hängt nach dem Laden dieselben Wisch-/Pfeil-Handler ins iframe-Dokument, fängt Links `../` und `../#…` in endo ab (schließt die Ebene), `ki/`-Links auf der Startseite öffnen die Ebene. Adresse `#endo` per `pushState`, `popstate` synchronisiert. Ausgenommen vom Wischen: Regler, Textfelder, seitlich scrollende Leisten, `[data-kein-wischen]`.
- **endo (`ki/index.html`):** 3 Pakete (Start, Pro, Premium), Raster 3 Spalten (≤ 860 px eine), Handy-Paketwahl 3 Optionen; Nav + Menü mit Link `../` („ERGUN.“); direkt geöffnet: Wischen nach rechts / Pfeil links → `../`.
- **Ebene 5 = Schäferhund:** `layer-5-person*.webp` (Dateinamen und Maße unverändert) aus `4k/hund/hund_ebene.py` (Quelle `4k/hund/frei-013c9d1f.png`, Higgsfield 013c9d1f, rembg birefnet-general). Höhe 0,5 × Emre, Pfoten bei y 1905 / Mitte x 2090 (4096er Raster). Emres Ebene: `4k/emre-ebene/`.
- **`--verschub`** (Block „Schäferhund auf dem Fels“): Ebenen 2, 4, 5 bekommen `top: calc(-1 * var(--verschub))` (Desktop 25svh + Rand + Pillen-Zone, Handy 10svh + …), damit Fels und Hund in der Fläche stehen.

## Hero als Fläche im endo-Stil (25.09.2026, 01:20, Claude Code)
CSS-Block „Hero als ruhige Fläche im endo-Stil (25.09.)“ am Ende des `<style>`: `--bg: #000`, `--rahmen` (clamp 24–40 px, Handy 12 px), `--pille-zone` (Platz für die Pille im ersten Bildschirm).
`.parallax__header` hat den Rand als Innenabstand, `.parallax__visuals` ist `calc(100svh - Rand - Pillen-Zone)` hoch, `border-radius: 24px` (Handy 20 px), `isolation: isolate`.
`.parallax__layers` bleibt 125svh (Handy 110svh) hoch – die Fläche schneidet nur ab, die Abstimmung Sonne/Name/Emre bleibt gleich.
`.parallax__fade` und `.parallax__hint` ausgeblendet. Nav sitzt innerhalb der Fläche. `.nav__pille` ist aus dem HTML entfernt (CSS noch da, ohne Wirkung);
neu `a.hero-endo` „Mit endo.ai sprechen“ unter der Fläche, blendet im Einstieg mit der Nav ein. `_test-hero.html` = Testkopie ohne Intro (wird nicht veröffentlicht).

Eine HTML-Datei, kein Build, nichts von fremden Servern. Aufbau nach der Osmo-Parallax-Vorlage:
riesiger Name „ERGUN." oben, Sonne dahinter, Emre selbst auf dem Felsgrat davor, Berge schieben sich
beim Scrollen über den Namen. Danach direkt die Pakete, dann Kontakt mit Formular.
**Live: https://website-ergun.vercel.app** (Vercel, automatisch aus GitHub `logodropde-max/Website-Ergun.`). Doppelklick auf `index.html` zeigt den lokalen Stand.

## Sonnenuntergang → endo.ai (25.09.2026, Claude Code) – ZURÜCKGENOMMEN, Beschreibung der archivierten Fassung
Plan: `08 Projekte/Plan Sonnenuntergang endo.md`. Die Startseite ist jetzt **eine angeheftete Szene** (`.szene` → `.buehne`, `position: sticky`, 100svh),
in der beim Scrollen die Geschichte abläuft. Danach kommt nur noch der Footer. Der eigene Kontaktbereich unten ist weg.

**Ebenen in der Bühne (von hinten nach vorn):** Himmel ohne Sonne (`layer-1-sky-ohne-sonne`) · Himmel blaue Stunde (`layer-1-sky-blaue-stunde`, `[data-blaue-stunde]`, Deckkraft 0 → 1)
· **Sonne als eigene Ebene** (`sonne`, `[data-sonne]`, `mix-blend-mode: screen`, gleiche Geometrie wie der Himmel) · Bergkamm · Name · Vordergrund · Emre · `.parallax__fade`
· `.nacht` (blauer Abendton, Deckkraft 0 → 1) · **Karte** `.karte#kontakt` (Glas, enthält das bekannte Formular `form#anfrage`) · `.gluehen` (Restglühen) · **`.endo#endo`** (endo.ai-Hero, `clip-path: circle()`).

**Bilder:** `bilder/hero/4k/sonnenuntergang.py` erzeugt alle drei Ebenen in 4096 / 2560 / 1920 / 960 / -hoch.
- `layer-1-sky-ohne-sonne` = bisheriger 4K-Himmel, Sonne + Halo lokal entfernt; die Füllung kommt aus Higgsfield **e513859b** (Himmel ohne Sonne, 2K, je Zeile farblich an den alten Himmel angeglichen).
- `sonne` = so berechnet, dass **screen(ohne Sonne, Sonne) = alter Himmel** (Abweichung 0) → das Startbild ist pixelgleich wie vorher. Higgsfield **b885ddf3** (Sonne auf Schwarz) war deutlich orangener und härter als die bisherige Sonne und blieb deshalb Reserve.
- `layer-1-sky-blaue-stunde` = Higgsfield **513be3a4** (2K) auf 4096×2323 hochgerechnet (weicher Himmel, fällt nicht auf). Die fernen Berge fehlen darin, sind aber ohnehin komplett hinter dem Bergkamm.
- Die im Auftrag genannten „4K-Himmel d0fdbca7 + 84f2d88f“ gibt es weder im Vault noch in der Higgsfield-Historie – es gab nur die 2K-Fassungen.

**Ablauf (GSAP ScrollTrigger, `scrub: true`, Zeiten in Scroll-Pixeln, h = Bühnenhöhe):**
- Desktop (Karte rechts neben Emre, `right: var(--pad)`, unter 1400 px Rand 24 px; 901–1100 px unter dem Namen): passt die Karte nicht ganz auf den Bildschirm, kommt der Rest 1:1 mit dem Scrollen hoch (T px) · 0,3 h Ruhe · 1,2 h Sonne sinkt (`yPercent 27`), Name wandert 18 % nach unten, Kamm 4 % hoch, blaue Stunde ab 0,3 h, Nacht ab 0,5 h, Karte blendet bei 0,95 h aus · 0,35 h Sonne aus, Glühen sammelt sich (Skalierung 0,15 → 0,67) · 0,7 h Kreis wächst (`circle(0 → R)`, Glühen wächst mit = leuchtender Rand) · 0,25 h Nachlauf. Gesamt ≈ 2,8 h.
- Handy (≤ 900 px): **kein Kasten** – die Seite geht unter Emre weiter: der Kopf (`--karte-kopf` = 104 px: Etikett + „Projekt anfragen“) steht schon am Start auf einem dunklen Verlauf (`.karte` mit `top: calc(100% - 104px)`, Verlauf transparent → 0,95), der Rest kommt 1:1 mit dem Scrollen hoch, bis das ganze Formular unter der Leiste steht (T = Formularhöhe − 104 px; Ebenen rücken leicht hoch, Name blendet auf 12 %) · 0,6 h Ruhe zum Ausfüllen · 0,3 h Formular geht, Name wieder da · 1 h Sonne sinkt (20 %) + blaue Stunde · 0,3 h Glühen · 0,6 h Kreis · 0,2 h Nachlauf. Gesamt ≈ 3,8 h. Kompakt: Land + Telefon nebeneinander, Antworten 2×2, Intro/Hinweis ausgeblendet – auf 390×844 passt alles auf einen Bildschirm (758 px).
- Kreis-Mitte: Desktop 50 % / 52 %, Handy 50 % / 42 % (dort verschwindet die Sonne hinter dem Kamm).
- Nur `transform`, `opacity`, `clip-path`. Die frühere CSS-Parallax (`animation-timeline: view()`) ist raus – eine Bewegung, ein System.
- **Ein** ScrollTrigger (`trigger: .szene`, `start: top top`, `end: bottom bottom`), die Timeline `szeneTl` wird bei `refreshInit` nur geleert und neu befüllt (`baueSzene`). Nie killen und neu anlegen – dabei ging der Scroll-Listener verloren.
- Während die Karte unter der Leiste liegt: `.nav--karte` (Desktop: „Projekt anfragen“ blendet aus, Handy: Leiste bekommt einen dunklen Verlauf).
- `karte.inert` sobald sie weg ist, `endo.inert` bis der Kreis offen ist (Tastatur landet nicht in Unsichtbarem).

**endo.ai auf der Startseite:** `ki/js/orb.js` wird 2,5 s nach dem Laden (oder ab 50 % Szene) nachgeladen; die Kugel liegt bis 55 % außerhalb (`translateY(-300vh)`), damit sie nicht unsichtbar rechnet.
`ki/js/agent.js` läuft auf der Startseite mit `data-eigene-sichtbarkeit`: die Szene sagt ihm per Ereignis `endo:zeigen`, wann der Chat startet (Desktop) bzw. die Pille erscheint (Handy, Klasse `agent--weg`). `/ki/` bleibt unverändert erreichbar.
**Umschalter** `ERGUN · endo.ai` in der Leiste (`[data-wechsel]`, `aria-current`): springt sanft an den Anfang bzw. ans Ende der Szene. „Projekt anfragen“ springt zur Karte und setzt den Fokus ins Namensfeld.
**Bewegung reduziert / kein JS:** alles untereinander als Standbilder (Hero → Karte → endo), Umschalter springt per Anker; `html.hat-js` steuert den No-JS-Fall.
**Offen:** iPhone-Test (Tastatur im angehefteten Formular – Ruhe-Bereich ist 60 svh breit). `_test.html` = Testkopie ohne Intro (`?p=0…1` setzt die Szene), wird nicht veröffentlicht (`_*.html`).

**Prüfen (Headless-Edge, seit 25.09.):** Edge schreibt die Datei erst nach dem Rückkehren des Befehls (warten, bis sie da ist), Python braucht `C:/…`-Pfade, Handy 390 px funktioniert mit
`--window-size=390,844 --force-device-scale-factor=2`. Zum Scrollen NICHT `scrollTo` (Aufnahme geht schief), sondern die Testkopie mit `?p=` benutzen. WebGL-Kugel und Chat erscheinen headless nicht rechtzeitig – im echten Browser geprüft. In der Claude-Browser-Vorschau steht `requestAnimationFrame` oft still (Fenster verdeckt): dann bewegt sich beim Scrollen nichts, `ScrollTrigger.update()` zeigt trotzdem den richtigen Stand – kein Fehler der Seite.

## Dateien
| Datei | Wofür |
|---|---|
| `index.html` | die Startseite: Hero (Parallax) · Kontaktformular · Footer; endo.ai-Pille oben rechts (seit 25.09. 00:28) |
| `impressum.html` | vorausgefüllt mit ERGUN. – **prüfen** (Gewerbebezeichnung, E-Mail) |
| `datenschutz.html` | **Entwurf** ohne Cookies/Google Fonts, mit WhatsApp-Hinweis – rechtlich prüfen lassen |
| `js/gsap.min.js`, `ScrollTrigger.min.js` | Intro, Einblenden, Paket-Vorschauen, lokal. `ScrollSmoother.min.js` liegt noch im Ordner, wird aber **nicht mehr geladen** (natives Scrollen) |
| `schriften/*.woff2` + Lizenzen | Instrument Serif + Geist, lokal (OFL) |
| `bilder/hero/layer-1-sky.webp` | Himmel mit Sonne, 4K (Higgsfield 81ed3e59, Szene 24f533ae) – wieder Ebene 1 |
| `bilder/hero/layer-1-sky-ohne-sonne*.webp` | Himmel ohne Sonne (aus layer-1-sky + Higgsfield e513859b) – nur für die archivierte Szene |
| `bilder/hero/sonne*.webp` | Sonne + Halo auf Schwarz, `mix-blend-mode: screen`, sinkt beim Scrollen |
| `bilder/hero/layer-1-sky-blaue-stunde*.webp` | Himmel blaue Stunde (Higgsfield 513be3a4), blendet beim Scrollen ein |
| `bilder/hero/layer-2-ridge.webp` | Bergkamm, 4K freigestellt (Higgsfield d80d7fb2) |
| `bilder/hero/layer-4-foreground.webp` | Vordergrund-Felsen mit Tannen, 4K freigestellt (Higgsfield 158ed469) |
| `bilder/hero/layer-5-person.webp` | **Emre**, aus Higgsfield-Job b305a018 („Emre V4", 2688×1520) lokal freigestellt; eigene Leinwand **5459×3096**, damit seine 1455 Quellpixel Höhe 1:1 bleiben; 47 % Bildhöhe, Füße bei 80 % |
| `bilder/hero/*-1920.webp`, `*-2560.webp` | Querformat: `srcset` 1920/2560. Die 4K-Dateien ohne Endung werden **nicht mehr geladen** (zu viel Grafikspeicher, ruckelte) |
| `bilder/hero/*-960.webp` | kleine Ebenen für die Mini-Szene in der Paketkarte |
| `bilder/hero/*-hoch.webp` | **Hochkant-Variante** (mittlere 50 % Breite, volle 4K-Höhe, 2048×2323) – kommt per `<picture><source media="(orientation: portrait)">`, also ohne Doppel-Download; Person seit 23.09. ebenfalls 2048×2323 (Original `4k/layer-5-person-hoch-3096.webp`); ohne sie wäre das Bild am Handy bis 3-fach hochgerechnet |
| `bilder/hero/4k/` | Originale (PNG/WebP-Quellen), per .gitignore ausgeschlossen |
| `bilder/og.jpg` | Vorschaubild fürs Teilen (1200×630, aus dem Hero gerendert) |
| `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` | eigener Vierstern als Icon |

## Ebenen und Bewegung
| Ebene | Tempo beim Scrollen | Besonderheit |
|---|---|---|
| 1 Himmel + Sonne | 70 | am Desktop um 15 % nach oben versetzt (`.parallax__layer-img--sky`), damit die Sonne frei zwischen Name und Emre steht; am Handy −14 % |
| 2 Bergkamm | 55 | |
| 3 Name „ERGUN." | 52 | sitzt oben (`padding-bottom: 54svh`), wandert beim Scrollen hinter Person und Felsen |
| 4 Vordergrund | 12 | |
| 5 Emre | 12 | gleiches Tempo wie der Fels, damit die Füße stehen bleiben; Position steckt im Bild selbst (kein CSS-Versatz mehr) |

**Auftritt beim Laden (ruhig, ca. 2,5 s):** Vorhang mit nur „E." (Punkt orange, kein Leuchten), sobald die Hero-Bilder da sind (höchstens 2,5 s warten)
entfaltet es sich zu „ERGUN.", der dunkle Grund blendet aus und der Name gleitet exakt auf den Hero-Titel (FLIP). Ebenen setzen sich nur 16–24 px. Notbremse 5 s.
Keine Schein-Sonne im Intro mehr: Emre fand, dass die Sonne beim Öffnen rechts (am Punkt) und danach mittig stand.

**Parallax läuft im Browser selbst** (CSS `animation-timeline: view()`, Bereich `exit-crossing`, Eigenschaft `translate`): kein JavaScript pro Bild, kein Zittern.
Browser ohne diese Technik (z. B. Firefox) bekommen dieselbe Bewegung per GSAP ScrollTrigger. Kein ScrollSmoother mehr – Scrollen ist nativ (Emre: „laggt zu sehr").
**Emre (Ebene 5) seit 23.09.:** in die Szene gerechnet von Higgsfield (`4k/szene-94d2b705.png`, Körperbau nach Emres Fotos, auf 93 % verkleinert = 1,77 m), **Endstand:** `4k/hals_v1.py` = Ebene aus Commit 64c4e37 (`4k/ref-v1-layer.webp`: echter Kopf + echter Hals) + nur der Hals aus Higgsfield-Job 8c679bd9 (`4k/halsv1-8c679bd9.png`). `einsetzen.py` NICHT mehr ausführen (würde die Ebene überschreiben). Verworfen: `gesicht_nur.py`, `szene-hals.png`, `echtes_gesicht.py`, eingesetzt mit `bilder/hero/4k/einsetzen.py` (Freistellen, Boden unter den Schuhen, alle Größen). `licht.py` gilt nur noch für die alte Figur. Montagespuren an Kamm und Vordergrund: `4k/reparatur.py`.
Handy: Bewegung × 0,6. `prefers-reduced-motion`: Standbild.

## Was am 23.09. zuletzt gemacht wurde (Claude Code)
- Foto von Emre = Higgsfield-Job b305a018 (2688 px, nicht die 2000er-Kopie): Weiß per Flutfüllung von allen Rändern entfernt, reines Weiß zwischen den
  Beinen zusätzlich gekeyt, Haarkante nur 1 px erodiert, Schuhe mit weichem Felsstück darunter behalten
- Person auf natürliche Größe gebracht (Kopf bei 34 %, Füße bei 80 % der Bildhöhe); alte Person-Ebene ersetzt
- alle Hero-Ebenen 4K (4096×2323) + 1920er-Varianten, `srcset` und korrekte `width`/`height` in `index.html`
- Himmel-Versatz −26 % am Desktop eingestellt, OG-Bild neu gerendert
- Impressum und Datenschutz auf ERGUN. umgestellt
- `hole-bilder.ps1` gelaufen (29 PNGs in `05 Higgsfield-Assets/Bilder/`), WebP-Kopien der vier Ebenen dort

## Das musst du noch entscheiden / prüfen
| Was | Wo |
|---|---|
| Eigene Domain (aktuell https://website-ergun.vercel.app) | Vercel → Domains; danach `og:image`/Canonical in `index.html` anpassen |
| Datenschutz rechtlich prüfen lassen | `datenschutz.html` |
| Gewerbebezeichnung im Impressum | `impressum.html` |
| Preise (80 / 250 / 400 € + 10 / 20 / 35 € im Monat) endgültig? | `index.html`, Abschnitt Pakete · `02 Preise` |

## Prüfung
- Desktop 1440 und 1024: Hero gerendert (Name lesbar über dem Kopf, Sonne hinter dem Namen, Füße auf dem Fels)
- Handy 390 (Hochformat): lädt die `-hoch`-Ebenen, Skalierung 0,94× bei 2-fach-Display – kein Weichzeichnen mehr; Screenshot geprüft
- Anti-Slop-Scan: sauber (Textverlauf im Titel entfernt) · Motion-Audit: nur die wachsende Hover-Unterstreichung (Fehlalarm)
- Scroll-Ruhe am Handy: keine `mix-blend-mode`/`filter`-Effekte mehr auf bewegten Elementen, damals `normalizeScroll` in ScrollSmoother – seit 23.09. abends ersetzt durch natives Scrollen + CSS-Parallax
- Sonne: lokal nachbearbeitet (`bilder/hero/4k/sky-sonne-v2.png` ist die Quelle) – weicher Rand, heller Kern, dreistufige Glut
- Lighthouse: noch nicht gelaufen (braucht `npx lighthouse`, Download)

## Online stellen (GitHub + Vercel)
Nur dieser Ordner gehört ins öffentliche Repo – **nicht der ganze Vault** (Notizen, Preise, Impressum-Daten, Fotos).
Hochladen: `index.html`, `impressum.html`, `datenschutz.html`, `favicon*`, `apple-touch-icon.png`, `js/`, `schriften/`,
`bilder/hero/*.webp`, `bilder/og.jpg`. Ordner `bilder/hero/4k/` und alle PNG weglassen. Plan: `08 Projekte/Deployment.md`.

## Pakete & Kontakt (Stand 23.09., Claude Code)
- Paketvorschauen zeigen **erfundene Beispiel-Kunden** (Etikett „Beispiel · …"): Onepager = Produkt-Verkaufsseite „Ambra No. 7" (Handy scrollt, `bilder/demo/onepager.webp`), Business = Café „Morgenrot" mit 5 Unterseiten (`bilder/demo/cafe-*.webp`), Individuell = Sternwarte „Nachtblau": Milchstraße dreht und zieht langsam hinter der freigestellten Person mit Teleskop (`bilder/beispiele/kosmos-*.webp`, GSAP, nur wenn sichtbar). Neu bauen: `bilder/hero/4k/beispiele/bauen.py` (Server Port 8789). Fotos: Higgsfield GPT Image 2.5, siehe Galerie. `demos_rendern.py` ist veraltet. Dazu Scroll-Parallax pro Vorschau über `tiefe()` im Skript (Werte in px, hinten mehr als vorn).
- Hero-Zeile heißt nur **„Webdesigner"** und steht **über** dem Namen (`.parallax__rolle { order: -1 }`); auf der Sonne war sie unlesbar. „Elmshorn" steht nur noch in der Google-Beschreibung (Meta) und im Impressum.
- Kontakt: Porträt mit „Emre Ergun · ● online", Paket-Chips, Wünsche zum Ankreuzen, Prüfung beim Verlassen eines Feldes. Die WhatsApp-Live-Vorschau ist seit 23.09. entfernt (das Skript fragt `[data-vorschau]` noch ab, ist aber ohne sie sicher).
- Intro: Start mit „E.", der Punkt zieht nach rechts und jeder Buchstabe steigt auf, wenn der Punkt an ihm vorbei ist (`aufdecken()` im Intro-Skript), dann blendet die Szene auf.
- Pakete: jede Karte hat unten `.pkg__abo` (Monatspreis für Hosting, Domain & Pflege: 10/20/35 €). Pakete (24.09.): nichts mehr mit Google; Effekte als eine Zeile (Parallax-Tiefe, Scroll- & Einblend-Animationen); Pflege-Kästen gleich aufgebaut, jede Liste vollständig (kein „Alles aus …"); Karten per CSS-Subgrid auf gleiche Zeilenhöhen; Vertrauenszeile unter den Paketen entfernt. Person-Ebene: Loch am Hals (Kinnlinie links) in `layer-5-person-1920/-2560/-hoch.webp` gefüllt. Kein Startup-/Extras-Bereich mehr (Emre, 23.09.: nur Pakete und Kontaktformular). Das Formular ist ein Fragebogen mit 4 nummerierten Schritten (`.schritt`): 01 Paket · 02 Name/Firma/E-Mail · 03 Worum geht es? · 04 Dateien. Pakete: feste Inhalte, keine Fristen. Formular: Dateifeld `dateien` (Vorschau `[data-datei-liste]`); seit 24.09. Upload beim Auswählen, Links in der Nachricht (siehe „Datei-Upload"). Hero-Claim `.parallax__claim` über dem Namen. Formular: Checkboxen `extras` = „Wünsche". Keine eigenen Hosting-/Extras-Abschnitte (Emre wollte es in den bestehenden Sachen). Preise: `02 Preise/Pakete & Preise.md`.
- Porträt im Kontakt: `bilder/kontakt/emre-264.webp` / `-144.webp`, erzeugt mit `bilder/hero/4k/portrait.py` aus `03 Marke/emre-portrait-original.jpg`. Glut, Goldschein und Lichtkreis-Maske wurden am 23.09. entfernt (zu viele Effekte, ruckelte).
- Berge: `bilder/hero/4k/berge.py` füllt den Fuß des Kamms und gleicht Kamm und Vordergrund an. Originale liegen als `*-vor-angleich.webp` in `4k/`.
- Schritt 04 „Dateien": Hochladefläche `.upload` mit Symbol, echtes `input[type=file]` unsichtbar darüber, Drag-Hervorhebung `.ist-drueber`.

## Änderungen 24.09. (Chat, direkt auf GitHub `main`, jetzt auch hier im Vault)
- Hero-Claim nur noch „Faire Preise für gute Arbeit." (PR #1).
- Sonne hinter dem Namen: `.parallax__layer-img--sky { top: -27% }` (Handy −20 %). Gegenlicht per Filter: Ebene 2 `brightness(.8) saturate(.9) contrast(1.04)`, Ebene 4 `brightness(.85) saturate(.95)`, Ebene 5 (Emre) `brightness(.94) contrast(1.04) saturate(.94) sepia(.06)`. Block „Feinschliff Hero (24.09.)" am Ende des `<style>`.
- Pakete nach Oberthemen: `li.pkg__punkt` mit `span.pkg__kat` (Design · Bilder & Videos · Animation · Funktionen · Teilen · Service) + `span.pkg__text`. Hinweis über den Karten mit `.packages__immer` („In jedem Paket: für Handy, Tablet & PC · ohne Cookies · Impressum & Datenschutz-Vorlage"). Inhalte = `02 Preise/Pakete & Preise.md`, Abschnitt „Stand 24.09.".
- WhatsApp-Knopf: `window.open(waLink,'_blank')` **ohne** `'noopener'` (sonst immer `null` → falsche Fehlermeldung), danach `win.opener = null`; blockiert → `location.href = waLink`.
- PR #2 (Datei-Upload mit Vercel Blob): siehe „Datei-Upload im Formular".
- **Abends:** Kontakt = Stepper-Fragebogen (`.bogen`, `[data-schritt]`, `data-auto` = Einfachauswahl springt weiter, `[data-zeige-bei="bisher:Ja"]`, JS setzt `.ist-stepper`; ohne JS alles untereinander). 7 Schritte (keine Paket-Frage) inkl. „Erstgespräch – wie am liebsten?" und Telefon optional. Pflicht nur Name + E-Mail. CSS-Block „Fragebogen Schritt für Schritt (24.09.)".
- **24.09. 20:54 (Commit 4db4027): Fragebogen wie ein Beratungsgespräch.** Neue Namen: `ziel` (Radio), `kunde`, `wirkung` (Radio), `staerke` + Textfeld `besonders`, `vorhanden` (mit „Eine Website" → `[data-zeige-bei="vorhanden:Eine Website"]` Feld `alt`), `vorbild`, `dateien`, `gespraech`. Schritt 07: `.mitnahme` / `[data-mitnahme-liste]` (Zusammenfassung). Nach dem Senden: `.abschluss` (`[data-abschluss]`, Form bekommt `.ist-fertig`), `.ablauf` mit drei Schritten. Gestrichen: `wann`, `text`, `bisher`, `stil`. CSS-Block „Fragebogen wie ein Beratungsgespräch (24.09. abends)" am Ende des `<style>`. Alte Klassen `.bogen__antworten` ohne Wirkung.
- **24.09. 21:10: Fragebogen als Tabelle** – auf Emres Wunsch um 21:30 wieder zurückgenommen (Stand 4db4027 als Basis).
- **24.09. 21:30: Fragen verbessert, übersichtlicher.** Wieder Stepper, jetzt **8 Schritte**. Neue Namen: `anliegen` (Radio, „Meine jetzige Seite erneuern“ → `[data-zeige-bei="anliegen:Meine jetzige Seite"]` Feld `alt`), `ziel`, `kunde`, `wirkung` + `vorbild` (kein Auto-Weiter), `staerke` + `besonders`, `vorhanden` (ohne „Eine Website“) + `dateien`, `gespraech`, Kontakt. Auto-Weiter nur, wenn im Schritt kein Zusatzfeld sichtbar wird. CSS-Block „Fragebogen übersichtlicher (24.09. nachts)“: `.schritt .chips` als 2-Spalten-Raster, ≤ 520 px eine Spalte.

## Kontakt einfach (Stand 24.09. nachts, Claude Code)
Der Fragebogen mit Schritten ist ersetzt durch **ein übersichtliches Formular** in einer Karte (`form#anfrage.anfrage`):
1. Weg wählen: WhatsApp oder E-Mail (`input[name=weg]`, `.weg__option`). Der Senden-Knopf folgt der Wahl (Text, Symbol, Farbe).
2. Name + E-Mail-Adresse (Pflicht), Land (`select#f-land`, alle 27 EU-Länder + „Anderes Land", Standard Deutschland) + Telefon (optional, Platzhalter zeigt die Vorwahl des Landes).
3. „Wobei brauchen Sie Hilfe?": Neue Website · Website-Redesign · Onlineshop (E-Commerce) · Anderes (`input[name=hilfe]`).
4. „Ihre Anfrage" (Textfeld), Dateien (optional, Upload wie unten), Senden.
Darunter E-Mail/Telefon (`.contact__meta`) und der Agentur-Text (`.agentur`): „ERGUN. ist eine Premium-Digitalagentur für Websites auf Weltklasse-Niveau …".
CSS-Block „Kontakt einfach (24.09. nachts)" am Ende des `<style>`. Die alten Fragebogen-Styles (`.schritt`, `.bogen`, `.abschluss` …) stehen noch im CSS, werden aber nicht mehr benutzt.

## Datei-Upload im Formular (Stand 24.09., Claude Code)
WhatsApp-Links (`wa.me`) können nur Text tragen. Deshalb lädt das Kontaktformular (Dateifeld `dateien`) gewählte Dateien sofort hoch und schreibt die Links in die Nachricht.
- `api/upload.js`: Vercel-Funktion, nimmt eine Datei pro Aufruf an (höchstens 4 MB; Endungen jpg, png, webp, gif, heic, svg, pdf, doc, docx, ai, zip) und legt sie öffentlich unter `anfragen/` in Vercel Blob ab.
- Fotos über 3,5 MB verkleinert der Browser vorher auf höchstens 2560 px als JPEG.
- Scheitert ein Upload (z. B. lokal per Doppelklick ohne Server), steht die Datei als „bitte selbst anhängen" in der Liste und nur ihr Name in der Nachricht.
- `api/aufraeumen.js`: täglicher Vercel-Cron (`vercel.json`, 3 Uhr UTC) löscht Dateien, die älter als 30 Tage sind.
- **Einrichtung einmalig in Vercel:** Projekt → Storage → Create → Blob, Zugriff **Public**, mit dem Projekt verbinden. Dadurch entsteht `BLOB_READ_WRITE_TOKEN`. Danach einmal neu deployen. Optional `CRON_SECRET` als Umgebungsvariable setzen.
- Datenschutz: Abschnitt 6 in `datenschutz.html` beschreibt den Upload.

## Notizen für Obsidian (ab 24.09.)
- Übersicht mit allen Verbindungen für die Graph-Ansicht: [[ERGUN Website (Übersicht)]]
- Claude Code pflegt Projekt-Notizen im Ordner `notizen/` (z. B. „KI-Studio mit Higgsfield"). Per `git pull` landen sie im Vault.
- `.vercelignore` hält `notizen/` und diese LIESMICH von der Live-Website fern. Achtung: Das GitHub-Repo selbst ist öffentlich.
- Absprache: Änderungen von Claude gehen immer direkt auf `main`, Vercel veröffentlicht sie automatisch.

## Seit 27.09.2026: nur noch Webdesign
endo Studio hat eine eigene Seite (Vault: `_code/endo-studio/`, GitHub `logodropde-max/endo-studio`, https://endo-ergun.vercel.app). Hier bleiben: Titelbild (`js/szene.js`, ohne Funke/Lichtlinie), Kontakt (Formular im Kasten, `api/upload.js`), Impressum/Datenschutz, `404.html`. Der endo-Schriftzug im Titelbild (`.endo-marke`, Position A/B per `?endo=b`) führt mit Schwarz-Übergang zur endo-Seite. Weiterleitungen alter endo-Adressen in `vercel.json`. Rückweg: Git-Tag `vor-trennung`.
