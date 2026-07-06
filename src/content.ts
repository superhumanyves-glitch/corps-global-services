/* =============================================================================
   CONTENT.TS — ALLE TEKSTEN EN GEGEVENS VAN DE WEBSITE
   =============================================================================

   Dit is het ENIGE bestand dat je aanpast om teksten, contactgegevens,
   diensten, vacatures of keurmerken te wijzigen. De rest van de code
   (componenten, pagina's) leest alles uit dit bestand.

   HOE WERKT DIT BESTAND?
   - Alles tussen aanhalingstekens ('...') is tekst die op de site staat.
   - Regels die beginnen met // zijn uitleg en verschijnen NIET op de site.
   - Teksten tussen [BLOKHAKEN] zijn placeholders: vervang ze zodra de
     klant de echte informatie aanlevert.
   - Verander NIETS aan de woorden vóór de dubbele punt (bijv. "naam:") —
     dat zijn de "labels" waar de code naar zoekt.

   ========================================================================== */

/* -----------------------------------------------------------------------------
   1. BEDRIJFSGEGEVENS
   Naam, telefoonnummer, e-mail, adres, wettelijke nummers en openingstijden.
   Deze gegevens verschijnen in de header, footer, contactpagina en in de
   (onzichtbare) gestructureerde data voor Google.
----------------------------------------------------------------------------- */
export const bedrijf = {
  // [BEDRIJFSNAAM] — placeholder tot de echte naam bekend is
  naam: 'Corps Global Services',

  // Korte omschrijving, o.a. gebruikt voor Google (max ~1 zin)
  omschrijving:
    'Beveiligingsbedrijf voor objectbeveiliging, evenementenbeveiliging en detachering van gecertificeerde beveiligers in heel Zuid-Holland.',

  // [REGIO] — het werkgebied; verschijnt in teksten en zoekmachine-titels
  regio: 'Zuid-Holland',

  // Telefoonnummer zoals het op de site getoond wordt…
  telefoon: '010 - 123 45 67',
  // …en zoals de telefoon het belt als je erop tikt (internationale notatie)
  telefoonLink: '+31101234567',

  email: 'info@corpsglobalservices.nl',

  adres: {
    straat: '[STRAAT + HUISNUMMER]',
    postcode: '[POSTCODE]',
    plaats: '[PLAATS]',
  },

  // WETTELIJK VERPLICHT voor Nederlandse beveiligingsbedrijven:
  // het ND-nummer (vergunning Ministerie van Justitie en Veiligheid).
  // Staat op elke pagina in de footer.
  ndNummer: 'ND-nummer: [ND-XXXXX]',

  kvkNummer: 'KvK: [KVK-NUMMER]',

  // Openingstijden van kantoor (de dienstverlening zelf is 24/7)
  openingstijden: 'Kantoor: ma t/m vr 08:00 – 17:30 · Meldkamer & inzet: 24/7',

  // Belofte bij formulieren — verlaagt de drempel om te versturen
  reactieBelofte: 'Binnen 4 uur reactie op werkdagen',

  // FORMULIEREN: laat leeg ('') voor de tijdelijke mailto-oplossing.
  // Zodra er een formulier-dienst is (bijv. Formspree), plak hier de URL
  // (bijv. 'https://formspree.io/f/abcd1234') en de formulieren posten
  // er automatisch naartoe. Meer hoef je niet te doen.
  formulierEndpoint: '',
} as const;

/* -----------------------------------------------------------------------------
   2. CIJFERS / BEWIJS
   Korte, harde cijfers die vertrouwen wekken. Zichtbaar op de homepage
   (boven de vouw) en op "Over ons".
----------------------------------------------------------------------------- */
export const cijfers = [
  { getal: '[15+]', label: 'jaar ervaring' },
  { getal: '[120+]', label: 'objecten beveiligd' },
  { getal: '[60+]', label: 'beveiligers inzetbaar' },
  { getal: '24/7', label: 'bereikbaar en inzetbaar' },
] as const;

/* -----------------------------------------------------------------------------
   3. KEURMERKEN
   Verschijnen als strook op de homepage en in de footer.
   Vervang de labels zodra bekend is welke certificeringen het bedrijf heeft.
----------------------------------------------------------------------------- */
export const keurmerken = [
  { naam: '[VBe NL]', uitleg: 'Brancheorganisatie veiligheid' },
  { naam: '[Keurmerk Beveiliging]', uitleg: 'Kwaliteitskeurmerk particuliere beveiliging' },
  { naam: '[ISO 9001]', uitleg: 'Gecertificeerd kwaliteitsmanagement' },
  { naam: 'ND-vergunning', uitleg: 'Toegelaten door Justitie en Veiligheid' },
] as const;

/* -----------------------------------------------------------------------------
   4. NAVIGATIE (menu bovenaan)
   Volgorde = volgorde in het menu.
----------------------------------------------------------------------------- */
export const navigatie = [
  { label: 'Diensten', url: '/diensten' },
  { label: 'Beveiligers inhuren', url: '/beveiligers-inhuren' },
  { label: 'Werken bij', url: '/werken-bij' },
  { label: 'Over ons', url: '/over-ons' },
  { label: 'Contact', url: '/contact' },
] as const;

