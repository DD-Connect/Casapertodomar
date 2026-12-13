# Casa Perto do Mar – website

Snelle, statische website (Astro) voor Casa Perto do Mar in Olhão, in het Nederlands (`/`), Engels (`/en/`) en Duits (`/de/`). De code staat in GitHub (DD-Connect/Casapertodomar); de site draait bij Vimexx in Nederland.

Zie ook [LIJSTEN.md](LIJSTEN.md): welke foto waar staat, wat nog ontbreekt en de punten om na te lopen.

## Pagina's

| Pagina | NL | EN | DE |
|---|---|---|---|
| Home (landingspagina) | `/` | `/en/` | `/de/` |
| Privacyverklaring | `/privacy/` | `/en/privacy/` | `/de/datenschutz/` |
| Algemene voorwaarden | `/voorwaarden/` | `/en/terms/` | `/de/agb/` |

Korte link voor Instagram en e-mail: `/reserveer` gaat naar het boekingsblok (`/#boeken`).

## Teksten aanpassen

Alle teksten staan in `src/content/`. Bovenaan elk bestand staat in één regel waar het voor is.

| Wat | Bestand |
|---|---|
| Alle teksten van de pagina (koppen, knoppen, cookiemelding, footer) | `src/content/nl/teksten.json` (en `en/`, `de/`) |
| Voorzieningen (kaartjes, uitklaplijst, "En verder…") | `src/content/nl/voorzieningen.json` |
| Huisregels, slapen, annuleren en betalen | `src/content/nl/goed-om-te-weten.json` |
| Veelgestelde vragen | `src/content/nl/faq.json` |
| Privacyverklaring en algemene voorwaarden | `src/content/nl/privacy.md`, `src/content/nl/voorwaarden.md` |
| **Prijzen** (voor alle talen tegelijk) | `src/content/prijzen.json` |
| Reviews | `src/content/reviews/reviews.json` |
| Volgorde van de foto's en de alt-teksten | `src/content/fotos.json` |

Tips:

- JSON-bestanden zijn streng: laat de aanhalingstekens, komma's en haakjes staan en pas alleen de tekst ertussen aan.
- Pas een tekst altijd in alle drie de talen aan.
- Adres, e-mail, telefoonnummer, Instagram en het AL-nummer staan op één plek: `src/i18n.ts`.

### Prijzen

In `src/content/prijzen.json` staat per periode de prijs en het label per taal. `vanaf` is de laagste prijs die bovenaan, in het boekblok en in de mobiele balk staat. Vergeet niet de prijzen in Smoobu ook aan te passen: de site rekent niets, Smoobu wel.

### Een FAQ toevoegen

Voeg in `src/content/nl/faq.json` (en `en`, `de`) een blokje toe:

```json
{ "vraag": "Je vraag?", "antwoord": "Je antwoord." }
```

De vraag komt automatisch als kop op de pagina en in de gestructureerde data voor Google (FAQPage).

### Een review toevoegen

Voeg in `src/content/reviews/reviews.json` een blokje toe met `naam`, `tekst`, `taal` (`nl`, `en` of `de`), `bron` (bijvoorbeeld "Google") en eventueel `link`. Reviews blijven in hun originele taal en staan op alle drie de pagina's.

## Foto's vervangen of toevoegen

