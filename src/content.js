// All copy lives here. Edit this file to update the site — no component changes needed.

export const profile = {
  name: 'Adam Rajch',
  email: 'adamrajch@seznam.cz',
  phone: '+420 604 552 104',
  phoneHref: 'tel:+420604552104',
  linkedin: 'https://www.linkedin.com/in/adam-rajch-80bb162a7/',
  linkedinLabel: 'in/adam-rajch',
  timeZone: 'Europe/Copenhagen',
  coords: '56.14°N  8.97°E',
}

export const sections = ['work', 'approach', 'credentials', 'contact']

const en = {
  meta: {
    title: 'Adam Rajch — Brand & Visual Designer',
  },
  skip: 'Skip to content',
  nav: {
    work: 'Work',
    approach: 'Approach',
    credentials: 'Credentials',
    contact: 'Contact',
  },
  clockLabel: 'Herning',
  hero: {
    kicker: 'Portfolio',
    role: 'Brand & Visual Designer',
    statement:
      'I design brand identities, social content and the visual systems that hold them together — so a brand looks as sharp on its hundredth post as on its first logo.',
    labels: {
      role: 'Discipline',
      status: 'Status',
      based: 'Based',
      coords: 'Coordinates',
    },
    status: 'Available for selected projects',
    based: 'Herning, DK / Zlín, CZ',
    cta: 'Start a project',
  },
  aside: {
    index: 'Index',
    currently: 'Currently',
    now: [
      ['Co-founder', 'Lumaa Solutions'],
      ['Volunteer designer', 'BA Fashion VIA'],
      ['Student', 'VIA University College'],
    ],
    study: 'Studying Branding & Marketing Management at VIA University College, Denmark.',
    reach: 'Direct line',
  },
  work: {
    title: 'Selected work',
    cols: ['Year', 'Role', 'Company / Context', 'Outcome'],
    open: 'Open details',
    close: 'Close details',
    period: 'Period',
    methods: 'Methods',
    also: 'Also',
    alsoText:
      'Warehouse Assistant, Puffins Fulfillment — Herning, 11–12/2026. Black Friday peak: packing and scanning orders for jewellery brands. Precision at full pace.',
    items: [
      {
        id: 'ba-fashion',
        year: '2026',
        period: '10/2026 — present',
        role: 'Graphic Design & Guest Management',
        tag: 'Volunteer',
        org: 'BA Fashion VIA',
        context: 'Herning, DK · Hybrid',
        outcome: 'Event graphics and the guest experience for BA Fashion VIA 2026.',
        description:
          'A volunteer role on BA Fashion VIA 2026, with two jobs in one: producing the graphic design for the event and running guest management — from the lists to the moment people walk through the door.',
        methods: ['Graphic design', 'Event communication', 'Guest management', 'Print & digital'],
      },
      {
        id: 'lumaa',
        year: '2025',
        period: '09/2025 — present',
        role: 'Co-founder & Graphic Designer',
        org: 'Lumaa Solutions',
        context: 'Zlín, CZ · Sole trader · On-site',
        outcome: 'Own studio. Brand and visual work for clients, end to end.',
        description:
          'Co-founded Lumaa Solutions in Zlín. I own the visual side of the business: brand identities, marketing visuals and everything a client actually sees — while also running the client relationship myself.',
        methods: ['Brand identity', 'Visual systems', 'Marketing visuals', 'Client management'],
      },
      {
        id: 'lvlup',
        year: '2025',
        period: '03/2025 — 10/2025',
        role: 'Graphic Designer for Social Media',
        org: 'lvlup',
        context: 'Remote · Part-time',
        outcome: 'Social content for founders earning €4,000+ a month.',
        description:
          'Created social media content that helped Czech entrepreneurs with monthly incomes over €4,000 grow their businesses. Worked inside a team of editors, marketers and content creators — high volume, tight turnarounds, one consistent look.',
        methods: ['Social media design', 'Content templates', 'Team workflow', 'Fast iteration'],
      },
    ],
  },
  approach: {
    title: 'Approach',
    intro:
      'One system across four disciplines. Strategy sets the direction, identity gives it form, content and interface carry it into everyday use.',
    groups: [
      {
        title: 'Brand identity',
        line: 'Marks, type and colour that work as a system — not a one-off.',
        items: ['Logo & wordmark', 'Typography', 'Colour systems', 'Brand guidelines'],
      },
      {
        title: 'Visual content',
        line: 'The everyday output — where most brands fall apart.',
        items: ['Social media design', 'Campaign visuals', 'Print & event collateral', 'Content templates'],
      },
      {
        title: 'Interface',
        line: 'Certified in UI and UX design. Layouts people can actually use.',
        items: ['User interface design', 'User experience design', 'Websites & landing pages'],
      },
      {
        title: 'Strategy',
        line: 'Studying Branding & Marketing Management. Design decisions tied to business goals.',
        items: ['Brand positioning', 'Marketing communication', 'Audience & messaging'],
      },
    ],
    processTitle: 'How I work',
    process: [
      ['Brief', 'Understand the business, the audience and the constraints before opening a single file.'],
      ['Direction', 'One or two clear routes, each argued with reasons. Not ten options.'],
      ['System', 'Rules for type, colour, grid and templates — so the brand works without me in the room.'],
      ['Delivery', 'Production-ready files, guidelines and a clean handover.'],
    ],
  },
  credentials: {
    title: 'Credentials',
    education: 'Education',
    certificates: 'Certificates',
    languages: 'Languages',
    edu: [
      {
        years: '2026 — 2028',
        title: 'Design, Technology and Business',
        sub: 'Branding & Marketing Management',
        org: 'VIA University College',
        place: 'Herning, DK',
      },
      {
        years: '2018 — 2026',
        title: 'Gymnázium Zlín – Lesní čtvrť',
        sub: 'Grammar school · Student council',
        org: 'Secondary education',
        place: 'Zlín, CZ',
      },
    ],
    certs: [
      {
        years: '01/2026',
        title: 'C1 Advanced',
        sub: 'Cambridge Advanced Exam',
        org: 'Cambridge English',
        place: '',
      },
      {
        years: '09/2025',
        title: 'Graphic Studio Specialist',
        sub: 'Requalification programme · Graphic design, UI & UX design',
        org: 'Skillmea',
        place: '',
      },
    ],
    langs: [
      ['Czech', 'Native'],
      ['English', 'C1 · Cambridge Advanced'],
    ],
  },
  contact: {
    title: 'Contact',
    heading: 'Got a brief? Send it over.',
    copyHint: 'Click to copy',
    copied: 'Copied!',
    copyFailed: 'Copy failed — use the link below',
    mailto: 'Open in mail app',
    phone: 'Phone',
    email: 'Email',
    linkedin: 'LinkedIn',
  },
  footer: {
    set: 'Set in Space Grotesk & JetBrains Mono',
    top: 'Back to top',
  },
}

