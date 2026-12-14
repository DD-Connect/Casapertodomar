# Lijsten: foto's, aan te vullen en na te lopen

## 1. Foto's per blok

Alle foto's staan in `src/assets/fotos/`. Tussen haakjes het originele bestand in de map *Foto's*.

| Blok | Foto |
|---|---|
| Galerij, grote foto | `dakterras-jacuzzi.jpg` (_RAW7426) |
| Galerij, klein | `terras-bbq.jpg` (_RAW7514), `woonkamer.jpg` (_RAW7543), `slaapkamer-1.jpg` (_RAW7215), `keuken.jpg` (_RAW7560) |
| "Bekijk alle foto's" (14) | dakterras-jacuzzi, `jacuzzi.jpg` (_RAW7476), `dakterras.jpg` (_RAW7479), `terras.jpg` (_RAW7507), terras-bbq, woonkamer, keuken, slaapkamer-1, `slaapkamer-2.jpg` (_RAW7233), `badkamer.jpg` (_RAW7246), `trap.jpg` (_RAW7288), `hal.jpg` (_RAW7230), `gang.jpg` (_RAW7228), `voordeur.jpg` (_RAW7639) |
| Het huis: "onze voordeur" | `voordeur.jpg` (_RAW7639) |
| Het huis: "de buurt" | `olhao-straatje.jpg` (olhao-straatje-zon.jpg, bovenkant bijgesneden zodat het makelaarsbord wegvalt) |
| Film: stilstaand beeld | `film-poster.jpg` (beeld uit de film op 15 seconden) |
| Delen op social media (Open Graph) | `dakterras-jacuzzi.jpg`, automatisch bijgesneden tot 1200 × 630 |
| Niet gebruikt | `azulejo.jpg` (01.jpg): staat klaar voor later |

De film staat in `public/video/casa-perto-do-mar.mp4` (31 MB, 1280 × 720, 2:23). Hij laadt pas na een klik.

## 2. Nog aan te vullen

Er staan geen `[NOG AANVULLEN]`-teksten meer zichtbaar op de site. Wel ontbreekt nog:

- **Link naar de reviews op Bijzonderplekje:** zet de URL bij `link` in `src/content/reviews/reviews.json`, dan wordt "Bijzonderplekje" klikbaar.
- **Links naar jullie pagina's op Bijzonder Plekje en Spots & Spaces:** Bijzonder Plekje linkt naar https://bijzonderplekje.nl/casa-perto-do-mar/ (14 december 2026). Spots & Spaces linkt naar https://www.spots-and-spaces.nl/accommodatie/casa-perto-do-mar.
- **Google-reviews:** kun je later met de hand toevoegen in `reviews.json`.
- **GA4-instellingen:** markeer in GA4 de belangrijkste gebeurtenissen als "Belangrijke gebeurtenis" (zie README).

## 3. Punten om na te lopen (niet zelf aangepast)

### Privacyverklaring

Herschreven voor Casa Perto do Mar (13 december 2026), op basis van de oude verklaring van DD connect marketing. Nu genoemd: Smoobu, Vimexx (hosting in Nederland), Mailchimp, Google Analytics 4 (na toestemming), Google Maps (na klik), Gmail, de eigen film en Instagram-links. EN en DE zijn vertalingen; de Nederlandse versie is leidend. Nog na te lopen:

- **Verantwoordelijke:** ingevuld (14 december 2026): Dorine Dijsselhof en Marcel Schepers, correspondentieadres Welsummerweg 31, 7722 RP Dalfsen. Geen KvK-nummer van toepassing.
- **Privilege Home:** op verzoek uit de privacyverklaring gehaald (14 december 2026). In de algemene voorwaarden staan ze nog bij de toeristenbelasting.
- **Geboortedatum en -plaats:** blijven staan (besloten 14 december 2026), in lijn met artikel 3 van de algemene voorwaarden.
- **Bewaartermijnen:** Google Analytics staat op 14 maanden (ingesteld in de eigen Casa-property G-VY8Q4W1R9P, 14 december 2026). Twee jaar voor berichten zonder boeking blijft het voorstel.
- **Juridische check:** ik ben geen jurist. Laat de tekst bij twijfel nalezen, zeker omdat het huis in Portugal staat.

### Algemene voorwaarden

Overgenomen zoals in de pdf. Wat niet aansluit op de site of de opdracht:

