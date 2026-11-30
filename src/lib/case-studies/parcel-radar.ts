import { PROJECT_LINKS } from "../site-links";
import type { CaseStudy } from "./types";

export const parcelRadarCaseStudy: CaseStudy = {
  slug: "parcel-radar",
  name: "Parcel Radar",
  liveUrl: PROJECT_LINKS.parcelRadar,
  liveLabel: "radar.kdigital.si",
  stack: ["Laravel 13", "PostgreSQL", "PostGIS", "Vue 3", "Leaflet", "Docker"],
  content: {
    sl: {
      badge: "Lastni produkt",
      title: "Parcel Radar",
      tagline: "Parcela ocenjena, še preden greste na ogled.",
      intro:
        "Orodje, ki vsak dan zbere nove oglase za parcele in hiše ter vsako parcelo oceni iz javnih registrov. Zgradil sem ga kot osebno orodje za iskanje parcele v osrednji Sloveniji.",
      metaDescription:
        "Kako je nastal Parcel Radar: Laravel in PostGIS orodje, ki zbira oglase za parcele in jih oceni iz GURS, ETN, poplavnih kart in komunalnega katastra.",
      stats: [
        { value: "854.000", label: "parcel v bazi" },
        { value: "26", label: "občin" },
        { value: "0,1 s", label: "stran s parcelami" },
      ],
      problem: [
        "Oglasi za parcele so raztreseni po več portalih, agencije pa isto parcelo objavijo večkrat, pogosto z različnimi cenami.",
        "Ali je parcela res zazidljiva, izven poplavnega območja, komunalno opremljena in pošteno ocenjena, je skrito v ločenih javnih registrih. Za vsak oglas posebej to vzame ure.",
      ],
      features: [
        "Vsak dan zbere nove oglase in združi podvojene, tudi isto hišo pri različnih prodajalcih.",
        "Hrani zgodovino cen in označi oglase, ki so izginili.",
        "Obvestila po e-pošti ali Telegramu: en povzetek na zagon, nobeno sporočilo dvakrat.",
        "Vsako parcelo oceni od 1 do 100 in jo pokaže na zemljevidu.",
        "Javne dražbe in prodaje, čas vožnje do izbranih krajev in ure sonca 21. decembra.",
      ],
      architecture: [
        {
          name: "Oglasi in javni registri",
          detail: "GURS, ETN, kataster GJI, DRSV, OpenStreetMap",
        },
        {
          name: "Laravel 13",
          detail: "Uvoz, ocenjevanje in obvestila po urniku",
        },
        {
          name: "PostgreSQL + PostGIS",
          detail: "Vse parcele in prostorski izračuni v D96/TM",
        },
        {
          name: "Vue 3 + Leaflet",
          detail: "Zemljevid, filtri, izbor in kalkulator stroškov",
        },
      ],
      architectureNote:
        "Težki uvozi tečejo lokalno in se na strežnik prenesejo po občinah. Čas vožnje računa lasten Valhalla strežnik, sonce pa Python orodje na digitalnem modelu višin.",
      score: {
        title: "Kako nastane ocena",
        intro:
          "Vsak oglas za parcelo dobi oceno od 1 do 100, sestavljeno iz petih delov. Rdeče zastavice v besedilu oglasa odbijejo točke.",
        parts: [
          {
            label: "Cena",
            points: 40,
            detail: "glede na resnične prodaje v okolici",
          },
          {
            label: "Prostor za gradnjo",
            points: 20,
            detail: "širina in površina po odmikih",
          },
          {
            label: "Komunala",
            points: 15,
            detail: "voda, elektrika, kanalizacija, cesta",
          },
          {
            label: "Tveganja",
            points: 15,
            detail: "poplave, daljnovod, naklon, hrup",
          },
          {
            label: "Sonce",
            points: 10,
            detail: "ure neposrednega sonca 21. decembra",
          },
        ],
      },
      decisions: [
        {
          title: "Prostorska logika v bazi",
          body: "Širina gradbenega dela, poplave in čas vožnje so navadne SQL poizvedbe v PostGIS, v slovenskem koordinatnem sistemu D96/TM.",
        },
        {
          title: "Lastna kopija vseh parcel",
          body: "Parcele območja so kopirane lokalno namesto poizvedb na GURS v živo. Filtriranje je hitro, spremembe namembnosti zaznam sam, stran pa deluje tudi, ko GURS ne.",
        },
        {
          title: "Cene iz resničnih prodaj",
          body: "Ocena cene temelji na najbližjih primerljivih prodajah iz evidence trga nepremičnin, ne na oglaševanih cenah, ki so pogosto previsoke.",
        },
        {
          title: "Shranjene ocene",
          body: "Ocene se izračunajo ponoči in shranijo. Stran s parcelami se je na produkciji pospešila z 2,6 s na 0,1 s.",
        },
      ],
      result:
        "Radar vsak dan pregleda nove oglase v 26 občinah in pošlje povzetek z oceno vsakega. Baza ima 854.000 parcel, prvi zagon je našel okoli 1.200 oglasov.",
    },
    en: {
      badge: "Own product",
      title: "Parcel Radar",
      tagline: "A plot scored before you go and see it.",
      intro:
        "A tool that collects new listings for building plots and houses every day and scores every plot from public registers. I built it as a personal tool for finding a plot in central Slovenia.",
      metaDescription:
        "How Parcel Radar was built: a Laravel and PostGIS tool that collects plot listings and scores them from cadastre, real sale prices, flood maps and utility data.",
      stats: [
        { value: "854,000", label: "parcels in the database" },
        { value: "26", label: "municipalities" },
        { value: "0.1 s", label: "parcels page" },
      ],
      problem: [
        "Plot listings are spread across several portals, and agencies post the same plot several times, often at different prices.",
        "Whether a plot is really buildable, outside flood zones, connected to utilities and fairly priced is buried in separate public registers. Checking one listing takes hours.",
      ],
      features: [
        "Collects new listings every day and merges duplicates, even the same house from different sellers.",
        "Keeps price history and marks listings that disappeared.",
        "Alerts by e-mail or Telegram: one digest per run, never the same message twice.",
        "Scores every plot from 1 to 100 and shows it on a map.",
        "Public auctions and sales, driving time to chosen places and hours of sun on 21 December.",
      ],
      architecture: [
        {
          name: "Listings and public registers",
          detail:
            "Cadastre, real sale prices, utilities, flood maps, OpenStreetMap",
        },
        {
          name: "Laravel 13",
          detail: "Imports, scoring and alerts on a schedule",
        },
        {
          name: "PostgreSQL + PostGIS",
          detail: "Every parcel and all spatial maths in D96/TM",
        },
        {
          name: "Vue 3 + Leaflet",
          detail: "Map, filters, shortlist and cost calculator",
        },
      ],
      architectureNote:
        "Heavy imports run locally and are shipped to the server per municipality. Driving time comes from a self-hosted Valhalla server, sun hours from a Python tool on the elevation model.",
      score: {
        title: "How the score works",
        intro:
          "Every plot listing gets a score from 1 to 100 made of five parts. Red flags in the listing text take points off.",
        parts: [
          { label: "Price", points: 40, detail: "against real sales nearby" },
          {
            label: "Building space",
            points: 20,
            detail: "width and area after setbacks",
          },
          {
            label: "Utilities",
            points: 15,
            detail: "water, power, sewer, road",
          },
          {
            label: "Risks",
            points: 15,
            detail: "floods, power lines, slope, noise",
          },
          {
            label: "Sun",
            points: 10,
            detail: "hours of direct sun on 21 December",
          },
        ],
      },
      decisions: [
        {
          title: "Spatial logic in the database",
          body: "Buildable width, flood zones and driving time are plain SQL queries in PostGIS, in the Slovenian D96/TM coordinate system.",
        },
        {
          title: "A local copy of every parcel",
          body: "Parcels of the area are copied locally instead of querying the cadastre live. Filtering is fast, I detect rezoning myself, and the site keeps working when the source is down.",
        },
        {
          title: "Prices from real sales",
          body: "The price estimate is based on the closest comparable sales from the national real estate register, not on asking prices, which are often too high.",
        },
        {
          title: "Stored scores",
          body: "Scores are computed overnight and stored. The parcels page went from 2.6 s to 0.1 s in production.",
        },
      ],
      result:
        "The radar checks new listings in 26 municipalities every day and sends a digest with a score for each. The database holds 854,000 parcels, and the first run found about 1,200 listings.",
    },
  },
};
