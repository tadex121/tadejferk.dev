import { PROJECT_LINKS } from "./site-links";

export type Locale = "en" | "sl";

type TimelineEntry = { period: string; title: string; description: string };
export type ServiceKind = "web" | "shop" | "ai" | "mobile";
export type ProductKind = "futwizard" | "parcelRadar" | "denmotion" | "atlas";

type Service = {
  kind: ServiceKind;
  title: string;
  description: string;
  example: string;
  exampleUrl?: string;
  inProgress?: boolean;
};

export type Dictionary = {
  nav: {
    work: string;
    about: string;
    services: string;
    contact: string;
    cta: string;
    language: string;
    skip: string;
  };
  hero: {
    badge: string;
    role: string;
    titleStart: string;
    titleJoin: string;
    titleEmphasis: string;
    subtitle: string;
    ctaWork: string;
    ctaContact: string;
    contactTitle: string;
    experience: { value: string; label: string };
    highlight: { value: string; label: string };
    liveTitle: string;
    liveStatus: string;
    products: {
      kind: ProductKind;
      name: string;
      domain: string;
      metric: string;
    }[];
  };
  techLabel: string;
  work: {
    label: string;
    title: string;
    emphasis: string;
    subtitle: string;
    own: string;
    client: string;
    live: string;
    visit: string;
    scrollHint: string;
    caseStudy: string;
    futwizard: { description: string; simulatorNote: string };
    parcelRadar: {
      description: string;
      stats: { value: string; label: string }[];
    };
    saas: { title: string; description: string; screenshotAlt: string };
    denmotion: { description: string; server: string; screenshotAlt: string };
    nutrisafe: { description: string; screenshotAlt: string };
    nkDol: { tag: string; description: string; screenshotAlt: string };
  };
  about: {
    label: string;
    title: string;
    emphasis: string;
    paragraphs: string[];
    timeline: TimelineEntry[];
  };
  services: {
    label: string;
    title: string;
    emphasis: string;
    exampleLabel: string;
    inProgressLabel: string;
    items: Service[];
  };
  contact: {
    title: string;
    emphasis: string;
    subtitle: string;
    cta: string;
    close: string;
    footerLeft: string;
    steps: string[];
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submit: string;
      sending: string;
      success: string;
      error: string;
      nameRequired: string;
      emailRequired: string;
      emailInvalid: string;
      messageRequired: string;
    };
  };
};