- **Toeristenbelasting:** de AV noemen "circa € 2,- p.p.p.n.", de site (uit je opdracht) "vanaf € 1,50".
- **Boeken:** de AV zeggen "via het contactformulier of via e-mail", de site laat boeken via de boekingsmodule van Smoobu.
- **Betalen:** de AV noemen alleen overschrijving, de site iDEAL, Bancontact, Apple Pay, creditcard of factuur.
- **Annuleren:** de AV rekenen 25% bij annuleren binnen 14 dagen, de site zegt "100% terugbetaling tot 14 dagen voor aankomst". Dat spreekt elkaar niet tegen, maar de 25% staat niet op de pagina zelf.
- **IBAN:** het rekeningnummer en de naam van de rekeninghouder staan nu openbaar op de site (`/voorwaarden/`). Overweeg of je dat wilt.
- **Typefout:** in artikel 10 staat "Pinge Doce" (moet zijn: Pingo Doce). In de vertalingen heb ik Pingo Doce geschreven; de Nederlandse tekst is ongewijzigd.

### Smoobu

- **Betaalmethoden:** Bancontact staat aan in Smoobu (bevestigd 14 december 2026). De site noemt iDEAL, Bancontact, Apple Pay, creditcard en factuur.
- **Boekingsmodule werkt in alle drie de talen** (getest in de browser op `/`, `/en/` en `/de/`). Maar Smoobu stuurt alle drie door naar hetzelfde adres (`booking.smoobu.com/9A1022388`) en toont de velden ("Aankomst", "zoek") steeds in het Nederlands. De taal van de module stel je in Smoobu in; de site kan dat niet overschrijven.
- **Doorsturen na een boeking / GA4:** of Smoobu na een geslaagde boeking naar een eigen bedankpagina kan sturen of een GA4-gebeurtenis kan afvuren, heb ik niet kunnen controleren (dat zit achter je Smoobu-login). Kijk in Smoobu bij de instellingen van de Booking Engine of er een "redirect-URL na boeking" of een veld voor Google Analytics is. Is dat er, dan maak ik een bedankpagina aan. Zo niet, dan meet de site alleen de klik op de boekknop (`boek_klik`), niet de afgeronde boeking.
- **Cookies van Smoobu:** de kalender en de module laden zonder toestemming, omdat ze nodig zijn om te boeken. De cookiemelding noemt Smoobu. Of Smoobu zelf cookies plaatst, heb ik niet kunnen vaststellen; zet het in elk geval in de privacyverklaring.

### Overig

- **Prijzen:** de bedragen komen uit je opdracht. Controleer of ze gelijk zijn aan die in Smoobu.
- **Domein:** de site gaat uit van `https://www.casapertodomar.com`. Wordt het een ander adres, pas dan `site` aan in `astro.config.mjs` en `SITE` in `src/i18n.ts`.
- **`/reserveer`:** de doorverwijzing staat in `public/.htaccess` en werkt pas bij Vimexx, niet lokaal.
- **Vimexx:** controleer in je pakket of verwerkersovereenkomst de officiële bedrijfsnaam en dat de servers in Nederland staan; zo staat het nu in de privacyverklaring ("Vimexx B.V., Nederland"). Sluit ook de verwerkersovereenkomst af als Vimexx die aanbiedt.
- **`.htaccess`:** getest en in gebruik bij Vimexx. Gebruik geen check op `%{HTTPS}`: achter de proxy van Vimexx geeft dat een eindeloze doorverwijzing. http naar https regelt **Force SSL** in DirectAdmin.
- **Film:** verkleind naar 960×540 (9 MB), zodat hij binnen de uploadlimiet van 10 MB in DirectAdmin past. Laadt pas na een klik.
- **Lettertype logo:** de naam staat in Cormorant Garamond (gratis, Open Font License). Season wordt niet meer gebruikt.

## 4. Planning

- [ ] **Oude WordPress-pagina offline halen.** Als je `https://www.ddconnectmarketing.nl/casapertodomar/` offline haalt, zet er dan een **301-doorverwijzing** naar `https://www.casapertodomar.com/` op. Dan gaan bezoekers en de Google-waardering mee naar de nieuwe site. Doe dit in WordPress op ddconnectmarketing.nl, bijvoorbeeld met de plugin Redirection of Yoast/Rank Math (Redirects), of met een regel in de `.htaccess` van ddconnectmarketing.nl:
  `Redirect 301 /casapertodomar https://www.casapertodomar.com/`
  Controleer daarna in Google Search Console dat de oude pagina als "doorgestuurd" wordt gezien.
