import { createContext, useContext, useEffect, useMemo, useState } from 'react';

/* Editable long-form text blocks, managed via the Decap CMS at /admin.
   They are deep-merged over the built-in defaults below, so editing them here
   (or in the CMS) changes the copy without touching any component. */
import enContent from './content/en.json';
import etContent from './content/et.json';

export const LANGUAGES = [
  { code: 'en', label: 'ENG', htmlLang: 'en', title: 'English' },
  { code: 'et', label: 'EST', htmlLang: 'et', title: 'Eesti' },
];

/* Organisers / partners — shared across Hero, About and Footer.
   Only the role labels are translated (see `partnerRoles` in each language). */
export const PARTNERS = [
  { id: 'taltech',      name: 'Tallinn University of Technology', url: 'https://taltech.ee/en/',        logo: '/taltech_logo.png',                            square: false },
  { id: 'eka',          name: 'Estonian Academy of Arts',         url: 'https://www.artun.ee/en/home/', logo: '/eka_logo.png',                                square: false },
  { id: 'forumholzbau', name: 'Forum Holzbau',                    url: 'https://forum-holzbau.com/de',  logo: '/Forum-Holzbau.png',                           square: true  },
  { id: 'woodhouse',    name: 'Woodhouse Estonia',                url: 'https://woodhouse.ee/',         logo: '/woodhouse-estonia_logo_green_CMYK_print.png', square: false },
  { id: 'tallinn',      name: 'City of Tallinn',                  url: 'https://www.visittallinn.ee/eng', logo: '/tallinn_logo.png',                          square: false },
];

/* Registration price matrix (currency values are language-independent).
   Category labels live in `registration.categories`, keyed by the same id. */
export const PRICE_ROWS = [
  { id: 'day1',       eb: '210',   reg: '260',   on: '300' },
  { id: 'day1rec',    eb: '260',   reg: '310',   on: '350' },
  { id: 'day2',       eb: '300',   reg: '360',   on: '400', hi: true },
  { id: 'day2rec',    eb: '350',   reg: '410',   on: '450', hi: true },
  { id: 'pkg1',       eb: '1 105', reg: '1 318', on: '—' },
  { id: 'pkg2',       eb: '1 275', reg: '1 530', on: '—' },
  { id: 'student',    eb: '80',    reg: '80',    on: '100' },
  { id: 'reception',  eb: '60',    reg: '60',    on: '80' },
];

/* External registration page (Fienta) — shared by Navbar, Hero and Registration CTAs. */
export const REGISTRATION_URL = 'https://fienta.com/forum-wood-building-baltic-fwbb-2027-2';

