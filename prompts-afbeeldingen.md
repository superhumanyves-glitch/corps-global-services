# Afbeeldingen genereren voor Corps Global Services

Prompts voor AI-beeldgeneratie (Midjourney, DALL-E, Ideogram, Firefly…) om de
11 grijze placeholder-kaders op de site te vullen met illustraties in één
consistente merkstijl.

---

## De visuele taal: "Corps Blueprint"

Eén stijl voor alle beelden, afgeleid van het logo (schild, goudrand, CGS in
rood/wit/blauw) en de sitekleuren:

| Rol | Kleur | Hex |
| --- | --- | --- |
| Basis / achtergrond | Nachtblauw | `#13232F` |
| Diepte / schaduwvlakken | Diep nachtblauw | `#0C1820` |
| Accent / licht | Goud | `#E9A825` |
| Papier / lichte vlakken | Warm off-white | `#F7F5F0` |
| Spaarzaam accent 1 | Signaalrood (uit logo) | `#C8332B` |
| Spaarzaam accent 2 | Staalblauw (uit logo) | `#3A5FA8` |

Stijlkenmerken:
- **Flat/geometrische editorial-illustratie** — geen foto-realisme, geen 3D-render.
- Figuren gestileerd en **zonder gezichtskenmerken** (silhouet/vereenvoudigd):
  tijdloos, geen "AI-gezichten", en iedereen kan zich erin herkennen.
- De beveiliger herkenbaar aan **twee gouden strepen** op de borst of mouw —
  hetzelfde reflectiestreep-motief als op de site.
- Licht is altijd **goud** (lantaarns, schijnwerpers, zonsondergang) tegen
  nachtblauw — dat geeft de "kalm gezag"-sfeer.
- Subtiel **puntraster** (dot-grid) in de achtergrond mag terugkomen, als echo
  van de hero-achtergrond op de site.
- **Géén tekst of letters in de beelden** (AI-tekst wordt bijna altijd lelijk;
  koppen staan al op de site).
- Veel rust en negatieve ruimte; één duidelijke handeling per beeld.

---

## Zo gebruik je dit

1. Plak eerst het **STIJLBLOK** hieronder, direct gevolgd door de scène-prompt
   van het specifieke beeld.
2. Genereer alle beelden **in dezelfde sessie/met dezelfde seed** waar de tool
   dat ondersteunt (Midjourney: `--seed`, herbruik hem) voor maximale
   consistentie.
3. Midjourney: plak achter de prompt de aspect ratio die bij het beeld staat
   (`--ar 4:5` of `--ar 4:3`) en bijv. `--v 6 --style raw`.
4. Exporteer als **AVIF of WebP**, breedte ±1200px (hero ±1000px), en zet ze in
   `public/images/` met de aangegeven bestandsnaam. Daarna vervangen we de
   placeholders in de code (zie onderaan).

### STIJLBLOK (voor élke prompt plakken)

```text
Flat geometric editorial illustration, minimalist vector style, calm and
confident mood. Color palette strictly: dark navy #13232F background, deep
navy #0C1820 shadows, warm gold #E9A825 as the only light source and accent,
warm off-white #F7F5F0 highlights, tiny touches of signal red #C8332B and
steel blue #3A5FA8. Stylized human figures without facial features, security
guards recognizable by two horizontal gold reflective stripes on the chest.
Subtle dot-grid pattern in the dark background. Generous negative space,
clean composition, no text, no letters, no logos.
```

---

## De 11 beelden

### 1. Home — hero (4:5, `public/images/hero-toegangscontrole.webp`)

```text
A security guard standing calmly at a modern building entrance at dusk,
checking access with a soft gold light from the doorway, silhouetted city
skyline of Rotterdam in deep navy behind him, gold evening sky gradient.
Vertical composition, guard slightly off-center. --ar 4:5
```

### 2. Objectbeveiliging (4:3, `public/images/dienst-objectbeveiliging.webp`)

```text
A security guard with a flashlight making an evening round through a dark
office corridor, the gold flashlight beam sweeping across geometric doors
and windows, one window glowing gold, the rest deep navy. --ar 4:3
```