/* -----------------------------------------------------------------------------
   5. HOMEPAGE
----------------------------------------------------------------------------- */
export const home = {
  // Voor het tabblad in de browser en Google (max ~60 tekens, keyword vooraan)
  seoTitel: 'Beveiligingsbedrijf Zuid-Holland | Corps Global Services',
  seoOmschrijving:
    'Erkend beveiligingsbedrijf in Zuid-Holland. Objectbeveiliging, evenementen en beveiligers inhuren. Vraag vandaag nog een offerte aan of bel direct.',

  hero: {
    // Klein regeltje boven de grote kop
    eyebrow: 'Erkend beveiligingsbedrijf · heel Zuid-Holland',
    // De grote belofte — dit is het eerste wat een bezoeker leest
    kop: 'Uw pand, event of personeel. Beveiligd door mensen die opletten.',
    // De subregel: wat we doen, voor wie
    subregel:
      'Corps Global Services levert gecertificeerde beveiligers voor objecten, evenementen en surveillance — vast of flexibel via detachering. Vandaag aangevraagd, snel geregeld.',
    ctaPrimair: 'Vraag een offerte aan',
    ctaPrimairUrl: '/contact',
    ctaSecundair: 'Bel direct',
    // Foto rechts in de hero (placeholder tot de klant foto's levert)
    fotoLabel: 'FOTO: beveiliger bij toegangscontrole, avondlicht',
  },

  // Kop boven het dienstenoverzicht
  dienstenKop: 'Waarmee kunnen we u helpen?',
  dienstenIntro:
    'Van permanente objectbeveiliging tot een team voor één avond: u regelt het met één telefoontje.',

  // De twee-doelgroepen-splitsing: opdrachtgever vs. kandidaat
  splitsing: {
    kop: 'Beveiliging nodig — of wilt u als beveiliger aan de slag?',
    opdrachtgever: {
      kop: 'Ik zoek beveiliging',
      tekst:
        'Uitval, diefstal of een gat in uw rooster? Wij leveren gescreende beveiligers, vaak al binnen 48 uur.',
      cta: 'Vraag een offerte aan',
      url: '/contact',
    },
    kandidaat: {
      kop: 'Ik ben beveiliger',
      tekst:
        'Vast rooster of juist flexibel, goed salaris en een werkgever die je naam kent. Solliciteer in 2 minuten.',
      cta: 'Bekijk werken bij',
      url: '/werken-bij',
    },
  },

  uspsKop: 'Waarom opdrachtgevers voor Corps Global Services kiezen',
  usps: [
    {
      titel: 'Snel geschakeld',
      tekst: 'Spoedinzet vaak binnen 48 uur. Eén vast aanspreekpunt, ook buiten kantoortijden.',
    },
    {
      titel: 'Aantoonbaar gescreend',
      tekst: 'Elke beveiliger heeft een geldig beveiligingsdiploma, legitimatiebewijs en screening.',
    },
    {
      titel: 'Vast of flexibel',
      tekst: 'Structurele beveiliging of tijdelijke detachering — u betaalt alleen wat u nodig heeft.',
    },
    {
      titel: 'Lokaal en aanspreekbaar',
      tekst: 'Geworteld in Zuid-Holland. Korte lijnen, geen callcenter, wél iemand die uw locatie kent.',
    },
  ],

  // Formulier-sectie onderaan de homepage
  offerteKop: 'Vraag vandaag nog een offerte aan',
  offerteIntro:
    'Vertel kort wat u nodig heeft. U ontvangt een concreet voorstel — geen verplichtingen.',
} as const;

