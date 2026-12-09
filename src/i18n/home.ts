import type { Lang } from './ui';

/**
 * Full content of the Kern Stem Care home page, per language.
 * Text inside [square brackets] is a PLACEHOLDER for the client's real data —
 * do not invent real values. Keep the "agency, not a clinic" framing and all
 * medical disclaimers intact (see CLAUDE.md).
 */

export interface NavItem {
  href: string;
  label: string;
}
export interface IconCard {
  /** Emoji icon. Omit when the card uses `image` instead. */
  icon?: string;
  /** Path under /public. When set, the card shows this photo instead of the emoji. */
  image?: string;
  /** Alt text — required whenever `image` is set. */
  alt?: string;
  title: string;
  body: string;
  accent?: 'blue' | 'teal' | 'gold' | 'green' | 'teal-border';
  /** When set, the whole card links to /<lang>/services/<slug> ("Learn more"). */
  slug?: 'stem-cells' | 'exosomes' | 'fibroblasts' | 'placenta';
}
export interface Slide {
  emoji: string;
  ph: string;
  caption: string;
  image?: string;
  video?: string;
  poster?: string;
  /** Crops in on the image (e.g. 1.3 = 130%) to show less of the surrounding
      background. Centered by default. */
  zoom?: number;
}
export interface Stat {
  num: string;
  label: string;
  isPh?: boolean;
}
export interface Step {
  title: string;
  body: string;
  image?: string;
}
export interface Coordinator {
  photoPh: string;
  name: string;
  role: string;
  bio: string;
  slug: string;
  /** Path under /public. When set, shown instead of the `photoPh` placeholder. */
  image?: string;
  /** Path under /public. When set, used as the detail-page hero background instead of `image`. */
  heroImage?: string;
  /** Override the detail page's <h1>/meta title when this entry represents a
      team/department (e.g. "Logistics & Transportation") rather than one
      named person — keeps the H1 and title tag aligned with what the page
      actually covers instead of defaulting to `name`. */
  pageTitle?: string;
  /** Override the detail page's intro paragraph + meta description alongside `pageTitle`. */
  pageLead?: string;
  /** Note rendered below the intro on the detail page. Used where a service is
      optional and priced separately, so the page cannot be read as "this is
      included" just because the team behind it is shown with their licences. */
  pageNote?: string;
  /** Team/driver photos (with name + role caption) shown in their own section on this member's detail page. */
  teamPhotos?: {
    src: string;
    name: string;
    role?: string;
    /** Verified professional license, shown as a text badge (never the scanned document —
        it would expose CURP, ID photo, signature, and medical data). */
    license?: { type: string; number: string; category: string; validThrough: string; issuer: string };
  }[];
  /** Vehicles (each with its own name + photos) shown in their own section on this member's detail page. */
  vehicles?: { name: string; photos: string[] }[];
}
export interface Partner {
  icon: string;
  name: string;
  detail: string;
  slug: string;
  image?: string;
  photos?: string[];
  /** Longer description paragraph shown on the partner's detail page. */
  body?: string;
  /** Named professional responsible for quality/testing sign-off, shown as a credibility badge. */
  qualityLead?: { name: string; credential: string; role: string };
  /** Named, licensed physicians at this partner clinic, shown as credibility badges. */
  physicians?: { name: string; credential: string; role: string }[];
  /** What this partner actually does in a patient's treatment. Replaces the
      shared boilerplate lead, which was identical on every partner page — thin
      content on top of duplicate content, and two of these pages were being
      crawled and refused by Google because of it. */
  role?: string;
  /** Search-result title (before " | Kern Stem Care") and description, when the
      ones built from name + detail are weak: the generic detail was being cut
      mid-word, and people searching a clinic by name look for its city. */
  metaTitle?: string;
  metaDescription?: string;
  /** Which of our therapies this partner works with, linked. Unique per
      partner, and it gives these otherwise-isolated pages outbound links. */
  handles?: { title: string; body: string };
  /** The specific credential numbers on THIS page and what each one proves.
      Deliberately short: the method belongs on the verification guide, and
      restating it here just puts near-identical copy on six pages. */
  verify?: { title: string; body: string; link?: { label: string; href: string } };
  /** For the laboratory: what each batch is screened for, and what that rules out. */
  tests?: { title: string; lead: string; items: { name: string; purpose: string }[]; note: string };
}
export interface Filter {
  key: string;
  label: string;
}
export interface VideoCard {
  seg: string;
  drop: string;
  name: string;
  summary: string;
}
export interface Faq {
  q: string;
  a: string;
  /** Page (optionally with #anchor) that explains this question in full. */
  href: string;
}
export interface Tier {
  eyebrow: string;
  price: string;
  priceIsPh?: boolean;
  priceSuffix?: string;
  desc: string;
  features: string[];
  cta: string;
  ctaHref: string;
  featured?: boolean;
  badge?: string;
}
export interface FooterCol {
  title: string;
  links: NavItem[];
}

export interface HomeContent {
  brandTagline: string;
  nav: NavItem[];
  ctaConsult: string;
  hero: {
    flagsPre: string;
    flagsMid: string;
    h1: string;
    /** Short pipe-separated value props under the H1 (e.g. "Vetted clinics | …"). */
    tagline?: string;
    p: string;
    /** Hero chips under the tagline; each links to its service page. */
    pills: { label: string; slug: 'stem-cells' | 'exosomes' | 'fibroblasts' | 'placenta' }[];
    ctaPrimary: string;
    ctaGhost: string;
    /** Promo card next to the hero copy — links to the price-estimate page. */
    card: {
      title: string;
      subtitle: string;
      bullets: string[];
      ctaLabel: string;
      fineprint: string;
    };
  };
  roleBanner: string;
  showcase: {
    eyebrow: string;
    h2: string;
    slides: Slide[];
    ctaBook: string;
  };
  trust: Stat[];
  therapies: {
    eyebrow: string;
    h2: string;
    lead: string;
    cards: IconCard[];
    note: string;
  };
  about: {
    eyebrow: string;
    h2: string;
    p: string;
    checks: string[];
    cta: string;
    /** Team/Cancún photo beside the text. While it is absent the section drops
        the two-column split and runs full width — an empty half column reads as
        a broken page, and a dashed "[photo.jpg]" box reads as an unfinished one.
        Set both fields when the real photo arrives and the split returns. */
    image?: string;
    imageAlt?: string;
  };
  why: {
    eyebrow: string;
    h2: string;
    lead: string;
    cards: IconCard[];
  };
  treatments: {
    eyebrow: string;
    h2: string;
    lead: string;
    cards: IconCard[];
    note: string;
  };
  journey: {
    eyebrow: string;
    h2: string;
    steps: Step[];
  };
  team: {
    eyebrow: string;
    h2: string;
    lead: string;
    coordinatorsTitle: string;
    coordinators: Coordinator[];
    partnersTitle: string;
    partnersLead: string;
    partners: Partner[];
  };
  testimonials: {
    eyebrow: string;
    h2: string;
    lead: string;
    filters: Filter[];
    cards: VideoCard[];
    note: string;
  };
  faq: {
    eyebrow: string;
    h2: string;
    items: Faq[];
  };
  membership: {
    eyebrow: string;
    h2: string;
    lead: string;
    tiers: Tier[];
    newsletter: {
      title: string;
      body: string;
      phEmail: string;
      submit: string;
    };
    note: string;
  };
  contact: {
    eyebrow: string;
    h2: string;
    info: { icon: string; title: string; value: string }[];
    form: {
      labelFirst: string;
      labelLast: string;
      labelEmail: string;
      labelPhone: string;
      labelCountry: string;
      countryOptions: string[];
      labelArea: string;
      areaOptions: string[];
      labelMessage: string;
      submit: string;
      fineprint: string;
    };
  };
  footer: {
    blurb: string;
    cols: FooterCol[];
    contactCol: { title: string; links: string[] };
    disclaimer: string;
    privacy: string;
    terms: string;
    rights: string;
    legalEntityPh: string;
  };
  whatsappLabel: string;
  /** Pre-typed message the WhatsApp chat opens with. Was hard-coded in English,
      so a visitor on the Spanish site tapped "Escríbenos" and got an English
      message waiting in the box. */
  whatsappMessage: string;
  /** Accessible name for the floating button. Must contain the visible label
      (WCAG 2.5.3, label in name): it read "Chat on WhatsApp" while the button
      said "Chat with us", which Lighthouse flagged as a name mismatch. */
  whatsappAria: string;
}