const en = {
  nav: {
    home: 'Home', about: 'About', program: 'Program', speakers: 'Speakers',
    exhibition: 'Exhibition', registration: 'Registration', destination: 'Destination',
    contact: 'Contact', register: 'Register', language: 'Language',
    menu: 'Menu', close: 'Close',
  },
  hero: {
    edition: '8th Forum Wood Building Baltic 2027',
    dateLabel: 'Date', dateValue: '1–2 February 2027',
    venueLabel: 'Venue', venueValue: 'Tallinn Creative Hub, Estonia',
    theme: 'Integrated design — where engineering and architecture push the boundaries of timber construction',
    registerSoon: 'Register Now',
    viewProgram: 'View Program',
    addToCalendar: 'Add to Calendar',
    googleCalendar: 'Google Calendar',
    downloadIcs: 'Download .ics file',
    outlook: 'Outlook / iCal',
    photoCaption: 'Loodusmaja "Taru", Tallinn · Photo: Tõnu Tunnel · General contractor: Nordecon',
    partnersLabel: 'Organisers & Partners',
    icsSummary: 'Forum Wood Building Baltic 2027',
    icsLocation: 'Tallinn Creative Hub (Kultuurikatel), Kursi 3, Tallinn, Estonia',
    icsDescription: '8th Forum Wood Building Baltic conference on timber construction.',
  },
  about: {
    label: 'About the Conference',
    title: 'The leading timber construction conference in the Baltic Sea region',
    leadA: 'Forum Wood Building Baltic (FWBB) covers design for manufacturing and assembly, building physics, energy performance, fire safety, and timber structures. It is part of the international ',
    leadBold: 'Forum Holzbau',
    leadB: ' organisation — a platform of leading universities for knowledge and technology transfer in timber construction, established over 28 years ago.',
    themeA: 'The overarching theme of FWBB 2027 is ',
    themeBold: 'Integrated Design',
    themeB: ' — where engineering and architecture cooperate to push the boundaries of what is possible in timber construction.',
    venueLabel: 'Conference Venue',
    venueName: 'Tallinn Creative Hub',
    venueParen: '(Kultuurikatel)',
    address: 'Kursi 3, 10415 Tallinn, Estonia',
    mapLink: 'View on Google Maps',
    stats: [
      { value: '8th', label: 'Forum Wood Building Baltic 2027' },
      { value: '28+', label: 'Years of Forum Holzbau' },
      { value: '3',   label: 'Baltic Countries' },
      { value: '2',   label: 'Conference Days' },
    ],
    previousLabel: 'Previous Editions',
    previous: [
      { year: '2024', info: 'Feb 27–28 · Tallinn',  url: 'https://taltech.ee/en/events/forum-wood-building-baltic-2024' },
      { year: '2025', info: 'Apr 24–25 · Riga',     url: 'https://forumwoodbuilding.rtu.lv/' },
      { year: '2026', info: 'Feb 26–27 · Vilnius',  url: 'https://conferences.vilniustech.lt/index.php/FWBB' },
    ],
    photoCredit: 'Loodusmaja "Taru", Tallinn · Photo: Tõnu Tunnel · General contractor: Nordecon',
    partnersLabel: 'Organisers & Partners',
  },
  partnerRoles: {
    taltech: 'Organiser', eka: 'Co-Organiser', forumholzbau: 'International Partner',
    woodhouse: 'Partner', tallinn: 'Destination Partner',
  },
  program: {
    label: 'Schedule',
    title: 'Conference Program',
    sub: 'Two days of keynotes, technical sessions, exhibitions and networking at Tallinn Creative Hub (Kultuurikatel).',
    cpd: 'Attending the FWBB2027 gives 20 CPD (Continuing Professional Development) Credits',
    badge: { session: 'Session', social: 'Social', tour: 'Tour' },
    parallelHeading: 'Parallel sessions',
    parallelTba: 'Topics to be announced',
    photoCaption: 'Loodusmaja "Taru" · Vesilennuki 12, Kalamaja / Noblessner, Tallinn · Design: Kavakava Arhitektid · General contractor: Nordecon · Photo: Tõnu Tunnel',
    pdfButton: 'Download Program (PDF)',
    notice: 'All conference sessions take place at Tallinn Creative Hub (Kultuurikatel), Kursi 3, Tallinn. The pre-conference tour departs from the same venue.',
    pdfTitle: 'Forum Wood Building Baltic 2027',
    pdfSubtitle: 'Conference Program',
    pdfMeta: 'Tallinn Creative Hub (Kultuurikatel), Kursi 3, Tallinn · 1–2 February 2027',
    pdfPageLabel: 'Page',
    pdfFileName: 'forum-wood-building-baltic-2027-program.pdf',
    days: [
      {
        full: 'Monday, 1 February 2027',
        slots: [
          { time: '08:00 – 13:00', title: 'Exhibition Setup', type: 'logistics' },
          { time: '10:00 – 13:00', title: 'Pre-Conference Tour — Loodusmaja "Taru", Tallinn', type: 'tour',
            note: 'TARU — one of Europe’s most ambitious timber construction projects and the largest wooden building in Estonia. Guided tour with PhD Jüri Rass. The building houses the Estonian Museum of Natural History and agencies of the Ministry of Climate. Design: Kavakava Arhitektid. General contractor: Nordecon. Meeting point: Tallinn Creative Hub.',
            photo: true },
          { time: '13:00 – 13:45', title: 'Registration, Welcome Coffee & Exhibition Opening', type: 'logistics' },
          { time: '13:45 – 15:45', title: 'Keynote Session — Cauldron Hall', type: 'session',
            note: 'Plenary session.',
            items: [
              { time: '13:45 – 14:00', text: 'Opening by the organizers' },
              { time: '14:00 – 14:45', text: 'Robotics in woodhouse engineering. PhD Tom Svilans, Royal Danish Academy of Fine Arts, Denmark' },
              { time: '14:45 – 15:30', text: 'Hygrothermal performance of timber frame building envelope structures. Prof. Juha Vinha, Tampere University, Finland' },
              { time: '15:30 – 15:45', text: 'Discussion & Questions' },
            ] },
          { time: '15:45 – 16:30', title: 'Tea & Coffee Break, Poster Discussion & Exhibition', type: 'logistics' },
          { time: '16:30 – 18:00', title: 'Parallel Sessions', type: 'session',
            note: 'Cauldron Hall · Small Hall',
            parallelLabel: '',
            parallel: [
              { name: 'Innovation in architecture · Chair: Anna Tommingas', topics: [
                '16:30 – 17:00 · Integrated design: new possibilities in timber architecture. Adam Orliski, Bollinger + Grohmann',
                '17:00 – 17:30 · Innovation in Estonian architecture and construction. Prof. Jürgen Einpaul',
                '17:30 – 18:00 · How national LCA rules influence the environmental assessment of timber buildings: a comparison with practical examples. Anni Oviir',
              ] },
              { name: 'Woodhouse industry · Chair: Liutauras Nekrosius', topics: [
                '16:30 – 17:00 · General contractor’s experience with timber construction. Lauri Tuulberg, Welement',
                '17:00 – 17:30 · Timber5G. Prof. Alar Kuusik, Tallinn University of Technology, Estonia',
                '17:30 – 18:00 · Timber-frame construction: from tradition to the future. Prof. Wolfgang Winter, Vienna University of Technology, Austria',
              ] },
            ] },
          { time: '18:00 – 18:10', title: 'Discussion & Questions, Posters', type: 'logistics' },
          { time: '18:10 – 22:30', title: 'Aperitif & Conference Dinner — Cauldron Hall', type: 'social' },
        ],
      },
      {
        full: 'Tuesday, 2 February 2027',
        slots: [
          { time: '08:30 – 09:00', title: 'Welcome Coffee & Opening of the Indoor Exhibition', type: 'logistics' },
          { time: '09:00 – 10:30', title: 'Parallel Sessions', type: 'session',
            note: 'Cauldron Hall · Small Hall',
            parallelLabel: '',
            parallel: [
              { name: 'Eurocode 5 design · Chair: Alar Just', topics: [
                '09:00 – 09:30 · Eurocode 5 – the 2nd Generation. Dr. Jörg Schänzlin, University of Applied Sciences Biberach, Germany',
                '09:30 – 10:00 · Timber Structures. Dr. Robert Jockwer, TUD Dresden University of Technology, Germany / Tomi Toratti',
                '10:00 – 10:30 · Connections in Fire. Prof. Dr. Alar Just, Tallinn University of Technology, Estonia; Prof. Dr. Andrea Frangi, ETH Zurich, Switzerland',
              ] },
              { name: 'Public buildings · Chair: Antra Viļuma', topics: [
                '09:00 – 09:30 · From Early CLT Projects to ZEB Laboratory: Timber Construction and Research in Trondheim. PhD Lars Gullbrekken, SINTEF, Norway',
                '09:30 – 10:00 · Use of Wood in Prisons. Dr. Karin Sandberg, RISE, Sweden',
                '10:00 – 10:30 · The new moisture safety standard — view of the construction of a timber building. PhD Kristo Kalbe, Tallinn University of Technology, Estonia',
              ] },
            ] },
          { time: '10:30 – 10:45', title: 'Discussion & Questions, Posters', type: 'logistics' },
          { time: '10:45 – 11:30', title: 'Tea & Coffee Break & Exhibition', type: 'logistics' },
          { time: '11:30 – 13:10', title: 'Parallel Sessions', type: 'session',
            note: 'Cauldron Hall · Small Hall',
            parallelLabel: '',
            parallel: [
              { name: 'Fire and water damages · Chair: Alar Just', topics: [
                '11:30 – 12:00 · The impact of wildfires, their ignition, behaviour and consequences to society. PhD Johan Sjöström, RISE, Sweden',
                '12:00 – 12:30 · Dealing with the aftermath of a fire. Prof. Robert McNamee, Linnaeus University, Sweden',
                '12:30 – 13:00 · Insurance cases in wooden buildings: approaches to assessing building damage and its causes. PhD Olof Mundt-Petersen, Swedish Federation of Wood and Furniture Industry / Lund University, Sweden',
              ] },
              { name: 'Valorisation of underused wood · Chair: Anna Tommingas', topics: [
                '11:30 – 12:00 · Residues, demolition wood. PhD Sille Pihkak, Estonian Academy of Arts, Estonia',
                '12:00 – 12:30 · Puuster. PhD Siim Pikker, University of Tartu, Estonia',
                '12:30 – 13:00 · Valorisation of underused wood. Prof. Alar Just, Tallinn University of Technology',
              ] },
            ] },
          { time: '13:00 – 13:10', title: 'Discussion & Questions, Posters', type: 'logistics' },
          { time: '13:10 – 14:00', title: 'Lunch & Exhibition', type: 'logistics' },
          { time: '14:00 – 16:00', title: 'Plenary Session — Case Study, Cauldron Hall', type: 'session',
            note: 'Session Chair: Anna Tommingas',
            items: [
              { time: '14:00 – 14:30', text: 'The first mass timber high-rise building in Estonia – Tartu mnt 84B. Margit Aule, LUMIA Architects, DMT Insenerid OÜ' },
              { time: '14:30 – 15:00', text: 'Deep renovation of heritage building. Prof. Targo Kalamees, Tallinn University of Technology; Arch. Karmo Tõra, ROK-Projekt, Estonia' },
              { time: '15:00 – 15:45', text: 'The rebirth of Notre Dame: roof structure restoration. Gaëtan Genes' },
              { time: '15:45 – 16:00', text: 'Conclusion and outlook' },
            ] },
          { time: '16:30 – 20:00', title: 'Exhibition Dismantling', type: 'logistics' },
        ],
      },
    ],
  },
  speakers: {
    label: 'Speakers',
    title: 'Keynote Speakers & Presenters',
    sub: 'The full speaker lineup will be announced in due course. Below are confirmed keynote speakers.',
    name: 'TBA',
    initials: 'TBA',
    role: 'Keynote Speaker',
    affiliation: 'To be announced',
    topics: [
      'Integrated Design in Timber Construction',
      'Innovation in Wood Building Technology',
      'Sustainable Timber Architecture',
    ],
  },
  exhibition: {
    label: 'Exhibition',
    title: 'Show Your Work to the Industry',
    bannerCaption: 'Loodusmaja "Taru" · Vesilennuki 12, Kalamaja / Noblessner, Tallinn · Design: Kavakava Arhitektid · General contractor: Nordecon · Photo: Tõnu Tunnel',
    lead: 'The 8th Forum Wood Building Baltic includes an accompanying exhibition of selected companies at the forefront of timber construction. The aim is to bridge the academic world with practice — presenting the latest international developments to an audience of architects, engineers, contractors, housing organisations, planners, manufacturers and urban designers.',
    quote: 'Timber is the building material of the future — that will be addressed in this important conference.',
    details: [
      { label: 'Venue',   value: 'Tallinn Creative Hub (Kultuurikatel)' },
      { label: 'Dates',   value: '1–2 February 2027' },
      { label: 'Contact', value: 'hugo.karre@forum-holz.com', href: 'mailto:hugo.karre@forum-holz.com' },
    ],
    floorPlansLabel: 'Venue Floor Plans',
    floorPlans: [
      { name: 'Basement Plan',                 url: 'https://kultuurikatel.ee/static/Katel-kelder_2024_ENG.pdf' },
      { name: '1st Floor / Atrium Plan',        url: 'https://kultuurikatel.ee/static/atrium.pdf' },
      { name: '2nd Floor Plan',                 url: 'https://kultuurikatel.ee/static/II-korrus_2023_ENG.pdf' },
      { name: 'Room Capacities — all rooms',    url: 'https://kultuurikatel.ee/static/KATEL_ruumid_ENG_2025-2.pdf' },
    ],
    ctaLabel: 'Exhibitors & Sponsors',
    ctaTitle: 'Reserve Your Space',
    ctaBody: 'Companies interested in exhibiting are welcome to submit a request to Hugo Karre at Forum Holzbau International.',
    ctaButton: 'Request Exhibition Space',
    contactName: 'Hugo Karre',
    contactOrg: 'Forum Holzbau International',
    contactAddr: 'Auenweg 2, 9813 Möllbrücke, Austria',
    contactPhone: '+43 660 144 20 20',
    downloadsLabel: 'Downloads',
    downloads: [
      { name: 'Exhibitor & Sponsor Packages', url: '/exhibitor-sponsor-packages-2027.pdf' },
      { name: 'Application Form — Exhibition & Sponsoring', url: '/exhibitor-application-form-2027.pdf' },
      { name: 'Exhibitor Information — Set-up & Dismantling', url: '/exhibitor-information-2027.pdf' },
    ],
    packagesLabel: 'Exhibitor & Sponsor Packages',
    packagesTitle: 'Three Ways to Take Part',
    packagesSub: 'All prices are net in EUR; local taxes (e.g. VAT) will be added where applicable.',
    packagesColumns: ['Sponsor', 'Exhibitor', 'Infodesk'],
    packagesPrices: ['€ 2 600', '€ 1 400', '€ 1 000'],
    packagesPriceRowLabel: 'Price (net)',
    packagesRows: [
      { label: 'Exhibition space', values: ['ca. 3 × 2 m', 'ca. 2 × 2 m', 'ca. 1.5 × 1 m'] },
      { label: 'Logo inside the program', values: ['✓', '—', '—'] },
      { label: 'Advertising in the FORUM HOLZBAU newsletter', values: ['3×', '2×', '—'] },
      { label: 'Free tickets (full conference incl. networking dinner)', values: ['3 persons', '2 persons', '1 person'] },
      { label: 'Reduced fee for additional staff', values: ['50 % (165 € / person)', '30 % (230 € / person)', '25 % (250 € / person)'] },
      { label: 'On-screen advertising before breaks', values: ['✓', '—', '—'] },
      { label: 'Advertising page in the digital conference proceedings', values: ['1 page (DIN A4)', '½ page (DIN A4)', '¼ page (DIN A4)'] },
      { label: 'Company name listed in the program', values: ['✓', '✓', '✓'] },
      { label: 'Logo + link from the conference website to your company', values: ['✓', '✓', '✓'] },
      { label: 'Fittings', values: ['table + 2 chairs', 'table + 2 chairs', '1 bar table'] },
    ],
    packagesFootnote: 'Newsletter advertising reaches approx. 18,000 subscribers in German-speaking countries.',
    infoLabel: 'Exhibitor Information',
    infoTitle: 'Set-up, Delivery & Practical Details',
    infoItems: [
      { label: 'Set-up',            value: 'Monday, 1 February 2027, from 08:00' },
      { label: 'Dismantling',       value: 'Tuesday, 2 February 2027, 16:30 – 20:00' },
      { label: 'Delivery',          value: 'To the caretaker (Majatehnik), +372 5919 6619 — marked "Wood Building Forum"' },
      { label: 'Delivery address',  value: 'Tallinn Creative Hub, Kursi 3, 10415 Tallinn, Estonia' },
      { label: 'Venue contact',     value: 'Tel +372 5620 1115 · info@kultuurikatel.ee' },
      { label: 'Wi-Fi',             value: 'Free of charge throughout the venue' },
      { label: 'Parking',           value: 'Nearby the venue (charges apply)' },
      { label: 'Program listing',   value: 'Company name in the program is only possible with a timely application' },
      { label: 'Advertisement page', value: 'Must be sent 3 weeks before the event' },
    ],
  },
  registration: {
    label: 'Registration',
    title: 'Secure Your Seat',
    sub: 'All rates include 24% local VAT. Registration is open via Fienta Ticketing.',
    deadlines: [
      { label: 'Early Bird', date: 'Until 20 December 2026' },
      { label: 'Regular',    date: '21 December 2026 – 20 January 2027' },
      { label: 'On-site',    date: '21 Jan – 2 Feb 2027' },
    ],
    tableHeaders: { category: 'Category', eb: 'Early Bird', reg: 'Regular', on: 'On-site' },
    categories: {
      day1: 'Conference — 1 Day',
      day1rec: 'Conference — 1 Day + Reception',
      day2: 'Conference — 2 Days',
      day2rec: 'Conference — 2 Days + Reception',
      pkg1: '5-pax Package — Conference + Reception (1 day)',
      pkg2: '5-pax Package — Conference + Reception (2 days)',
      student: 'Student / Academic (1 or 2 days, incl. Reception)',
      reception: 'Conference Reception only (1 Feb)',
    },
    paymentTitle: 'Payment',
    payA: 'Registration and payments are processed by ',
    payBold: 'Fienta Ticketing OÜ',
    payB: '. Invoices — both e-invoice and PDF — are issued automatically. Delegates also receive a Tallinn public transport pass (pending final confirmation) for 30 Jan – 5 Feb 2027.',
    payNote: 'Secure payment via card, bank transfer, or invoice upon registration.',
    ctaLabel: 'Registration Open',
    ctaTitle: 'Ready to Register?',
    ctaBody: 'Secure your place via Fienta. Instant confirmation and invoice included.',
    ctaButton: 'Register Now',
    perks: [
      'Secure online payment',
      'Instant confirmation email',
      'Automatic invoice (e-invoice or PDF)',
      'Tallinn public transport pass (pending final confirmation)',
    ],
  },
  destination: {
    label: 'Destination',
    title: 'Tallinn, Estonia',
    cityCaption: 'Tallinn Old Town at sunrise · Photo: Hendrik Mändla · CC BY-SA 4.0',
    sub: 'A UNESCO-listed medieval capital combined with cutting-edge digital innovation — the perfect setting for an international conference.',
    highlights: [
      { tag: 'Heritage', title: 'UNESCO Old Town',     body: 'A medieval gem and UNESCO World Heritage Site, just steps from the venue.' },
      { tag: 'Culture',  title: 'Kadriorg District',   body: 'Imperial palaces, lush parks and KUMU — Estonia\'s premier art institution.' },
      { tag: 'Design',   title: 'Kalamaja Quarter',    body: 'Bohemian neighbourhood famous for its colourful wooden architecture.' },
      { tag: 'Food',     title: 'Culinary Scene',      body: 'A thriving restaurant culture from traditional Estonian fare to world-class fine dining.' },
      { tag: 'Digital',  title: 'Most Digital Nation', body: 'Estonia leads Europe in digital governance — fast Wi-Fi everywhere, e-residency available.' },
      { tag: 'Winter',   title: 'February in Tallinn', body: 'Snow-dusted cobblestones, cosy bars and crisp Baltic air — the city is magical in winter.' },
    ],
    transportHeading: 'Getting to Tallinn',
    transport: [
      { label: 'Plane', title: 'By Plane',          body: 'Lennart Meri Tallinn Airport — just 4 km from the city centre. Named the most enjoyable airport in Europe by ACI in 2025. A direct tram to the venue opens in 2027.' },
      { label: 'Ferry', title: 'By Ferry',          body: 'Regular connections to Helsinki (from 2 h, several daily) and Stockholm (overnight). The passenger port is approx. 1 km from Kultuurikatel.' },
      { label: 'Bus',   title: 'By Bus & Car',      body: 'International bus routes serve Tallinn Central Bus Station. The city is also accessible by car from Riga, Vilnius, and Helsinki via ferry.' },
      { label: 'Tram',  title: 'Public Transport',  body: 'Delegates receive FREE public transport passes Jan 30 – Feb 5, 2027, supported by the City of Tallinn. A new tram line from the airport opens in 2027.' },
    ],
    venueHeading: 'Conference Venue',
    venueCaption: 'Tallinn Creative Hub (Kultuurikatel) · Photo: Liilia Moroz · CC BY-SA 4.0',
    venueName: 'Tallinn Creative Hub',
    venueParen: '(Kultuurikatel)',
    venueAddr: 'Kursi 3, 10415 Tallinn, Estonia',
    venueBody: 'A multifunctional creative centre within walking distance of the Old Town and most city-centre hotels. Well-served by public transport and directly connected to the new 2027 tram line.',
    venueWebsite: 'Kultuurikatel Website',
    visitTallinn: 'Visit Tallinn',
    accommodationTitle: 'Accommodation',
    accommodationA: 'Special hotel rates have been negotiated for 30 January – 5 February 2027. Details will be published closer to the event. Most conference hotels are within walking distance of the venue. More inspiration at ',
    accommodationB: '.',
  },
  contact: {
    label: 'Contact',
    title: 'Get in Touch',
    sub: 'Reach the relevant team for program, exhibition or organisational enquiries.',
    headshotNote: 'Profile photos will be added once confirmed by each contact. If you are listed here and would like to add a photo, please send it to the organisers.',
    groups: [
      {
        group: 'Conference Chairs',
        people: [
          { name: 'Targo Kalamees', title: 'Professor of Building Physics', org: 'Tallinn University of Technology', addr: 'Ehitajate tee 5, 19086 Tallinn' },
          { name: 'Alar Just',      title: 'Professor of Timber Structures', org: 'Tallinn University of Technology', addr: 'Ehitajate tee 5, 19086 Tallinn' },
        ],
      },
      {
        group: 'Estonian Academy of Arts',
        people: [
          { name: 'Anna Tommingas', title: 'Manager, Timber Architecture Research Center PAKK', org: 'Estonian Academy of Arts', addr: 'Põhja puiestee 7, 10412 Tallinn' },
          { name: 'Sille Pihlak',   title: 'Dean, Faculty of Architecture',                    org: 'Estonian Academy of Arts', addr: 'Põhja puiestee 7, 10412 Tallinn' },
        ],
      },
      {
        group: 'Organisation',
        people: [
          { name: 'Mariann Lugus', title: 'Organisational Coordinator', org: 'Tallinn University of Technology', addr: 'Ehitajate tee 5, 19086 Tallinn', email: 'mariann.lugus@taltech.ee' },
        ],
      },
      {
        group: 'Exhibition',
        people: [
          { name: 'Hugo Karre', title: 'Exhibition Manager', org: 'Forum Holzbau International', addr: 'Auenweg 2, 9813 Möllbrücke, Austria', phone: '+43 660 144 20 20', email: 'hugo.karre@forum-holz.com' },
        ],
      },
    ],
    fhTitle: 'Forum Holzbau International',
    fhBody: 'Learn more about the full international Forum Holzbau conference series.',
    fhButton: 'forum-holzbau.com',
  },
  footer: {
    tagline: '8th Forum Wood Building Baltic · 1–2 February 2027 · Tallinn, Estonia',
    venue: 'Tallinn Creative Hub (Kultuurikatel)',
    photoCredit1: 'Photography: Tõnu Tunnel · Loodusmaja "Taru", Tallinn',
    photoCredit2: 'Design: Kavakava Arhitektid · General contractor: Nordecon',
    colConference: 'Conference',
    colVisit: 'Visit',
    colOrganisation: 'Organisation',
    rights: 'Forum Wood Building Baltic. All rights reserved.',
    seriesA: 'Part of the ',
    seriesBold: 'Forum Holzbau',
    seriesB: ' international conference series.',
    partnersLabel: 'Organisers & Partners',
    partnersUrl: 'https://www.forum-holzbau.com/baltic/',
    partnersUrlLabel: 'Forum Holzbau',
  },
};