/* -----------------------------------------------------------------------------
   6. DIENSTEN
   Elke dienst hieronder krijgt automatisch een eigen pagina op
   /diensten/<slug>. De VOLGORDE in deze lijst = volgorde op de site
   (belangrijkste bovenaan). [PAS AAN op basis van antwoord klant.]

   Per dienst:
   - slug        → het stukje in de link (niet wijzigen zonder reden, geen spaties)
   - naam        → naam van de dienst
   - kaartTekst  → korte tekst op het overzichtskaartje (1-2 zinnen)
   - seoTitel / seoOmschrijving → voor Google
   - kop         → de grote kop (h1) op de dienstpagina
   - intro       → openingsalinea, geschreven vanuit het probleem van de klant
   - punten      → opsomming van wat de dienst concreet inhoudt
   - voorWie     → voor welke situaties/klanten dit bedoeld is
   - fotoLabel   → welke foto hier later moet komen
   - faq         → 3-4 echte zoekvragen + antwoorden (voedt ook Google FAQ)
   - gerelateerd → slugs van 2 verwante diensten (interne links, goed voor SEO)
----------------------------------------------------------------------------- */
export const diensten = [
  {
    slug: 'objectbeveiliging',
    naam: 'Objectbeveiliging',
    kaartTekst:
      'Permanent toezicht op uw pand of terrein: toegangscontrole, rondes en directe opvolging bij incidenten.',
    seoTitel: 'Objectbeveiliging Zuid-Holland | Corps Global Services',
    seoOmschrijving:
      'Objectbeveiliging voor bedrijfspanden en terreinen in Zuid-Holland. Gecertificeerde beveiligers, 24/7 inzetbaar. Vraag direct een offerte aan.',
    kop: 'Objectbeveiliging: uw pand permanent onder toezicht',
    intro:
      'Een leeg pand na sluitingstijd, een open terrein, waardevolle voorraad: zonder toezicht bent u kwetsbaar voor inbraak, vandalisme en ongewenst bezoek. Onze objectbeveiligers houden uw locatie fysiek in de gaten — zichtbaar aanwezig, dus preventief.',
    punten: [
      'Toegangscontrole van bezoekers, personeel en leveranciers',
      'Openings- en sluitrondes volgens vast protocol',
      'Brand- en sluitrondes, controle van risicopunten',
      'Directe opvolging en rapportage bij incidenten',
      'Aansluiting op uw eigen huisregels en BHV-organisatie',
    ],
    voorWie:
      'Voor kantoren, distributiecentra, industrieterreinen, datacenters en instellingen die permanente of periodieke fysieke beveiliging nodig hebben.',
    fotoLabel: 'FOTO: beveiliger doet sluitronde in bedrijfspand',
    faq: [
      {
        vraag: 'Wat kost een objectbeveiliger per uur?',
        antwoord:
          'Het uurtarief hangt af van tijdstip, duur en risicoprofiel van de locatie. Reken indicatief op € 28 tot € 45 per uur. U ontvangt binnen 4 uur (op werkdagen) een offerte op maat.',
      },
      {
        vraag: 'Kan objectbeveiliging ook alleen ’s nachts of in het weekend?',
        antwoord:
          'Ja. U bepaalt de uren: alleen nachten, weekenden, feestdagen of 24/7. We stellen het rooster samen op basis van uw risico en budget.',
      },
      {
        vraag: 'Zijn jullie beveiligers gediplomeerd?',
        antwoord:
          'Ja. Elke beveiliger beschikt over een geldig beveiligingsdiploma (MBO Beveiliger 2 of hoger), een legitimatiebewijs beveiliging en is gescreend. Corps Global Services werkt onder een ND-vergunning van het Ministerie van Justitie en Veiligheid.',
      },
      {
        vraag: 'Hoe snel kan een objectbeveiliger starten?',
        antwoord:
          'Bij spoed vaak binnen 48 uur. Voor structurele beveiliging plannen we eerst een korte locatie-inventarisatie, zodat de beveiliger vanaf dag één weet wat er speelt.',
      },
    ],
    gerelateerd: ['mobiele-surveillance', 'bouwplaatsbeveiliging'],
  },
  {
    slug: 'evenementenbeveiliging',
    naam: 'Evenementenbeveiliging',
    kaartTekst:
      'Gastvrije crowd control, toegangscontrole en calamiteitenbeheersing voor events van 50 tot 50.000 bezoekers.',
    seoTitel: 'Evenementenbeveiliging Zuid-Holland | Corps Global Services',
    seoOmschrijving:
      'Evenementenbeveiliging in Zuid-Holland: crowd control, toegangscontrole en V-teams. Van bedrijfsfeest tot festival. Vraag snel een offerte aan.',
    kop: 'Evenementenbeveiliging: gastvrij én in controle',
    intro:
      'Eén incident kan uw evenement en uw naam beschadigen. Onze evenementenbeveiligers combineren gastheerschap met daadkracht: bezoekers voelen zich welkom, terwijl toegang, crowd flow en calamiteiten strak geregeld zijn — inclusief afstemming met gemeente en hulpdiensten.',
    punten: [
      'Toegangscontrole, visitatie en gastenlijstbeheer',
      'Crowd management en publieksstromen',
      'Gecertificeerde event-beveiligers en teamleiders',
      'Afstemming met gemeente, vergunning en hulpdiensten',
      'Ondersteuning bij calamiteiten- en ontruimingsplannen',
    ],
    voorWie:
      'Voor festivals, bedrijfsfeesten, beurzen, sportevenementen en publieksdagen — van 50 tot tienduizenden bezoekers.',
    fotoLabel: 'FOTO: eventbeveiliger bij entree met bezoekersrij',
    faq: [
      {
        vraag: 'Hoeveel beveiligers heb ik nodig voor mijn evenement?',
        antwoord:
          'Gemeenten hanteren vaak een richtlijn van 1 beveiliger per 250 bezoekers, maar het echte aantal hangt af van risicoprofiel, locatie en programma. Wij adviseren gratis op basis van uw draaiboek.',
      },
      {
        vraag: 'Regelen jullie ook de afstemming met de gemeente?',
        antwoord:
          'Ja. We leveren de stukken die u voor de vergunning nodig heeft (inzetplan, certificaten) en schakelen waar nodig direct met gemeente en hulpdiensten.',
      },
      {
        vraag: 'Wat kost evenementenbeveiliging?',
        antwoord:
          'Reken indicatief op € 30 tot € 50 per beveiliger per uur, afhankelijk van tijdstip, teamgrootte en taken. Voor evenementen maken we altijd een vaste projectprijs vooraf.',
      },
      {
        vraag: 'Kunnen jullie op korte termijn een team leveren?',
        antwoord:
          'Vaak wel. Door onze eigen pool van event-beveiligers kunnen we ook bij last-minute uitval of extra drukte snel opschalen. Bel ons direct bij spoed.',
      },
    ],
    gerelateerd: ['objectbeveiliging', 'receptie-hospitality'],
  },
  {
    slug: 'mobiele-surveillance',
    naam: 'Mobiele surveillance',
    kaartTekst:
      'Onvoorspelbare controlerondes langs uw locatie en alarmopvolging — beveiliging zonder de kosten van een vaste post.',
    seoTitel: 'Mobiele surveillance Zuid-Holland | Corps Global Services',
    seoOmschrijving:
      'Mobiele surveillance en alarmopvolging in Zuid-Holland. Onvoorspelbare rondes, snelle respons, scherpe tarieven. Vraag vrijblijvend een offerte aan.',
    kop: 'Mobiele surveillance: toezicht zonder vaste post',
    intro:
      'Niet elke locatie rechtvaardigt een fulltime beveiliger — maar helemaal geen toezicht is uitnodigend voor inbrekers. Onze surveillanten rijden onvoorspelbare controlerondes langs uw pand of terrein en zijn de eerste ter plaatse bij een alarmmelding.',
    punten: [
      'Controlerondes op wisselende, onvoorspelbare tijden',
      'Alarmopvolging: snel ter plaatse, sleutelbeheer mogelijk',
      'Controle van deuren, ramen, hekwerk en verlichting',
      'Digitale rapportage met foto’s na elke ronde',
      'Combineerbaar met openings- en sluitrondes',
    ],
    voorWie:
      'Voor bedrijventerreinen, winkels, kantoren en VvE’s die betaalbaar structureel toezicht willen — ook als collectief met buurbedrijven.',
    fotoLabel: 'FOTO: surveillancewagen bij bedrijfsterrein in de avond',
    faq: [
      {
        vraag: 'Wat kost mobiele surveillance per maand?',
        antwoord:
          'Mobiele surveillance werkt met een prijs per ronde of een maandabonnement, meestal vanaf enkele honderden euro’s per maand. Delen met buurbedrijven drukt de kosten flink. Vraag een offerte aan voor uw situatie.',
      },
      {
        vraag: 'Hoe snel zijn jullie ter plaatse bij een alarm?',
        antwoord:
          'Binnen ons werkgebied streven we naar een aanrijtijd van 15 tot 30 minuten, afhankelijk van locatie en tijdstip. In de offerte leggen we de afgesproken responstijd vast.',
      },
      {
        vraag: 'Krijg ik een verslag van elke ronde?',
        antwoord:
          'Ja. Na elke ronde ontvangt u een digitale rapportage, inclusief foto’s van bijzonderheden zoals openstaande deuren of schade.',
      },
    ],
    gerelateerd: ['objectbeveiliging', 'bouwplaatsbeveiliging'],
  },
  {
    slug: 'bouwplaatsbeveiliging',
    naam: 'Bouwplaatsbeveiliging',
    kaartTekst:
      'Bescherm materieel, materiaal en voortgang tegen diefstal en vandalisme — juist buiten werktijden.',
    seoTitel: 'Bouwplaatsbeveiliging Zuid-Holland | Corps Global Services',
    seoOmschrijving:
      'Bouwplaatsbeveiliging in Zuid-Holland: bewaking van materieel en terrein, toegangsregistratie en camera-toezicht. Vraag vandaag een offerte aan.',
    kop: 'Bouwplaatsbeveiliging: geen stilstand door diefstal',
    intro:
      'Diefstal van machines, koper of gereedschap legt een bouwproject dagen stil — en de schade is vaak vele malen groter dan de gestolen waarde. Wij bewaken uw bouwplaats in de uren dat er niemand is, en regelen overdag de toegang van personeel en leveranciers.',
    punten: [
      'Avond-, nacht- en weekendbewaking van het bouwterrein',
      'Toegangsregistratie van personeel, onderaannemers en transport',
      'Controle op verlichting, hekwerk en opslag van materieel',
      'Combinatie met mobiele surveillance voor kleinere projecten',
      'Optioneel: tijdelijk camera-toezicht [indien beschikbaar]',
    ],
    voorWie:
      'Voor aannemers, projectontwikkelaars en installateurs met bouw- of renovatieprojecten waar materieel en materiaal achterblijft.',
    fotoLabel: 'FOTO: beveiliger bij bouwhek met bouwkraan op achtergrond',
    faq: [
      {
        vraag: 'Wat kost bouwplaatsbeveiliging?',
        antwoord:
          'Permanente bewaking rekent per uur (indicatief € 28 – € 40); voor kleinere projecten is mobiele surveillance per ronde vaak voordeliger. We adviseren de mix die bij uw project en looptijd past.',
      },
      {
        vraag: 'Kan de beveiliging meegroeien met de bouwfase?',
        antwoord:
          'Ja. In de ruwbouwfase is het risico anders dan tijdens de afbouw met installaties en keukens. We schalen de inzet per fase op of af — u betaalt nooit voor meer dan nodig.',
      },
      {
        vraag: 'Hoe snel kan de bewaking starten?',
        antwoord:
          'Na akkoord meestal binnen enkele dagen, bij spoed (bijvoorbeeld na een inbraak) vaak binnen 24 tot 48 uur.',
      },
    ],
    gerelateerd: ['mobiele-surveillance', 'objectbeveiliging'],
  },
  {
    slug: 'winkelsurveillance',
    naam: 'Winkelsurveillance',
    kaartTekst:
      'Zichtbare of onopvallende surveillance die winkeldiefstal voorkomt en uw personeel ontlast.',
    seoTitel: 'Winkelsurveillance & winkelbeveiliging | Corps Global Services',
    seoOmschrijving:
      'Winkelsurveillance in Zuid-Holland: minder derving, veilig personeel en correcte aanhoudingen. Zichtbaar of in burger. Vraag een offerte aan.',
    kop: 'Winkelsurveillance: minder derving, veiliger personeel',
    intro:
      'Winkeldiefstal kost Nederlandse retailers jaarlijks honderden miljoenen — en agressie aan de kassa maakt personeel onzeker. Onze winkelsurveillanten voorkomen diefstal zichtbaar bij de ingang of onopvallend tussen het publiek, en houden aan volgens de regels.',
    punten: [
      'Zichtbare surveillance of observatie in burgerkleding',
      'Correcte aanhouding en overdracht aan de politie',
      'De-escalatie bij agressie en overlast',
      'Advies over indeling, spiegels en artikelbeveiliging',
      'Piekinzet tijdens feestdagen, sale en koopavonden',
    ],
    voorWie:
      'Voor supermarkten, bouwmarkten, mode- en drogisterijketens en winkelcentra — structureel of alleen tijdens piekmomenten.',
    fotoLabel: 'FOTO: winkelsurveillant bij ingang van winkel',
    faq: [
      {
        vraag: 'Mag een winkelsurveillant iemand aanhouden?',
        antwoord:
          'Ja, bij ontdekking op heterdaad mag iedereen — dus ook een beveiliger — de verdachte aanhouden en direct overdragen aan de politie. Onze surveillanten zijn getraind om dit correct en de-escalerend te doen.',
      },
      {
        vraag: 'Wat levert winkelsurveillance op?',
        antwoord:
          'Alleen al zichtbare aanwezigheid verlaagt derving aantoonbaar; daarnaast voelt uw personeel zich veiliger en durft het eerder aan te spreken. De inzet verdient zich bij veel retailers terug in de dervingcijfers.',
      },
      {
        vraag: 'Kan ik ook alleen voor piekdagen boeken?',
        antwoord:
          'Ja. Veel opdrachtgevers zetten surveillance in tijdens feestdagen, sale-periodes en koopavonden. Ook losse dagen zijn mogelijk.',
      },
    ],
    gerelateerd: ['objectbeveiliging', 'receptie-hospitality'],
  },
  {
    slug: 'receptie-hospitality',
    naam: 'Receptie- & hospitalitydiensten',
    kaartTekst:
      'Een professionele ontvangst die tegelijk uw eerste beveiligingsschil is: gastvrij, alert en representatief.',
    seoTitel: 'Receptie- & hospitalitybeveiliging | Corps Global Services',
    seoOmschrijving:
      'Beveiligde receptie- en hospitalitydiensten: gastvrije ontvangst én toegangscontrole in één. Voor kantoren en instellingen. Vraag een offerte aan.',
    kop: 'Receptie & hospitality: gastvrijheid als eerste beveiligingsschil',
    intro:
      'Uw receptie is het visitekaartje van uw organisatie — én de plek waar onbevoegden als eerste binnenkomen. Onze hospitality-beveiligers ontvangen gasten representatief en houden tegelijk toezicht op wie er in uw pand is. Twee functies, één professional.',
    punten: [
      'Ontvangst en registratie van bezoekers en leveranciers',
      'Uitgifte en beheer van toegangspassen',
      'Telefoon- en meldkamerafhandeling',
      'Toezicht op camerabeelden en alarmsystemen',
      'BHV-gecertificeerd en getraind in de-escalatie',
    ],
    voorWie:
      'Voor hoofdkantoren, zorginstellingen, gemeentehuizen en bedrijfsverzamelgebouwen die ontvangst en veiligheid willen combineren.',
    fotoLabel: 'FOTO: hospitality-beveiliger achter ontvangstbalie',
    faq: [
      {
        vraag: 'Wat is het verschil met een gewone receptionist?',
        antwoord:
          'Een hospitality-beveiliger doet alles wat een receptionist doet, maar is daarnaast gediplomeerd beveiliger: getraind in toegangscontrole, de-escalatie en optreden bij incidenten. U combineert twee functies in één persoon.',
      },
      {
        vraag: 'Draagt de medewerker een uniform of representatieve kleding?',
        antwoord:
          'Dat bepaalt u. Van klassiek beveiligingsuniform tot pak-en-das of uw eigen huisstijlkleding — de uitstraling stemmen we af op uw organisatie.',
      },
      {
        vraag: 'Is dit ook parttime of alleen op piekdagen mogelijk?',
        antwoord:
          'Ja. Van fulltime bezetting tot alleen de ochtenden of specifieke dagen. Bij ziekte of verlof zorgen wij voor vervanging met hetzelfde profiel.',
      },
    ],
    gerelateerd: ['objectbeveiliging', 'evenementenbeveiliging'],
  },
] as const;