const en: HomeContent = {
  brandTagline: 'Medical Coordination Agency · Cancún',
  nav: [
    { href: '#about', label: 'About' },
    { href: '#therapies', label: 'Therapies' },
    { href: '#treatments', label: 'What We Coordinate' },
    { href: '#journey', label: 'Patient Journey' },
    { href: '#team', label: 'Team & Partners' },
    { href: '#testimonials', label: 'Testimonials' },
    { href: '#membership', label: 'Membership' },
    { href: '#faq', label: 'FAQ' },
    { href: '#contact', label: 'Contact' },
  ],
  ctaConsult: 'Free Consultation',
  hero: {
    flagsPre: 'Coordination agency in Cancún',
    flagsMid: 'Guiding patients from',
    h1: 'Your Trusted Guide to Stem Cell Therapy in Cancún',
    tagline: 'Vetted clinics. Transparent pricing. One coordinator.',
    p: 'We stay with you from your first question to your flight home.',
    pills: [
      { label: '🧬 Stem Cells', slug: 'stem-cells' },
      { label: '✨ Exosomes', slug: 'exosomes' },
      { label: '🧫 Fibroblasts', slug: 'fibroblasts' },
      { label: '🌱 Freeze-Dried Placenta', slug: 'placenta' },
    ],
    ctaPrimary: 'Get Your Price Estimate',
    ctaGhost: 'What We Coordinate',
    card: {
      title: 'Get Your Personalized Price Estimate',
      subtitle: 'Free, no-obligation — reviewed by a licensed physician.',
      bullets: ['Itemized: medical, travel & coordination', 'Reply within 24 hours', 'No payment or commitment required'],
      ctaLabel: 'Start My Estimate →',
      fineprint: 'This is an information request, not a medical guarantee or final quote.',
    },
  },
  roleBanner:
    'ℹ️ <strong>Kern Stem Care is a legally registered medical coordination agency based in Cancún, not a clinic.</strong> All medical care is provided by independent, licensed clinics, physicians, and laboratories in Cancún, Mexico. We coordinate and guide your journey.',
  showcase: {
    eyebrow: 'More Than Healthcare',
    h2: 'Every Moment of Your Care Matters',
    slides: [
      {
        emoji: '📷',
        ph: '[video-2.mp4 / YouTube ID]',
        caption: 'Pre-treatment evaluation',
        image: '/assets/showcase/ultrasonido-evaluacion.jpg',
        zoom: 1.35,
      },
      {
        emoji: '📷',
        ph: '[photo-lab-1.jpg]',
        caption: 'Partner cellular-therapy laboratory',
        image: '/assets/partners/nao-laboratorio.jpg',
      },
      {
        emoji: '📷',
        ph: '[photo-treatment-2.jpg]',
        caption: 'Patient during IV treatment',
        image: '/assets/showcase/kubi-iv.jpg',
      },
      {
        emoji: '📷',
        ph: '[photo-treatment-3.jpg]',
        caption: 'Dermapen facial treatment',
        image: '/assets/showcase/dermapen-treatment.jpg',
      },
      {
        emoji: '📷',
        ph: '[photo-treatment-4.jpg]',
        caption: 'Facial rejuvenation injection',
        image: '/assets/showcase/facial-injection.jpg',
      },
    ],
    ctaBook: '📅 Contact Us & Book Your Appointment',
  },
  trust: [
    { num: '4', label: 'Partner clinics & physicians in Cancún' },
    { num: '3', label: 'Partner cellular-therapy labs' },
    { num: '🌎', label: 'Patients worldwide — including the U.S. & Canada' },
  ],
  therapies: {
    eyebrow: 'our treatments',
    h2: 'Our Regenerative Therapies. Care Designed Around You.',
    lead: 'Regenerative therapies use specialized cells — and the molecules they release — to support the body\'s own repair processes. We vet the independent, government-licensed (COFEPRIS) clinics and laboratories in Cancún that deliver them, arrange the logistics, and stay with you from the first call through your follow-up at home.',
    cards: [
      {
        image: '/assets/services/stem-cells.webp',
        alt: 'Microscopic render of stem cells',
        title: 'Stem Cells',
        slug: 'stem-cells',
        accent: 'blue',
        body: 'Cells that renew themselves and develop into other cell types. The most extensively studied therapy we coordinate — researched for tissue repair and inflammation.',
      },
      {
        image: '/assets/services/exosomes.webp',
        alt: 'Microscopic render of exosome vesicles',
        title: 'Exosomes',
        slug: 'exosomes',
        accent: 'teal',
        body: 'Microscopic vesicles that carry signaling molecules between cells. A cell-free approach — no living cells — and a newer field, with evidence still developing.',
      },
      {
        image: '/assets/services/fibroblasts.webp',
        alt: 'Microscopic render of fibroblast cells and collagen fibers',
        title: 'Fibroblasts',
        slug: 'fibroblasts',
        accent: 'gold',
        body: 'Cells that produce collagen and build connective tissue. The most narrowly focused: studied mainly for skin, wound, and aesthetic applications rather than systemic conditions.',
      },
      {
        image: '/assets/services/placenta.webp',
        alt: 'Vial of freeze-dried (lyophilized) human placenta',
        title: 'Freeze-Dried Placenta',
        slug: 'placenta',
        accent: 'green',
        body: 'Lyophilized placental tissue, rich in growth factors, given as subdermal injections. The least established of the four — not approved for any specific condition.',
      },
    ],
    note: '<strong>Note:</strong> These therapies are provided by independent, licensed partner laboratories and clinics. Many are not approved by the U.S. FDA or Health Canada for specific diseases and are considered investigational. Your treating physician confirms the source, dose, and route of administration — and what the current evidence does and does not show — during your medical evaluation. Descriptions here are educational and are not a promise of any result.',
  },
  about: {
    eyebrow: 'Stem Cells in Cancún: Why Choose Us',
    h2: 'Your single, trusted point of contact in Mexico',
    p: 'Your stem cell treatment in Cancún can be fully defined before you board the plane. Every clinic, laboratory, and physician in our network passed our review before it reached you, and one bilingual coordinator stays with you from the first call to your follow-up at home. Kern Stem Care is the agency that coordinates; the medical care is delivered by those independent, government-licensed providers.',
    checks: [
      'We connect you only with clinics and labs licensed under Mexican health authority (COFEPRIS)',
      'One bilingual coordinator from first call to follow-up',
      'Travel, lodging, transport, and appointments fully arranged',
      'You contract care directly with the medical provider — we coordinate, transparently',
    ],
    cta: 'Talk to a Coordinator',
  },
  why: {
    eyebrow: 'What We Do For You',
    h2: 'An agency that takes the guesswork out of the journey',
    lead: 'Traveling abroad for care is overwhelming on your own. As your coordination agency, we vet the providers, manage the logistics, and stay by your side — so you can focus on your health.',
    cards: [
      {
        image: '/assets/why/aliados-verificados.jpg',
        alt: 'Physician shaking hands with a coordinator inside a clinic',
        title: 'Vetted Partners',
        body: 'We connect you only with licensed clinics, physicians, and labs in Cancún that we have personally worked with.',
      },
      {
        image: '/assets/why/concierge-bilingue.jpg',
        alt: 'Bilingual coordinator wearing a headset while assisting a patient',
        title: 'Bilingual Concierge',
        body: 'One English-speaking coordinator guides you and the providers through every step.',
      },
      {
        image: '/assets/why/logistica-completa.jpg',
        alt: 'Driver welcoming a traveler with luggage at Cancún International Airport',
        title: 'Full Logistics',
        body: 'Flight guidance, plus airport pickup, lodging and transport in Cancún whenever you want us to arrange them.',
      },
      {
        image: '/assets/why/one-point-of-contact.jpg',
        alt: 'Smiling patient coordinator in scrubs with arms crossed',
        title: 'One Point of Contact',
        body: 'From first question to follow-up at home, you deal with us — not a dozen strangers.',
      },
    ],
  },
  treatments: {
    eyebrow: 'What We Coordinate',
    h2: 'Care we help you access through our partner network',
    lead: 'These are the areas of care offered by the independent clinics and physicians we partner with in Cancún — each one built on our four core therapies: stem cells, exosomes, fibroblasts, and placental implants. Every plan begins with a medical evaluation performed by the provider, not by us. We coordinate access, logistics, and support around it.',
    cards: [
      { image: '/assets/treatments/articular-ortopedico.jpg', alt: 'Physician examining a patient\'s knee during a consultation', title: 'Joint & Orthopedic', slug: 'stem-cells', body: 'Programs focused on joints, tendons, and musculoskeletal comfort and mobility.' },
      { image: '/assets/treatments/lesiones-deportivas.jpg', alt: 'Tennis player holding a sore elbow on the court', title: 'Sports Injury & Recovery', slug: 'stem-cells', body: 'Recovery-focused programs for active patients and athletes.' },
      { image: '/assets/treatments/soporte-inmune.jpg', alt: 'Woman resting her hands over her abdomen outdoors', title: 'Metabolic & Hormonal Wellness', slug: 'placenta', body: 'Programs explored for metabolism, energy and hormonal balance — areas of research, not established treatments.' },
      { image: '/assets/treatments/antienvejecimiento.jpg', alt: 'Woman with healthy, luminous skin', title: 'Anti-Aging & Longevity', slug: 'stem-cells', body: 'Vitality and longevity-oriented wellness programs.' },
      { image: '/assets/treatments/adulto-mayor.jpg', alt: 'Older couple hiking together at sunset', title: 'Senior Health & Wellness', slug: 'stem-cells', body: 'Wellness programs tailored to the needs of older adults.' },
      { image: '/assets/treatments/estetica-piel.jpg', alt: 'Woman receiving a facial aesthetic treatment', title: 'Aesthetic & Skin', slug: 'fibroblasts', body: 'Skin, rejuvenation, and aesthetic wellness — a natural fit for fibroblast applications.' },
      { image: '/assets/treatments/protocolos-personalizados.jpg', alt: 'Physician reviewing a personalized plan with an older patient', title: 'Personalized Protocols', body: 'Custom evaluations for complex or combined cases.' },
    ],
    note: '<strong>Important:</strong> Kern Stem Care is a coordination agency and does not provide medical treatment or advice. The therapies above are offered by independent licensed providers. Many regenerative and cellular therapies are not approved by the U.S. FDA or Health Canada for specific diseases and are considered investigational. Individual results vary. Neither we nor our partners guarantee outcomes or cures; the provider will discuss the current scientific evidence with you during your evaluation.',
  },
  journey: {
    eyebrow: 'How It Works',
    h2: 'Your patient journey, step by step',
    steps: [
      { title: 'Free Consultation', body: 'Share your history with us. We match your case to the right partner provider, who reviews it and explains realistic options.', image: '/assets/journey/pre-consulta.jpg' },
      { title: 'Plan, Quote & Itinerary', body: 'The provider sends a medical plan; we build your transparent quote and travel itinerary around it.', image: '/assets/journey/consulta.jpg' },
      { title: 'Travel & Care in Cancún', body: 'We guide your flight, and lodging and airport transfers are there if you want them. You receive care at our partner clinic; we stay with you throughout.', image: '/assets/journey/welcome.jpg' },
      { title: 'Follow-Up at Home', body: 'We help coordinate remote check-ins and aftercare with the provider once you return home.', image: '/assets/journey/post-tratamiento.jpg' },
    ],
  },
  team: {
    eyebrow: 'Team & Partners',
    h2: 'Your coordination team — and the partners we work with',
    lead: 'You are guided by our patient coordinators. The medical care is delivered by the independent, licensed clinics, physicians, and laboratories in our Cancún network.',
    coordinatorsTitle: 'Our Patient Coordinators',
    coordinators: [
      { photoPh: '📷 [coordinator-1.jpg]', name: '[Name]', role: '[Patient Coordinator]', bio: '[Languages, years helping international patients, role]', slug: 'patient-coordinator' },
      {
        photoPh: '📷 [coordinator-2.jpg]',
        name: 'Raquel Razo',
        role: 'Logistics',
        bio: 'Spanish, English · 10 years of experience · Driver',
        slug: 'logistics-travel',
        image: '/assets/team/driver-1.jpg',
        heroImage: '/assets/team/vehicles/pasat-3.jpg',
        pageTitle: 'Logistics & Transportation',
        pageLead: "Airport pickups, ground transport, and every travel detail in Cancún — coordinated by our dedicated, bilingual logistics team.",
        pageNote: 'Airport transfers to and from your hotel are an <strong>optional service at their own cost</strong>, and are not part of the treatment price. Book them with us, or make your own way in — plenty of patients who already know Cancún prefer that, and it changes nothing about your care. The option is here for whoever wants it.',
        teamPhotos: [
          {
            src: '/assets/team/driver-1.jpg',
            name: 'Raquel Razo',
            role: 'Spanish, English · 10 years of experience · Driver',
            license: {
              type: "Federal Driver's License",
              number: 'LFD01069386',
              category: 'Category A, F — Passenger/Tourism · Passenger, Ports & Airports',
              validThrough: 'Valid through April 2027',
              issuer: 'Secretaría de Comunicaciones y Transportes (SCT)',
            },
          },
          {
            src: '/assets/team/driver-2.jpg',
            name: 'Anastacio Rodriguez',
            role: 'Spanish, English · 12 years of experience · Driver',
            license: {
              type: "Federal Driver's License",
              number: 'QRO0042573',
              category: 'Category A, F — Passenger/Tourism · Passenger, Ports & Airports',
              validThrough: 'Valid through April 2027',
              issuer: 'Secretaría de Comunicaciones y Transportes (SCT)',
            },
          },
        ],
        vehicles: [
          {
            name: 'Vehicle 1',
            photos: [
              '/assets/team/vehicles/pasat-1.jpg',
              '/assets/team/vehicles/pasat-2.jpg',
              '/assets/team/vehicles/pasat-3.jpg',
              '/assets/team/vehicles/pasat-4.jpg',
            ],
          },
          {
            name: 'Vehicle 2',
            photos: ['/assets/team/vehicles/van-1.jpg', '/assets/team/vehicles/van-2.jpg', '/assets/team/vehicles/van-3.jpg'],
          },
        ],
      },
    ],
    partnersTitle: 'Our partner network — Cancún and the Riviera Maya',
    partnersLead:
      'More than simply creating partnerships, we continuously select, evaluate, and strengthen our network of leading specialists, clinics, and cutting-edge medical protocols, always seeking innovation and excellence for our patients.',
    partners: [
      {
        icon: '🏥',
        name: 'Timeless Beauty',
        detail: 'Aesthetic, regenerative & longevity medicine · Playa del Carmen, Quintana Roo',
        slug: 'timeless-beauty',
        metaDescription: 'Timeless Beauty in Playa del Carmen: aesthetic and regenerative medicine with Dr. Luigi Palermo and Dr. Fernando José Núñez Prouxl. Photos and licences.',
        image: '/assets/partners/luigi/luigi-1.jpg',
        body: 'Timeless Beauty is an integrative medical center in the Riviera Maya covering four disciplines: aesthetic medicine, regenerative medicine (exosomes, PRP, and cellular therapies), longevity medicine, and human performance. Led by Dr. Luigi Palermo, an Allergan Aesthetics Faculty Expert, alongside board-certified plastic surgeon Dr. Fernando José Núñez Prouxl.',
        physicians: [
          { name: 'Dr. Luigi Palermo', credential: 'Cédula Profesional 7606055', role: 'Medical Director · Aesthetic & Regenerative Medicine' },
          { name: 'Dr. Fernando José Núñez Prouxl', credential: 'Cédula Profesional 10566813', role: 'Plastic, Aesthetic & Reconstructive Surgery' },
        ],
        role:
          'This is where treatment happens for aesthetic and regenerative cases — the room, the equipment, and the physicians are theirs. Kern Stem Care treats nobody: we match your case to the right provider, coordinate the appointment and the travel around it, and stay with you through the stay. The medical decisions belong to the physicians named below.',
        handles: {
          title: 'The therapies this clinic works with',
          body: 'Aesthetic and regenerative medicine, which on this site means <a href="/en/services/fibroblasts/">fibroblasts</a> — the cells that build collagen in the skin — and <a href="/en/services/exosomes/">exosomes</a>. Note the address: this clinic is in Playa del Carmen, not Cancún. What each application costs is on the <a href="/en/pricing/">prices page</a>.',
        },
        verify: {
          title: 'The two numbers on this page',
          body: 'Each physician above carries a <em>cédula profesional</em> — 7606055 and 10566813. That is two separate lookups in the federal registry, and each should return its own name with the qualification attached.',
          link: { label: 'National registry of professionals (SEP)', href: 'https://www.gob.mx/cedulaprofesional' },
        },
        photos: [
          '/assets/partners/luigi/luigi-1.jpg',
          '/assets/partners/luigi/luigi-2.jpg',
          '/assets/partners/luigi/luigi-3.jpg',
          '/assets/partners/luigi/luigi-4.jpg',
        ],
      },
      {
        icon: '🏥',
        name: 'Y&H Clinic',
        detail: 'Regenerative medicine & cellular therapy · Cancún, Quintana Roo',
        slug: 'yh-clinic',
        metaTitle: 'Y&H Clinic Cancún — Partner clinic',
        metaDescription: 'Y&H Clinic in Cancún: stem cells, exosomes and fibroblasts with Dra. Beleguí Sánchez Guzmán, cédula 11082915. Photos, physicians and how to verify them.',
        image: '/assets/partners/yh/yh-1.jpg',
      photos: [
        '/assets/partners/yh/yh-exterior-1.jpg',
        '/assets/partners/yh/yh-exterior-2.jpg',
        '/assets/partners/yh/yh-1.jpg',
        '/assets/partners/yh/yh-2.jpg',
        '/assets/partners/yh/yh-3.jpg',
        '/assets/partners/yh/yh-4.jpg',
        '/assets/partners/yh/yh-5.jpg',
        '/assets/partners/yh/yh-6.jpg',
      ],
        body:
          'Y&H Clinic works in regenerative and cellular medicine, with consulting rooms in Cancún and in Zapopan, Jalisco. Its published programme covers mesenchymal stem cell therapy, fibroblasts, exosomes, hormone replacement pellets, intravenous and chelation therapy, and platelet-rich plasma. Care in Cancún is delivered by Dr. Beleguí Sánchez Guzmán, whose licence you can check yourself on Mexico’s SEP registry.',
        physicians: [
          { name: 'Dra. Beleguí Sánchez Guzmán', credential: 'Cédula Profesional 11082915', role: 'Physician · Médico Cirujano' },
        ],
        role:
          'The Cancún consulting rooms where patients we coordinate are treated. Care here is given by Dra. Beleguí Sánchez Guzmán, named below with her licence number. Kern Stem Care treats nobody: we match your case, coordinate the appointment and the travel around it, and stay with you through the stay.',
        handles: {
          title: 'The therapies this clinic works with',
          body: 'Of the programme listed above, three have their own page here: <a href="/en/services/stem-cells/">stem cells</a>, <a href="/en/services/fibroblasts/">fibroblasts</a> and <a href="/en/services/exosomes/">exosomes</a>. Hormone pellets, chelation and platelet-rich plasma are part of what this clinic does but sit outside what Kern Stem Care coordinates. Which provider treats your own case is the physician\'s decision at your evaluation, never settled in advance. Prices are <a href="/en/pricing/">here</a>.',
        },
        verify: {
          title: 'The number on this page',
          body: 'Dra. Sánchez Guzmán carries <em>cédula profesional</em> 11082915, and she is the physician who treats the patients we coordinate here. One lookup in the federal registry returns her name and her qualification: Médico Cirujano.',
          link: { label: 'National registry of professionals (SEP)', href: 'https://www.gob.mx/cedulaprofesional' },
        },
      },
      {
        icon: '🔬',
        name: 'NAO Biotechnology',
        detail: 'Cellular therapy laboratory · Licencia Sanitaria No. 2414150080080416',
        slug: 'nao-biotechnology',
        image: '/assets/partners/nao-laboratorio.jpg',
        body: 'NAO Biotechnology processes and tests every cell batch before it ships: microbiological screening (bacteria, mycoplasma, fungi/yeast), a full infectious-disease serology panel (Hepatitis B/C, HIV I/II, SARS-CoV-2, Chlamydia, VDRL), flow cytometry for cell viability and identity markers, karyotype analysis for genetic stability, and oncogene-expression screening. Each batch ships with its own signed Certificate of Quality.',
        qualityLead: { name: 'Teresita Irais Álvarez Olvera', credential: 'Cédula Profesional 10506533', role: 'Biologist' },
        role:
          'The laboratory that prepares the cells before they ever reach a clinic. The order is placed once your treatment is paid for, your batch is prepared, and it is delivered to the clinic for your appointment with its own signed Certificate of Quality. The cell counts quoted on our prices page — 56 million per joint treated, or 2 million per kilogram of body weight for an anti-aging application — are prepared and verified here.',
        tests: {
          title: 'What every batch is tested for',
          lead: 'This is the part of a treatment a patient almost never gets to see, so it is worth setting out in full. Each of these runs before a batch ships, and the results go on the certificate that travels with it.',
          items: [
            { name: 'Microbiological screening', purpose: 'Bacteria, mycoplasma, fungi and yeast. Contamination that would be invisible in the vial.' },
            { name: 'Infectious-disease serology', purpose: 'A full panel on the donor material: Hepatitis B and C, HIV I/II, SARS-CoV-2, Chlamydia, and syphilis (VDRL).' },
            { name: 'Flow cytometry', purpose: 'Counts the cells that are actually alive and confirms they carry the identity markers of the cell type they are meant to be. This is where the viability and the count on your certificate come from.' },
            { name: 'Karyotype analysis', purpose: 'Examines the chromosomes for genetic stability — how a laboratory detects that a cultured batch has drifted.' },
            { name: 'Oncogene-expression screening', purpose: 'Screens for expression of genes associated with uncontrolled cell growth.' },
          ],
          note: 'Every batch leaving this laboratory carries its own signed certificate. Ask for the one belonging to your batch — not a general brochure — and read it against the list above.',
        },
        handles: {
          title: 'What this laboratory prepares',
          body: 'Every cellular product we coordinate starts here: <a href="/en/services/stem-cells/">stem cells</a> for the joint and intravenous applications, <a href="/en/services/exosomes/">exosomes</a>, <a href="/en/services/fibroblasts/">fibroblasts</a> for aesthetic work, and <a href="/en/services/placenta/">freeze-dried placenta</a>. The count for your own case is set by the treating physician and printed on the certificate that travels with the batch; the figure each application costs is on the <a href="/en/pricing/">prices page</a>.',
        },
        verify: {
          title: 'The two numbers on this page',
          body: 'Two different things, checked two different ways. The <em>cédula profesional</em> above — 10506533 — belongs to the biologist who signs off on quality, and the federal registry will confirm it in under a minute. Sanitary licence 2414150080080416 belongs to the laboratory itself, and there is no public search for it: the PDF is the evidence, so ask for it.',
          link: { label: 'How to check a provider, step by step', href: '/en/how-to-choose-a-clinic/' },
        },
        photos: [
          '/assets/partners/nao/nao-1.jpg',
          '/assets/partners/nao/nao-2.jpg',
          '/assets/partners/nao/nao-3.jpg',
          '/assets/partners/nao/nao-4.jpg',
          '/assets/partners/nao/nao-5.jpg',
          '/assets/partners/nao/nao-6.jpg',
          '/assets/partners/nao/nao-7.jpg',
          '/assets/partners/nao/nao-8.jpg',
          '/assets/partners/nao/nao-9.jpg',
        ],
      },
      { icon: '🔬', name: '[Partner Laboratory]', detail: '[Cellular therapy lab · accreditation]', slug: 'partner-lab-2' },
    ],
  },
  testimonials: {
    eyebrow: 'Patient Stories',
    h2: 'Real Stories. Real Hope. Real Change.',
    lead: 'Every journey is different. Every story matters. Discover the experiences of patients who chose a different path with <strong>Kern Stem Care</strong>.<br><br><strong>Watch their stories. Feel the difference.</strong>',
    filters: [
      { key: 'all', label: 'All Stories' },
      { key: 'usa', label: '🇺🇸 U.S. Patients' },
      { key: 'canada', label: '🇨🇦 Canadian Patients' },
      { key: 'ortho', label: 'Orthopedic & Joint' },
      { key: 'neuro', label: 'Neurological' },
      { key: 'auto', label: 'Autoimmune' },
      { key: 'wellness', label: 'Wellness & Anti-Aging' },
    ],
    cards: [
      { seg: 'usa ortho', drop: '[embed: video-1.mp4 / YouTube ID]', name: '[Patient first name, State]', summary: '[One-line summary of their story]' },
      { seg: 'canada neuro', drop: '[embed: video-2.mp4 / YouTube ID]', name: '[Patient first name, Province]', summary: '[One-line summary of their story]' },
      { seg: 'usa wellness', drop: '[embed: video-3.mp4 / YouTube ID]', name: '[Patient first name, State]', summary: '[One-line summary of their story]' },
    ],
    note: '<strong>Testimonial disclaimer:</strong> Testimonials reflect individual experiences and are not a promise of results. Patients shown gave written consent to share their stories. Results are not typical and will vary from person to person.',
  },
  faq: {
    eyebrow: 'FAQ',
    h2: 'Questions patients ask us most',
    items: [
      { q: 'Can stem cells really help with my back pain?', a: 'Mesenchymal stem cells can help patients with musculoskeletal injuries and conditions. That is why a medical evaluation is essential — it personalizes the treatment to your specific case.', href: '/en/services/stem-cells' },
      { q: 'What are the real risks of stem cell treatments?', a: 'Like any medical procedure, stem cell treatments carry real risks — most commonly temporary pain, swelling, or infection at the treatment site. The more serious risks in this field come from unregulated providers: unverified cell sources, poor lab practices, or clinics operating without licenses. That is exactly what our vetting exists to reduce — we only coordinate with government-licensed (COFEPRIS) clinics and certified labs — and the treating physician reviews the specific risks of your case with you before anything is decided. No legitimate provider will ever tell you a procedure is risk-free.', href: '/en/about#our-network' },
      { q: 'How many days do I need to stay in Cancún for stem cell treatment with Kern Stem Care?', a: 'A typical stay is three days: day one you arrive and settle in, day two is your treatment at the clinic, and day three you fly home. We coordinate your airport pickup, lodging, and appointments so the whole stay runs on one clear itinerary — and if your medical plan calls for anything different, you will know before you book your flights.', href: '/en/process' },
      { q: 'Is it safe to travel to Cancún for this?', a: "Cancún is Mexico's leading international tourist destination, with direct flights of 2 to 4 hours from major U.S. and Canadian cities. We coordinate your airport pickup, lodging, and appointments, and your bilingual coordinator stays with you throughout your stay.", href: '/en/process#travel-logistics' },
      { q: 'Why is stem cell therapy legal in Mexico but not in the United States?', a: 'It is legal in both — under different frameworks. In Mexico, COFEPRIS — the federal health authority — allows access to cellular therapies at licensed clinics and laboratories, while in the U.S. the FDA limits them to clinical trials. It is not a legal loophole: it is a different regulatory framework, and that is why we only coordinate with licensed providers.', href: '/en/blog/is-stem-cell-therapy-legal-in-mexico' },
      { q: "Are Kern Stem Care's partner clinics licensed?", a: "Yes. Our partner clinics hold the licenses required by Mexico's health authority (COFEPRIS), and Kern Stem Care continuously verifies — through independent, external checks — that every license remains current and every requirement is met, so all of our patients receive treatment safely, in legitimate facilities.", href: '/en/about#our-network' },
      { q: 'How do I know where the cells I would receive come from?', a: 'Every legitimate cell batch comes with a Certificate of Analysis (COA) from the laboratory, documenting the tissue source, cell count, viability, and sterility testing. We only work with licensed laboratories that issue it — and you can ask to see it before deciding.', href: '/en/services/stem-cells' },
    ],
  },
  membership: {
    eyebrow: 'Membership',
    h2: 'Become a Kern Stem Care member',
    lead: 'Choose how you want us by your side. Membership covers our coordination, concierge, and follow-up services — the medical treatment is always quoted separately by the provider.',
    tiers: [
      {
        eyebrow: 'Community',
        price: 'Free',
        desc: 'For people exploring their options.',
        features: ['Free case review & consultation', 'Monthly wellness newsletter', 'Educational guides & updates'],
        cta: 'Join Free',
        ctaHref: '#newsletter',
      },
      {
        eyebrow: 'Patient Concierge',
        price: '$[XXX]',
        priceIsPh: true,
        priceSuffix: ' / journey',
        desc: 'Full coordination for one treatment trip.',
        features: ['Everything in Community', 'Dedicated bilingual coordinator', 'Provider matching & appointment booking', 'Travel, lodging & transport arranged', 'On-the-ground support in Cancún'],
        cta: 'Get Started',
        ctaHref: '#contact',
        featured: true,
        badge: 'MOST POPULAR',
      },
      {
        eyebrow: 'VIP Wellness',
        price: '$[XXX]',
        priceIsPh: true,
        priceSuffix: ' / year',
        desc: 'For returning & long-term wellness clients.',
        features: ['Everything in Patient Concierge', 'Priority scheduling & coordination', 'Ongoing follow-up coordination', 'Member rates with partner services <span class="ph">[if offered]</span>'],
        cta: 'Talk to Us',
        ctaHref: '#contact',
      },
    ],
    newsletter: {
      title: 'Join our free newsletter',
      body: 'Wellness tips, patient stories, and updates. Unsubscribe anytime.',
      phEmail: 'you@email.com',
      submit: 'Subscribe',
    },
    note: "<strong>Note:</strong> Membership fees cover Kern Stem Care's coordination and concierge services only. Medical treatment, evaluations, and any therapy costs are set by and paid to the independent provider, and are quoted separately. Membership does not guarantee acceptance for treatment or any medical result.",
  },
  contact: {
    eyebrow: 'Get Started',
    h2: 'Request your free, no-obligation evaluation',
    info: [
      { icon: '📞', title: 'Call / WhatsApp', value: '+52 998 767 8979' },
      { icon: '✉️', title: 'Email', value: 'kernstemcare@gmail.com' },
      { icon: '📍', title: 'Agency Office', value: 'Retorno Viento 15, SM 4, Benito Juárez, Cancún, Q.R., México' },
      { icon: '🕐', title: 'Patient Line Hours', value: 'Mon–Sat, 9am–6pm CST' },
    ],
    form: {
      labelFirst: 'First name',
      labelLast: 'Last name',
      labelEmail: 'Email',
      labelPhone: 'Phone',
      labelCountry: 'Country',
      countryOptions: ['United States', 'Canada', 'Mexico', 'Other'],
      labelArea: 'Area of interest',
      areaOptions: ['Joint & Orthopedic', 'Sports Injury & Recovery', 'Immune Wellness & Support', 'Anti-Aging & Longevity', 'Senior Health & Wellness', 'Aesthetic & Skin', 'Metabolic & Hormonal Support', 'Placenta Implant Therapy', 'Personalized / Not sure yet'],
      labelMessage: 'Tell us about your situation',
      submit: 'Request Free Evaluation',
      fineprint: 'We respect your privacy. Your information is used only to respond to your request. This form does not provide medical advice or guarantee treatment.',
    },
  },
  footer: {
    blurb:
      'Legally registered medical coordination agency based in Cancún, guiding patients from around the world — including the United States and Canada — to independent, licensed clinics, physicians, and laboratories.',
    cols: [
      {
        title: 'Explore',
        links: [
          { href: '#about', label: 'About Us' },
          { href: '#treatments', label: 'What We Coordinate' },
          { href: '#team', label: 'Team & Partners' },
          { href: '#testimonials', label: 'Testimonials' },
        ],
      },
      {
        title: 'Patients',
        links: [
          { href: '#journey', label: 'Patient Journey' },
          { href: '#faq', label: 'FAQ' },
          { href: '#contact', label: 'Free Consultation' },
        ],
      },
    ],
    contactCol: { title: 'Contact', links: ['+52 998 767 8979', 'kernstemcare@gmail.com', 'Cancún, Q.R., México'] },
    disclaimer:
      '<strong>Important disclaimer:</strong> Kern Stem Care is a medical coordination and travel agency. We are <strong>not a clinic, hospital, or medical provider</strong> and we do not provide medical treatment, diagnosis, or advice. All medical care is delivered by independent, licensed clinics, physicians, and laboratories. The information on this website is for general educational purposes only. Many therapies coordinated are not approved by the U.S. FDA or Health Canada and are considered investigational. We make no guarantee of results or cure. Always consult a qualified physician before making medical decisions.',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
    rights: 'All rights reserved.',
    legalEntityPh: 'Kern Corsa Medical Group, S.A. de C.V.',
  },
  whatsappLabel: 'Chat with us',
  whatsappMessage: "Hi Kern Stem Care, I'd like a free consultation.",
  whatsappAria: 'Chat with us on WhatsApp',
};

