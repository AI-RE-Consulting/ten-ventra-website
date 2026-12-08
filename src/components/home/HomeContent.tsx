import Link from "next/link";
import ContactCta from "@/components/site/ContactCta";
import FaqList from "@/components/site/FaqList";
import StepList from "@/components/site/StepList";
import { Arrow, textLink } from "@/components/site/ui";
import { FAQS, HOME_FAQ_IDS, HOW_IT_WORKS, POSITIONING } from "@/data/content";
import { PROPERTIES } from "@/data/properties";
import TILE_MANIFEST from "@/data/tileManifest.json";
import { AlertExhibit, RankedExhibit, ReportExhibit } from "@/components/site/Exhibits";
import MatchCarousel, { type MatchCard } from "./MatchCarousel";

// The written version of the journey: what Ten Ventra does, in text that is in
// the server HTML. It sits in normal flow after the scroll track and rises over
// the end of the journey: clear at the top, so the first headline sits on the
// globe in space, then solid. z-50 keeps it above the journey's fixed layers.
//
// Each section has its own shape (cards, a stepped rail, a row to drag, a band
// of imagery, an accordion) so the page does not read as one block repeated.
// No small labels above the headings: the heading says what the section is.

const ENGINES = [
  {
    href: "/off-market-deal-sourcing",
    Exhibit: RankedExhibit,
    title: "Off-market deal sourcing",
    text: "We scan every parcel in your market against your buy box, flag likely sellers from distress signals, skip trace the owners and run the outreach across calls, emails, letters and texts.",
    cta: "How off-market sourcing works",
  },
  {
    href: "/on-market-deal-sourcing",
    Exhibit: AlertExhibit,
    title: "On-market deal sourcing",
    text: "We check every new listing in your markets against your buy box four times a day. The ones that fit reach you within hours, ranked by fit.",
    cta: "How on-market sourcing works",
  },
  {
    href: "/california-sb9-sb1123-deal-sourcing",
    Exhibit: ReportExhibit,
    title: "Feasibility, checked on every parcel",
    text: "Can this lot be split, subdivided or take more units? We run that test on every parcel in your market and send you the ones that pass.",
    cta: "See the California screens",
  },
];

const AUDIENCE = [
  "Sponsors and private equity real estate firms",
  "Developers and land buyers",
  "Family offices",
  "Independent operators",
];

// The journey's own imagery behind the audience band: Los Angeles (public/tiles).
const BAND_ROWS = [3270, 3271].map((y) => [1400, 1401, 1402, 1403, 1404, 1405].map((x) => `/tiles/13/${x}/${y}.webp`));

// The sample properties as cards, each on the map tile it sits in.
const OWN_TILES = new Set<string>(TILE_MANIFEST);
const MATCHES: MatchCard[] = PROPERTIES.flatMap((p) => {
  const n = 2 ** 13;
  const x = ((p.lng + 180) / 360) * n;
  const lat = (p.lat * Math.PI) / 180;
  const y = ((1 - Math.asinh(Math.tan(lat)) / Math.PI) / 2) * n;
  const key = `13/${Math.floor(x)}/${Math.floor(y)}`;
  if (!OWN_TILES.has(key)) return [];
  return {
    id: p.id,
    address: p.address,
    cityState: p.cityState,
    highlight: p.highlight,
    score: p.scores.find((s) => s.label === "Buy box")?.value ?? 0,
    justListed: !!p.justListed,
    tile: `/tiles/${key}.webp`,
    at: [x % 1, y % 1] as [number, number],
  };
}).sort((a, b) => b.score - a.score);

// One rhythm down the page: every section has the same space above and below,
// and every heading the same gap to what follows it.
const section = "py-20 md:py-28";
const h2 = "scroll-mt-28 font-serif text-4xl leading-[1.08] font-medium tracking-[-0.02em] text-balance md:text-[52px] md:tracking-[-0.025em]";
const h2Narrow = "scroll-mt-28 font-serif text-4xl leading-[1.08] font-medium tracking-[-0.02em] text-balance";
const lead = "max-w-[52ch] text-lg leading-[1.6] text-paper/75";
// Heading in a narrow left column that stays in view while its content scrolls.
const split = "lg:grid lg:grid-cols-12 lg:gap-x-8";
const splitHead = "lg:sticky lg:top-24 lg:col-span-4 lg:self-start";
const splitBody = "mt-10 lg:col-span-7 lg:col-start-6 lg:mt-2";