// Teksten voor de dienstenoverzichtspagina (/diensten)
export const dienstenPagina = {
  seoTitel: 'Beveiligingsdiensten | Corps Global Services Zuid-Holland',
  seoOmschrijving:
    'Alle beveiligingsdiensten van Corps Global Services: objectbeveiliging, evenementen, surveillance en meer. Bekijk het aanbod en vraag een offerte aan.',
  kop: 'Onze beveiligingsdiensten',
  intro:
    'Elke locatie en elk risico vraagt om een eigen aanpak. Kies de dienst die bij uw situatie past — of bel ons en we denken met u mee.',
} as const;

/* -----------------------------------------------------------------------------
   7. BEVEILIGERS INHUREN (detachering) — voor opdrachtgevers
----------------------------------------------------------------------------- */
export const detachering = {
  seoTitel: 'Beveiliger inhuren | Snel gescreend personeel',
  seoOmschrijving:
    'Beveiligingspersoneel inhuren via Corps Global Services: gescreende, gediplomeerde beveiligers, flexibel gedetacheerd. Vraag vandaag een tarief op maat aan.',
  kop: 'Beveiligers inhuren: gescreend personeel, zonder werkgeversrisico',
  intro:
    'Een zieke beveiliger, een groeiend rooster of een tijdelijke piek: personeelstekort mag uw veiligheid niet raken. Via Corps Global Services huurt u gediplomeerde, gescreende beveiligers in — voor één dienst of voor maanden. Wij blijven werkgever, u houdt de regie.',
  voordelenKop: 'Wat u krijgt',
  voordelen: [
    'Alleen beveiligers met geldig diploma, legitimatiebewijs beveiliging en screening',
    'Flexibel op- en afschalen: per dienst, week of maand',
    'Wij regelen werkgeverschap, verloning, planning en vervanging bij ziekte',
    'Eén vast aanspreekpunt en één heldere uurprijs, zonder verrassingen',
  ],
  stappenKop: 'Zo werkt het',
  // Deze 3 stappen zijn een echte volgorde — daarom genummerd op de site
  stappen: [
    {
      titel: 'Aanvraag',
      tekst:
        'U belt of vult het formulier in: welke functie, welke uren, welke locatie. Binnen 4 uur (op werkdagen) heeft u ons voorstel.',
    },
    {
      titel: 'Matching',
      tekst:
        'Wij selecteren beveiligers die passen bij uw locatie en cultuur — op diploma, ervaring én persoon. U ziet vooraf wie er komt.',
    },
    {
      titel: 'Inzet',
      tekst:
        'De beveiliger start op de afgesproken datum, ingewerkt via ons locatieprotocol. Wij monitoren de kwaliteit en regelen vervanging bij uitval.',
    },
  ],
  ctaKop: 'Binnen 4 uur een tarief op maat',
  ctaTekst:
    'Tarieven hangen af van functie, uren en duur van de inzet. Vraag een vrijblijvend voorstel aan — u weet vandaag nog waar u aan toe bent.',
  cta: 'Vraag een tarief aan',
  ctaUrl: '/contact',
  fotoLabel: 'FOTO: beveiliger in overleg met opdrachtgever op locatie',
  faq: [
    {
      vraag: 'Wat kost een beveiliger per uur?',
      antwoord:
        'Het uurtarief voor een gedetacheerde beveiliger ligt indicatief tussen € 28 en € 45, afhankelijk van functie, tijdstip en duur van de inzet. Bij langere inzet dalen de tarieven. U ontvangt altijd één all-in uurprijs.',
    },
    {
      vraag: 'Hoe snel kan een beveiliger starten?',
      antwoord:
        'Bij spoed vaak binnen 48 uur, afhankelijk van functie en locatie. Voor structurele inzet nemen we iets meer tijd voor de juiste match.',
    },
    {
      vraag: 'Is een ND-nummer verplicht voor ingehuurde beveiligers?',
      antwoord:
        'Ja. Beveiligingswerk mag in Nederland alleen worden uitgevoerd door bedrijven met een ND-vergunning van het Ministerie van Justitie en Veiligheid. Corps Global Services beschikt over deze vergunning; het nummer vindt u onderaan elke pagina.',
    },
    {
      vraag: 'Wat als de beveiliger niet bevalt of uitvalt?',
      antwoord:
        'Dan lossen wij het op: bij ziekte regelen we vervanging en als de match niet goed voelt, stellen we kosteloos een andere beveiliger voor. Dat is onderdeel van de afspraak.',
    },
  ],
} as const;

