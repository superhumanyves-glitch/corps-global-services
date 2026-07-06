# Corps Global Services — website

Statische, SEO-geoptimaliseerde website (Astro) voor een Nederlands
beveiligingsbedrijf met detachering. Lighthouse: 100/100/100/100
(mobiel én desktop).

## Commando's

| Commando          | Wat het doet                              |
| ----------------- | ----------------------------------------- |
| `npm install`     | Dependencies installeren (één keer)       |
| `npm run dev`     | Lokale ontwikkelserver op localhost:4321  |
| `npm run build`   | Productie-build naar `dist/`              |
| `npm run preview` | De productie-build lokaal bekijken        |

## Waar pas je wat aan?

| Wat                                            | Waar                          |
| ---------------------------------------------- | ----------------------------- |
| **Alle teksten, diensten, contactgegevens, ND/KvK, vacatures** | `src/content.ts` (met uitleg per blok) |
| **Kleuren, fonts, radii, spacing** (her-thema'en) | `src/theme.css`             |
| Domeinnaam (canonical/sitemap)                 | `astro.config.mjs` én `public/robots.txt` |
| Foto's                                         | Placeholder-blokken vervangen; het label op elk blok zegt welke foto er nodig is |
| Formulieren aan een backend hangen             | `formulierEndpoint` invullen in `src/content.ts` (bijv. Formspree-URL) |

## ✅ CHECKLIST A — placeholders die de klant moet invullen

Zoek in `src/content.ts` op `[` om ze allemaal te vinden:

- [x] **Bedrijfsnaam** — Corps Global Services ✓
- [ ] **Domeinnaam** — aanname: `www.corpsglobalservices.nl`; bevestigen (in `astro.config.mjs` + `public/robots.txt`)
- [ ] **Telefoonnummer** — nu 010 - 123 45 67 (`telefoon` + `telefoonLink`)
- [ ] **E-mailadres** — aanname: info@corpsglobalservices.nl; bevestigen
- [ ] **Adres** — `[STRAAT + HUISNUMMER]`, `[POSTCODE]`, `[PLAATS]`
- [ ] **ND-nummer** — `[ND-XXXXX]` (wettelijk verplicht, staat in footer + hero)
- [ ] **KvK-nummer** — `[KVK-NUMMER]`
- [ ] **Keurmerken/certificeringen** — `[VBe NL]`, `[Keurmerk Beveiliging]`, `[ISO 9001]`
- [ ] **Cijfers** — `[15+]` jaar ervaring, `[120+]` objecten, `[60+]` beveiligers
- [ ] **Regio/werkgebied** — nu "heel Zuid-Holland"; stedenlijst in `steden`
- [ ] **Diensten + volgorde** — lijst `diensten` herordenen naar belangrijkheid volgens klant
- [ ] **Verhaal oprichter/team** — `[VERHAAL OPRICHTER]`, `[NAAM OPRICHTER]` in `overOns`
- [ ] **Wel/geen werving?** — zo niet: "Werken bij" uit `navigatie` halen en `src/pages/werken-bij.astro` verwijderen
- [ ] **Doel bezoeker (bellen vs. offerte)** — evt. hero-CTA's omwisselen in `home.hero`
- [ ] **Uurtarief-indicaties in FAQ's** — nu € 28–€ 45/€ 30–€ 50; laten bevestigen door klant
- [ ] **Foto's** — elk grijs blok heeft een label ("FOTO: …") dat zegt welke foto nodig is:
  - beveiliger bij toegangscontrole (hero)
  - sluitronde bedrijfspand · eventbeveiliger bij entree · surveillancewagen ’s avonds
  - beveiliger bij bouwhek · winkelsurveillant · hospitality-balie
  - overleg met opdrachtgever (detachering) · teamfoto · kaart werkgebied
- [x] **Logo** — `public/images/logo.png`, in header + favicon + og:image ✓
- [ ] **Privacyverklaring** — placeholder-AVG-tekst laten controleren door jurist
- [ ] **Voorbeeldsites klant** — kleuren/fonts aanpassen in `src/theme.css` (alleen dat bestand)

## ✅ CHECKLIST B — SEO buiten de code

- [ ] Domein koppelen + hosting met HTTPS (bijv. Netlify/Vercel/Cloudflare Pages — `npm run build`, upload `dist/`)
- [ ] **Google Business Profile** aanmaken/claimen (belangrijkste lokale ranking-factor), categorie "Beveiligingsbedrijf", zelfde NAW-gegevens als op de site
- [ ] **Google Search Console**: domein verifiëren, `sitemap-index.xml` indienen
- [ ] Bing Webmaster Tools idem
- [ ] Reviews verzamelen van opdrachtgevers op Google (en tonen zodra er genoeg zijn)
- [ ] Vermeldingen met identieke NAW op branchesites (VBe NL-ledenlijst, KvK, gouden gids-achtigen)
- [ ] Social profielen (LinkedIn) aanmaken en naar de site linken
- [ ] Og-afbeelding (1200×630) toevoegen zodra logo/foto's er zijn (`og:image` in `Base.astro`)
- [ ] Formulier-backend kiezen (Formspree of eigen endpoint) → `formulierEndpoint` invullen
- [ ] Statistieken: liever Plausible/Fathom dan Google Analytics (geen cookiebanner nodig, geen performance-verlies)
- [ ] Na livegang: JobPosting testen met Google's Rich Results Test; vacature-datum af en toe verversen
- [ ] Fase 2: stad-specifieke landingspagina's ("Objectbeveiliging Rotterdam") genereren uit de `steden`-lijst in `content.ts`