export default function HomeContent() {
  const faqs = HOME_FAQ_IDS.flatMap((id) => FAQS.find((f) => f.id === id) ?? []);
  return (
    <div
      className="relative z-50 overflow-x-clip text-paper"
      style={{ background: "linear-gradient(to bottom, transparent 0, rgba(10,10,12,0.75) 22vh, #0a0a0c 48vh)" }}
    >
      <div className="mx-auto max-w-6xl px-6">
        <section aria-labelledby="what-heading" className={section}>
          <div className="[text-shadow:0_1px_24px_rgba(10,10,12,0.8)] lg:grid lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16">
            <h2 id="what-heading" className={h2}>
              {POSITIONING.replace("buy box", "buy box")}
            </h2>
            <p className={`${lead} mt-6 lg:mt-0 lg:pb-1.5`}>
              Send us the criteria you actually buy on. We turn them into rules, build the system that checks them and
              run it. You never log in to search anything. When something fits, you hear from us.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 md:mt-16 lg:grid-cols-3">
            {ENGINES.map((e, i) => (
              <li
                key={e.href}
                style={{ "--i": i } as React.CSSProperties}
                className="reveal group relative flex flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-white/[0.08] transition-[background-color,box-shadow,translate] duration-300 ease-out-expo hover:-translate-y-1 hover:bg-[#15151a] hover:ring-white/20 md:max-lg:flex-row"
              >
                <div className="p-2 pb-0 md:max-lg:w-80 md:max-lg:flex-none md:max-lg:pb-2">
                  <e.Exhibit />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-2xl leading-snug font-medium tracking-[-0.01em]">{e.title}</h3>
                  <p className="mt-3 flex-1 text-base leading-relaxed text-paper/65">{e.text}</p>
                  {/* The whole card is the link. */}
                  <Link
                    href={e.href}
                    className="mt-6 inline-flex items-center gap-1.5 text-base font-medium text-paper/80 transition-colors duration-200 group-hover:text-paper after:absolute after:inset-0 after:rounded-2xl"
                  >
                    {e.cta}
                    <Arrow />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="how-heading" className={`border-t border-white/10 ${section} ${split}`}>
          <div className={splitHead}>
            <h2 id="how-heading" className={h2Narrow}>
              You send the buy{" "}box. We do the rest.
            </h2>
            <Link href="/how-it-works" className={`${textLink} mt-4`}>
              The full process
              <Arrow />
            </Link>
          </div>
          <div className={splitBody}>
            <StepList steps={HOW_IT_WORKS} />
          </div>
        </section>

        <section aria-labelledby="matches-heading" className={`border-t border-white/10 ${section}`}>
          <h2 id="matches-heading" className={h2}>
            What a match looks like
          </h2>
          <p className={`${lead} mt-6`}>
            Each one arrives ranked against your buy box. These are samples, with invented figures. Drag to look through
            them.
          </p>
          <div className="mt-12 md:mt-16">
            <MatchCarousel items={MATCHES} />
          </div>
        </section>
      </div>

      {/* The imagery runs the full width of the screen and off both sides. */}
      <section aria-labelledby="who-heading" className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-60 saturate-[0.7]">
          {BAND_ROWS.map((row) => (
            <div key={row[0]} className="flex h-1/2">
              {row.map((src) => (
                // eslint-disable-next-line @next/next/no-img-element -- pre-sized local map tiles
                <img key={src} src={src} alt="" loading="lazy" className="h-full w-1/3 flex-none object-cover md:w-1/6" />
              ))}
            </div>
          ))}
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,#0a0a0c_0%,rgba(10,10,12,0.55)_30%,rgba(10,10,12,0.7)_65%,#0a0a0c_100%)]"
        />
        <div className={`relative mx-auto max-w-6xl px-6 ${section}`}>
          <h2 id="who-heading" className={h2}>
            Investors with a clear buy{" "}box
          </h2>
          <p className={`${lead} mt-6 text-paper/85`}>
            You know exactly what you buy. We find more of it, anywhere in the United States. Multifamily, land and
            development sites are our core, and we cover commercial property when your buy box calls for it.
          </p>
          <ul className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/20 pt-6 md:mt-16 lg:grid-cols-4">
            {AUDIENCE.map((a) => (
              <li key={a} className="font-serif text-xl leading-snug md:text-2xl">
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6">
        <section aria-labelledby="faq-heading" className={`${section} ${split}`}>
          <div className={splitHead}>
            <h2 id="faq-heading" className={h2Narrow}>
              Before you send your buy{" "}box
            </h2>
            <Link href="/faq" className={`${textLink} mt-4`}>
              All questions
              <Arrow />
            </Link>
          </div>
          <div className={splitBody}>
            <FaqList faqs={faqs} openFirst />
          </div>
        </section>

        <div className="pb-20 md:pb-28">
          <ContactCta />
        </div>
      </div>
    </div>
  );
}