/* -----------------------------------------------------------------------------
   8. WERKEN BIJ — voor kandidaat-beveiligers
   [Wel/geen werving: als de klant geen beveiligers werft, kan deze route
   uitgezet worden door de pagina en de menu-link te verwijderen.]
----------------------------------------------------------------------------- */
export const werkenBij = {
  seoTitel: 'Vacature beveiliger Zuid-Holland | Corps Global Services',
  seoOmschrijving:
    'Werken als beveiliger in Zuid-Holland? Goed salaris, vast of flexibel rooster en een werkgever die je naam kent. Solliciteer in 2 minuten.',
  kop: 'Werken als beveiliger bij Corps Global Services',
  intro:
    'Jij staat er ’s nachts, in de regen, als het spannend wordt. Dan mag je een werkgever verwachten die dat ziet: eerlijk loon, een rooster dat klopt en een planner die je naam kent — niet een nummer in een systeem.',
  waaromKop: 'Wat wij jou bieden',
  waarom: [
    'Salaris volgens cao Particuliere Beveiliging, met correcte toeslagen',
    'Vast rooster of juist flexibel — jij geeft je beschikbaarheid aan',
    'Afwisselende opdrachten: objecten, evenementen en surveillance',
    'Doorgroeimogelijkheden en vergoeding van herhalingscertificaten',
    'Eén vaste planner die bereikbaar is, ook in het weekend',
  ],
  vereistenKop: 'Wat wij van jou vragen',
  vereisten: [
    'Geldig beveiligingsdiploma (MBO Beveiliger 2 of hoger)',
    'Geldig legitimatiebewijs beveiliging (grijze of blauwe pas)',
    'Representatief, betrouwbaar en communicatief sterk',
    'Rijbewijs B is een plus, geen vereiste',
  ],
  formulierKop: 'Solliciteer in 2 minuten',
  formulierIntro:
    'Geen brief nodig. Laat je gegevens achter en we bellen je binnen 2 werkdagen voor een kennismaking.',
  // Gegevens voor de vacature zoals Google die leest (JobPosting).
  // datumGeplaatst: jaar-maand-dag. Ververs deze af en toe.
  vacature: {
    functietitel: 'Beveiliger (m/v/x) — regio Zuid-Holland',
    datumGeplaatst: '2026-07-06',
    dienstverband: ['FULL_TIME', 'PART_TIME'],
    salarisIndicatie: 'Conform cao Particuliere Beveiliging',
  },
  fotoLabel: 'FOTO: team beveiligers, informeel en representatief',
} as const;

