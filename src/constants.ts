import { SlideData } from './types';

/**
 * Slide content for intora-slides.
 *
 * Authored from `Intora_Teaser.pptx` (Odd Bjerga / Lingu AS).
 * Keep this file the single source of truth for the deck — layout behaviour
 * lives in `src/components/Slide.tsx`.
 */
export const SLIDES: SlideData[] = [
  // 01 — TITLE
  {
    id: 0,
    layout: 'title',
    eyebrow: '01',
    title: 'Intora',
    subtitle: 'Et moderne fagsystem for voksenopplæring og flyktningtjeneste',
    body: 'Skybasert. Brukervennlig. Bygget for norske kommuner.',
    footer: 'lingu.no',
    iconName: 'Sparkles',
    speakerScript:
      'Velkommen. Intora er et nytt, moderne fagsystem for voksenopplæring og flyktningtjeneste, bygget av Lingu for norske kommuner. I denne teaseren tar jeg dere gjennom hva Intora er, hvorfor det er annerledes, og hvordan det gjør hverdagen enklere.',
    bgClass: 'bg-intora',
    accentClass: 'text-brand-200',
  },

  // 02 — HOOK
  {
    id: 1,
    layout: 'hook',
    eyebrow: '02',
    title:
      'Hva om fagsystemet for introduksjonsprogrammet var like enkelt som appene du bruker hver dag?',
    body:
      'Intora er bygget fra grunnen for å gjøre hverdagen enklere for saksbehandlere, lærere og deltakere – med moderne skyteknologi, KI-støtte og integrert norskopplæring.',
    pillars: [
      { iconName: 'Cloud', title: '100% sky', subtitle: 'Ingen servere, ingen installasjon' },
      { iconName: 'Smartphone', title: 'Mobilvennlig', subtitle: 'Fungerer overalt, alltid' },
      { iconName: 'Sparkles', title: 'KI-støttet', subtitle: 'Oversettelse, kartlegging, innsikt' },
      { iconName: 'ShieldCheck', title: 'Trygt', subtitle: 'All data i EU/EØS' },
    ],
    speakerScript:
      'Dagens fagsystemer for integreringsarbeid føles ofte som programvare fra en annen tid. Vi spurte oss: hva om det kunne være like enkelt som appene vi alle bruker daglig? Svaret ble Intora — skybasert, mobilvennlig, KI-støttet, og trygt.',
    bgClass: 'bg-intora-light',
    accentClass: 'text-brand-50',
  },

  // 03 — WHY INTORA
  {
    id: 2,
    layout: 'grid',
    eyebrow: '03',
    title: 'Hvorfor Intora?',
    subtitle: 'Fem fordeler som endrer arbeidsdagen',
    features: [
      {
        iconName: 'Cloud',
        title: 'Skybasert fra dag én',
        body: 'Ingen servere, ingen RDP, ingen manuell installasjon. Alltid oppdatert, alltid tilgjengelig.',
      },
      {
        iconName: 'Languages',
        title: 'KI som hjelper kommunen å kommunisere',
        body: 'Automatisk opplesning og oversettelse av vedtak til 20+ språk, KI-kartlegging og smartere rapportering.',
      },
      {
        iconName: 'Smartphone',
        title: 'Mobil-først',
        body: 'Saksbehandling i felt, oppmøte på nettbrett, deltakere med alt i lomma.',
      },
      {
        iconName: 'Lock',
        title: 'Personvern i bunnen',
        body: 'All data i EU/EØS. Full dataisolasjon per kommune.',
      },
      {
        iconName: 'GraduationCap',
        title: 'Integrert norskopplæring',
        body: 'Innebygd LMS og integrasjon med Lingu LMS for nasjonalt tilbud om digital norskopplæring (HK-dir).',
      },
    ],
    speakerScript:
      'Fem fordeler som endrer arbeidsdagen: skybasert fra dag én, KI som hjelper kommunen kommunisere med innvandrere, mobil-først arbeidsflyt, personvern i bunnen, og integrert norskopplæring. Jeg går dypere på hvert av disse.',
    bgClass: 'bg-intora-ink',
    accentClass: 'text-brand-300',
  },

  // 04 — BEFORE / AFTER COMPARISON
  {
    id: 3,
    layout: 'compare',
    eyebrow: '04',
    title: 'Fra gammelt til nytt',
    compareLeft: {
      heading: 'I dag',
      items: [
        'Lokal server + RDP/Citrix',
        'Kun Windows-klient, 1280×1024',
        'Ingen mobilapp',
        'Manuell installasjon og oppdatering',
        'Ingen KI-funksjonalitet',
        'Lukket API – ingen integrasjonsmuligheter',
        'Separert fagsystem og LMS',
      ],
    },
    compareRight: {
      heading: 'Med Intora',
      items: [
        '100% skybasert – kun nettleser',
        'Responsivt design, alle enheter',
        'Mobile-first deltakerportal',
        'Automatiske oppdateringer',
        'KI-oversettelse til 20+ språk',
        'Åpent REST API (OpenAPI 3.0)',
        'Integrert LMS med norskopplæring',
      ],
    },
    speakerScript:
      'La oss se det side om side. Til venstre: hvordan de fleste kommuner jobber i dag — lokal server, Windows-klient, ingen mobil, ingen KI, lukket API, separate systemer for fag og læring. Til høyre: med Intora — skybasert, responsivt, mobil-først, oppdatert automatisk, KI innebygd, åpent API, og integrert norskopplæring.',
    bgClass: 'bg-intora-split',
    accentClass: 'text-brand-300',
  },

  // 05 — UNIQUE DIFFERENTIATOR
  {
    id: 4,
    layout: 'grid',
    eyebrow: '05',
    title: 'Det eneste fagsystemet med innebygd norskopplæring og KI',
    subtitle:
      'Lingu er valgt som leverandør nr. 1 av HK-dir for nasjonalt digitalt norskopplæringstilbud. Med Intora får kommunen fagsystem og læringsplattform i én løsning.',
    features: [
      {
        iconName: 'Languages',
        title: 'Oversettelse og opplesning',
        body: 'Vedtak og brev oversatt til deltakerens morsmål. 20+ språk. Opplesning for de med lav lesekompetanse.',
      },
      {
        iconName: 'GraduationCap',
        title: 'Integrert LMS',
        body: 'Digital norskopplæring med adaptive tester, læringsressurser og fraværsregistrering — alt i ett.',
      },
      {
        iconName: 'BarChart3',
        title: 'Smart rapportering',
        body: 'Sanntidsdashboard, fristovervåking, prøveresultater og kohortoversikt. Eksporter til Excel/PDF.',
      },
    ],
    speakerScript:
      'Dette er det eneste fagsystemet på markedet med innebygd norskopplæring og KI. Lingu er HK-dirs valgte leverandør for nasjonalt digitalt norskopplæringstilbud — og det samme innholdet er tilgjengelig inne i Intora. Kommunene får fagsystem og læringsplattform i én løsning, med oversettelse, LMS og smart rapportering.',
    bgClass: 'bg-intora-light',
    accentClass: 'text-brand-50',
  },

  // 06 — SECURITY & PRIVACY
  {
    id: 5,
    layout: 'grid',
    eyebrow: '06',
    title: 'Trygghet og personvern',
    subtitle: 'All behandling av personopplysninger skjer innenfor EU/EØS.',
    features: [
      {
        iconName: 'Server',
        title: 'Hetzner Cloud (Finland/Tyskland)',
        body: 'ISO 27001-sertifisert. Full dataisolasjon per kommune med PostgreSQL multitenancy.',
      },
      {
        iconName: 'ShieldCheck',
        title: 'Privacy by Design',
        body: 'Pseudonymisering, automatisk sletting, audit trail på alle oppslag og endringer.',
      },
      {
        iconName: 'KeyRound',
        title: 'Maskinporten + ID-porten',
        body: 'Nasjonal autentiseringsinfrastruktur. BankID, MinID og kommunal SSO.',
      },
      {
        iconName: 'FileText',
        title: 'Fiks Arkiv + SvarUt',
        body: 'Noark 5-kompatibel arkivering og digital post via KS Fiks-plattformen.',
      },
      {
        iconName: 'PlugZap',
        title: 'Åpent API (OpenAPI 3.0)',
        body: 'Webhooks, token-basert tilgang — kommunens IKT-avdeling kan bygge egne integrasjoner.',
      },
    ],
    speakerScript:
      'Trygghet og personvern ligger i bunn. All datahåndtering skjer innenfor EU/EØS på Hetzner Cloud i Finland og Tyskland. Vi kjører Privacy by Design, med pseudonymisering, automatisk sletting og full audit trail. Innlogging via Maskinporten og ID-porten, arkivering via Fiks Arkiv og SvarUt. Og et åpent API for kommunens IKT-avdeling.',
    bgClass: 'bg-intora-ink',
    accentClass: 'text-brand-300',
  },

  // 07 — ABOUT LINGU
  {
    id: 6,
    layout: 'hero-stats',
    eyebrow: '07',
    title: 'Hvem er Lingu?',
    body:
      'Lingu AS er en norsk teknologibedrift med hovedkontor i Stavanger. Vi inngår i konsern med Folkeuniversitetet AS og Perfectly Spoken Ltd. Vi har dyp domenekompetanse innen språkopplæring, integrering og kommunal voksenopplæring — og et allerede tett samarbeid med kommunale flyktningtjenester over hele landet.',
    footer: 'Les mer på lingu.no',
    stats: [
      { value: '170+', label: 'voksenopplæringssentre', sub: 'bruker Lingu i dag' },
      { value: '100', label: 'medarbeidere', sub: 'på tvers av konsernet' },
      {
        value: 'nr. 1',
        label: 'leverandør',
        sub: 'av nasjonalt digitalt norskopplæringstilbud (HK-dir)',
      },
    ],
    speakerScript:
      'Kort om oss: Lingu er en norsk teknologibedrift i Stavanger. Vi er en del av konsernet Folkeuniversitetet AS og Perfectly Spoken Ltd. Lingu brukes i dag av 170+ voksenopplæringssentre, konsernet har 100 medarbeidere, og vi er HK-dirs valgte leverandør for nasjonalt digitalt norskopplæringstilbud.',
    bgClass: 'bg-intora-split',
    accentClass: 'text-brand-300',
  },

  // 08 — CTA / CONTACT
  {
    id: 7,
    layout: 'cta',
    eyebrow: '08',
    title: 'Nysgjerrig?',
    subtitle: 'Vi viser gjerne Intora i en uforpliktende demo.',
    body:
      'La oss snakke om hvordan vi kan gjøre hverdagen enklere for din kommune.',
    contact: {
      name: 'Odd Bjerga',
      email: 'odd@lingu.no',
      role: 'Daglig leder',
    },
    footer: 'lingu.no',
    iconName: 'Handshake',
    speakerScript:
      'Nysgjerrig? Vi viser gjerne Intora i en uforpliktende demo tilpasset deres kommune. Ta kontakt — mail, telefon, eller via lingu.no. Tusen takk.',
    bgClass: 'bg-intora',
    accentClass: 'text-brand-200',
  },
];