1. Zet de foto als `.jpg` in `src/assets/fotos/` (liefst ongeveer 2400 pixels breed).
2. Gebruik een korte naam zonder spaties, bijvoorbeeld `zwembad.jpg`.
3. Zet de naam (zonder `.jpg`) in `src/content/fotos.json`: in `galerij` (de 5 foto's bovenaan, de eerste is de grote) en/of in `alle`.
4. Voeg in hetzelfde bestand bij `alt` een korte beschrijving per taal toe.

Astro maakt er bij het bouwen zelf AVIF- en WebP-versies in de juiste formaten van.

## Lokaal bekijken

Je hebt Node.js 20 of nieuwer nodig.

```bash
npm install
```

```bash
npm run dev
```

Open daarna http://localhost:4321. Met `npm run build` maak je de definitieve site in de map `dist/`.

## Online zetten bij Vimexx

De site is na het bouwen een map met gewone bestanden (HTML, foto's, film, lettertypes). Die map zet je in `public_html` bij Vimexx. Er is geen database of PHP nodig.

### Elke keer dat de site verandert

1. Sla de wijziging op in GitHub Desktop (**Commit** en **Push origin**), zodat GitHub de laatste versie heeft.
2. Bouw de site: `npm run build`. De complete site staat dan in de map `dist/`.
3. Upload de **inhoud** van `dist/` (dus niet de map `dist` zelf) naar `public_html` bij Vimexx:
   - **Via het Vimexx-paneel:** open je webhostingpakket → **Bestandsbeheer** → `public_html`. Upload de bestanden en mappen en kies "overschrijven" als daarom gevraagd wordt.
   - **Via FTP** (handiger bij veel bestanden), bijvoorbeeld met FileZilla of Cyberduck. De FTP-gegevens vind je in je Vimexx-pakket.
4. Zorg dat ook het verborgen bestand `.htaccess` meegaat. In de Finder zie je verborgen bestanden met **Cmd + Shift + .** (punt).
5. Oude bestanden in `public_html/_astro/` mag je laten staan; ze kunnen geen kwaad. Wil je opruimen, verwijder dan de map `_astro` vóór het uploaden en upload hem daarna opnieuw.

### Wat `.htaccess` doet

Het bestand staat in `public/.htaccess` en gaat bij het bouwen mee naar `dist/`.

- Stuurt alles door naar `https://www.casapertodomar.com` (met https en www).
- Korte link voor Instagram en e-mail: `/reserveer` gaat naar het boekingsblok (`/#boeken`).
- Een pagina die niet bestaat, toont de Nederlandse startpagina.
- Bewaart foto's, lettertypes en de film lang in de browser van bezoekers, zodat de site snel blijft. HTML-pagina's worden steeds opnieuw opgehaald, zodat wijzigingen direct zichtbaar zijn.
- Beveiligingsheaders (`nosniff`, `Referrer-Policy`).

### Domein en SSL bij Vimexx

1. Koppel `casapertodomar.com` aan je webhostingpakket (als het domein ook bij Vimexx staat, gebeurt dat meestal vanzelf).
2. Zet in het Vimexx-paneel het gratis **SSL-certificaat (Let's Encrypt)** aan voor `casapertodomar.com` én `www.casapertodomar.com`. Doe dit vóór je `.htaccess` uploadt, anders stuurt de site door naar een https-adres zonder certificaat.
3. Test daarna in een privévenster: `casapertodomar.com`, `http://casapertodomar.com` en `www.casapertodomar.com` moeten allemaal uitkomen op `https://www.casapertodomar.com/`.

### Oude WordPress-pagina doorsturen (301)

De oude pagina `ddconnectmarketing.nl/casapertodomar` moet permanent doorsturen naar de nieuwe site, zodat bezoekers en Google meeverhuizen.

**Met de plugin Redirection (aanrader):**

1. WordPress → **Plugins → Nieuwe plugin**, zoek "Redirection" (van John Godley), installeer en activeer.
2. Ga naar **Gereedschap → Redirection** en doorloop de korte installatie.
3. Klik **Nieuwe toevoegen**:
   - Bron-URL: `/casapertodomar`
   - Doel-URL: `https://www.casapertodomar.com/`
   - HTTP-code: **301 – Permanent verplaatst**
4. Voeg ook `/casapertodomar/` (met slash aan het eind) toe, of zet bij de eerste regel "Slash negeren" aan.
5. Test het in een privévenster: `ddconnectmarketing.nl/casapertodomar` moet direct op de nieuwe site uitkomen.

**Zonder plugin (via .htaccess, alleen als je daar ervaring mee hebt):** zet boven de WordPress-regels:

```
Redirect 301 /casapertodomar https://www.casapertodomar.com/
```

Zet de oude pagina daarna niet meer in menu's en laat de doorverwijzing minstens een jaar staan.

## Techniek in het kort

- **Boeken:** de beschikbaarheidskalender (Smoobu) staat direct zichtbaar. De boekingsmodule van Smoobu laadt pas als het blok in beeld komt of na een klik op een boekknop, zodat de pagina snel blijft.
- **Google Analytics 4** (`G-817L2YX18E`) laadt pas na "Accepteren" in de cookiemelding (Consent Mode v2). De keuze wordt in de browser onthouden; via "Cookie-instellingen" in de footer kun je hem wijzigen.
- **Conversies** die naar GA4 gaan (alleen na toestemming): `boek_klik`, `email_klik`, `telefoon_klik`, `instagram_klik`, `maps_klik`, `kaart_geladen`, `film_afgespeeld`, `nieuwsbrief_aanmelding`. Markeer in GA4 bij **Beheer → Gebeurtenissen** de belangrijkste als "Belangrijke gebeurtenis".
- **Google Maps** en de **film** laden pas na een klik.
- **Formulieren:** alleen de nieuwsbrief in de footer, via Mailchimp (eigen formulier, geen Mailchimp-scripts). Er is geen contactformulier; gasten mailen of bellen.
- **SEO:** per taal eigen titel en beschrijving, hreflang (met x-default naar NL), sitemap (`/sitemap-index.xml`), robots.txt, Open Graph-afbeelding en gestructureerde data (VacationRental, FAQPage, Organization).
- **Lettertypes** (Nunito, Caveat, Cormorant Garamond) staan op de eigen server, dus zonder verbinding met Google Fonts.
- **Geheimen:** er staan geen API-sleutels in de code. Als er ooit een koppeling met een sleutel nodig is, zet die dan nooit in de code of in GitHub; overleg dan eerst hoe dat veilig kan bij Vimexx.