/* -----------------------------------------------------------------------------
   9. OVER ONS
----------------------------------------------------------------------------- */
export const overOns = {
  seoTitel: 'Over Corps Global Services | Beveiligers uit Zuid-Holland',
  seoOmschrijving:
    'Maak kennis met Corps Global Services: een erkend beveiligingsbedrijf uit Zuid-Holland met eigen, gescreende beveiligers. Lees ons verhaal.',
  kop: 'Beveiligen is mensenwerk',
  verhaal: [
    '[VERHAAL OPRICHTER — placeholder] Corps Global Services is opgericht door [NAAM OPRICHTER], die na [X] jaar in de beveiliging zag hoe het vaak misgaat: anonieme inzet, wisselende gezichten en niemand die de locatie echt kent.',
    'Daarom doen wij het anders. Onze beveiligers kennen de locaties waar ze staan, opdrachtgevers hebben één vast aanspreekpunt en we beloven alleen wat we kunnen waarmaken. Klein genoeg om aanspreekbaar te zijn, groot genoeg om altijd te leveren.',
    'We werken in heel Zuid-Holland, met een pool van [60+] eigen beveiligers — geen doorleen-constructies, wél mensen die we zelf gescreend en getraind hebben.',
  ],
  teamKop: 'Het team',
  teamFotoLabel: 'FOTO: [TEAM/OPRICHTER] — teamfoto of portret oprichter',
  werkgebiedKop: 'Ons werkgebied',
  werkgebiedTekst:
    'We werken in heel Zuid-Holland: van Rotterdam en Den Haag tot Dordrecht, Leiden en het Westland. Staat uw locatie er net buiten? Bel gerust — vaak kan er meer dan u denkt.',
  werkgebiedFotoLabel: 'KAART: werkgebied Zuid-Holland met vestigingslocatie',
} as const;

