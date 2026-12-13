# Casa Perto do Mar – website

Snelle, statische website (Astro) voor Casa Perto do Mar in Olhão, in het Nederlands (`/`), Engels (`/en/`) en Duits (`/de/`). Hij is gemaakt om op Netlify te draaien, met de code in GitHub.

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

## Online zetten (GitHub + Netlify)

1. Maak een nieuwe (privé) repository op GitHub en zet deze map erin.
2. Ga in Netlify naar **Add new site → Import an existing project** en kies de repository.
3. De instellingen komen uit `netlify.toml`: build command `npm run build`, publish directory `dist`.
4. Elke wijziging die je in GitHub opslaat, zet Netlify automatisch online.

### Domein (DNS) naar Netlify

1. Netlify: **Domain management → Add a domain** → `casapertodomar.com`. Zet `www.casapertodomar.com` als primair domein.
2. Bij je domeinregistrar, kies één van twee:
   - **Makkelijkst:** zet de nameservers over naar de vier nameservers die Netlify je geeft.
   - **Of** houd je eigen DNS en maak:
     - een `A`-record voor `casapertodomar.com` naar `75.2.60.5`
     - een `CNAME`-record voor `www` naar `<jouw-site>.netlify.app`
3. Netlify regelt daarna zelf het SSL-certificaat (https). Dat kan tot een paar uur duren.

Let op: controleer het IP-adres in Netlify bij het toevoegen van het domein; Netlify toont daar het actuele adres.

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
- **Geheimen:** er staan geen API-sleutels in de code. Als er ooit een koppeling met een sleutel nodig is: alleen als omgevingsvariabele in Netlify en via een Netlify Function.