const es: HomeContent = {
  brandTagline: 'Agencia de Coordinación Médica · Cancún',
  nav: [
    { href: '#about', label: 'Nosotros' },
    { href: '#therapies', label: 'Terapias' },
    { href: '#treatments', label: 'Qué Coordinamos' },
    { href: '#journey', label: 'Proceso' },
    { href: '#team', label: 'Equipo y Aliados' },
    { href: '#testimonials', label: 'Testimonios' },
    { href: '#membership', label: 'Membresía' },
    { href: '#faq', label: 'Preguntas' },
    { href: '#contact', label: 'Contacto' },
  ],
  ctaConsult: 'Consulta Gratis',
  hero: {
    flagsPre: 'Agencia en Cancún',
    flagsMid: 'Guiando a pacientes de',
    h1: 'Tu Guía de Confianza para la Terapia con Células Madre en Cancún',
    tagline: 'Clínicas verificadas. Precios transparentes. Un solo coordinador.',
    p: 'Te acompañamos desde tu primera duda hasta tu vuelo de vuelta.',
    pills: [
      { label: '🧬 Células Madre', slug: 'stem-cells' },
      { label: '✨ Exosomas', slug: 'exosomes' },
      { label: '🧫 Fibroblastos', slug: 'fibroblasts' },
      { label: '🌱 Placenta Liofilizada', slug: 'placenta' },
    ],
    ctaPrimary: 'Obtén tu Cotización',
    ctaGhost: 'Qué Coordinamos',
    card: {
      title: 'Obtén tu Cotización Personalizada',
      subtitle: 'Gratis, sin compromiso — revisada por un médico certificado.',
      bullets: ['Desglosada: médico, viaje y coordinación', 'Respuesta en menos de 24 horas', 'Sin pago ni compromiso requerido'],
      ctaLabel: 'Comenzar mi Cotización →',
      fineprint: 'Esto es una solicitud de información, no una garantía médica ni cotización final.',
    },
  },
  roleBanner:
    'ℹ️ <strong>Kern Stem Care es una agencia de coordinación médica legalmente constituida en Cancún, no una clínica.</strong> Toda la atención médica la brindan clínicas, médicos y laboratorios independientes y con licencia en Cancún, México. Nosotros coordinamos y guiamos tu proceso.',
  showcase: {
    eyebrow: 'Más Que Atención Médica',
    h2: 'Cada Momento de Tu Atención Importa',
    slides: [
      {
        emoji: '📷',
        ph: '[video-2.mp4 / YouTube ID]',
        caption: 'Evaluación previa al tratamiento',
        image: '/assets/showcase/ultrasonido-evaluacion.jpg',
        zoom: 1.35,
      },
      {
        emoji: '📷',
        ph: '[photo-lab-1.jpg]',
        caption: 'Laboratorio de terapia celular aliado',
        image: '/assets/partners/nao-laboratorio.jpg',
      },
      {
        emoji: '📷',
        ph: '[photo-treatment-2.jpg]',
        caption: 'Paciente durante tratamiento intravenoso',
        image: '/assets/showcase/kubi-iv.jpg',
      },
      {
        emoji: '📷',
        ph: '[photo-treatment-3.jpg]',
        caption: 'Tratamiento facial con dermapen',
        image: '/assets/showcase/dermapen-treatment.jpg',
      },
      {
        emoji: '📷',
        ph: '[photo-treatment-4.jpg]',
        caption: 'Inyección de rejuvenecimiento facial',
        image: '/assets/showcase/facial-injection.jpg',
      },
    ],
    ctaBook: '📅 Contáctanos y Agenda Tu Cita',
  },
  trust: [
    { num: '4', label: 'Clínicas y médicos aliados en Cancún' },
    { num: '3', label: 'Laboratorios de terapia celular aliados' },
    { num: '🌎', label: 'Pacientes de todo el mundo — incluyendo EE.UU. y Canadá' },
  ],
  therapies: {
    eyebrow: 'nuestros tratamientos',
    h2: 'Nuestras Terapias Regenerativas. Atención Diseñada Para Ti.',
    lead: 'Las terapias regenerativas usan células especializadas — y las moléculas que estas liberan — para apoyar los procesos de reparación del propio cuerpo. Verificamos las clínicas y laboratorios independientes con licencia gubernamental (COFEPRIS) en Cancún que las aplican, coordinamos la logística y te acompañamos desde la primera llamada hasta tu seguimiento en casa.',
    cards: [
      {
        image: '/assets/services/stem-cells.webp',
        alt: 'Representación microscópica de células madre',
        title: 'Células Madre',
        slug: 'stem-cells',
        accent: 'blue',
        body: 'Células que se renuevan y se transforman en otros tipos celulares. La terapia más estudiada de las que coordinamos — investigada en reparación de tejidos e inflamación.',
      },
      {
        image: '/assets/services/exosomes.webp',
        alt: 'Representación microscópica de vesículas de exosomas',
        title: 'Exosomas',
        slug: 'exosomes',
        accent: 'teal',
        body: 'Vesículas microscópicas que transportan moléculas de señalización entre células. Un enfoque libre de células — sin células vivas — y un campo más reciente, con evidencia aún en desarrollo.',
      },
      {
        image: '/assets/services/fibroblasts.webp',
        alt: 'Representación microscópica de fibroblastos y fibras de colágeno',
        title: 'Fibroblastos',
        slug: 'fibroblasts',
        accent: 'gold',
        body: 'Células que producen colágeno y construyen el tejido conectivo. La más acotada: se estudia sobre todo en piel, cicatrización y estética, más que en condiciones sistémicas.',
      },
      {
        image: '/assets/services/placenta.webp',
        alt: 'Frasco de placenta humana liofilizada',
        title: 'Placenta Liofilizada',
        slug: 'placenta',
        accent: 'green',
        body: 'Tejido placentario liofilizado, rico en factores de crecimiento, aplicado en inyecciones subdérmicas. La menos consolidada de las cuatro — no está aprobada para ninguna condición específica.',
      },
    ],
    note: '<strong>Nota:</strong> Estas terapias las brindan laboratorios y clínicas aliadas independientes y certificadas. Muchas no están aprobadas por la FDA de EE.UU. ni Health Canada para enfermedades específicas y se consideran de investigación. Tu médico tratante confirma el origen, la dosis y la vía de administración — y qué muestra y qué no muestra la evidencia actual — durante tu evaluación médica. Las descripciones aquí son educativas y no son una promesa de ningún resultado.',
  },
  about: {
    eyebrow: 'Células Madre en Cancún: Por Qué Elegirnos',
    h2: 'Tu único punto de contacto de confianza en México',
    p: 'Tu tratamiento con células madre en Cancún puede estar definido antes de que subas al avión. Cada clínica, laboratorio y médico de nuestra red pasó por nuestra revisión antes de llegar a ti, y un solo coordinador bilingüe te acompaña desde la primera llamada hasta el seguimiento en casa. Kern Stem Care es la agencia que coordina; la atención médica la brindan esos proveedores independientes con licencia sanitaria oficial.',
    checks: [
      'Te conectamos solo con clínicas y laboratorios certificados por la autoridad sanitaria mexicana (COFEPRIS)',
      'Un coordinador bilingüe desde la primera llamada hasta el seguimiento',
      'Viaje, hospedaje, transporte y citas totalmente gestionados',
      'Tú contratas la atención directamente con el proveedor médico — nosotros coordinamos, con transparencia',
    ],
    cta: 'Hablar con un Coordinador',
  },
  why: {
    eyebrow: 'Lo Que Hacemos Por Ti',
    h2: 'Una agencia que elimina la incertidumbre del proceso',
    lead: 'Viajar al extranjero por atención médica es abrumador si lo haces solo. Como tu agencia de coordinación, evaluamos a los proveedores, gestionamos la logística y permanecemos a tu lado — para que te concentres en tu salud.',
    cards: [
      { image: '/assets/why/aliados-verificados.jpg', alt: 'Médico dando la mano a una coordinadora dentro de una clínica', title: 'Aliados Verificados', body: 'Te conectamos solo con clínicas, médicos y laboratorios certificados en Cancún con los que ya hemos trabajado.' },
      { image: '/assets/why/concierge-bilingue.jpg', alt: 'Coordinadora bilingüe con auriculares atendiendo a un paciente', title: 'Concierge Bilingüe', body: 'Un coordinador que habla inglés te guía a ti y a los proveedores en cada paso.' },
      { image: '/assets/why/logistica-completa.jpg', alt: 'Chofer recibiendo a una viajera con equipaje en el Aeropuerto Internacional de Cancún', title: 'Logística Completa', body: 'Guía de vuelos, y traslado del aeropuerto, hospedaje y transporte en Cancún cuando quieras que los gestionemos.' },
      { image: '/assets/why/one-point-of-contact.jpg', alt: 'Coordinadora sonriente con bata clínica y brazos cruzados', title: 'Un Solo Contacto', body: 'Desde la primera pregunta hasta el seguimiento en casa, tratas con nosotros — no con una docena de desconocidos.' },
    ],
  },
  treatments: {
    eyebrow: 'Qué Coordinamos',
    h2: 'Atención a la que te ayudamos a acceder a través de nuestra red de aliados',
    lead: 'Estas son las áreas de atención que ofrecen las clínicas y médicos independientes con los que trabajamos en Cancún — cada una basada en nuestras cuatro terapias centrales: células madre, exosomas, fibroblastos e implantes de placenta. Cada plan inicia con una evaluación médica realizada por el proveedor, no por nosotros. Coordinamos el acceso, la logística y el acompañamiento.',
    cards: [
      { image: '/assets/treatments/articular-ortopedico.jpg', alt: 'Médico examinando la rodilla de un paciente durante una consulta', title: 'Articular y Ortopédico', slug: 'stem-cells', body: 'Programas enfocados en articulaciones, tendones y movilidad musculoesquelética.' },
      { image: '/assets/treatments/lesiones-deportivas.jpg', alt: 'Tenista sujetándose el codo adolorido en la cancha', title: 'Lesiones Deportivas y Recuperación', slug: 'stem-cells', body: 'Programas de recuperación para pacientes activos y atletas.' },
      { image: '/assets/treatments/soporte-inmune.jpg', alt: 'Mujer con las manos sobre el abdomen al aire libre', title: 'Bienestar Metabólico y Hormonal', slug: 'placenta', body: 'Programas que se exploran para el metabolismo, la energía y el equilibrio hormonal — áreas de investigación, no tratamientos establecidos.' },
      { image: '/assets/treatments/antienvejecimiento.jpg', alt: 'Mujer con piel saludable y luminosa', title: 'Antienvejecimiento y Longevidad', slug: 'stem-cells', body: 'Programas de bienestar orientados a la vitalidad y la longevidad.' },
      { image: '/assets/treatments/adulto-mayor.jpg', alt: 'Pareja de adultos mayores caminando juntos al atardecer', title: 'Salud y Bienestar del Adulto Mayor', slug: 'stem-cells', body: 'Programas de bienestar adaptados a las necesidades de los adultos mayores.' },
      { image: '/assets/treatments/estetica-piel.jpg', alt: 'Mujer recibiendo un tratamiento estético facial', title: 'Estética y Piel', slug: 'fibroblasts', body: 'Piel, rejuvenecimiento y bienestar estético — encaja de forma natural con las aplicaciones de fibroblastos.' },
      { image: '/assets/treatments/protocolos-personalizados.jpg', alt: 'Médica revisando un plan personalizado con un paciente mayor', title: 'Protocolos Personalizados', body: 'Evaluaciones a medida para casos complejos o combinados.' },
    ],
    note: '<strong>Importante:</strong> Kern Stem Care es una agencia de coordinación y no brinda tratamiento ni consejo médico. Las terapias anteriores las ofrecen proveedores independientes y con licencia. Muchas terapias regenerativas y celulares no están aprobadas por la FDA de EE.UU. ni Health Canada para enfermedades específicas y se consideran de investigación. Los resultados individuales varían. Ni nosotros ni nuestros aliados garantizamos resultados ni curas; el proveedor discutirá contigo la evidencia científica actual durante tu evaluación.',
  },
  journey: {
    eyebrow: 'Cómo Funciona',
    h2: 'Tu proceso como paciente, paso a paso',
    steps: [
      { title: 'Consulta Gratis', body: 'Comparte tu historial con nosotros. Lo canalizamos al proveedor aliado adecuado, que lo revisa y te explica opciones realistas.', image: '/assets/journey/pre-consulta.jpg' },
      { title: 'Plan, Cotización e Itinerario', body: 'El proveedor envía un plan médico; nosotros armamos tu cotización transparente y tu itinerario de viaje.', image: '/assets/journey/consulta.jpg' },
      { title: 'Viaje y Atención en Cancún', body: 'Te orientamos con el vuelo; el hospedaje y los traslados están ahí si los quieres. Recibes la atención en la clínica aliada; te acompañamos en todo momento.', image: '/assets/journey/welcome.jpg' },
      { title: 'Seguimiento en Casa', body: 'Ayudamos a coordinar el seguimiento remoto y los cuidados posteriores con el proveedor al volver a casa.', image: '/assets/journey/post-tratamiento.jpg' },
    ],
  },
  team: {
    eyebrow: 'Equipo y Aliados',
    h2: 'Tu equipo de coordinación — y los aliados con los que trabajamos',
    lead: 'Te acompañan nuestros coordinadores de pacientes. La atención médica la brindan las clínicas, médicos y laboratorios independientes y con licencia de nuestra red en Cancún.',
    coordinatorsTitle: 'Nuestros Coordinadores de Pacientes',
    coordinators: [
      { photoPh: '📷 [coordinator-1.jpg]', name: '[Name]', role: '[Coordinador de Pacientes]', bio: '[Idiomas, años ayudando a pacientes internacionales, rol]', slug: 'patient-coordinator' },
      {
        photoPh: '📷 [coordinator-2.jpg]',
        name: 'Raquel Razo',
        role: 'Logística',
        bio: 'Español, inglés · 10 años de experiencia · Chofer',
        slug: 'logistics-travel',
        image: '/assets/team/driver-1.jpg',
        heroImage: '/assets/team/vehicles/pasat-3.jpg',
        pageTitle: 'Logística y Transporte',
        pageLead: 'Traslados al aeropuerto, transporte terrestre y cada detalle de viaje en Cancún — coordinados por nuestro equipo bilingüe de logística.',
        pageNote: 'El traslado del aeropuerto al hotel y de regreso es un <strong>servicio opcional con costo aparte</strong>, y no viene incluido en el precio del tratamiento. Puedes contratarlo con nosotros o llegar por tu cuenta — muchos pacientes que ya conocen Cancún lo prefieren así, y eso no cambia nada de tu atención. La opción está aquí para quien la quiera.',
        teamPhotos: [
          {
            src: '/assets/team/driver-1.jpg',
            name: 'Raquel Razo',
            role: 'Español, inglés · 10 años de experiencia · Chofer',
            license: {
              type: 'Licencia Federal de Conductor',
              number: 'LFD01069386',
              category: 'Categoría A, F — Pasaje y Turismo · Pasaje, Puertos y Aeropuertos',
              validThrough: 'Vigente hasta abril de 2027',
              issuer: 'Secretaría de Comunicaciones y Transportes (SCT)',
            },
          },
          {
            src: '/assets/team/driver-2.jpg',
            name: 'Anastacio Rodriguez',
            role: 'Español, inglés · 12 años de experiencia · Chofer',
            license: {
              type: 'Licencia Federal de Conductor',
              number: 'QRO0042573',
              category: 'Categoría A, F — Pasaje y Turismo · Pasaje, Puertos y Aeropuertos',
              validThrough: 'Vigente hasta abril de 2027',
              issuer: 'Secretaría de Comunicaciones y Transportes (SCT)',
            },
          },
        ],
        vehicles: [
          {
            name: 'Vehículo 1',
            photos: [
              '/assets/team/vehicles/pasat-1.jpg',
              '/assets/team/vehicles/pasat-2.jpg',
              '/assets/team/vehicles/pasat-3.jpg',
              '/assets/team/vehicles/pasat-4.jpg',
            ],
          },
          {
            name: 'Vehículo 2',
            photos: ['/assets/team/vehicles/van-1.jpg', '/assets/team/vehicles/van-2.jpg', '/assets/team/vehicles/van-3.jpg'],
          },
        ],
      },
    ],
    partnersTitle: 'Nuestra red de aliados — Cancún y la Riviera Maya',
    partnersLead:
      'Más que simplemente crear alianzas, seleccionamos, evaluamos y fortalecemos continuamente nuestra red de especialistas líderes, clínicas y protocolos médicos de vanguardia, siempre buscando innovación y excelencia para nuestros pacientes.',
    partners: [
      {
        icon: '🏥',
        name: 'Timeless Beauty',
        detail: 'Medicina estética, regenerativa y de longevidad · Playa del Carmen, Quintana Roo',
        slug: 'timeless-beauty',
        metaDescription: 'Timeless Beauty en Playa del Carmen: medicina estética y regenerativa con el Dr. Luigi Palermo y el Dr. Fernando José Núñez Prouxl. Fotos y cédulas.',
        image: '/assets/partners/luigi/luigi-1.jpg',
        body: 'Timeless Beauty es un centro médico integral en la Riviera Maya con cuatro disciplinas: medicina estética, medicina regenerativa (exosomas, PRP y terapias celulares), medicina de longevidad, y rendimiento humano. Liderado por el Dr. Luigi Palermo, Educador recomendado por Allergan Aesthetics, junto con el cirujano plástico certificado Dr. Fernando José Núñez Prouxl.',
        physicians: [
          { name: 'Dr. Luigi Palermo', credential: 'Cédula Profesional 7606055', role: 'Director Médico · Medicina Estética y Regenerativa' },
          { name: 'Dr. Fernando José Núñez Prouxl', credential: 'Cédula Profesional 10566813', role: 'Cirugía Plástica, Estética y Reconstructiva' },
        ],
        role:
          'Aquí se realiza el tratamiento en los casos estéticos y regenerativos — el consultorio, el equipo y los médicos son suyos. Kern Stem Care no trata a nadie: canalizamos tu caso al proveedor adecuado, coordinamos la cita y el viaje alrededor de ella, y te acompañamos durante la estancia. Las decisiones médicas son de los médicos que aparecen abajo.',
        handles: {
          title: 'Las terapias con las que trabaja esta clínica',
          body: 'Medicina estética y regenerativa, que en este sitio significa <a href="/es/services/fibroblasts/">fibroblastos</a> — las células que forman el colágeno de la piel — y <a href="/es/services/exosomes/">exosomas</a>. Fíjate en el domicilio: esta clínica está en Playa del Carmen, no en Cancún. Lo que cuesta cada aplicación está en la <a href="/es/precios/">página de precios</a>.',
        },
        verify: {
          title: 'Los dos números de esta página',
          body: 'Cada médico de arriba tiene su <em>cédula profesional</em> — 7606055 y 10566813. Son dos búsquedas distintas en el registro federal, y cada una debe regresar su propio nombre con su título.',
          link: { label: 'Registro Nacional de Profesionistas (SEP)', href: 'https://www.gob.mx/cedulaprofesional' },
        },
        photos: [
          '/assets/partners/luigi/luigi-1.jpg',
          '/assets/partners/luigi/luigi-2.jpg',
          '/assets/partners/luigi/luigi-3.jpg',
          '/assets/partners/luigi/luigi-4.jpg',
        ],
      },
      {
        icon: '🏥',
        name: 'Y&H Clinic',
        detail: 'Medicina regenerativa y terapia celular · Cancún, Quintana Roo',
        slug: 'yh-clinic',
        metaTitle: 'Y&H Clinic Cancún — Clínica aliada',
        metaDescription: 'Y&H Clinic en Cancún: células madre, exosomas y fibroblastos con la Dra. Beleguí Sánchez Guzmán, cédula 11082915. Fotos, médicos y cómo verificarlos.',
        image: '/assets/partners/yh/yh-1.jpg',
      photos: [
        '/assets/partners/yh/yh-exterior-1.jpg',
        '/assets/partners/yh/yh-exterior-2.jpg',
        '/assets/partners/yh/yh-1.jpg',
        '/assets/partners/yh/yh-2.jpg',
        '/assets/partners/yh/yh-3.jpg',
        '/assets/partners/yh/yh-4.jpg',
        '/assets/partners/yh/yh-5.jpg',
        '/assets/partners/yh/yh-6.jpg',
      ],
        body:
          'Y&H Clinic trabaja en medicina regenerativa y terapia celular, con consultorios en Cancún y en Zapopan, Jalisco. Su programa publicado incluye terapia con células madre mesenquimales, fibroblastos, exosomas, pellets de reemplazo hormonal, sueroterapia y quelación, y plasma rico en plaquetas. En Cancún la atención la brinda la Dra. Beleguí Sánchez Guzmán, cuya cédula puedes verificar tú mismo en el registro de la SEP.',
        physicians: [
          { name: 'Dra. Beleguí Sánchez Guzmán', credential: 'Cédula Profesional 11082915', role: 'Médica · Médico Cirujano' },
        ],
        role:
          'Los consultorios de Cancún donde se atiende a los pacientes que coordinamos. Aquí la atención la brinda la Dra. Beleguí Sánchez Guzmán, que aparece abajo con su número de cédula. Kern Stem Care no trata a nadie: canalizamos tu caso, coordinamos la cita y el viaje alrededor de ella, y te acompañamos durante la estancia.',
        handles: {
          title: 'Las terapias con las que trabaja esta clínica',
          body: 'Del programa que aparece arriba, tres tienen su propia página aquí: <a href="/es/services/stem-cells/">células madre</a>, <a href="/es/services/fibroblasts/">fibroblastos</a> y <a href="/es/services/exosomes/">exosomas</a>. Los pellets hormonales, la quelación y el plasma rico en plaquetas son parte de lo que hace esta clínica, pero quedan fuera de lo que coordina Kern Stem Care. Qué proveedor atiende tu caso lo decide el médico en tu evaluación, nunca se define de antemano. Los precios están <a href="/es/precios/">aquí</a>.',
        },
        verify: {
          title: 'El número de esta página',
          body: 'La Dra. Sánchez Guzmán tiene <em>cédula profesional</em> 11082915, y es la médica que atiende aquí a los pacientes que coordinamos. Una sola búsqueda en el registro federal regresa su nombre y su título: Médico Cirujano.',
          link: { label: 'Registro Nacional de Profesionistas (SEP)', href: 'https://www.gob.mx/cedulaprofesional' },
        },
      },
      {
        icon: '🔬',
        name: 'NAO Biotechnology',
        detail: 'Laboratorio de terapia celular · Licencia Sanitaria No. 2414150080080416',
        slug: 'nao-biotechnology',
        image: '/assets/partners/nao-laboratorio.jpg',
        body: 'NAO Biotechnology procesa y analiza cada lote de células antes de enviarlo: tamizaje microbiológico (bacterias, micoplasma, hongos y levaduras), panel completo de serología para enfermedades infecciosas (Hepatitis B/C, VIH I/II, SARS-CoV-2, Chlamydia, VDRL), citometría de flujo para viabilidad e identidad celular, análisis de cariotipo para estabilidad genética, y tamizaje de expresión de oncogenes. Cada lote se entrega con su propio Certificado de Calidad firmado.',
        qualityLead: { name: 'Teresita Irais Álvarez Olvera', credential: 'Cédula Profesional 10506533', role: 'Bióloga' },
        role:
          'El laboratorio que prepara las células antes de que lleguen a una clínica. El pedido entra cuando tu tratamiento está pagado, tu lote se prepara y se entrega en la clínica para tu cita con su propio Certificado de Calidad firmado. Los conteos celulares que publicamos en la página de precios — 56 millones por articulación tratada, o 2 millones por kilogramo de peso corporal en una aplicación de antienvejecimiento — se preparan y se verifican aquí.',
        tests: {
          title: 'Qué se le analiza a cada lote',
          lead: 'Ésta es la parte del tratamiento que un paciente casi nunca alcanza a ver, así que vale la pena ponerla completa. Todo esto corre antes de que un lote salga, y los resultados van en el certificado que viaja con él.',
          items: [
            { name: 'Tamizaje microbiológico', purpose: 'Bacterias, micoplasma, hongos y levaduras. Contaminación que sería invisible dentro del frasco.' },
            { name: 'Serología de enfermedades infecciosas', purpose: 'Panel completo sobre el material del donante: Hepatitis B y C, VIH I/II, SARS-CoV-2, Chlamydia y sífilis (VDRL).' },
            { name: 'Citometría de flujo', purpose: 'Cuenta las células que de verdad están vivas y confirma que llevan los marcadores de identidad del tipo celular que deben ser. De aquí salen la viabilidad y el conteo que aparecen en tu certificado.' },
            { name: 'Análisis de cariotipo', purpose: 'Revisa los cromosomas para comprobar estabilidad genética — así detecta un laboratorio que un lote cultivado se desvió.' },
            { name: 'Tamizaje de expresión de oncogenes', purpose: 'Busca expresión de genes asociados al crecimiento celular descontrolado.' },
          ],
          note: 'Cada lote que sale de este laboratorio lleva el suyo, firmado. Pide el que corresponde a tu lote — no un folleto general — y léelo contra la lista de arriba.',
        },
        handles: {
          title: 'Qué prepara este laboratorio',
          body: 'Todo producto celular que coordinamos empieza aquí: <a href="/es/services/stem-cells/">células madre</a> para las aplicaciones articulares e intravenosas, <a href="/es/services/exosomes/">exosomas</a>, <a href="/es/services/fibroblasts/">fibroblastos</a> para el trabajo estético y <a href="/es/services/placenta/">placenta liofilizada</a>. El conteo de tu caso lo define el médico tratante y queda impreso en el certificado que viaja con el lote; la cifra que cuesta cada aplicación está en la <a href="/es/precios/">página de precios</a>.',
        },
        verify: {
          title: 'Los dos números de esta página',
          body: 'Son dos cosas distintas y se comprueban distinto. La <em>cédula profesional</em> de arriba — 10506533 — es de la bióloga que firma la calidad, y el registro federal te la confirma en menos de un minuto. La licencia sanitaria 2414150080080416 es del laboratorio, y para ésa no existe buscador público: el PDF es la prueba, así que pídelo.',
          link: { label: 'Cómo comprobar a un proveedor, paso a paso', href: '/es/como-elegir-clinica/' },
        },
        photos: [
          '/assets/partners/nao/nao-1.jpg',
          '/assets/partners/nao/nao-2.jpg',
          '/assets/partners/nao/nao-3.jpg',
          '/assets/partners/nao/nao-4.jpg',
          '/assets/partners/nao/nao-5.jpg',
          '/assets/partners/nao/nao-6.jpg',
          '/assets/partners/nao/nao-7.jpg',
          '/assets/partners/nao/nao-8.jpg',
          '/assets/partners/nao/nao-9.jpg',
        ],
      },
      { icon: '🔬', name: '[Partner Laboratory]', detail: '[Laboratorio de terapia celular · acreditación]', slug: 'partner-lab-2' },
    ],
  },
  testimonials: {
    eyebrow: 'Historias de Pacientes',
    h2: 'Historias reales. Esperanza real. Cambio real.',
    lead: 'Cada camino es diferente. Cada historia importa. Descubre las experiencias de pacientes que eligieron un camino distinto con <strong>Kern Stem Care</strong>.<br><br><strong>Mira sus historias. Siente la diferencia.</strong>',
    filters: [
      { key: 'all', label: 'Todas' },
      { key: 'usa', label: '🇺🇸 Pacientes de EE.UU.' },
      { key: 'canada', label: '🇨🇦 Pacientes de Canadá' },
      { key: 'ortho', label: 'Ortopédico y Articular' },
      { key: 'neuro', label: 'Neurológico' },
      { key: 'auto', label: 'Autoinmune' },
      { key: 'wellness', label: 'Bienestar y Antiedad' },
    ],
    cards: [
      { seg: 'usa ortho', drop: '[embed: video-1.mp4 / YouTube ID]', name: '[Patient first name, State]', summary: '[Resumen de una línea de su historia]' },
      { seg: 'canada neuro', drop: '[embed: video-2.mp4 / YouTube ID]', name: '[Patient first name, Province]', summary: '[Resumen de una línea de su historia]' },
      { seg: 'usa wellness', drop: '[embed: video-3.mp4 / YouTube ID]', name: '[Patient first name, State]', summary: '[Resumen de una línea de su historia]' },
    ],
    note: '<strong>Aviso sobre testimonios:</strong> Los testimonios reflejan experiencias individuales y no son una promesa de resultados. Los pacientes mostrados dieron consentimiento por escrito para compartir su historia. Los resultados no son típicos y varían de persona a persona.',
  },
  faq: {
    eyebrow: 'Preguntas Frecuentes',
    h2: 'Las preguntas más frecuentes',
    items: [
      { q: '¿Las células madre realmente pueden ayudar con mi dolor de espalda?', a: 'Las células madre mesenquimales pueden ayudar a pacientes con lesiones o condiciones musculoesqueléticas. Para ello es importante una evaluación que personalice el tratamiento a tu caso específico.', href: '/es/services/stem-cells' },
      { q: '¿Cuáles son los riesgos reales de los tratamientos con células madre?', a: 'Como todo procedimiento médico, los tratamientos con células madre tienen riesgos reales — los más comunes son dolor temporal, inflamación o infección en la zona tratada. Los riesgos más serios de este campo vienen de proveedores no regulados: fuentes celulares sin verificar, malas prácticas de laboratorio o clínicas sin licencia. Para reducir exactamente eso existe nuestro proceso de verificación — solo coordinamos con clínicas con licencia gubernamental (COFEPRIS) y laboratorios certificados — y el médico tratante revisa contigo los riesgos específicos de tu caso antes de decidir nada. Ningún proveedor legítimo te dirá que un procedimiento está libre de riesgos.', href: '/es/about#nuestra-red' },
      { q: '¿Cuántos días de estancia se necesitan para la aplicación de células madre en Cancún con Kern Stem Care?', a: 'Una estancia típica es de tres días: el día uno llegas y te instalas, el día dos es tu tratamiento en la clínica, y el día tres vuelas de regreso a casa. Coordinamos tu traslado del aeropuerto, hospedaje y citas para que toda la estancia corra con un solo itinerario claro — y si tu plan médico requiere algo distinto, lo sabrás antes de comprar tus vuelos.', href: '/es/process' },
      { q: '¿Es seguro viajar a Cancún para esto?', a: 'Cancún es el principal destino turístico internacional de México, con vuelos directos de 2 a 4 horas desde las principales ciudades de EE.UU. y Canadá. Coordinamos traslado del aeropuerto, hospedaje y citas, y tu coordinador bilingüe te acompaña durante toda la estancia.', href: '/es/process#viaje-y-logistica' },
      { q: '¿Por qué la terapia con células madre es legal en México y no en Estados Unidos?', a: 'Sí es legal en ambos marcos, pero distinto: en México, COFEPRIS —la autoridad sanitaria federal— permite el acceso a terapias celulares en clínicas y laboratorios con licencia, mientras que en EE.UU. la FDA las limita a ensayos clínicos. No es un vacío legal: es un marco regulatorio diferente, y por eso solo coordinamos con establecimientos licenciados.', href: '/es/blog/es-legal-la-terapia-con-celulas-madre-en-mexico' },
      { q: '¿Las clínicas socias de Kern Stem Care cuentan con licencias?', a: 'Sí. Nuestras clínicas socias cuentan con las licencias que exige la autoridad sanitaria de México (COFEPRIS), y Kern Stem Care evalúa constantemente, de forma externa e independiente, su vigencia y el cumplimiento de cada requerimiento — con la finalidad de que todos nuestros pacientes reciban su tratamiento de manera segura, en instalaciones legítimas.', href: '/es/about#nuestra-red' },
      { q: '¿Cómo sé de dónde vienen las células que me aplicarían?', a: 'Cada lote legítimo viene con un certificado de análisis (COA) del laboratorio, que documenta el origen del tejido, el conteo celular, la viabilidad y las pruebas de esterilidad. Trabajamos solo con laboratorios licenciados que lo emiten, y puedes pedirlo antes de decidir.', href: '/es/services/stem-cells' },
    ],
  },
  membership: {
    eyebrow: 'Membresía',
    h2: 'Hazte miembro de Kern Stem Care',
    lead: 'Elige cómo quieres tenernos a tu lado. La membresía cubre nuestros servicios de coordinación, concierge y seguimiento — el tratamiento médico siempre lo cotiza por separado el proveedor.',
    tiers: [
      {
        eyebrow: 'Comunidad',
        price: 'Free',
        desc: 'Para quienes exploran sus opciones.',
        features: ['Revisión de caso y consulta gratis', 'Boletín mensual de bienestar', 'Guías educativas y novedades'],
        cta: 'Unirme Gratis',
        ctaHref: '#newsletter',
      },
      {
        eyebrow: 'Concierge del Paciente',
        price: '$[XXX]',
        priceIsPh: true,
        priceSuffix: ' / viaje',
        desc: 'Coordinación completa para un viaje de tratamiento.',
        features: ['Todo lo de Comunidad', 'Coordinador bilingüe dedicado', 'Selección de proveedor y agenda de citas', 'Viaje, hospedaje y transporte gestionados', 'Apoyo presencial en Cancún'],
        cta: 'Comenzar',
        ctaHref: '#contact',
        featured: true,
        badge: 'MÁS POPULAR',
      },
      {
        eyebrow: 'Bienestar VIP',
        price: '$[XXX]',
        priceIsPh: true,
        priceSuffix: ' / año',
        desc: 'Para clientes recurrentes y de bienestar a largo plazo.',
        features: ['Todo lo de Concierge', 'Agenda y coordinación prioritaria', 'Coordinación de seguimiento continuo', 'Tarifas de miembro con servicios aliados <span class="ph">[si aplica]</span>'],
        cta: 'Hablar con Nosotros',
        ctaHref: '#contact',
      },
    ],
    newsletter: {
      title: 'Suscríbete a nuestro boletín gratis',
      body: 'Consejos de bienestar, historias de pacientes y novedades. Cancela cuando quieras.',
      phEmail: 'you@email.com',
      submit: 'Suscribirme',
    },
    note: '<strong>Nota:</strong> Las cuotas de membresía cubren únicamente los servicios de coordinación y concierge de Kern Stem Care. El tratamiento médico, las evaluaciones y los costos de cualquier terapia los fija y los cobra el proveedor independiente, y se cotizan por separado. La membresía no garantiza aceptación para tratamiento ni ningún resultado médico.',
  },
  contact: {
    eyebrow: 'Comenzar',
    h2: 'Solicita tu evaluación gratuita, sin compromiso',
    info: [
      { icon: '📞', title: 'Llamada / WhatsApp', value: '+52 998 767 8979' },
      { icon: '✉️', title: 'Correo', value: 'kernstemcare@gmail.com' },
      { icon: '📍', title: 'Oficina de la Agencia', value: 'Retorno Viento 15, SM 4, Benito Juárez, Cancún, Q.R., México' },
      { icon: '🕐', title: 'Horario', value: 'Lun–Sáb, 9am–6pm CST' },
    ],
    form: {
      labelFirst: 'Nombre',
      labelLast: 'Apellido',
      labelEmail: 'Correo',
      labelPhone: 'Teléfono',
      labelCountry: 'País',
      countryOptions: ['United States', 'Canada', 'Mexico', 'Other'],
      labelArea: 'Área de interés',
      areaOptions: ['Articular y Ortopédico', 'Lesiones Deportivas y Recuperación', 'Bienestar y Soporte Inmune', 'Antienvejecimiento y Longevidad', 'Salud y Bienestar en Adultos Mayores', 'Estética y Piel', 'Soporte Metabólico y Hormonal', 'Terapia de Implante de Placenta', 'Personalizado / Aún no estoy seguro'],
      labelMessage: 'Cuéntenos su situación',
      submit: 'Solicitar Evaluación Gratis',
      fineprint: 'Respetamos su privacidad. Su información se usa solo para responder a su solicitud. Este formulario no brinda consejo médico ni garantiza tratamiento.',
    },
  },
  footer: {
    blurb:
      'Agencia de coordinación médica legalmente constituida en Cancún, que guía a pacientes de todo el mundo — incluyendo Estados Unidos y Canadá — hacia clínicas, médicos y laboratorios independientes y con licencia.',
    cols: [
      {
        title: 'Explorar',
        links: [
          { href: '#about', label: 'Nosotros' },
          { href: '#treatments', label: 'Qué Coordinamos' },
          { href: '#team', label: 'Equipo y Aliados' },
          { href: '#testimonials', label: 'Testimonios' },
        ],
      },
      {
        title: 'Pacientes',
        links: [
          { href: '#journey', label: 'Proceso' },
          { href: '#faq', label: 'Preguntas' },
          { href: '#contact', label: 'Consulta Gratis' },
        ],
      },
    ],
    contactCol: { title: 'Contacto', links: ['+52 998 767 8979', 'kernstemcare@gmail.com', 'Cancún, Q.R., México'] },
    disclaimer:
      '<strong>Aviso importante:</strong> Kern Stem Care es una agencia de coordinación médica y de viajes. <strong>No somos una clínica, hospital ni proveedor médico</strong> y no brindamos tratamiento, diagnóstico ni consejo médico. Toda la atención médica la brindan clínicas, médicos y laboratorios independientes y con licencia. La información de este sitio es solo para fines educativos generales. Muchas de las terapias que coordinamos no están aprobadas por la FDA de EE.UU. ni Health Canada y se consideran de investigación. No garantizamos resultados ni cura. Consulte siempre a un médico calificado antes de tomar decisiones médicas.',
    privacy: 'Política de Privacidad',
    terms: 'Términos de Uso',
    rights: 'Todos los derechos reservados.',
    legalEntityPh: 'Kern Corsa Medical Group, S.A. de C.V.',
  },
  whatsappLabel: 'Escríbenos',
  whatsappMessage: 'Hola Kern Stem Care, me gustaría una consulta gratuita.',
  whatsappAria: 'Escríbenos por WhatsApp',
};

export const homeContent: Record<Lang, HomeContent> = { en, es };