### 3. Evenementenbeveiliging (4:3, `public/images/dienst-evenementen.webp`)

```text
An event security guard at a festival entrance welcoming a stylized queue of
visitors, festive gold string lights overhead against a night sky, crowd
rendered as simple geometric silhouettes, warm and hospitable atmosphere,
guard gesturing invitingly. --ar 4:3
```

### 4. Mobiele surveillance (4:3, `public/images/dienst-surveillance.webp`)

```text
A patrol car driving slowly along a quiet business park at night, gold
headlight beams cutting across dark geometric warehouse buildings, a gold
moon, long calm shadows, sense of watchful quiet. --ar 4:3
```

### 5. Bouwplaatsbeveiliging (4:3, `public/images/dienst-bouwplaats.webp`)

```text
A security guard standing at a construction site fence at dusk, geometric
silhouette of a tower crane against a gold evening sky, stacked building
materials as simple dark shapes, guard holding a checklist tablet glowing
gold. --ar 4:3
```

### 6. Winkelsurveillance (4:3, `public/images/dienst-winkel.webp`)

```text
A retail security guard standing relaxed near a shop entrance, stylized
shelves and a doorway in deep navy, warm gold light spilling from the shop
interior, a shopper silhouette passing by, calm protective presence.
--ar 4:3
```

### 7. Receptie & hospitality (4:3, `public/images/dienst-receptie.webp`)

```text
A hospitality security officer behind a sleek reception desk warmly greeting
a visitor, gold pendant lights above the desk, geometric plants and a modern
lobby in deep navy tones, welcoming yet attentive posture. --ar 4:3
```

### 8. Beveiligers inhuren / detachering (4:3, `public/images/detachering-overleg.webp`)

```text
A security guard and a client in business attire shaking hands on a company
site, a subtle gold handshake glow, geometric office building behind them,
two gold stripes visible on the guard's chest, partnership and trust.
--ar 4:3
```

### 9. Werken bij — team (4:3, `public/images/werkenbij-team.webp`)

```text
A diverse team of five stylized security guards standing shoulder to
shoulder, relaxed and proud, each with two gold chest stripes, warm gold
rim light from the left, deep navy background with subtle dot grid, sense
of camaraderie. --ar 4:3
```

### 10. Over ons — team/oprichter (4:3, `public/images/overons-team.webp`)

```text
A confident stylized founder figure in the foreground with a small team of
security guards behind, standing in front of a geometric Dutch cityscape at
golden hour, gold sky gradient into deep navy, calm leadership. --ar 4:3
```

### 11. Over ons — kaart werkgebied (4:3, `public/images/overons-werkgebied.webp`)

```text
A stylized minimalist map of the province of Zuid-Holland in the
Netherlands, land in deep navy with a subtle dot grid, coastline in warm
off-white, seven gold location pins connected by thin gold lines, one
larger glowing gold pin as headquarters, flat cartographic illustration.
--ar 4:3
```

> Tip: prompt 11 (kaart) mislukt bij AI-tools het vaakst (geografie klopt
> zelden). Alternatief: maak deze zelf in Figma/Illustrator met een gratis
> Zuid-Holland-SVG, in dezelfde kleuren.

---

## Daarna: de beelden op de site zetten

1. Zet de bestanden in `public/images/` met de namen hierboven.
2. Vraag Claude Code: *"vervang de placeholders door de afbeeldingen in
   public/images"* — de `PlaceholderImage`-kaders worden dan `<img>`-tags met
   dezelfde vaste verhoudingen (geen layout-verschuiving), lazy loading en
   alt-teksten.
3. Controleer daarna of elke afbeelding ≤ ±150 kB is (WebP/AVIF); anders even
   comprimeren via bijv. squoosh.app.

## Consistentie-checklist na het genereren

- [ ] Zelfde stijl en lijndikte in alle 11 beelden?
- [ ] Goud is overal de énige lichtbron?
- [ ] Twee gouden borststrepen zichtbaar op elke beveiliger?
- [ ] Geen (half-leesbare) tekst of logo's in het beeld?
- [ ] Geen gezichtskenmerken op figuren?
- [ ] Rood/staalblauw alleen als klein accent (max ~5% van het beeld)?
