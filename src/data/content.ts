// Long-form site content: one source for the content pages, the homepage
// sections below the journey, the JSON-LD and /llms.txt. Search engines and AI
// assistants read this text, so every claim here must be true of the business
// today. No client names, no pricing figures, no numbers that are not real.

export const CONTENT_UPDATED = "2026-12-07"; // bump when the copy below changes (sitemap lastmod)

/** The one-paragraph answer to "what is Ten Ventra?". Reused verbatim so every surface agrees. */
export const SUMMARY =
  "Ten Ventra is a done-for-you real estate deal sourcing company. It builds a custom sourcing system around each investor's buy box, however specific, and runs it. On market, every new listing is checked against the buy box four times a day and the fits are sent within hours. Off market, every parcel in the target market is scanned, likely sellers are flagged from distress signals, owners are skip traced and outreach is run on the investor's behalf.";

export const POSITIONING = "Your data team, built from scratch around your buy box.";

export interface Step {
  title: string;
  text: string;
}

/** A diagram drawn under a section's text (src/components/site/Visuals.tsx). */
export type VisualKey = "funnel" | "scan-day" | "compare" | "buy-box" | "lot-split";

export interface Section {
  heading: string;
  /**
   * How the section is drawn. Default: heading left, text right.
   * "statement": the text set large across the page, for a section that is one idea.
   * "note": small print, for a caveat.
   */
  layout?: "statement" | "note";
  visual?: VisualKey;
  body?: string[];
  bullets?: string[];
  steps?: Step[];
  /** A way on to the page the section talks about. */
  link?: { href: string; label: string };
}

/** The headings the questions are grouped under on /faq, in order. */
export const FAQ_GROUPS = [
  { id: "company", title: "What Ten Ventra is" },
  { id: "process", title: "How the sourcing runs" },
  { id: "start", title: "Coverage and getting started" },
  { id: "terms", title: "Terms, defined" },
] as const;

