// All copy lives here. Edit this file to update the site — no component changes needed.
// Images: drop files into /public and set `image` / `portrait` / `hero.image` to e.g. '/work/lumaa.jpg'.

export const profile = {
  name: 'Adam Rajch',
  email: 'adamrajch@seznam.cz',
  phone: '+420 604 552 104',
  phoneHref: 'tel:+420604552104',
  linkedin: 'https://www.linkedin.com/in/adam-rajch-80bb162a7/',
  portrait: null, // e.g. '/adam.jpg'
}

export const sections = ['work', 'services', 'process', 'about', 'contact']

const en = {
  meta: { title: 'Adam Rajch — Brand & Visual Designer' },
  skip: 'Skip to content',
  nav: { work: 'Work', services: 'Services', process: 'Process', about: 'About', contact: 'Contact' },
  navCta: 'Get in touch',
  menu: 'Menu',
  close: 'Close',
  hero: {
    image: null, // e.g. '/hero.jpg'
    status: 'Available for selected projects',
    title: 'Brands that hold their shape.',
    text: 'I’m Adam Rajch, a brand & visual designer. I design identities, social content and the visual systems that hold them together. Based in Herning, Denmark, originally from Zlín.',
    primary: 'Start a project',
    secondary: 'See my work',
  },
  stats: [
    { pre: 'since', big: '2025', label: 'running my own studio, Lumaa Solutions' },
    { pre: '', big: 'C1', label: 'English, Cambridge Advanced' },
    { pin: true, big: 'Herning', label: 'Denmark · VIA University College' },
  ],
  work: {
    title: 'Work with my name on it',
    text: 'Each one says exactly what I did there.',
    present: 'present',
    items: [
      {
        id: 'ba-fashion',
        cover: 'ba',
        image: null,
        period: '10/2026 — present',
        role: 'Graphic Design & Guest Management',
        org: 'BA Fashion VIA',
        tag: 'Volunteer',
        context: 'Herning, DK · Hybrid',
        description:
          'Two jobs in one for BA Fashion VIA 2026: the graphic design for the event and the guest management — from the lists to the moment people walk through the door.',
        methods: ['Graphic design', 'Event communication', 'Guest management'],
      },
      {
        id: 'lumaa',
        cover: 'lumaa',
        image: null,
        period: '09/2025 — present',
        role: 'Co-founder & Graphic Designer',
        org: 'Lumaa Solutions',
        context: 'Zlín, CZ · On-site',
        description:
          'Co-founded a studio in Zlín. I own the visual side: brand identities, marketing visuals and everything a client actually sees — and I run the client relationship myself.',
        methods: ['Brand identity', 'Visual systems', 'Client work'],
      },
      {
        id: 'lvlup',
        cover: 'lvlup',
        image: null,
        period: '03/2025 — 10/2025',
        role: 'Graphic Designer for Social Media',
        org: 'lvlup',
        context: 'Remote · Part-time',
        description:
          'Social media content that helped Czech entrepreneurs with monthly incomes over €4,000 grow their businesses. One look across high volume, in a team of editors, marketers and creators.',
        methods: ['Social media design', 'Content templates', 'Teamwork'],
      },
    ],
    next: {
      title: 'Your project could be next.',
      text: 'Identity, social content or a whole visual system. Tell me what your brand is missing.',
      cta: 'Write to me',
    },
    also: 'Also: warehouse assistant at Puffins Fulfillment in Herning during the Black Friday peak — packing and scanning orders for jewellery brands, precisely and at pace.',
  },
  services: {
    title: 'What I can do for you',
    text: 'Four areas, one visual system. Pick what your brand is missing.',
    ask: 'Ask about it',
    cta: 'Start a project',
    groups: [
      {
        id: 'identity',
        tab: 'Brand identity',
        items: [
          ['Logo & wordmark', 'A mark that works at 16 px and on a billboard.'],
          ['Typography', 'Typefaces and hierarchy that give the brand its voice.'],
          ['Colour system', 'A palette with rules, not just swatches.'],
          ['Brand guidelines', 'A manual your team can actually work from.'],
        ],
      },
      {
        id: 'content',
        tab: 'Social & content',
        items: [
          ['Social media design', 'Posts, stories and covers in one consistent look.'],
          ['Content templates', 'Templates your team fills in without breaking the brand.'],
          ['Campaign visuals', 'Key visuals for launches and promotions.'],
          ['Print & events', 'Posters, invitations, signage and event graphics.'],
        ],
      },
      {
        id: 'ui',
        tab: 'Web & UI',
        items: [
          ['UI design', 'Clean screens for websites and apps.'],
          ['UX design', 'Flows that make sense to the people using them.'],
          ['Landing pages', 'One page, one goal, nothing extra.'],
        ],
      },
      {
        id: 'strategy',
        tab: 'Strategy',
        items: [
          ['Brand positioning', 'Where the brand stands and why it matters.'],
          ['Marketing communication', 'What to say, to whom and where.'],
          ['Audience & messaging', 'Messages built around real customers.'],
        ],
      },
    ],
  },
  process: {
    big: '4',
    title: 'steps from brief to handover.',
    text: 'No ten options, no guessing. A clear process you can follow at every stage.',
    steps: [
      ['Brief', 'I learn the business, the audience and the constraints before opening a single file.'],
      ['Direction', 'One or two clear routes, each argued with reasons. Not ten options to pick from.'],
      ['System', 'Rules for type, colour, grid and templates — so the brand works even without me in the room.'],
      ['Handover', 'Production-ready files, guidelines and a clean handover to your team or printer.'],
    ],
  },
  about: {
    title: 'Behind the visuals is Adam',
    lead: 'Czech designer studying in Denmark. I started out designing social media content for entrepreneurs, then co-founded my own studio in Zlín.',
    body: [
      'Today I study Branding & Marketing Management at VIA University College in Herning and volunteer as a graphic designer for BA Fashion VIA. Design and business, side by side.',
      'Before that: eight years at Gymnázium Zlín – Lesní čtvrť, including the student council, and a requalification programme in graphic studio work focused on graphic, UI and UX design.',
    ],
    stats: [
      ['3', 'design roles since 2025'],
      ['2', 'countries: Czechia and Denmark'],
    ],
    portraitCaption: 'Adam Rajch · Herning, DK',
    credTitle: 'Education & certificates',
    creds: [
      ['2026 — 2028', 'VIA University College', 'Design, Technology and Business · Branding & Marketing Management'],
      ['2018 — 2026', 'Gymnázium Zlín – Lesní čtvrť', 'Grammar school · Student council'],
      ['01/2026', 'Cambridge C1 Advanced', 'Cambridge English'],
      ['09/2025', 'Graphic Studio Specialist', 'Skillmea · Graphic design, UI & UX design'],
    ],
  },
  contact: {
    title: 'Let’s talk about your project',
    text: 'Pick what you need, describe the brand and leave a contact. I’ll get back to you.',
    labels: { email: 'Email', phone: 'Call', linkedin: 'LinkedIn', based: 'Based in' },
    based: 'Herning, DK / Zlín, CZ',
    copy: 'Copy',
    copied: 'Copied!',
    form: {
      need: 'What do you need?',
      needs: ['Brand identity', 'Social media', 'Web & UI', 'Print & events', 'Something else'],
      name: 'Name',
      namePh: 'What should I call you',
      brand: 'Brand or company',
      brandPh: 'Name, or a link to the website',
      reach: 'Email or phone',
      reachPh: 'Where can I reach you',
      message: 'What exactly do you need? (optional)',
      messagePh: 'E.g. a new logo and social templates, launch in March',
      submit: 'Send via email',
      note: 'The form opens your email app with the message ready to send.',
      missing: 'Fill in your name and how to reach you.',
      opening: 'Opening your email app… If nothing happens, write to',
      subject: 'Project enquiry',
    },
  },
  footer: {
    blurb: 'Brand & visual designer. Identities, social content and visual systems. Herning, DK / Zlín, CZ.',
    contact: 'Contact',
    site: 'On this site',
    elsewhere: 'Elsewhere',
    slogan: 'Brands that hold their shape.',
    top: 'Back to top',
  },
}

