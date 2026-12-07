// Long-form site content: one source for the content pages, the homepage
// sections below the journey, the JSON-LD and /llms.txt. Search engines and AI
// assistants read this text, so every claim here must be true of the business
// today. No client names, no pricing figures, no numbers that are not real.

export const CONTENT_UPDATED = "2026-12-07"; // bump when the copy below changes (sitemap lastmod)

/** The one-paragraph answer to "what is Ten Ventra?". Reused verbatim so every surface agrees. */
export const SUMMARY =
  "Ten Ventra is a done-for-you real estate deal sourcing company. It builds a sourcing system around each investor's buy box and runs it. On market, every new listing is matched against the buy box and the fits are sent within hours. Off market, every parcel in the target market is scanned, likely sellers are flagged from distress signals, owners are skip traced and outreach is run on the investor's behalf.";

export const POSITIONING = "A data team for firms without a data team.";

export interface Step {
  title: string;
  text: string;
}

export interface Section {
  heading: string;
  body?: string[];
  bullets?: string[];
  steps?: Step[];
}

export interface Faq {
  id: string;
  q: string;
  a: string;
}

export interface ContentPage {
  slug: string;
  /** Label for the footer and breadcrumbs. */
  label: string;
  /** Shorter label for the header nav. */
  nav: string;
  /** <title> (the layout appends "| Ten Ventra"). */
  title: string;
  /** Meta description: one or two sentences, under ~160 characters. */
  description: string;
  h1: string;
  intro: string[];
  sections: Section[];
  /** FAQ ids shown at the foot of the page. "all" lists every question. */
  faqs?: string[] | "all";
  /** Set on the pages that describe a service (drives Service JSON-LD). */
  serviceType?: string;
}

export const FAQS: Faq[] = [
  {
    id: "what-is-ten-ventra",
    q: "What is Ten Ventra?",
    a: SUMMARY,
  },
  {
    id: "who-is-it-for",
    q: "Who is Ten Ventra for?",
    a: "Ten Ventra works with real estate investors that buy on a defined set of criteria: sponsors, private equity real estate firms, developers, family offices and independent operators. It suits firms that want the output of an in-house data and acquisitions team without hiring and building one.",
  },
  {
    id: "what-is-a-buy-box",
    q: "What is a buy box?",
    a: "A buy box is an investor's acquisition criteria: the markets, asset types, size or unit count, price range, strategy, property condition and exclusions that define a deal worth looking at. Ten Ventra turns a buy box into rules that software can check against every listing and every parcel.",
  },
  {
    id: "what-is-deal-sourcing",
    q: "What is real estate deal sourcing?",
    a: "Deal sourcing is the work of finding properties that fit an investor's criteria before competitors do. It covers on-market sourcing (monitoring new listings) and off-market sourcing (identifying and contacting owners of properties that are not listed for sale).",
  },
  {
    id: "how-off-market-works",
    q: "How does Ten Ventra find off-market deals?",
    a: "Ten Ventra scans every parcel in the target market against the buy box, layers public-record distress signals on the properties that fit, skip traces the owners to find the right person and their contact details, and runs the outreach. Owners who respond are passed to the investor.",
  },
  {
    id: "distress-signals",
    q: "What are distress signals?",
    a: "Distress signals are public-record indicators that an owner may be open to selling: tax delinquency, liens, court filings, code violations, vacancy, loan maturity, a recent death on title and long hold periods. Ten Ventra scores each property on these signals alongside its buy box fit.",
  },
  {
    id: "skip-tracing",
    q: "What is skip tracing?",
    a: "Skip tracing is finding the owner or decision maker behind a property, including owners that hold title through an LLC or trust, and finding contact details that reach them. Ten Ventra skip traces the properties that fit a buy box before outreach starts.",
  },
  {
    id: "how-fast-listings",
    q: "How quickly does Ten Ventra report a new listing?",
    a: "Ten Ventra's listed engine scans for new listings four times a day, so a listing that fits a buy box is typically reported within a few hours of going live.",
  },
  {
    id: "vs-data-platform",
    q: "How is Ten Ventra different from a listing site or a property data subscription?",
    a: "A listing site or data subscription gives you a database to search yourself, with the filters it happens to offer. Ten Ventra runs the search for you against your full buy box, including rules generic filters cannot express such as lot-split or ADU feasibility, and for off-market it also finds the owner and runs the outreach.",
  },
  {
    id: "markets-and-assets",
    q: "Which markets and property types does Ten Ventra cover?",
    a: "Ten Ventra works with investors across the United States and sets up coverage market by market around each buy box. Multifamily, land and development sites are the core asset types, and commercial property is covered where the buy box calls for it.",
  },
  {
    id: "california-laws",
    q: "Can Ten Ventra source sites for California SB 9, SB 684 and SB 1123, or ADU strategies?",
    a: "Yes. Ten Ventra runs parcel-level feasibility screens for California housing-law strategies, including SB 9 lot splits and duplexes, SB 684 and SB 1123 small-lot subdivisions, and accessory dwelling units, and ranks the sites that pass against the rest of the buy box.",
  },
  {
    id: "sample-data",
    q: "Are the properties shown on tenventra.ai real?",
    a: "No. The properties, scores and reports shown on the homepage are illustrative examples of what the system produces. They use real street names with invented figures and are not live listings or real owner data.",
  },
  {
    id: "get-started",
    q: "How do I get started with Ten Ventra?",
    a: "Email hello@tenventra.ai with your buy box: markets, asset types, price range, strategy and any must-haves or deal-breakers. Ten Ventra replies to set up a short call and scope the sourcing system around those criteria.",
  },
];