/* -----------------------------------------------------------------------------
   10. CONTACT / OFFERTE
----------------------------------------------------------------------------- */
export const contact = {
  seoTitel: 'Offerte aanvragen | Corps Global Services beveiliging',
  seoOmschrijving:
    'Vraag een offerte aan voor beveiliging in Zuid-Holland. Binnen 4 uur reactie op werkdagen. Of bel direct: 010 - 123 45 67.',
  kop: 'Vraag een offerte aan',
  intro:
    'Vertel kort wat u nodig heeft — u ontvangt een concreet voorstel, geen verplichtingen. Liever direct iemand spreken? Bel ons.',
  // Labels van het offerteformulier
  formulier: {
    naam: 'Uw naam',
    bedrijf: 'Bedrijfsnaam',
    telefoon: 'Telefoonnummer',
    email: 'E-mailadres',
    dienst: 'Type dienst',
    dienstPlaceholder: 'Kies een dienst…',
    dienstOverig: 'Anders / weet ik nog niet',
    toelichting: 'Toelichting (optioneel)',
    toelichtingPlaceholder: 'Bijv. locatie, periode, aantal beveiligers…',
    verstuur: 'Verstuur aanvraag',
    succes: 'Bedankt voor uw aanvraag! We nemen binnen 4 uur (op werkdagen) contact met u op.',
    fout: 'Versturen lukte niet. Bel ons gerust direct, of mail naar',
  },
  // Labels van het sollicitatieformulier (Werken bij)
  sollicitatieFormulier: {
    naam: 'Je naam',
    telefoon: 'Je telefoonnummer',
    diploma: 'Heb je een geldig beveiligingsdiploma?',
    diplomaJa: 'Ja',
    diplomaNee: 'Nee (of bijna)',
    beschikbaarheid: 'Beschikbaarheid',
    beschikbaarheidPlaceholder: 'Bijv. fulltime, weekenden, nachten…',
    verstuur: 'Verstuur sollicitatie',
    succes: 'Bedankt voor je sollicitatie! We bellen je binnen 2 werkdagen.',
    fout: 'Versturen lukte niet. Bel ons gerust direct, of mail naar',
  },
} as const;