const cs = {
  meta: {
    title: 'Adam Rajch — Brand & Visual Designer',
  },
  skip: 'Přeskočit na obsah',
  nav: {
    work: 'Práce',
    approach: 'Přístup',
    credentials: 'Vzdělání',
    contact: 'Kontakt',
  },
  clockLabel: 'Herning',
  hero: {
    kicker: 'Portfolio',
    role: 'Brand & Visual Designer',
    statement:
      'Navrhuji vizuální identity, obsah pro sociální sítě a systémy, které to celé drží pohromadě — aby značka vypadala na stém příspěvku stejně ostře jako u prvního loga.',
    labels: {
      role: 'Obor',
      status: 'Status',
      based: 'Lokace',
      coords: 'Souřadnice',
    },
    status: 'Volná kapacita pro vybrané projekty',
    based: 'Herning, DK / Zlín, CZ',
    cta: 'Začít projekt',
  },
  aside: {
    index: 'Obsah',
    currently: 'Aktuálně',
    now: [
      ['Spoluzakladatel', 'Lumaa Solutions'],
      ['Grafik (dobrovolník)', 'BA Fashion VIA'],
      ['Student', 'VIA University College'],
    ],
    study: 'Studuji Branding & Marketing Management na VIA University College v Dánsku.',
    reach: 'Přímý kontakt',
  },
  work: {
    title: 'Vybraná práce',
    cols: ['Rok', 'Role', 'Firma / Kontext', 'Výsledek'],
    open: 'Zobrazit detail',
    close: 'Skrýt detail',
    period: 'Období',
    methods: 'Metody',
    also: 'Dále',
    alsoText:
      'Skladník, Puffins Fulfillment — Herning, 11–12/2026. Špička Black Friday: balení a skenování objednávek pro šperkařské značky. Přesnost v plném tempu.',
    items: [
      {
        id: 'ba-fashion',
        year: '2026',
        period: '10/2026 — současnost',
        role: 'Grafický design & guest management',
        tag: 'Dobrovolník',
        org: 'BA Fashion VIA',
        context: 'Herning, DK · Hybridně',
        outcome: 'Grafika akce a péče o hosty pro BA Fashion VIA 2026.',
        description:
          'Dobrovolnická role pro BA Fashion VIA 2026 — dvě práce v jedné: grafika pro celou akci a správa hostů, od seznamů až po chvíli, kdy lidé projdou dveřmi.',
        methods: ['Grafický design', 'Eventová komunikace', 'Správa hostů', 'Tisk & digitál'],
      },
      {
        id: 'lumaa',
        year: '2025',
        period: '09/2025 — současnost',
        role: 'Spoluzakladatel & grafický designér',
        org: 'Lumaa Solutions',
        context: 'Zlín, CZ · OSVČ · Na místě',
        outcome: 'Vlastní studio. Branding a vizuály pro klienty od A do Z.',
        description:
          'Spoluzaložil jsem Lumaa Solutions ve Zlíně. Mám na starosti celou vizuální stránku: identity značek, marketingové vizuály a všechno, co klient skutečně uvidí — a zároveň sám vedu komunikaci s klienty.',
        methods: ['Vizuální identita', 'Vizuální systémy', 'Marketingové vizuály', 'Práce s klienty'],
      },
      {
        id: 'lvlup',
        year: '2025',
        period: '03/2025 — 10/2025',
        role: 'Grafický designér pro sociální sítě',
        org: 'lvlup',
        context: 'Na dálku · Částečný úvazek',
        outcome: 'Obsah pro podnikatele s příjmem přes 4 000 € měsíčně.',
        description:
          'Tvořil jsem obsah na sociální sítě, který pomáhal růst českým podnikatelům s měsíčním příjmem přes 4 000 €. Pracoval jsem v týmu střihačů, marketérů a tvůrců obsahu — velký objem, krátké termíny, jednotný vizuál.',
        methods: ['Design pro sociální sítě', 'Šablony obsahu', 'Týmová spolupráce', 'Rychlé iterace'],
      },
    ],
  },
  approach: {
    title: 'Přístup',
    intro:
      'Jeden systém napříč čtyřmi disciplínami. Strategie určí směr, identita mu dá formu, obsah a rozhraní ho přenesou do každodenního provozu.',
    groups: [
      {
        title: 'Vizuální identita',
        line: 'Značka, písmo a barvy, které fungují jako systém — ne jako jednorázovka.',
        items: ['Logo a logotyp', 'Typografie', 'Barevné systémy', 'Brand manuály'],
      },
      {
        title: 'Vizuální obsah',
        line: 'Každodenní výstupy — právě tam se většina značek rozpadne.',
        items: ['Design pro sociální sítě', 'Kampaňové vizuály', 'Tiskoviny a eventy', 'Šablony obsahu'],
      },
      {
        title: 'Rozhraní',
        line: 'Certifikace v UI a UX designu. Rozložení, se kterým se dá skutečně pracovat.',
        items: ['Design uživatelského rozhraní', 'Design uživatelského prostředí', 'Weby a landing pages'],
      },
      {
        title: 'Strategie',
        line: 'Studuji Branding & Marketing Management. Designová rozhodnutí navázaná na cíle firmy.',
        items: ['Positioning značky', 'Marketingová komunikace', 'Cílové skupiny a sdělení'],
      },
    ],
    processTitle: 'Jak pracuji',
    process: [
      ['Zadání', 'Nejdřív pochopit byznys, publikum a omezení. Až potom otevřít první soubor.'],
      ['Směr', 'Jedna až dvě jasné cesty, každá s argumenty. Ne deset variant.'],
      ['Systém', 'Pravidla pro písmo, barvy, mřížku a šablony — aby značka fungovala i beze mě.'],
      ['Předání', 'Data připravená do výroby, manuál a čisté předání.'],
    ],
  },
  credentials: {
    title: 'Vzdělání a certifikáty',
    education: 'Vzdělání',
    certificates: 'Certifikáty',
    languages: 'Jazyky',
    edu: [
      {
        years: '2026 — 2028',
        title: 'Design, Technology and Business',
        sub: 'Branding & Marketing Management',
        org: 'VIA University College',
        place: 'Herning, DK',
      },
      {
        years: '2018 — 2026',
        title: 'Gymnázium Zlín – Lesní čtvrť',
        sub: 'Osmileté gymnázium · Studentská rada',
        org: 'Střední vzdělání',
        place: 'Zlín, CZ',
      },
    ],
    certs: [
      {
        years: '01/2026',
        title: 'C1 Advanced',
        sub: 'Cambridge Advanced Exam',
        org: 'Cambridge English',
        place: '',
      },
      {
        years: '09/2025',
        title: 'Pracovník grafického studia',
        sub: 'Rekvalifikační program · Grafický design, UI a UX design',
        org: 'Skillmea',
        place: '',
      },
    ],
    langs: [
      ['Čeština', 'Rodilý mluvčí'],
      ['Angličtina', 'C1 · Cambridge Advanced'],
    ],
  },
  contact: {
    title: 'Kontakt',
    heading: 'Máte zadání? Pošlete mi ho.',
    copyHint: 'Kliknutím zkopírujete',
    copied: 'Zkopírováno!',
    copyFailed: 'Kopírování selhalo — použijte odkaz níže',
    mailto: 'Otevřít v e-mailu',
    phone: 'Telefon',
    email: 'E-mail',
    linkedin: 'LinkedIn',
  },
  footer: {
    set: 'Vysázeno v Space Grotesk a JetBrains Mono',
    top: 'Nahoru',
  },
}

export const content = { en, cs }