const et = {
  nav: {
    home: 'Avaleht', about: 'Konverentsist', program: 'Programm', speakers: 'Esinejad',
    exhibition: 'Näitus', registration: 'Registreerimine', destination: 'Sihtkoht',
    contact: 'Kontakt', register: 'Registreeru', language: 'Keel',
    menu: 'Menüü', close: 'Sulge',
  },
  hero: {
    edition: '8. Forum Wood Building Baltic 2027',
    dateLabel: 'Kuupäev', dateValue: '1.–2. veebruar 2027',
    venueLabel: 'Toimumiskoht', venueValue: 'Tallinn Creative Hub, Eesti',
    theme: 'Integreeritud projekteerimine — kus inseneriteadus ja arhitektuur nihutavad puitkonstruktsioonide piire',
    registerSoon: 'Registreeru',
    viewProgram: 'Vaata programmi',
    addToCalendar: 'Lisa kalendrisse',
    googleCalendar: 'Google Calendar',
    downloadIcs: 'Laadi alla .ics fail',
    outlook: 'Outlook / iCal',
    photoCaption: 'Loodusmaja "Taru", Tallinn · Foto: Tõnu Tunnel · Peatöövõtja: Nordecon',
    partnersLabel: 'Korraldajad ja partnerid',
    icsSummary: 'Forum Wood Building Baltic 2027',
    icsLocation: 'Tallinn Creative Hub (Kultuurikatel), Kursi 3, Tallinn, Eesti',
    icsDescription: '8. Forum Wood Building Baltic puitehituse konverents.',
  },
  about: {
    label: 'Konverentsist',
    title: 'Läänemere piirkonna juhtiv puitehituse konverents',
    leadA: 'Forum Wood Building Baltic (FWBB) käsitleb tootmiseks ja kokkupanekuks projekteerimist, ehitusfüüsikat, energiatõhusust, tuleohutust ja puitkonstruktsioone. See on osa rahvusvahelisest ',
    leadBold: 'Forum Holzbau',
    leadB: ' organisatsioonist — juhtivate ülikoolide platvormist teadmiste ja tehnoloogia edastamiseks puitehituses, mis asutati enam kui 28 aastat tagasi.',
    themeA: 'FWBB 2027 läbiv teema on ',
    themeBold: 'integreeritud projekteerimine',
    themeB: ' — kus inseneriteadus ja arhitektuur koostöös nihutavad puitehituses võimaliku piire.',
    venueLabel: 'Konverentsi toimumiskoht',
    venueName: 'Tallinn Creative Hub',
    venueParen: '(Kultuurikatel)',
    address: 'Kursi 3, 10415 Tallinn, Eesti',
    mapLink: 'Vaata Google Mapsis',
    stats: [
      { value: '8.',  label: 'Forum Wood Building Baltic 2027' },
      { value: '28+', label: 'aastat Forum Holzbaut' },
      { value: '3',   label: 'Läänemere riiki' },
      { value: '2',   label: 'konverentsipäeva' },
    ],
    previousLabel: 'Eelnevad konverentsid',
    previous: [
      { year: '2024', info: '27.–28. veebr · Tallinn', url: 'https://taltech.ee/en/events/forum-wood-building-baltic-2024' },
      { year: '2025', info: '24.–25. apr · Riia',      url: 'https://forumwoodbuilding.rtu.lv/' },
      { year: '2026', info: '26.–27. veebr · Vilnius', url: 'https://conferences.vilniustech.lt/index.php/FWBB' },
    ],
    photoCredit: 'Loodusmaja "Taru", Tallinn · Foto: Tõnu Tunnel · Peatöövõtja: Nordecon',
    partnersLabel: 'Korraldajad ja partnerid',
  },
  partnerRoles: {
    taltech: 'Korraldaja', eka: 'Kaaskorraldaja', forumholzbau: 'Rahvusvaheline partner',
    woodhouse: 'Partner', tallinn: 'Sihtkoha partner',
  },
  program: {
    label: 'Ajakava',
    title: 'Konverentsi programm',
    sub: 'Kaks päeva ettekandeid, tehnilisi sessioone, näitust ja suhtlemist Tallinn Creative Hubis (Kultuurikatel).',
    cpd: 'FWBB2027-l osalemine annab 20 CPD (edasise kutsealase arengu) ainepunkti.',
    badge: { session: 'Sessioon', social: 'Seltskondlik', tour: 'Ekskursioon' },
    parallelHeading: 'Paralleelsessioonid',
    parallelTba: 'Teemad täpsustuvad',
    photoCaption: 'Loodusmaja "Taru" · Vesilennuki 12, Kalamaja / Noblessner, Tallinn · Projekteerija: Kavakava Arhitektid · Peatöövõtja: Nordecon · Foto: Tõnu Tunnel',
    pdfButton: 'Laadi programm alla (PDF)',
    notice: 'Kõik konverentsi sessioonid toimuvad Tallinn Creative Hubis (Kultuurikatel), Kursi 3, Tallinn. Eelkonverentsi ekskursioon algab samast kohast.',
    pdfTitle: 'Forum Wood Building Baltic 2027',
    pdfSubtitle: 'Konverentsi programm',
    pdfMeta: 'Tallinn Creative Hub (Kultuurikatel), Kursi 3, Tallinn · 1.–2. veebruar 2027',
    pdfPageLabel: 'Lk',
    pdfFileName: 'forum-wood-building-baltic-2027-programm.pdf',
    days: [
      {
        full: 'Esmaspäev, 1. veebruar 2027',
        slots: [
          { time: '08:00 – 13:00', title: 'Näituse ülesseadmine', type: 'logistics' },
          { time: '10:00 – 13:00', title: 'Eelkonverentsi ekskursioon — Loodusmaja "Taru", Tallinn', type: 'tour',
            note: 'TARU — üks Euroopa ambitsioonikamaid puitkonstruktsiooniprojekte ja Eesti suurim puithoone. Giidiga ekskursioon, PhD Jüri Rass. Hoones asuvad Eesti Loodusmuuseum ja Kliimaministeeriumi asutused. Projekteerija: Kavakava Arhitektid. Peatöövõtja: Nordecon. Kogunemiskoht: Tallinn Creative Hub.',
            photo: true },
          { time: '13:00 – 13:45', title: 'Registreerimine, tervituskohv ja näituse avamine', type: 'logistics' },
          { time: '13:45 – 15:45', title: 'Põhisessioon — Cauldron Hall', type: 'session',
            note: 'Pleenaarsessioon.',
            items: [
              { time: '13:45 – 14:00', text: 'Avamine korraldajate poolt' },
              { time: '14:00 – 14:45', text: 'Robootika puitmajaehituses. PhD Tom Svilans, Kuninglik Taani Kunstiakadeemia, Taani' },
              { time: '14:45 – 15:30', text: 'Puitkarkasshoone välispiirete hügrotermiline käitumine. Prof. Juha Vinha, Tampere Ülikool, Soome' },
              { time: '15:30 – 15:45', text: 'Diskussioon ja küsimused' },
            ] },
          { time: '15:45 – 16:30', title: 'Tee- ja kohvipaus, posterettekanded ja näitus', type: 'logistics' },
          { time: '16:30 – 18:00', title: 'Paralleelsessioonid', type: 'session',
            note: 'Cauldron Hall · Small Hall',
            parallelLabel: '',
            parallel: [
              { name: 'Arhitektuuri innovatsioon · Juhataja: Anna Tommingas', topics: [
                '16:30 – 17:00 · Integreeritud projekteerimine: uued võimalused puitarhitektuuris. Adam Orliski, Bollinger + Grohmann',
                '17:00 – 17:30 · Innovatsioon Eesti arhitektuuris ja ehituses. Prof. Jürgen Einpaul',
                '17:30 – 18:00 · Kuidas riiklikud LCA-reeglid mõjutavad puitmajade keskkonnahinnangut: võrdlus praktiliste näidetega. Anni Oviir',
              ] },
              { name: 'Puitmajatööstus · Juhataja: Liutauras Nekrosius', topics: [
                '16:30 – 17:00 · Peatöövõtja kogemus puitkonstruktsioonidega. Lauri Tuulberg, Welement',
                '17:00 – 17:30 · Timber5G. Prof. Alar Kuusik, Tallinna Tehnikaülikool, Eesti',
                '17:30 – 18:00 · Puitkarkass-ehitus: traditsioonist tulevikku. Prof. Wolfgang Winter, Viini Tehnikaülikool, Austria',
              ] },
            ] },
          { time: '18:00 – 18:10', title: 'Diskussioon ja küsimused, posterid', type: 'logistics' },
          { time: '18:10 – 22:30', title: 'Aperitiiv ja konverentsiõhtusöök — Cauldron Hall', type: 'social' },
        ],
      },
      {
        full: 'Teisipäev, 2. veebruar 2027',
        slots: [
          { time: '08:30 – 09:00', title: 'Tervituskohv ja sisenäituse avamine', type: 'logistics' },
          { time: '09:00 – 10:30', title: 'Paralleelsessioonid', type: 'session',
            note: 'Cauldron Hall · Small Hall',
            parallelLabel: '',
            parallel: [
              { name: 'Eurokoodeks 5 projekteerimine · Juhataja: Alar Just', topics: [
                '09:00 – 09:30 · Eurokoodeks 5 – 2. põlvkond. Dr. Jörg Schänzlin, Biberachi Rakenduskõrgkool, Saksamaa',
                '09:30 – 10:00 · Puitkonstruktsioonid. Dr. Robert Jockwer, TUD Dresdeni Tehnikaülikool, Saksamaa / Tomi Toratti',
                '10:00 – 10:30 · Ühendused tules. Prof. Dr. Alar Just, Tallinna Tehnikaülikool, Eesti; Prof. Dr. Andrea Frangi, ETH Zürich, Šveits',
              ] },
              { name: 'Avalikud hooned · Juhataja: Antra Viļuma', topics: [
                '09:00 – 09:30 · Varajastest CLT-projektidest ZEB laborini: puitkonstruktsioonid ja teadustöö Trondheimis. PhD Lars Gullbrekken, SINTEF, Norra',
                '09:30 – 10:00 · Puidu kasutamine vanglates. Dr. Karin Sandberg, RISE, Rootsi',
                '10:00 – 10:30 · Uus niiskusohutuse standard — vaade puithoone ehitamisele. PhD Kristo Kalbe, Tallinna Tehnikaülikool, Eesti',
              ] },
            ] },
          { time: '10:30 – 10:45', title: 'Diskussioon ja küsimused, posterid', type: 'logistics' },
          { time: '10:45 – 11:30', title: 'Tee- ja kohvipaus ning näitus', type: 'logistics' },
          { time: '11:30 – 13:10', title: 'Paralleelsessioonid', type: 'session',
            note: 'Cauldron Hall · Small Hall',
            parallelLabel: '',
            parallel: [
              { name: 'Tule- ja veekahjustused · Juhataja: Alar Just', topics: [
                '11:30 – 12:00 · Metsapõlengute mõju, süttimine, käitumine ja tagajärjed ühiskonnale. PhD Johan Sjöström, RISE, Rootsi',
                '12:00 – 12:30 · Tulekahju tagajärgedega tegelemine. Prof. Robert McNamee, Linnaeuse Ülikool, Rootsi',
                '12:30 – 13:00 · Kindlustusjuhtumid puithoonetes: lähenemised hoonekahjustuste hindamisele ja nende põhjustele. PhD Olof Mundt-Petersen, Rootsi Puidu- ja Mööblitööstuse Liit / Lundi Ülikool, Rootsi',
              ] },
              { name: 'Alakasutatud puidu väärindamine · Juhataja: Anna Tommingas', topics: [
                '11:30 – 12:00 · Jäägid, lammutuspuit. PhD Sille Pihkak, Eesti Kunstiakadeemia, Eesti',
                '12:00 – 12:30 · Puuster. PhD Siim Pikker, Tartu Ülikool, Eesti',
                '12:30 – 13:00 · Alakasutatud puidu väärindamine. Prof. Alar Just, Tallinna Tehnikaülikool',
              ] },
            ] },
          { time: '13:00 – 13:10', title: 'Diskussioon ja küsimused, posterid', type: 'logistics' },
          { time: '13:10 – 14:00', title: 'Lõunasöök ja näitus', type: 'logistics' },
          { time: '14:00 – 16:00', title: 'Pleenaarsessioon — juhtumiuuring, Cauldron Hall', type: 'session',
            note: 'Sessiooni juhataja: Anna Tommingas',
            items: [
              { time: '14:00 – 14:30', text: 'Esimene massiivpuidust kõrghoone Eestis – Tartu mnt 84B. Margit Aule, LUMIA Architects, DMT Insenerid OÜ' },
              { time: '14:30 – 15:00', text: 'Pärandhoone süvarenoveerimine. Prof. Targo Kalamees, Tallinna Tehnikaülikool; Arh. Karmo Tõra, ROK-Projekt, Eesti' },
              { time: '15:00 – 15:45', text: 'Notre Dame’i taassünd: katusekonstruktsiooni taastamine. Gaëtan Genes' },
              { time: '15:45 – 16:00', text: 'Kokkuvõte ja edasised väljavaated' },
            ] },
          { time: '16:30 – 20:00', title: 'Näituse lammutamine', type: 'logistics' },
        ],
      },
    ],
  },
  speakers: {
    label: 'Esinejad',
    title: 'Põhiesinejad ja ettekandjad',
    sub: 'Täpne esinejate nimekiri avaldatakse hiljem. Allpool on kinnitatud põhiesinejad.',
    name: 'TBA',
    initials: 'TBA',
    role: 'Põhiesineja',
    affiliation: 'Täpsustub',
    topics: [
      'Integreeritud projekteerimine puitehituses',
      'Innovatsioon puitkonstruktsioonide tehnoloogias',
      'Jätkusuutlik puitarhitektuur',
    ],
  },
  exhibition: {
    label: 'Näitus',
    title: 'Näita oma tööd valdkonnale',
    bannerCaption: 'Loodusmaja "Taru" · Vesilennuki 12, Kalamaja / Noblessner, Tallinn · Projekteerija: Kavakava Arhitektid · Peatöövõtja: Nordecon · Foto: Tõnu Tunnel',
    lead: '8. Forum Wood Building Baltic hõlmab valitud ettevõtete näitust, mis toob kokku puitehituse tipptasemel tegijad. Eesmärk on luua sild akadeemilise maailma ja praktika vahel, tutvustades uusimaid rahvusvahelisi arenguid arhitektidele, inseneridele, ehitajatele, elamuorganisatsioonidele, planeerijatele, tootjatele ja linnadisaineritele.',
    quote: 'Puit on tuleviku ehitusmaterjal — seda käsitlebki see oluline konverents.',
    details: [
      { label: 'Toimumiskoht', value: 'Tallinn Creative Hub (Kultuurikatel)' },
      { label: 'Kuupäevad',    value: '1.–2. veebruar 2027' },
      { label: 'Kontakt',      value: 'hugo.karre@forum-holz.com', href: 'mailto:hugo.karre@forum-holz.com' },
    ],
    floorPlansLabel: 'Toimumiskoha plaanid',
    floorPlans: [
      { name: 'Keldrikorruse plaan',            url: 'https://kultuurikatel.ee/static/Katel-kelder_2024_ENG.pdf' },
      { name: 'Esimese korruse / aatriumi plaan', url: 'https://kultuurikatel.ee/static/atrium.pdf' },
      { name: 'Teise korruse plaan',            url: 'https://kultuurikatel.ee/static/II-korrus_2023_ENG.pdf' },
      { name: 'Ruumide mahutavus',              url: 'https://kultuurikatel.ee/static/KATEL_ruumid_ENG_2025-2.pdf' },
    ],
    ctaLabel: 'Näitajad ja sponsorid',
    ctaTitle: 'Broneeri oma pind',
    ctaBody: 'Ettevõtted, kes soovivad eksponeerida, võivad saata päringu Hugo Karrele Forum Holzbau Internationalis.',
    ctaButton: 'Küsi näitusepinda',
    contactName: 'Hugo Karre',
    contactOrg: 'Forum Holzbau International',
    contactAddr: 'Auenweg 2, 9813 Möllbrücke, Austria',
    contactPhone: '+43 660 144 20 20',
    downloadsLabel: 'Allalaadimised',
    downloads: [
      { name: 'Näitaja ja sponsori paketid', url: '/exhibitor-sponsor-packages-2027.pdf' },
      { name: 'Taotlusvorm — näitus ja sponsorlus', url: '/exhibitor-application-form-2027.pdf' },
      { name: 'Näitaja info — ülesseadmine ja mahavõtmine', url: '/exhibitor-information-2027.pdf' },
    ],
    packagesLabel: 'Näitaja ja sponsori paketid',
    packagesTitle: 'Kolm võimalust osaleda',
    packagesSub: 'Kõik hinnad on netohinnad eurodes; kohalikud maksud (nt käibemaks) lisanduvad, kui need kohalduvad.',
    packagesColumns: ['Sponsor', 'Näitaja', 'Infolaud'],
    packagesPrices: ['€ 2 600', '€ 1 400', '€ 1 000'],
    packagesPriceRowLabel: 'Hind (neto)',
    packagesRows: [
      { label: 'Näitusepind', values: ['ca 3 × 2 m', 'ca 2 × 2 m', 'ca 1,5 × 1 m'] },
      { label: 'Logo programmis', values: ['✓', '—', '—'] },
      { label: 'Reklaam FORUM HOLZBAU uudiskirjas', values: ['3×', '2×', '—'] },
      { label: 'Tasuta pääsmed (kogu konverents, sh võrgustumisõhtusöök)', values: ['3 isikut', '2 isikut', '1 isik'] },
      { label: 'Soodustus lisatöötajatele', values: ['50 % (165 € / isik)', '30 % (230 € / isik)', '25 % (250 € / isik)'] },
      { label: 'Reklaam ekraanil vaheaegade eel', values: ['✓', '—', '—'] },
      { label: 'Reklaamilehekülg digitaalses konverentsikogumikus', values: ['1 lk (DIN A4)', '½ lk (DIN A4)', '¼ lk (DIN A4)'] },
      { label: 'Ettevõtte nimi programmis', values: ['✓', '✓', '✓'] },
      { label: 'Logo + link konverentsi kodulehelt teie ettevõttele', values: ['✓', '✓', '✓'] },
      { label: 'Sisustus', values: ['laud + 2 tooli', 'laud + 2 tooli', '1 baarilaud'] },
    ],
    packagesFootnote: 'Uudiskirja reklaam jõuab ligikaudu 18 000 tellijani saksakeelsetes riikides.',
    infoLabel: 'Näitaja info',
    infoTitle: 'Ülesseadmine, kohaletoimetamine ja praktilised üksikasjad',
    infoItems: [
      { label: 'Ülesseadmine',       value: 'Esmaspäev, 1. veebruar 2027, alates 08:00' },
      { label: 'Mahavõtmine',        value: 'Teisipäev, 2. veebruar 2027, 16:30 – 20:00' },
      { label: 'Kohaletoimetamine',  value: 'Maja tehnikule (Majatehnik), +372 5919 6619 — märkusega "Wood Building Forum"' },
      { label: 'Tarneaadress',       value: 'Tallinn Creative Hub, Kursi 3, 10415 Tallinn, Eesti' },
      { label: 'Toimumiskoha kontakt', value: 'Tel +372 5620 1115 · info@kultuurikatel.ee' },
      { label: 'Wi-Fi',              value: 'Tasuta kogu toimumiskohas' },
      { label: 'Parkimine',          value: 'Toimumiskoha lähedal (tasuline)' },
      { label: 'Nimetamine programmis', value: 'Ettevõtte nimi programmis on võimalik ainult õigeaegse taotluse korral' },
      { label: 'Reklaamilehekülg',   value: 'Tuleb saata 3 nädalat enne üritust' },
    ],
  },
  registration: {
    label: 'Registreerimine',
    title: 'Kindlusta oma koht',
    sub: 'Kõik hinnad sisaldavad 24% kohalikku käibemaksu. Registreerimine on avatud Fienta kaudu.',
    deadlines: [
      { label: 'Varajane registreerimine', date: 'Kuni 20. detsember 2026' },
      { label: 'Tavahind',                 date: '21. detsember 2026 – 20. jaanuar 2027' },
      { label: 'Kohapeal',                 date: '21. jaanuar – 2. veebruar 2027' },
    ],
    tableHeaders: { category: 'Kategooria', eb: 'Varajane', reg: 'Tavahind', on: 'Kohapeal' },
    categories: {
      day1: 'Konverents — 1 päev',
      day1rec: 'Konverents — 1 päev + vastuvõtt',
      day2: 'Konverents — 2 päeva',
      day2rec: 'Konverents — 2 päeva + vastuvõtt',
      pkg1: '5 osaleja pakett — konverents + vastuvõtt (1 päev)',
      pkg2: '5 osaleja pakett — konverents + vastuvõtt (2 päeva)',
      student: 'Üliõpilane / akadeemiline töötaja (1 või 2 päeva, sisaldab vastuvõttu)',
      reception: 'Ainult konverentsi vastuvõtt (1. veebruar)',
    },
    paymentTitle: 'Maksmine',
    payA: 'Registreerimise ja maksed korraldab ',
    payBold: 'Fienta Ticketing OÜ',
    payB: '. Arved — nii e-arved kui PDF-arved — väljastatakse automaatselt. Osalejad saavad ka Tallinna ühistranspordi pileti (lõplik kinnitus veel ootel) perioodiks 30. jaanuar – 5. veebruar 2027.',
    payNote: 'Turvaline maksmine kaardiga, pangaülekandega või arve alusel registreerimisel.',
    ctaLabel: 'Registreerimine avatud',
    ctaTitle: 'Valmis registreeruma?',
    ctaBody: 'Kindlusta oma koht Fienta kaudu. Kinnitus ja arve saadetakse kohe.',
    ctaButton: 'Registreeru kohe',
    perks: [
      'Turvaline veebimaksmine',
      'Kohene kinnituskiri',
      'Automaatne arve (e-arve või PDF)',
      'Tallinna ühistranspordi pilet (lõplik kinnitus ootel)',
    ],
  },
  destination: {
    label: 'Sihtkoht',
    title: 'Tallinn, Eesti',
    cityCaption: 'Tallinna vanalinn päikesetõusul · Foto: Hendrik Mändla · CC BY-SA 4.0',
    sub: 'UNESCO maailmapärandi nimekirja kuuluv keskaegne pealinn koos tipptasemel digitaalse innovatsiooniga — ideaalne keskkond rahvusvaheliseks konverentsiks.',
    highlights: [
      { tag: 'Pärand',   title: 'UNESCO vanalinn',      body: 'Keskaegne pärl ja UNESCO maailmapärandi objekt vaid mõne sammu kaugusel toimumiskohast.' },
      { tag: 'Kultuur',  title: 'Kadrioru piirkond',    body: 'Keiserlikud paleed, haljastus ja KUMU — Eesti peamine kunstimuuseum.' },
      { tag: 'Disain',   title: 'Kalamaja linnaosa',    body: 'Boheemlaslik linnaosa, mis on tuntud värvilise puuarhitektuuri poolest.' },
      { tag: 'Toit',     title: 'Kulinaaria',           body: 'Elav restoranikultuur traditsioonilisest Eesti köögist maailmatasemel fine dininguni.' },
      { tag: 'Digiriik', title: 'Kõige digitaalsem riik', body: 'Eesti on Euroopa e-valitsemise liider — kiire Wi-Fi kõikjal, e-residentsus saadaval.' },
      { tag: 'Talv',     title: 'Veebruar Tallinnas',   body: 'Lumised munakiviteed, hubased baarid ja värske Läänemere õhk — talvel on linn võluv.' },
    ],
    transportHeading: 'Kuidas Tallinna jõuda',
    transport: [
      { label: 'Lennuk', title: 'Lennukiga',          body: 'Lennart Meri Tallinna lennujaam on kesklinnast vaid 4 km kaugusel. ACI nimetas selle 2025. aastal Euroopa meeldivaimaks lennujaamaks. Otsetramm toimumiskohta avatakse 2027. aastal.' },
      { label: 'Praam',  title: 'Praamiga',           body: 'Regulaarsed ühendused Helsingiga (alates 2 h, mitu korda päevas) ja Stockholmiga (ööühendus). Reisijasadam on Kultuurikatlast ligikaudu 1 km kaugusel.' },
      { label: 'Buss',   title: 'Bussi ja autoga',    body: 'Tallinna bussijaama teenindavad rahvusvahelised bussiliinid. Linna saab ka autoga Riiast, Vilniusest ja Helsingist praamiga.' },
      { label: 'Tramm',  title: 'Ühistransport',      body: 'Osalejad saavad TASUTA ühistranspordipileti perioodiks 30. jaanuar – 5. veebruar 2027, mida toetab Tallinna linn. Uus trammiliin lennujaamast avatakse 2027. aastal.' },
    ],
    venueHeading: 'Konverentsi toimumiskoht',
    venueCaption: 'Tallinn Creative Hub (Kultuurikatel) · Foto: Liilia Moroz · CC BY-SA 4.0',
    venueName: 'Tallinn Creative Hub',
    venueParen: '(Kultuurikatel)',
    venueAddr: 'Kursi 3, 10415 Tallinn, Eesti',
    venueBody: 'Mitmekülgne loomekeskus, mis asub vanalinnast ja enamikust kesklinnahotellidest jalutuskäigu kaugusel. Hästi ühendatud ühistranspordiga ja otseühenduses 2027. aastal avatava uue trammiliiniga.',
    venueWebsite: 'Kultuurikatla veebileht',
    visitTallinn: 'Külasta Tallinna',
    accommodationTitle: 'Majutus',
    accommodationA: 'Konverentsi jaoks on kokku lepitud erihinnad hotellides perioodiks 30. jaanuar – 5. veebruar 2027. Üksikasjad avaldatakse enne üritust. Enamik konverentsihotelle on toimumiskohast jalutuskäigu kaugusel. Rohkem inspiratsiooni: ',
    accommodationB: '.',
  },
  contact: {
    label: 'Kontakt',
    title: 'Võta ühendust',
    sub: 'Pöördu vastava meeskonna poole programmi, näituse või korralduslike küsimustega.',
    headshotNote: 'Profiilifotod lisatakse pärast iga kontaktisiku kinnitust. Kui oled siin loetletud ja soovid fotot lisada, saada see korraldajatele.',
    groups: [
      {
        group: 'Konverentsi juhid',
        people: [
          { name: 'Targo Kalamees', title: 'Ehitusfüüsika professor', org: 'Tallinna Tehnikaülikool', addr: 'Ehitajate tee 5, 19086 Tallinn' },
          { name: 'Alar Just',      title: 'Puitkonstruktsioonide professor', org: 'Tallinna Tehnikaülikool', addr: 'Ehitajate tee 5, 19086 Tallinn' },
        ],
      },
      {
        group: 'Eesti Kunstiakadeemia',
        people: [
          { name: 'Anna Tommingas', title: 'Puiduarhitektuuri teaduskeskuse PAKK juht', org: 'Eesti Kunstiakadeemia', addr: 'Põhja puiestee 7, 10412 Tallinn' },
          { name: 'Sille Pihlak',   title: 'Arhitektuuriteaduskonna dekaan',            org: 'Eesti Kunstiakadeemia', addr: 'Põhja puiestee 7, 10412 Tallinn' },
        ],
      },
      {
        group: 'Korraldus',
        people: [
          { name: 'Mariann Lugus', title: 'Korralduskoordinaator', org: 'Tallinna Tehnikaülikool', addr: 'Ehitajate tee 5, 19086 Tallinn', email: 'mariann.lugus@taltech.ee' },
        ],
      },
      {
        group: 'Näitus',
        people: [
          { name: 'Hugo Karre', title: 'Näituse juht', org: 'Forum Holzbau International', addr: 'Auenweg 2, 9813 Möllbrücke, Austria', phone: '+43 660 144 20 20', email: 'hugo.karre@forum-holz.com' },
        ],
      },
    ],
    fhTitle: 'Forum Holzbau International',
    fhBody: 'Loe lähemalt Forum Holzbau rahvusvahelisest konverentside sarjast.',
    fhButton: 'forum-holzbau.com',
  },
  footer: {
    tagline: '8. Forum Wood Building Baltic · 1.–2. veebruar 2027 · Tallinn, Eesti',
    venue: 'Tallinn Creative Hub (Kultuurikatel)',
    photoCredit1: 'Fotod: Tõnu Tunnel · Loodusmaja "Taru", Tallinn',
    photoCredit2: 'Projekteerija: Kavakava Arhitektid · Peatöövõtja: Nordecon',
    colConference: 'Konverents',
    colVisit: 'Külasta',
    colOrganisation: 'Korraldus',
    rights: 'Forum Wood Building Baltic. Kõik õigused kaitstud.',
    seriesA: 'Osa ',
    seriesBold: 'Forum Holzbau',
    seriesB: ' rahvusvahelisest konverentside sarjast.',
    partnersLabel: 'Korraldajad ja partnerid',
    partnersUrl: 'https://www.forum-holzbau.com/baltic/',
    partnersUrlLabel: 'Forum Holzbau',
  },
};

/* Merge the editable content (JSON, managed via CMS) over the built-in defaults.
   - plain values / arrays are replaced by the editable value when present
   - nested objects are merged field by field, so unspecified keys fall back */
function deepMerge(base, override) {
  if (override === undefined) return base;
  if (Array.isArray(base) || Array.isArray(override)) return override;
  if (base && override && typeof base === 'object' && typeof override === 'object') {
    const out = { ...base };
    for (const key of Object.keys(override)) out[key] = deepMerge(base[key], override[key]);
    return out;
  }
  return override;
}

const CONTENT = { en: deepMerge(en, enContent), et: deepMerge(et, etContent) };

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');

  useEffect(() => {
    document.documentElement.lang = LANGUAGES.find(l => l.code === lang)?.htmlLang ?? 'en';
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, c: CONTENT[lang] }), [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used within <LanguageProvider>');
  return ctx;
}