export const dictionaries: Record<Locale, Dictionary> = {
  sl: {
    nav: {
      work: "Projekti",
      about: "O meni",
      services: "Storitve",
      contact: "Kontakt",
      cta: "Pišite mi",
      language: "Jezik",
      skip: "Preskoči na vsebino",
    },
    hero: {
      badge: "Odprt za nove projekte",
      role: "Software engineer · Ljubljana",
      titleStart: "Aplikacije",
      titleJoin: "od ideje",
      titleEmphasis: "do produkcije.",
      subtitle:
        "Software engineer iz okolice Ljubljane. Podjetjem in startupom zgradim aplikacijo ali spletno trgovino in jo pripeljem do prvih plačujočih uporabnikov. Laravel, TypeScript, Vue in React.",
      ctaWork: "Oglejte si projekte",
      ctaContact: "Pišite mi",
      contactTitle: "Povežimo se.",
      experience: {
        value: "5+",
        label: "let profesionalnega razvoja spletnih aplikacij",
      },
      highlight: {
        value: "2.400+",
        label: "rešenih SBC izzivov za 200+ igralcev",
      },
      liveTitle: "V produkciji",
      liveStatus: "V živo",
      products: [
        {
          kind: "futwizard",
          name: "Futwizard",
          domain: "futwizard.com",
          metric: "200+ uporabnikov",
        },
        {
          kind: "parcelRadar",
          name: "Parcel Radar",
          domain: "radar.kdigital.si",
          metric: "854.000 parcel",
        },
        {
          kind: "denmotion",
          name: "Denmotion Sports",
          domain: "denmotionsports.com",
          metric: "Spletna trgovina",
        },
        {
          kind: "atlas",
          name: "Atlas Commerce",
          domain: "atlas.kdigital.si",
          metric: "E-commerce platforma",
        },
      ],
    },
    techLabel: "Tehnologije",
    work: {
      label: "Izbrani projekti",
      title: "Zgrajeno in",
      emphasis: "v uporabi.",
      subtitle:
        "Lastni produkti in projekti za stranke, od Chrome razširitev do spletnih trgovin.",
      own: "Lastni produkt",
      client: "Za stranko",
      live: "V živo",
      visit: "Obiščite stran",
      scrollHint: "Scrollajte",
      caseStudy: "Kako je nastalo",
      futwizard: {
        description:
          "Chrome razširitev za EA FC Ultimate Team, ki samodejno reši SBC izzive, tudi večdelne, in pove, ali se nagrada splača. Mesečne naročnine prek Stripa, mobilna aplikacija v pripravi.",
        simulatorNote: "Tako izgleda reševanje v razširitvi",
      },
      parcelRadar: {
        description:
          "Vsak dan zbere nove oglase za gradbene parcele in jih poveže s katastrom, poplavnimi območji in dejanskimi prodajnimi cenami. Kupec v minuti vidi, ali je parcela vredna ogleda.",
        stats: [
          { value: "854.000", label: "parcel v bazi" },
          { value: "26", label: "občin" },
          { value: "Dnevno", label: "osveževanje" },
        ],
      },
      saas: {
        title: "Atlas Commerce",
        description:
          "Lastna e-commerce platforma: katalog, košarica, naročila, plačila in administracija. Na njej teče tudi trgovina Denmotion Sports. Prihaja AI pomočnik za opise in povezane izdelke.",
        screenshotAlt: "Demo trgovina Atlas Commerce",
      },
      denmotion: {
        description:
          "Za Denmotion Sports sem naredil dizajn, spletno trgovino s plačili na moji e-commerce platformi, integracije in lasten strežnik. Trgovina je zamenjala staro stran na Yoli, še naprej jo razvijam in vzdržujem.",
        server: "Lasten strežnik",
        screenshotAlt: "Spletna trgovina Denmotion Sports",
      },
      nutrisafe: {
        description:
          "Mobilna aplikacija, ki s fotografije deklaracije prebere sestavine in pove, ali je živilo varno za vašo dieto. Naročnina prek App Stora.",
        screenshotAlt: "Spletna stran NutriSafe",
      },
      nkDol: {
        tag: "Za stranko · Šport",
        description:
          "Spletna stran in administracija Nogometnega kluba Dol: prijave, prisotnost na treningih, obračun trenerjev in analiza treningov.",
        screenshotAlt: "Spletna stran NK Dol",
      },
    },
    about: {
      label: "O meni",
      title: "Kdo",
      emphasis: "sem.",
      paragraphs: [
        "Sem software engineer z več kot 5 leti profesionalnih izkušenj, zadnja leta v SaaS produktni ekipi. Najraje gradim produkte od začetka do konca: od arhitekture in baze do strežnika in prvih uporabnikov.",
        "Pišem kodo, ki jo lahko prevzame tudi nekdo drug, držim se realnih rokov in redno pokažem, kje je projekt. Gradim tudi lastne produkte, zato poznam tudi plat, ki je ni v kodi: uporabnike, podporo in plačila.",
      ],
      timeline: [
        {
          period: "2023 - danes",
          title: "Software engineer v SaaS produktni ekipi",
          description:
            "Razvoj novih funkcionalnosti v velikem SaaS sistemu, optimizacija poizvedb na velikih podatkih in testi.",
        },
        {
          period: "Za stranke",
          title: "Samostojni projekti (s.p.)",
          description: "Spletne trgovine in aplikacije za podjetja.",
        },
        {
          period: "Lastni produkti",
          title: "Futwizard, Parcel Radar, NutriSafe",
          description: "Razvoj, strežniki, plačila in podpora uporabnikom.",
        },
      ],
    },
    services: {
      label: "Storitve",
      title: "Kaj lahko naredim",
      emphasis: "za vas.",
      exampleLabel: "Primer",
      inProgressLabel: "V razvoju",
      items: [
        {
          kind: "web",
          title: "Spletne aplikacije",
          description:
            "Od prve verzije (MVP) do produkcije in vzdrževanja po zagonu.",
          example: "Parcel Radar",
          exampleUrl: PROJECT_LINKS.parcelRadar,
        },
        {
          kind: "shop",
          title: "Spletne trgovine",
          description:
            "Trgovina po meri s plačili, gostovanjem in selitvijo s stare platforme.",
          example: "Denmotion Sports",
          exampleUrl: PROJECT_LINKS.denmotion,
        },
        {
          kind: "ai",
          title: "AI integracije",
          description:
            "Samodejni opisi izdelkov, odgovori na pogosta vprašanja in avtomatizacije, ki prihranijo ročno delo.",
          example: "Atlas Commerce",
          exampleUrl: PROJECT_LINKS.saas,
          inProgress: true,
        },
        {
          kind: "mobile",
          title: "Mobilne aplikacije",
          description:
            "Aplikacije za iOS in Android, ki uporabljajo isti sistem kot vaša spletna stran.",
          example: "NutriSafe (App Store)",
          exampleUrl: PROJECT_LINKS.nutrisafe,
        },
      ],
    },
    contact: {
      title: "Imate projekt v mislih?",
      emphasis: "Pogovorimo se.",
      subtitle:
        "Opišite, kaj potrebujete, v nekaj stavkih. V 2 delovnih dneh vam odgovorim z oceno časa in naslednjimi koraki.",
      cta: "Pošljite sporočilo",
      close: "Zapri obrazec",
      footerLeft: "Tadej Ferk · Ljubljana, Slovenija",
      steps: [
        "Kratek uvodni pogovor",
        "Pisna ponudba s fiksno ceno in časovnico",
        "Redni prikaz napredka",
      ],
      form: {
        nameLabel: "Ime",
        namePlaceholder: "Vaše ime",
        emailLabel: "E-naslov",
        emailPlaceholder: "ime@podjetje.si",
        messageLabel: "Sporočilo",
        messagePlaceholder: "Kaj bi radi zgradili?",
        submit: "Pošlji",
        sending: "Pošiljam ...",
        success: "Hvala, sporočilo sem prejel. Odgovorim v 2 delovnih dneh.",
        error:
          "Sporočila ni bilo mogoče poslati. Poskusite znova čez nekaj minut ali mi pišite na LinkedIn.",
        nameRequired: "Vpišite svoje ime.",
        emailRequired: "Vpišite svoj e-naslov.",
        emailInvalid: "E-naslov ni pravilen. Preverite ga.",
        messageRequired: "Napišite kratko sporočilo.",
      },
    },
  },
  en: {
    nav: {
      work: "Work",
      about: "About",
      services: "Services",
      contact: "Contact",
      cta: "Get in touch",
      language: "Language",
      skip: "Skip to content",
    },
    hero: {
      badge: "Open to new projects",
      role: "Software engineer · Ljubljana",
      titleStart: "Apps",
      titleJoin: "from idea",
      titleEmphasis: "to production.",
      subtitle:
        "Software engineer near Ljubljana. I build apps and online stores for businesses and startups, all the way to the first paying users. Laravel, TypeScript, Vue and React.",
      ctaWork: "See my work",
      ctaContact: "Get in touch",
      contactTitle: "Let's talk.",
      experience: {
        value: "5+",
        label: "years of building web applications professionally",
      },
      highlight: { value: "2,400+", label: "SBCs solved for 200+ players" },
      liveTitle: "In production",
      liveStatus: "Live",
      products: [
        {
          kind: "futwizard",
          name: "Futwizard",
          domain: "futwizard.com",
          metric: "200+ users",
        },
        {
          kind: "parcelRadar",
          name: "Parcel Radar",
          domain: "radar.kdigital.si",
          metric: "854,000 plots",
        },
        {
          kind: "denmotion",
          name: "Denmotion Sports",
          domain: "denmotionsports.com",
          metric: "Online store",
        },
        {
          kind: "atlas",
          name: "Atlas Commerce",
          domain: "atlas.kdigital.si",
          metric: "E-commerce platform",
        },
      ],
    },
    techLabel: "Tech stack",
    work: {
      label: "Selected work",
      title: "Built and",
      emphasis: "in use.",
      subtitle:
        "Own products and client work, from Chrome extensions to online stores.",
      own: "Own product",
      client: "Client work",
      live: "Live",
      visit: "Visit site",
      scrollHint: "Scroll",
      caseStudy: "How it was built",
      futwizard: {
        description:
          "Chrome extension for EA FC Ultimate Team that auto-solves SBC challenges, multi-part ones included, and tells you whether the reward is worth it. Monthly subscriptions via Stripe, mobile app in progress.",
        simulatorNote: "How solving looks inside the extension",
      },
      parcelRadar: {
        description:
          "Collects new building-plot listings every day and joins them with the land registry, flood zones and real sale prices. A buyer sees in a minute whether a plot is worth a visit.",
        stats: [
          { value: "854,000", label: "plots indexed" },
          { value: "26", label: "municipalities" },
          { value: "Daily", label: "refresh" },
        ],
      },
      saas: {
        title: "Atlas Commerce",
        description:
          "My own e-commerce platform: catalog, cart, orders, payments and admin. The Denmotion Sports store runs on it too. An AI assistant for descriptions and related products is next.",
        screenshotAlt: "Atlas Commerce demo store",
      },
      denmotion: {
        description:
          "For Denmotion Sports I did the design, an online store with payments on my own e-commerce platform, integrations and its own server. It replaced their old Yola site, and I keep developing and maintaining it.",
        server: "Self-hosted",
        screenshotAlt: "Denmotion Sports online store",
      },
      nutrisafe: {
        description:
          "A mobile app that reads the ingredients from a photo of the label and tells you whether the food is safe for your diet. Subscription through the App Store.",
        screenshotAlt: "NutriSafe website",
      },
      nkDol: {
        tag: "Client · Sports",
        description:
          "Website and admin for NK Dol football club: sign-ups, training attendance, coach payroll and training analysis.",
        screenshotAlt: "NK Dol website",
      },
    },
    about: {
      label: "About",
      title: "About",
      emphasis: "me.",
      paragraphs: [
        "I'm a software engineer with more than 5 years of professional experience, most recently in a SaaS product team. I like building products end to end: from architecture and the database to the server and the first users.",
        "I write code someone else can take over, keep to realistic deadlines and show progress regularly. I also build my own products, so I know the side that isn't in the code: users, support and payments.",
      ],
      timeline: [
        {
          period: "2023 - now",
          title: "Software engineer in a SaaS product team",
          description:
            "Building new features in a large SaaS system, optimising queries on large datasets and writing tests.",
        },
        {
          period: "Client work",
          title: "Independent projects",
          description: "Online stores and applications for businesses.",
        },
        {
          period: "Own products",
          title: "Futwizard, Parcel Radar, NutriSafe",
          description: "Development, servers, payments and user support.",
        },
      ],
    },
    services: {
      label: "Services",
      title: "What I can do",
      emphasis: "for you.",
      exampleLabel: "Example",
      inProgressLabel: "In progress",
      items: [
        {
          kind: "web",
          title: "Web applications",
          description:
            "From the first version (MVP) to production and maintenance after launch.",
          example: "Parcel Radar",
          exampleUrl: PROJECT_LINKS.parcelRadar,
        },
        {
          kind: "shop",
          title: "E-commerce",
          description:
            "Custom stores with payments, hosting and migration from your old platform.",
          example: "Denmotion Sports",
          exampleUrl: PROJECT_LINKS.denmotion,
        },
        {
          kind: "ai",
          title: "AI integrations",
          description:
            "Automatic product descriptions, answers to common questions and automations that save manual work.",
          example: "Atlas Commerce",
          exampleUrl: PROJECT_LINKS.saas,
          inProgress: true,
        },
        {
          kind: "mobile",
          title: "Mobile apps",
          description:
            "iOS and Android apps that share the same system as your website.",
          example: "NutriSafe (App Store)",
          exampleUrl: PROJECT_LINKS.nutrisafe,
        },
      ],
    },
    contact: {
      title: "Have a project in mind?",
      emphasis: "Let's talk.",
      subtitle:
        "Describe what you need in a few sentences. Within 2 working days I'll reply with a time estimate and next steps.",
      cta: "Send a message",
      close: "Close form",
      footerLeft: "Tadej Ferk · Ljubljana, Slovenia",
      steps: [
        "Short intro call",
        "Written fixed-price proposal and timeline",
        "Regular progress demos",
      ],
      form: {
        nameLabel: "Name",
        namePlaceholder: "Your name",
        emailLabel: "Email",
        emailPlaceholder: "name@company.com",
        messageLabel: "Message",
        messagePlaceholder: "What would you like to build?",
        submit: "Send",
        sending: "Sending...",
        success:
          "Thanks, I got your message. I'll reply within 2 working days.",
        error:
          "The message could not be sent. Try again in a few minutes or reach me on LinkedIn.",
        nameRequired: "Enter your name.",
        emailRequired: "Enter your email.",
        emailInvalid: "That email doesn't look right. Please check it.",
        messageRequired: "Write a short message.",
      },
    },
  },
};