/* -----------------------------------------------------------------------------
   11. LOCATIE-STRATEGIE (voorbereid, nog niet actief)
   Deze lijst wordt later gebruikt om stad-specifieke landingspagina's te
   genereren, zoals "Objectbeveiliging Rotterdam". Steden toevoegen = hier
   toevoegen. De pagina's zelf worden in een latere fase gebouwd.
----------------------------------------------------------------------------- */
export const steden = [
  'Rotterdam',
  'Den Haag',
  'Dordrecht',
  'Leiden',
  'Delft',
  'Zoetermeer',
  'Gouda',
] as const;

/* -----------------------------------------------------------------------------
   12. FOOTER
----------------------------------------------------------------------------- */
export const footer = {
  slogan: 'Erkend beveiligingsbedrijf voor heel Zuid-Holland.',
  kolomDiensten: 'Diensten',
  kolomBedrijf: 'Bedrijf',
  kolomContact: 'Contact',
  privacyLabel: 'Privacyverklaring',
  copyright: `© ${new Date().getFullYear()} Corps Global Services. Alle rechten voorbehouden.`,
} as const;

/* -----------------------------------------------------------------------------
   13. PRIVACYVERKLARING (standaard AVG-tekst als placeholder)
   [LAAT DEZE TEKST CONTROLEREN/AANVULLEN DOOR EEN JURIST OF AVG-SPECIALIST]
----------------------------------------------------------------------------- */
export const privacy = {
  seoTitel: 'Privacyverklaring | Corps Global Services',
  seoOmschrijving:
    'Lees hoe Corps Global Services omgaat met uw persoonsgegevens volgens de AVG.',
  kop: 'Privacyverklaring',
  laatstBijgewerkt: 'Laatst bijgewerkt: 6 juli 2026',
  secties: [
    {
      kop: 'Wie zijn wij?',
      tekst:
        'Corps Global Services, gevestigd aan [STRAAT + HUISNUMMER], [POSTCODE] [PLAATS], is verantwoordelijk voor de verwerking van persoonsgegevens zoals beschreven in deze privacyverklaring. KvK: [KVK-NUMMER].',
    },
    {
      kop: 'Welke gegevens verwerken wij?',
      tekst:
        'Wij verwerken persoonsgegevens die u zelf aan ons verstrekt via onze formulieren of per telefoon en e-mail: naam, bedrijfsnaam, telefoonnummer, e-mailadres en de inhoud van uw aanvraag of sollicitatie.',
    },
    {
      kop: 'Waarvoor gebruiken wij uw gegevens?',
      tekst:
        'Wij gebruiken uw gegevens uitsluitend om contact met u op te nemen over uw offerteaanvraag of sollicitatie, om onze dienstverlening uit te voeren en om te voldoen aan wettelijke verplichtingen die gelden voor beveiligingsorganisaties.',
    },
    {
      kop: 'Hoe lang bewaren wij uw gegevens?',
      tekst:
        'Offerteaanvragen bewaren wij maximaal 1 jaar na het laatste contact. Sollicitatiegegevens bewaren wij maximaal 4 weken na afronding van de procedure, of met uw toestemming maximaal 1 jaar.',
    },
    {
      kop: 'Delen wij gegevens met derden?',
      tekst:
        'Wij verkopen uw gegevens nooit. Wij delen gegevens alleen met partijen die dat nodig hebben voor onze dienstverlening (zoals onze e-mail- en formulierverwerker) of wanneer de wet ons daartoe verplicht.',
    },
    {
      kop: 'Uw rechten',
      tekst:
        'U heeft het recht om uw persoonsgegevens in te zien, te corrigeren of te laten verwijderen. Ook kunt u bezwaar maken tegen de verwerking of uw toestemming intrekken. Stuur uw verzoek naar info@corpsglobalservices.nl. U heeft daarnaast het recht een klacht in te dienen bij de Autoriteit Persoonsgegevens.',
    },
    {
      kop: 'Beveiliging van uw gegevens',
      tekst:
        'Wij nemen passende technische en organisatorische maatregelen om uw gegevens te beschermen tegen verlies en onbevoegde toegang. Vermoedt u misbruik? Neem dan contact op via info@corpsglobalservices.nl.',
    },
  ],
} as const;

/* -----------------------------------------------------------------------------
   14. ALGEMENE LABELS (knopjes en kleine teksten die overal terugkomen)
----------------------------------------------------------------------------- */
export const labels = {
  belDirect: 'Bel direct',
  offerteAanvragen: 'Vraag een offerte aan',
  meerOver: 'Meer over',
  bekijkAlleDiensten: 'Bekijk alle diensten',
  gerelateerdeDiensten: 'Gerelateerde diensten',
  veelgesteldeVragen: 'Veelgestelde vragen',
  breadcrumbHome: 'Home',
  menuOpenen: 'Menu',
  menuSluiten: 'Sluiten',
  verplichtVeld: 'verplicht',
  ctaBalkKop: 'Vandaag geregeld?',
  ctaBalkTekst: 'Vraag een offerte aan of bel ons — binnen 4 uur reactie op werkdagen.',
} as const;