const cs = {
  meta: { title: 'Adam Rajch — Brand & Visual Designer' },
  skip: 'Přeskočit na obsah',
  nav: { work: 'Práce', services: 'Služby', process: 'Postup', about: 'O mně', contact: 'Kontakt' },
  navCta: 'Napsat',
  menu: 'Menu',
  close: 'Zavřít',
  hero: {
    image: null,
    status: 'Volná kapacita pro vybrané projekty',
    title: 'Značky, které drží tvar.',
    text: 'Jsem Adam Rajch, brand & visual designer. Navrhuji vizuální identity, obsah pro sociální sítě a systémy, které to celé drží pohromadě. Žiju v Herningu v Dánsku, pocházím ze Zlína.',
    primary: 'Začít projekt',
    secondary: 'Ukázat práci',
  },
  stats: [
    { pre: 'od', big: '2025', label: 'vedu vlastní studio Lumaa Solutions' },
    { pre: '', big: 'C1', label: 'angličtina, Cambridge Advanced' },
    { pin: true, big: 'Herning', label: 'Dánsko · VIA University College' },
  ],
  work: {
    title: 'Projekty, pod kterými jsem podepsaný',
    text: 'U každého píšu, co přesně jsem tam dělal.',
    present: 'současnost',
    items: [
      {
        id: 'ba-fashion',
        cover: 'ba',
        image: null,
        period: '10/2026 — současnost',
        role: 'Grafický design & guest management',
        org: 'BA Fashion VIA',
        tag: 'Dobrovolník',
        context: 'Herning, DK · Hybridně',
        description:
          'Dvě práce v jedné pro BA Fashion VIA 2026: grafika pro celou akci a správa hostů — od seznamů až po chvíli, kdy lidé projdou dveřmi.',
        methods: ['Grafický design', 'Eventová komunikace', 'Správa hostů'],
      },
      {
        id: 'lumaa',
        cover: 'lumaa',
        image: null,
        period: '09/2025 — současnost',
        role: 'Spoluzakladatel & grafický designér',
        org: 'Lumaa Solutions',
        context: 'Zlín, CZ · Na místě',
        description:
          'Spoluzaložil jsem studio ve Zlíně. Mám na starosti celou vizuální stránku: identity značek, marketingové vizuály a všechno, co klient skutečně uvidí — a sám vedu komunikaci s klienty.',
        methods: ['Vizuální identita', 'Vizuální systémy', 'Práce s klienty'],
      },
      {
        id: 'lvlup',
        cover: 'lvlup',
        image: null,
        period: '03/2025 — 10/2025',
        role: 'Grafický designér pro sociální sítě',
        org: 'lvlup',
        context: 'Na dálku · Částečný úvazek',
        description:
          'Obsah na sociální sítě, který pomáhal růst českým podnikatelům s měsíčním příjmem přes 4 000 €. Jednotný vizuál při velkém objemu, v týmu střihačů, marketérů a tvůrců.',
        methods: ['Design pro sociální sítě', 'Šablony obsahu', 'Týmová práce'],
      },
    ],
    next: {
      title: 'Další projekt může být ten váš.',
      text: 'Identita, obsah na sítě nebo celý vizuální systém. Napište mi, co vaší značce chybí.',
      cta: 'Napsat mi',
    },
    also: 'Dále: skladník v Puffins Fulfillment v Herningu během Black Friday — balení a skenování objednávek pro šperkařské značky, přesně a v plném tempu.',
  },
  services: {
    title: 'S čím vám pomůžu',
    text: 'Čtyři oblasti, jeden vizuální systém. Vyberte, co vaší značce chybí.',
    ask: 'Poptat',
    cta: 'Začít projekt',
    groups: [
      {
        id: 'identity',
        tab: 'Vizuální identita',
        items: [
          ['Logo a logotyp', 'Značka, která funguje v 16 px i na billboardu.'],
          ['Typografie', 'Písma a hierarchie, které dají značce hlas.'],
          ['Barevný systém', 'Paleta s pravidly, ne jen vzorník barev.'],
          ['Brand manuál', 'Manuál, podle kterého se dá opravdu pracovat.'],
        ],
      },
      {
        id: 'content',
        tab: 'Sítě a obsah',
        items: [
          ['Design pro sociální sítě', 'Příspěvky, stories a covery v jednotném vizuálu.'],
          ['Šablony obsahu', 'Šablony, které tým vyplní, aniž by rozbil značku.'],
          ['Kampaňové vizuály', 'Key visuály pro launche a akce.'],
          ['Tiskoviny a eventy', 'Plakáty, pozvánky, orientační systém a grafika na akce.'],
        ],
      },
      {
        id: 'ui',
        tab: 'Web a UI',
        items: [
          ['UI design', 'Čisté obrazovky pro weby a aplikace.'],
          ['UX design', 'Průchody, které dávají smysl lidem, kteří je používají.'],
          ['Landing pages', 'Jedna stránka, jeden cíl, nic navíc.'],
        ],
      },
      {
        id: 'strategy',
        tab: 'Strategie',
        items: [
          ['Positioning značky', 'Kde značka stojí a proč na tom záleží.'],
          ['Marketingová komunikace', 'Co říct, komu a kde.'],
          ['Cílové skupiny a sdělení', 'Sdělení postavená na skutečných zákaznících.'],
        ],
      },
    ],
  },
  process: {
    big: '4',
    title: 'kroky od zadání po předání.',
    text: 'Žádných deset variant, žádné hádání. Jasný postup, ve kterém se vyznáte v každé fázi.',
    steps: [
      ['Zadání', 'Nejdřív pochopím byznys, publikum a omezení. Až potom otevřu první soubor.'],
      ['Směr', 'Jedna až dvě jasné cesty, každá s argumenty. Ne deset variant na výběr.'],
      ['Systém', 'Pravidla pro písmo, barvy, mřížku a šablony — aby značka fungovala i beze mě.'],
      ['Předání', 'Data připravená do výroby, manuál a čisté předání vašemu týmu nebo tiskárně.'],
    ],
  },
  about: {
    title: 'Za vizuálem stojí Adam',
    lead: 'Český designér, který studuje v Dánsku. Začínal jsem obsahem na sociální sítě pro podnikatele, pak jsem ve Zlíně spoluzaložil vlastní studio.',
    body: [
      'Dnes studuji Branding & Marketing Management na VIA University College v Herningu a jako dobrovolník dělám grafiku pro BA Fashion VIA. Design a byznys vedle sebe.',
      'Předtím osm let na Gymnáziu Zlín – Lesní čtvrť, včetně studentské rady, a rekvalifikace Pracovník grafického studia zaměřená na grafický, UI a UX design.',
    ],
    stats: [
      ['3', 'designové role od roku 2025'],
      ['2', 'země: Česko a Dánsko'],
    ],
    portraitCaption: 'Adam Rajch · Herning, DK',
    credTitle: 'Vzdělání a certifikáty',
    creds: [
      ['2026 — 2028', 'VIA University College', 'Design, Technology and Business · Branding & Marketing Management'],
      ['2018 — 2026', 'Gymnázium Zlín – Lesní čtvrť', 'Osmileté gymnázium · Studentská rada'],
      ['01/2026', 'Cambridge C1 Advanced', 'Cambridge English'],
      ['09/2025', 'Pracovník grafického studia', 'Skillmea · Grafický design, UI a UX design'],
    ],
  },
  contact: {
    title: 'Napište mi o projekt',
    text: 'Vyberte, co potřebujete, popište značku a nechte mi kontakt. Ozvu se vám.',
    labels: { email: 'Napište', phone: 'Zavolejte', linkedin: 'LinkedIn', based: 'Kde mě najdete' },
    based: 'Herning, DK / Zlín, CZ',
    copy: 'Kopírovat',
    copied: 'Zkopírováno!',
    form: {
      need: 'Co potřebujete?',
      needs: ['Vizuální identita', 'Sociální sítě', 'Web a UI', 'Tiskoviny a eventy', 'Něco jiného'],
      name: 'Jméno',
      namePh: 'Jak vám mám říkat',
      brand: 'Značka nebo firma',
      brandPh: 'Název nebo odkaz na web',
      reach: 'E-mail nebo telefon',
      reachPh: 'Kde vás zastihnu',
      message: 'Co přesně byste potřebovali? (nepovinné)',
      messagePh: 'Třeba: nové logo a šablony na sítě, spuštění v březnu',
      submit: 'Odeslat e-mailem',
      note: 'Formulář otevře váš e-mail s připravenou zprávou.',
      missing: 'Vyplňte jméno a kontakt, kde vás zastihnu.',
      opening: 'Otevírám váš e-mail… Pokud se nic nestane, napište na',
      subject: 'Poptávka projektu',
    },
  },
  footer: {
    blurb: 'Brand & visual designer. Vizuální identity, obsah pro sítě a vizuální systémy. Herning, DK / Zlín, CZ.',
    contact: 'Kontakt',
    site: 'Na webu',
    elsewhere: 'Jinde',
    slogan: 'Značky, které drží tvar.',
    top: 'Nahoru',
  },
}

export const content = { en, cs }