export const HOW_IT_WORKS: Step[] = [
  {
    title: "You tell us your buy box",
    text: "Markets, asset types, price range, strategy, must-haves and deal-breakers. A short email or a 20-minute call is enough to start.",
  },
  {
    title: "We build your sourcing system",
    text: "Your criteria become rules the system checks automatically, including the ones generic filters cannot express, such as lot dimensions, zoning or feasibility under a specific housing law.",
  },
  {
    title: "On market: every new listing is checked",
    text: "New listings in your markets are collected four times a day and matched against your buy box. The fits reach your inbox within hours, ranked by how well they match.",
  },
  {
    title: "Off market: we find the owners and run the outreach",
    text: "Every parcel is scanned, distress signals are layered on the ones that fit, owners are skip traced and outreach goes out across calls, emails, letters and texts, with every touch tracked.",
  },
  {
    title: "You get the deals worth pursuing",
    text: "You see a ranked shortlist and the owners who responded, not a raw data dump. You decide which ones to chase.",
  },
];

export const PAGES: ContentPage[] = [
  {
    slug: "off-market-deal-sourcing",
    label: "Off-market sourcing",
    nav: "Off-market",
    title: "Off-Market Real Estate Deal Sourcing",
    description:
      "Ten Ventra scans every parcel against your buy box, flags likely sellers from distress signals, skip traces owners and runs the outreach for you.",
    h1: "Off-market deal sourcing, run for you",
    serviceType: "Off-market real estate deal sourcing",
    intro: [
      "Most off-market sourcing breaks down somewhere between the list and the conversation. Ten Ventra runs the whole chain: it scans every parcel in your market against your buy box, flags the owners most likely to sell, finds the right person to contact and runs the outreach.",
      "You hear from us when there is an owner worth talking to.",
    ],
    sections: [
      {
        heading: "What off-market deal sourcing is",
        body: [
          "Off-market deal sourcing means finding and contacting the owners of properties that are not listed for sale. The work has four parts: deciding which properties fit, working out which owners may be open to selling, finding a way to reach them, and following up until there is an answer.",
          "Each part is simple once and hard at scale. A buy box that matches two thousand parcels is two thousand owners to research and contact. That is the work Ten Ventra's off-market engine takes on.",
        ],
      },
      {
        heading: "How the off-market engine works",
        steps: [
          {
            title: "Parcel scan",
            text: "Every parcel in your target market is checked against your buy box: asset type, unit count, lot size, zoning, location and any exclusions you set.",
          },
          {
            title: "Distress signals",
            text: "Public-record indicators that an owner may sell are layered on the properties that fit: tax delinquency, liens, court filings, code violations, vacancy, loan maturity, a death on title and long hold periods.",
          },
          {
            title: "Ranking",
            text: "Each property gets a buy box score and a distress score, so the list is ranked by where to spend effort first.",
          },
          {
            title: "Skip tracing",
            text: "We identify the owner or decision maker behind each property, including owners that hold title through an LLC or trust, and find and verify contact details.",
          },
          {
            title: "Outreach",
            text: "We run the outreach across calls, emails, letters and texts and track every touch. Owners who respond are passed to you.",
          },
        ],
      },
      {
        heading: "What you receive",
        bullets: [
          "A ranked list of properties that fit your buy box, each with the signals that put it there.",
          "Feasibility detail where the strategy needs it, such as how many units a lot can add.",
          "The owners who responded to outreach, with the history of every touch.",
          "A regular report on what was scanned, who was contacted and what came back.",
        ],
      },
      {
        heading: "Who it is for",
        body: [
          "Investors with a clear buy box and more target properties than their team can research and contact by hand: sponsors, private equity real estate firms, developers and independent operators. If you already know what you want to buy and the constraint is finding and reaching owners, this is built for you.",
        ],
      },
    ],
    faqs: ["how-off-market-works", "distress-signals", "skip-tracing", "markets-and-assets"],
  },
  {
    slug: "on-market-deal-sourcing",
    label: "On-market sourcing",
    nav: "On-market",
    title: "On-Market Deal Sourcing: New Listings Matched to Your Buy Box",
    description:
      "Ten Ventra checks every new listing in your markets against your buy box four times a day and sends you the ones that fit, within hours of listing.",
    h1: "On-market deal sourcing: every new listing, matched to your buy box",
    serviceType: "On-market real estate deal sourcing",
    intro: [
      "Good listed deals go to whoever sees them first and can tell quickly that they fit. Ten Ventra's listed engine checks every new listing in your markets against your buy box four times a day and sends you only the ones that fit, typically within a few hours of the listing going live.",
    ],
    sections: [
      {
        heading: "How the listed engine works",
        steps: [
          {
            title: "Collect",
            text: "New listings in your markets are collected four times a day, down to the county, city or ZIP codes you care about.",
          },
          {
            title: "Match",
            text: "Each listing is checked against your full buy box: asset type, size, price, location, condition and exclusions.",
          },
          {
            title: "Analyze",
            text: "Where your strategy depends on it, the listing is run through feasibility checks, such as whether the lot can be split or how many accessory dwelling units it can add, and cross-referenced against public records.",
          },
          {
            title: "Deliver",
            text: "Listings that fit arrive in your inbox, ranked by buy box fit, with the reasons they matched.",
          },
        ],
      },
      {
        heading: "Why saved-search alerts are not enough",
        body: [
          "Alerts from a listing site filter on the handful of fields the site exposes. A real buy box usually has rules those filters cannot express: a lot wide enough for detached units, zoning that allows a subdivision, a minimum yield after adding units, a list of streets to avoid.",
          "Ten Ventra encodes those rules for you, so the listings you receive have already passed the screen an analyst would otherwise run by hand.",
        ],
      },
      {
        heading: "What a match includes",
        bullets: [
          "The property and its key facts.",
          "A buy box score and the criteria it met.",
          "Feasibility findings where they apply, for example an ADU or lot-split report.",
          "A link to the live listing, so you can go straight to the listing agent.",
        ],
      },
      {
        heading: "Pair it with off-market",
        body: [
          "On-market and off-market sourcing use the same buy box and the same team, and they are built to run together: listings cover what is for sale today, and owner outreach covers what is not.",
        ],
      },
    ],
    faqs: ["how-fast-listings", "vs-data-platform", "what-is-a-buy-box", "markets-and-assets"],
  },
  {
    slug: "how-it-works",
    label: "How it works",
    nav: "How it works",
    title: "How Ten Ventra's Deal Sourcing Works",
    description:
      "From buy box to deals worth pursuing: how Ten Ventra builds and runs an on-market and off-market sourcing system around your acquisition criteria.",
    h1: "How it works",
    intro: [
      "Ten Ventra builds a sourcing system around your buy box and runs it for you. One team covers both listed and off-market deals.",
    ],
    sections: [
      { heading: "From buy box to deals", steps: HOW_IT_WORKS },
      {
        heading: "What we need from you",
        bullets: [
          "Markets: cities, counties or ZIP codes.",
          "Asset types: multifamily, land, development sites or commercial.",
          "Price range and size or unit count.",
          "Strategy: core-plus, value-add or development.",
          "Must-haves and deal-breakers.",
        ],
      },
      {
        heading: "Built around your criteria, not a generic filter",
        body: [
          "Every system is configured firm by firm. Two investors in the same city with different strategies see different deals, because the rules behind the scan are theirs. Where a strategy depends on a specific law or feasibility test, that test becomes part of the scan.",
        ],
      },
      {
        heading: "People own the relationship, software does the work",
        body: [
          "Software does the repetitive part: reading every listing, checking every parcel, tracking every touch. People handle the part that needs judgment: understanding your strategy, reviewing what the system finds and talking to you about what to chase.",
        ],
      },
    ],
    faqs: ["what-is-a-buy-box", "who-is-it-for", "get-started"],
  },
  {
    slug: "california-sb9-sb1123-deal-sourcing",
    label: "California strategies",
    nav: "California",
    title: "Sourcing California SB 9, SB 684, SB 1123 and ADU Sites",
    description:
      "Ten Ventra screens California parcels and listings for SB 9 lot splits, SB 684 and SB 1123 small-lot subdivisions and ADU potential, at county scale.",
    h1: "Sourcing California SB 9, SB 684, SB 1123 and ADU sites",
    serviceType: "California housing-law site sourcing",
    intro: [
      "California's recent housing laws created strategies where the deal depends on a parcel-level test: can this lot be split, subdivided or take additional units? Checking one parcel is an afternoon. Checking every parcel in a county is a data problem.",
      "Ten Ventra runs those feasibility screens across whole markets and ranks the sites that pass against the rest of your buy box.",
    ],
    sections: [
      {
        heading: "Strategies we screen for",
        steps: [
          {
            title: "SB 9: lot splits and duplexes",
            text: "SB 9 allows lot splits and duplexes on single-family parcels. We screen parcels and new listings for the characteristics a lot-split or duplex strategy needs.",
          },
          {
            title: "SB 684 and SB 1123: small-lot subdivisions",
            text: "SB 684 and SB 1123 enable small-lot subdivisions of up to 10 units. We screen for qualifying sites, estimate unit yield and rank the candidates.",
          },
          {
            title: "Accessory dwelling units",
            text: "State ADU law, including SB 1211 for detached ADUs on existing multifamily lots, lets some properties add units. We estimate how many units a lot can add from its dimensions and existing buildings.",
          },
        ],
      },
      {
        heading: "What a feasibility screen looks like",
        body: [
          "For each candidate the system checks the parcel against the eligibility screens for the strategy, estimates what could be built and scores the site against your buy box. On the properties that pass, you get a short feasibility report rather than a raw record.",
          "The same screens run on new listings as they come to market and on off-market parcels, where they are combined with distress signals and owner outreach.",
        ],
      },
      {
        heading: "Why scale matters here",
        body: [
          "These strategies are thin-margin searches: a small share of parcels qualify, and fewer still are for sale or have an owner willing to sell. The edge is running the test everywhere, repeatedly, and being first to the ones that pass.",
        ],
      },
      {
        heading: "A note on the law",
        body: [
          "Eligibility under these laws depends on parcel-level facts and local standards, and the rules change. Ten Ventra's screens are a sourcing tool, not legal advice. Confirm entitlement with your land-use counsel and the local agency before you rely on a result.",
        ],
      },
    ],
    faqs: ["california-laws", "how-off-market-works", "how-fast-listings"],
  },
  {
    slug: "faq",
    label: "FAQ",
    nav: "FAQ",
    title: "Real Estate Deal Sourcing FAQ",
    description:
      "Answers about Ten Ventra and real estate deal sourcing: buy boxes, off-market outreach, distress signals, skip tracing, listing alerts and how to start.",
    h1: "Frequently asked questions",
    intro: [
      "Short answers about Ten Ventra, how on-market and off-market deal sourcing works, and the terms that come up along the way.",
    ],
    sections: [],
    faqs: "all",
  },
  {
    slug: "about",
    label: "About",
    nav: "About",
    title: "About Ten Ventra",
    description:
      "Ten Ventra, Inc. builds and runs custom on-market and off-market deal sourcing systems for real estate investors: a data team for firms without one.",
    h1: "About Ten Ventra",
    intro: [
      SUMMARY,
      "Most investment firms do not have a data team, and most do not need to hire one. They need what a data team produces: every listing read, every parcel checked, every likely seller contacted. Ten Ventra is that team.",
    ],
    sections: [
      {
        heading: "What we do",
        bullets: [
          "On-market sourcing: every new listing matched against your buy box, four times a day.",
          "Off-market sourcing: parcel scans, distress signals, skip tracing and owner outreach.",
          "Feasibility screening for strategies that depend on a parcel-level test, such as lot splits, small-lot subdivisions and ADUs.",
        ],
      },
      {
        heading: "How we work",
        body: [
          "Every sourcing system is built firm by firm around one buy box. People own the relationship and software does the repetitive work. One dedicated team covers both listed and off-market deals.",
        ],
      },
      {
        heading: "Who we work with",
        body: [
          "Sponsors, private equity real estate firms, developers, family offices and independent operators across the United States.",
        ],
      },
      {
        heading: "Contact",
        body: [
          "Ten Ventra, Inc. For deal sourcing, partnerships or general inquiries, email hello@tenventra.ai.",
        ],
      },
    ],
  },
];

/** Order of links in the header nav and footer. */
export const NAV_SLUGS = [
  "how-it-works",
  "off-market-deal-sourcing",
  "on-market-deal-sourcing",
  "california-sb9-sb1123-deal-sourcing",
  "faq",
  "about",
] as const;

export function pageBySlug(slug: string): ContentPage | undefined {
  return PAGES.find((p) => p.slug === slug);
}

export function faqsFor(page: ContentPage): Faq[] {
  if (!page.faqs) return [];
  if (page.faqs === "all") return FAQS;
  return page.faqs.flatMap((id) => FAQS.find((f) => f.id === id) ?? []);
}

export const NAV_PAGES: ContentPage[] = NAV_SLUGS.flatMap((slug) => pageBySlug(slug) ?? []);

/** Questions shown on the homepage; the rest live on /faq. */
export const HOME_FAQ_IDS = [
  "what-is-ten-ventra",
  "who-is-it-for",
  "how-off-market-works",
  "how-fast-listings",
  "vs-data-platform",
];