export interface Faq {
  id: string;
  group: (typeof FAQ_GROUPS)[number]["id"];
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

// In reading order for /faq: grouped by FAQ_GROUPS, the company first and the
// definitions last (an acquisitions lead knows them; search and assistants ask).
export const FAQS: Faq[] = [
  {
    id: "what-is-ten-ventra",
    group: "company",
    q: "What is Ten Ventra?",
    a: SUMMARY,
  },
  {
    id: "who-is-it-for",
    group: "company",
    q: "Who is Ten Ventra for?",
    a: "Ten Ventra works with real estate investors that buy on a defined set of criteria: sponsors, private equity real estate firms, developers, family offices and independent operators. It suits any firm that wants every listing and every parcel in its markets checked against its own criteria, without building and running that system in-house.",
  },
  {
    id: "is-it-custom",
    group: "company",
    q: "Is every Ten Ventra system custom?",
    a: "Yes. Each system is built around one firm's buy box and tuned with that firm as results come in. Two investors in the same city with different strategies see different deals, because the rules behind the scan are their own.",
  },
  {
    id: "vs-data-platform",
    group: "company",
    q: "How is Ten Ventra different from a listing site or a property data subscription?",
    a: "A listing site or data subscription is a database the investor searches, using the filters it happens to offer. Ten Ventra runs the search against the investor's full buy box, including rules generic filters cannot express, such as lot-split or ADU feasibility. Off market, it also finds the owner and runs the outreach. The investor receives deals to review, with no tool to operate.",
  },
  {
    id: "how-fast-listings",
    group: "process",
    q: "How quickly does Ten Ventra report a new listing?",
    a: "Ten Ventra scans for new listings four times a day, so a listing that fits a buy box is typically reported within a few hours of going live.",
  },
  {
    id: "how-off-market-works",
    group: "process",
    q: "How does Ten Ventra find off-market deals?",
    a: "Ten Ventra scans every parcel in the target market against the buy box, layers public-record distress signals on the properties that fit, skip traces the owners to find the right person and their contact details, and runs the outreach. Owners who respond are passed to the investor.",
  },
  {
    id: "how-deals-arrive",
    group: "process",
    q: "How do I receive and review the deals?",
    a: "Matches arrive by email and in a private deal room. There the investor's team can open each property, see why it matched, mark it liked or passed, and export the list. A firm can also connect its own AI assistant to its deal room and ask about its matches in plain language.",
  },
  {
    id: "markets-and-assets",
    group: "start",
    q: "Which markets and property types does Ten Ventra cover?",
    a: "Ten Ventra works with investors across the United States and sets up coverage market by market around each buy box. Multifamily, land and development sites are the core asset types, and commercial property is covered where the buy box calls for it.",
  },
  {
    id: "california-laws",
    group: "start",
    q: "Can Ten Ventra source sites for California SB 9, SB 684 and SB 1123, or ADU strategies?",
    a: "Yes. Ten Ventra runs parcel-level feasibility screens for California housing-law strategies, including SB 9 lot splits and duplexes, SB 684 and SB 1123 small-lot subdivisions, and accessory dwelling units, and ranks the sites that pass against the rest of the buy box.",
  },
  {
    id: "get-started",
    group: "start",
    q: "How do I get started with Ten Ventra?",
    a: "Email hello@tenventra.ai with your buy box: markets, asset types, price range, strategy and any must-haves or deal-breakers. Ten Ventra replies to set up a short call and scope the sourcing system around those criteria.",
  },
  {
    id: "sample-data",
    group: "start",
    q: "Are the properties shown on tenventra.ai real?",
    a: "No. The properties, scores and reports shown on the homepage are illustrative examples of what the system produces. They use real street names with invented figures and are not live listings or real owner data.",
  },
  {
    id: "what-is-deal-sourcing",
    group: "terms",
    q: "What is real estate deal sourcing?",
    a: "Deal sourcing is finding properties that fit an investor's criteria before competitors do. It covers on-market sourcing (watching new listings) and off-market sourcing (identifying and contacting owners of properties that are not listed for sale).",
  },
  {
    id: "what-is-a-buy-box",
    group: "terms",
    q: "What is a buy box?",
    a: "A buy box is an investor's acquisition criteria: the markets, asset types, size or unit count, price range, strategy, property condition and exclusions that define a deal worth looking at. Ten Ventra turns a buy box into rules that are checked against every listing and every parcel.",
  },
  {
    id: "distress-signals",
    group: "terms",
    q: "What are distress signals?",
    a: "Distress signals are public-record indicators that an owner may be open to selling: liens, court filings, code violations, vacancy, loan maturity and long hold periods. Ten Ventra scores each property on these signals alongside its buy box fit.",
  },
  {
    id: "skip-tracing",
    group: "terms",
    q: "What is skip tracing?",
    a: "Skip tracing is finding the owner or decision maker behind a property, including owners that hold title through an LLC or trust, and finding contact details that reach them. Ten Ventra skip traces the properties that fit a buy box before outreach starts.",
  },
];

export const HOW_IT_WORKS: Step[] = [
  {
    title: "You tell us your buy box",
    text: "Markets, asset types, price range, strategy, must-haves and deal-breakers. A short email or a 20-minute call is enough to start.",
  },
  {
    title: "We build your sourcing system",
    text: "We build it from scratch around your criteria, however specific. That includes the rules generic filters cannot express: lot dimensions, zoning, feasibility under a specific housing law.",
  },
  {
    title: "On market: we check every new listing",
    text: "Four times a day we collect the new listings in your markets and match each one against your buy box. The fits reach your inbox within hours, ranked by how well they match.",
  },
  {
    title: "Off market: we find the owners and run the outreach",
    text: "We scan every parcel, layer distress signals on the ones that fit, skip trace the owners and run the outreach across calls, emails, letters and texts. Every touch is tracked.",
  },
  {
    title: "You review. We tune.",
    text: "Matches land in your inbox and in a private deal room. Open any property to see why it matched, mark the ones you like and pass on the rest. Tell us why you passed and we tune the rules with you.",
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
      "Off-market sourcing usually stalls between the list and the conversation. Ten Ventra runs the whole chain for you: we scan every parcel in your market against your buy box, flag the owners most likely to sell, find the right person to contact and run the outreach.",
      "You hear from us when there is an owner worth talking to.",
    ],
    sections: [
      {
        heading: "Two thousand matching parcels means two thousand owners",
        layout: "statement",
        body: [
          "Off-market deal sourcing means finding and contacting the owners of properties that are not listed for sale. Deciding which properties fit is the quick part.",
          "Say your buy box matches two thousand parcels in one county. Every one has an owner to identify, often behind an LLC or a trust. Every one needs contact details found and verified, a first message, and a follow-up when that message gets no reply. We take on all of it and keep going until there is an answer.",
        ],
      },
      {
        heading: "From every parcel to the owners who reply",
        visual: "funnel",
        steps: [
          {
            title: "Parcel scan",
            text: "We check every parcel in your target market against your buy box: asset type, unit count, lot size, zoning, location and any exclusions you set.",
          },
          {
            title: "Distress signals",
            text: "On the properties that fit, we layer public-record signs that an owner may sell: liens, court filings, code violations, vacancy, loan maturity and long hold periods.",
          },
          {
            title: "Ranking",
            text: "Each property gets a buy box score and a distress score, so you can see where to spend effort first.",
          },
          {
            title: "Skip tracing",
            text: "We identify the owner or decision maker behind each property, including owners that hold title through an LLC or trust, then find and verify contact details.",
          },
          {
            title: "Outreach",
            text: "We run the outreach across calls, emails, letters and texts and track every touch. Owners who respond are passed to you.",
          },
        ],
      },
      {
        heading: "What lands on your desk",
        bullets: [
          "The owners who responded, with the history of every touch.",
          "A ranked list of the properties that fit your buy box, each with the signals that put it there.",
          "Feasibility detail where your strategy needs it, such as how many units a lot can add.",
          "A report on what we scanned, who we contacted and what came back.",
        ],
      },
    ],
    faqs: ["how-deals-arrive", "distress-signals", "skip-tracing", "markets-and-assets"],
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
      "Good listed deals go to whoever sees them first and can tell quickly that they fit. We check every new listing in your markets against your buy box four times a day. The ones that fit reach you, typically within a few hours of going live. The rest never touch your inbox.",
    ],
    sections: [
      {
        heading: "Four scans a day, each one against your full buy box",
        visual: "scan-day",
        steps: [
          {
            title: "Collect",
            text: "We collect new listings in your markets four times a day, down to the county, city or ZIP codes you care about.",
          },
          {
            title: "Match",
            text: "We check each listing against your full buy box: asset type, size, price, location, condition and exclusions.",
          },
          {
            title: "Analyze",
            text: "Where your strategy depends on it, we run feasibility checks, such as whether the lot can be split or how many accessory dwelling units it can add, and cross-reference public records.",
          },
          {
            title: "Deliver",
            text: "Listings that fit arrive in your inbox and your deal room, ranked by buy box fit, with the reasons they matched.",
          },
        ],
      },
      {
        heading: "The rules a saved search cannot hold",
        visual: "compare",
        body: [
          "Alerts from a listing site filter on the handful of fields the site exposes. A real buy box usually has rules those filters cannot express: a lot wide enough for detached units, zoning that allows a subdivision, a minimum yield after adding units, a list of streets to avoid.",
          "We write those rules into your system, so the listings you receive have already passed the screen an analyst would otherwise run by hand.",
        ],
      },
      {
        heading: "What arrives with each match",
        bullets: [
          "Why it matched: a buy box score and each rule the listing met.",
          "What you could do with it: an ADU or lot-split report where your strategy calls for one.",
          "The property's key facts, so you can rule it in or out quickly.",
          "A link to the live listing, so you can go straight to the listing agent.",
        ],
        link: { href: "/off-market-deal-sourcing", label: "The same buy box, run off market" },
      },
    ],
    faqs: ["how-deals-arrive", "vs-data-platform", "what-is-a-buy-box", "markets-and-assets"],
  },
  {
    slug: "how-it-works",
    label: "How it works",
    nav: "How it works",
    title: "How Ten Ventra's Deal Sourcing Works",
    description:
      "From buy box to deals worth pursuing: how Ten Ventra builds and runs an on-market and off-market sourcing system around your acquisition criteria.",
    h1: "How Ten Ventra works",
    intro: [
      "You send a buy box. We build a sourcing system around it from scratch, run it and send you the deals that fit, listed and off market.",
    ],
    sections: [
      { heading: "Five steps, and you do the first one", steps: HOW_IT_WORKS },
      {
        heading: "Every match shows its reasoning",
        body: [
          "Matches arrive by email and in a private deal room. Your team opens a property, sees why it matched and marks it liked or passed. Export the list whenever you need it.",
          "You can also connect your own AI assistant to the deal room and ask about your matches in plain language. And when you pass on something, tell us why. We tune the rules with you.",
        ],
      },
      {
        heading: "Same county, different shortlist",
        layout: "statement",
        body: [
          "Take two firms buying in Los Angeles County. One wants multifamily of eight units or more, built before 1990, with room to add ADUs. The other wants single-family lots it can split under SB 9. We scan the same parcels for both, and each gets a different shortlist.",
          "That is what built from scratch means. Your rules are yours alone, we tune them with you as results come in, and where your strategy depends on a specific law or feasibility test, that test becomes part of the scan.",
        ],
      },
      {
        heading: "Start with five lines. Get as specific as you like.",
        visual: "buy-box",
        bullets: [
          "Where: cities, counties or ZIP codes.",
          "What: multifamily, land, development sites or commercial.",
          "How big: price range, and size or unit count.",
          "The plan: core-plus, value-add or development.",
          "The rules only you have: built before a certain year, room to add units, streets to avoid, anything that kills a deal.",
        ],
      },
      {
        heading: "There are people on your account",
        body: [
          "The software reads every listing, checks every parcel and logs every touch. It does not get bored and it does not skip one.",
          "The people learn your strategy, review what the system finds and talk with you about what to chase.",
        ],
      },
    ],
    faqs: ["what-is-a-buy-box", "is-it-custom", "vs-data-platform", "get-started"],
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
      "California's recent housing laws created strategies where the deal depends on a parcel-level test: can this lot be split, subdivided or take more units? Checking one parcel takes an afternoon. Checking every parcel in a county is a data problem.",
      "Ten Ventra runs those feasibility screens across whole markets and ranks the sites that pass against the rest of your buy box.",
    ],
    sections: [
      {
        heading: "Three strategies, each with a test we run on every parcel",
        visual: "lot-split",
        steps: [
          {
            title: "SB 9: lot splits and duplexes",
            text: "SB 9 allows lot splits and duplexes on single-family parcels. We screen every parcel and every new listing for sites a lot-split or duplex strategy could use.",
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
        heading: "What you get on a site that passes",
        body: [
          "Each site that passes comes with a short feasibility report: which screen it passed, what could be built there and how it scores against the rest of your buy box.",
          "The same screens run on new listings as they come to market and on off-market parcels, where we add distress signals and owner outreach.",
        ],
      },
      {
        heading: "Few parcels pass. We check all of them.",
        layout: "statement",
        body: [
          "Only a small share of parcels qualify, and fewer still are for sale or have an owner willing to sell. So we run the test on every parcel, keep running it, and get you to the ones that pass early.",
        ],
      },
      {
        heading: "A note on the law",
        layout: "note",
        body: [
          "Eligibility under these laws depends on parcel-level facts and local standards, and the rules change. Ten Ventra's screens are a sourcing tool, not legal advice. Confirm entitlement with your land-use counsel and the local agency before you rely on a result.",
        ],
      },
    ],
    faqs: ["california-laws", "distress-signals", "markets-and-assets"],
  },
  {
    slug: "faq",
    label: "FAQ",
    nav: "FAQ",
    title: "Real Estate Deal Sourcing FAQ",
    description:
      "Answers about Ten Ventra and real estate deal sourcing: buy boxes, off-market outreach, distress signals, skip tracing, listing alerts and how to start.",
    h1: "Questions about Ten Ventra and deal sourcing",
    intro: ["Short answers, grouped by topic. If yours is missing, email hello@tenventra.ai."],
    sections: [],
    faqs: "all",
  },
  {
    slug: "about",
    label: "About",
    nav: "About",
    title: "About Ten Ventra",
    description:
      "Ten Ventra, Inc. builds and runs custom on-market and off-market deal sourcing systems for real estate investors, each one built around a single buy box.",
    h1: "About Ten Ventra",
    intro: [
      SUMMARY,
      "Finding deals is a volume problem: thousands of listings and parcels, a handful that fit. We read every listing, check every parcel and contact every likely seller, against rules that are yours alone.",
    ],
    sections: [
      {
        heading: "One system per firm",
        layout: "statement",
        body: [
          "We build each sourcing system from scratch around one buy box and tune it with the firm that uses it. One dedicated team runs both sides: listings matched four times a day, and off-market parcel scans, distress signals, skip tracing and owner outreach.",
          "Where a strategy depends on a parcel-level test, such as a lot split, a small-lot subdivision or an ADU, we build that test in.",
        ],
        link: { href: "/how-it-works", label: "How Ten Ventra works" },
      },
      {
        heading: "Who we build for",
        body: [
          "Sponsors, private equity real estate firms, developers, family offices and independent operators across the United States. What they share is a defined buy box, however specific.",
        ],
      },
      {
        heading: "Contact",
        layout: "note",
        body: ["Ten Ventra, Inc. Email hello@tenventra.ai about deal sourcing, partnerships or anything else."],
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

/** The header and phone menu. The California page is tabled for now: still live and linked elsewhere, not in the header. */
export const HEADER_PAGES: ContentPage[] = NAV_PAGES.filter((p) => p.slug !== "california-sb9-sb1123-deal-sourcing");

/** Questions shown on the homepage; the rest live on /faq. */
// The ones a reader still has after the page above them; nothing it already said.
export const HOME_FAQ_IDS = ["vs-data-platform", "is-it-custom", "how-deals-arrive", "sample-data", "get-started"];
