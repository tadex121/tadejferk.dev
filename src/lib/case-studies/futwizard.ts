import { PROJECT_LINKS } from "../site-links";
import type { CaseStudy } from "./types";

export const futwizardCaseStudy: CaseStudy = {
  slug: "futwizard",
  name: "Futwizard",
  liveUrl: PROJECT_LINKS.futwizard,
  liveLabel: "futwizard.com",
  stack: [
    "Chrome Extension",
    "Node",
    "Python",
    "Laravel",
    "Vue 3",
    "Stripe",
    "Docker",
  ],
  content: {
    sl: {
      badge: "Lastni produkt",
      title: "Futwizard",
      tagline: "SBC izziv, rešen v nekaj sekundah.",
      intro:
        "Chrome razširitev za EA FC Ultimate Team, ki iz igralčevega kluba sestavi najcenejšo veljavno ekipo za SBC izzive. Zasnoval, razvil in vzdržujem sem jo sam, od reševalnika do naročnin.",
      metaDescription:
        "Kako je nastal Futwizard: Chrome razširitev za EA FC Ultimate Team z lastnim reševalnikom SBC izzivov, Node API in Laravel naročninami.",
      stats: [
        { value: "200+", label: "uporabnikov" },
        { value: "134", label: "zahtev iz igre v testih" },
        { value: "Pro", label: "naročnina prek Stripa" },
      ],
      problem: [
        "SBC izzivi v Ultimate Teamu imajo naložene zahteve: skupno oceno, kemijo, število igralcev iz lig, klubov in držav, redkost kart in točne ocene posameznih igralcev.",
        "Ročno sestavljanje najcenejše veljavne ekipe iz lastnega kluba vzame veliko časa, ena spregledana zahteva pa pomeni zapravljene kovance.",
      ],
      features: [
        "Iz igralčevega kluba sestavi najcenejšo veljavno ekipo.",
        "Pokaže, katere igralce še potrebujete in koliko stanejo.",
        "Reši celoten sklop izzivov naenkrat, s predogledom pred potrditvijo.",
        "Načrtovalec evolucij, odpiranje paketov in cene igralcev na futwizard.com.",
        "Brezplačni paket z 10 rešitvami na dan in Pro naročnina prek Stripa.",
      ],
      architecture: [
        {
          name: "Chrome razširitev",
          detail: "Teče v EA spletni aplikaciji, prebere izziv in klub",
        },
        {
          name: "Node API",
          detail: "Reševalnik v Dockerju, preveri naročnino in dnevno kvoto",
        },
        {
          name: "Optimizacijski solver",
          detail: "Natančno reševanje najtežjih izzivov",
        },
        {
          name: "Laravel + Vue",
          detail: "Računi, naročnine, nadzorna plošča in javne strani",
        },
      ],
      architectureNote:
        "Razširitev pošlje izziv na API, ta preveri prijavo prek Laravela, reši ekipo in jo vrne razširitvi. Mobilna aplikacija v pripravi poganja isto kodo kot razširitev.",
      decisions: [
        {
          title: "En modul pravil za vse",
          body: "API, razširitev in spletna stran berejo zahteve z istim modulom, zato se ne morejo razhajati. Preverjen je na 134 resničnih zahtevah iz igre. Neznana zahteva vrne jasno sporočilo, nikoli napačne ekipe.",
        },
        {
          title: "Hitra hevristika in natančen solver",
          body: "Večino izzivov reši hiter algoritem, najtežje pa natančen optimizacijski solver. Odgovor je tako hiter, rešitev pa vseeno čim cenejša.",
        },
        {
          title: "Testi na resničnih reševanjih",
          body: "Regresijski testi ponovijo resnične zahteve uporabnikov in preverijo lastnosti rezultata: veljavnost, kemijo in ceno v razponu 15 %. Točnega izhoda ne primerjajo, ker se cene na trgu ves čas spreminjajo.",
        },
        {
          title: "Postopno namesto prepisa",
          body: "Glavni strežnik z 8.500 vrsticami sem razbil v 38 manjših modulov, vsakega s svojim testom, medtem ko je produkt ves čas tekel za uporabnike.",
        },
      ],
      result:
        "Futwizard uporablja več kot 200 igralcev. Teče na lastnem strežniku, z brezplačnim paketom in Pro naročnino prek Stripa. Razširitev, API in spletno stran razvijam in vzdržujem sam.",
    },
    en: {
      badge: "Own product",
      title: "Futwizard",
      tagline: "An SBC solved in seconds.",
      intro:
        "A Chrome extension for EA FC Ultimate Team that builds the cheapest valid squad for Squad Building Challenges from the player's own club. I designed, built and run it on my own, from the solver to the subscriptions.",
      metaDescription:
        "How Futwizard was built: a Chrome extension for EA FC Ultimate Team with its own SBC solver, a Node API and Laravel subscriptions.",
      stats: [
        { value: "200+", label: "users" },
        { value: "134", label: "in-game requirements under test" },
        { value: "Pro", label: "subscription via Stripe" },
      ],
      problem: [
        "Squad Building Challenges in Ultimate Team stack requirements: team rating, chemistry, how many players from given leagues, clubs and nations, card rarity and exact player ratings.",
        "Building the cheapest valid squad from your own club by hand takes a long time, and one missed requirement means wasted coins.",
      ],
      features: [
        "Builds the cheapest valid squad from the player's own club.",
        "Shows which players are still missing and what they cost.",
        "Solves a whole set of challenges at once, with a preview before applying.",
        "Evolutions planner, pack opening and player prices on futwizard.com.",
        "A free plan with 10 solves a day and a Pro subscription through Stripe.",
      ],
      architecture: [
        {
          name: "Chrome extension",
          detail: "Runs inside EA's web app, reads the challenge and the club",
        },
        {
          name: "Node API",
          detail:
            "The solver in Docker, checks the subscription and daily quota",
        },
        {
          name: "Optimisation solver",
          detail: "Exact solving for the hardest challenges",
        },
        {
          name: "Laravel + Vue",
          detail: "Accounts, subscriptions, dashboard and public pages",
        },
      ],
      architectureNote:
        "The extension sends the challenge to the API, which checks the login through Laravel, solves the squad and returns it to the extension. The upcoming mobile app runs the same code as the extension.",
      decisions: [
        {
          title: "One rules module for everything",
          body: "The API, the extension and the website read requirements through the same module, so they can't drift apart. It is checked against 134 real in-game requirements. An unknown requirement returns a clear message, never a wrong squad.",
        },
        {
          title: "Fast heuristics plus an exact solver",
          body: "A fast algorithm solves most challenges, an exact optimisation solver takes the hardest ones. Answers stay fast and solutions stay as cheap as possible.",
        },
        {
          title: "Tests on real solves",
          body: "Regression tests replay real user requests and check properties of the result: validity, chemistry and a price within 15 %. They don't compare exact output, because market prices keep changing.",
        },
        {
          title: "Step by step instead of a rewrite",
          body: "I split the 8,500-line main server into 38 smaller modules, each with its own test, while the product kept running for users.",
        },
      ],
      result:
        "More than 200 players use Futwizard. It runs on my own server, with a free plan and a Pro subscription through Stripe. I build and maintain the extension, the API and the website myself.",
    },
  },
};
