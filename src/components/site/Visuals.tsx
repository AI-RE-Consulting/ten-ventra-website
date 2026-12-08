import type { VisualKey } from "@/data/content";

// Visuals for the written pages: a satellite band behind each page header and
// one diagram per section that asks for it (Section.visual in content.ts).
// Everything here illustrates the text beside it; none of it is real data.
//
// Two surfaces, kept apart on purpose: a diagram is drawn straight on the page
// under a rule; only a product artefact (the buy box) gets a card.

const diagram = "border-t border-white/10 pt-5";
const card = "rounded-xl bg-card p-5 ring-1 ring-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] md:p-6";
const label = "text-sm font-medium text-paper/60";

/** Which stretch of the journey's imagery sits behind each page header: zoom, first column, first row. */
const BANDS: Partial<Record<string, [z: number, x: number, y: number]>> = {
  "off-market-deal-sourcing": [12, 698, 1634], // Los Angeles
  "on-market-deal-sourcing": [12, 770, 1641], // Phoenix
  "california-sb9-sb1123-deal-sourcing": [11, 348, 816], // the Los Angeles basin and coast
  "how-it-works": [6, 9, 24], // the western United States
  about: [8, 42, 101], // Southern California to Arizona
  faq: [7, 19, 49], // the Southwest
  "not-found": [5, 3, 11], // open Pacific and the coast
};

// Two rows of six tiles from public/tiles. If the camera path changes and the
// tiles are recaptured (scripts/capture-tiles.mjs), check these still exist.
// The band is exactly as tall as its tiles (two rows; a phone shows three
// columns of them), so the fade never ends on a hard edge.
export function SatelliteBand({ slug }: { slug: string }) {
  const band = BANDS[slug];
  if (!band) return null;
  const [z, x0, y0] = band;
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 h-[min(460px,66.6vw)] overflow-hidden [mask-image:linear-gradient(to_bottom,black_45%,transparent)] md:h-[min(460px,33.3vw)]"
    >
      <div className="opacity-80 contrast-[1.1] saturate-[0.7]">
        {[0, 1].map((row) => (
          <div key={row} className="flex">
            {[0, 1, 2, 3, 4, 5].map((col) => (
              // eslint-disable-next-line @next/next/no-img-element -- pre-sized local map tiles
              <img
                key={col}
                src={`/tiles/${z}/${x0 + col}/${y0 + row}.webp`}
                alt=""
                width={256}
                height={256}
                className="aspect-square w-1/3 flex-none md:w-1/6"
              />
            ))}
          </div>
        ))}
      </div>
      {/* Clear at the top right, where nothing is written; ink under the text. */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_95%_at_88%_0%,rgba(10,10,12,0.1)_0%,rgba(10,10,12,0.62)_42%,#0a0a0c_82%)]" />
    </div>
  );
}

const FUNNEL: [string, number][] = [
  ["Every parcel in your market", 100],
  ["Fits your buy box", 80],
  ["Shows distress signals", 62],
  ["Owner found and contacted", 48],
  ["Owner responds", 34],
];

function Funnel() {
  return (
    <figure className={diagram}>
      <ol className="flex flex-col items-center gap-1.5">
        {FUNNEL.map(([name, width], i) => {
          const last = i === FUNNEL.length - 1;
          return (
            <li
              key={name}
              style={{ width: `${width}%` }}
              className={`grid h-10 min-w-fit place-items-center rounded-md border px-3 text-sm font-medium whitespace-nowrap ${
                last
                  ? "border-transparent bg-accent text-white"
                  : "border-white/10 bg-gradient-to-b from-white/[0.1] to-white/[0.04] text-paper/85"
              }`}
            >
              {name}
            </li>
          );
        })}
      </ol>
    </figure>
  );
}

const SCANS = [12.5, 37.5, 62.5, 87.5];
const LISTED = 46;
const CAUGHT = 2; // the scan that picks the listing up

function ScanDay() {
  return (
    <figure className={diagram}>
      <div aria-hidden className="mt-6">
        <div className="relative h-14 rounded-lg border border-white/10 bg-white/[0.03]">
          {SCANS.map((left, i) => (
            <span
              key={left}
              className={`absolute inset-y-0 w-px ${i === CAUGHT ? "bg-beacon" : "bg-paper/30"}`}
              style={{ left: `${left}%` }}
            />
          ))}
          {/* The wait between going live and the next scan. */}
          <span
            className="absolute inset-y-0 border-l border-accent bg-accent/15"
            style={{ left: `${LISTED}%`, width: `${SCANS[CAUGHT] - LISTED}%` }}
          />
          <span
            className="absolute bottom-full mb-2.5 -translate-x-1/2 text-xs font-medium whitespace-nowrap text-paper"
            style={{ left: `${LISTED}%` }}
          >
            A listing goes live
          </span>
        </div>
        <div className="relative mt-2.5 h-5">
          {SCANS.map((left, i) => (
            <span
              key={left}
              className={`absolute -translate-x-1/2 text-xs whitespace-nowrap ${
                i === CAUGHT ? "font-semibold text-beacon" : "text-paper/50"
              }`}
              style={{ left: `${left}%` }}
            >
              {i === CAUGHT ? "In your inbox" : "Scan"}
            </span>
          ))}
        </div>
      </div>
      <figcaption className="sr-only">
        Four scans a day. A listing that fits is caught by the next scan and sent to you.
      </figcaption>
    </figure>
  );
}

const COMPARE: [string, string, string][] = [
  ["Criteria", "The fields the site offers", "Your full buy box"],
  ["Feasibility", "Not checked", "Run on every listing your strategy needs it for"],
  ["Order", "Newest first", "Ranked by fit, with the reasons"],
  ["Off market", "Not covered", "Same buy box, run on properties that are not listed"],
];
const THEIRS = "Saved-search alert";
const OURS = "Ten Ventra";

const Tick = () => (
  <svg aria-hidden viewBox="0 0 12 12" className="mt-[0.3em] h-3 w-3 flex-none fill-none stroke-beacon" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 6.5 5 9.5l5-7" />
  </svg>
);
const Dash = () => (
  <svg aria-hidden viewBox="0 0 12 12" className="mt-[0.3em] h-3 w-3 flex-none fill-none stroke-paper/35" strokeWidth="1.75" strokeLinecap="round">
    <path d="M2.5 6h7" />
  </svg>
);

function Compare() {
  return (
    <div className="border-y border-white/15">
      <table className="hidden w-full table-fixed text-left text-sm sm:table">
        <thead>
          <tr className="border-b border-white/10">
            <td className="w-[20%] py-4 pr-5" />
            <th scope="col" className={`${label} w-[34%] px-5 py-4 whitespace-nowrap`}>
              {THEIRS}
            </th>
            <th scope="col" className="bg-white/[0.05] px-5 py-4 text-sm font-semibold text-paper shadow-[inset_0_2px_0_var(--color-accent)]">
              {OURS}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/[0.07]">
          {COMPARE.map(([row, alert, ours]) => (
            <tr key={row}>
              <th scope="row" className={`${label} py-4 pr-5 align-top`}>
                {row}
              </th>
              <td className="px-5 py-4 align-top text-paper/55">
                <span className="flex gap-2.5">
                  <Dash />
                  {alert}
                </span>
              </td>
              <td className="bg-white/[0.05] px-5 py-4 align-top font-medium text-paper">
                <span className="flex gap-2.5">
                  <Tick />
                  {ours}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* A phone has no room for three columns: the same rows, stacked. */}
      <div className="sm:hidden">
      <dl className="divide-y divide-white/[0.07]">
        {COMPARE.map(([row, alert, ours]) => (
          <div key={row} className="py-4">
            <dt className={label}>{row}</dt>
            <dd className="mt-2.5 flex gap-2.5 text-sm text-paper/55">
              <Dash />
              <span>
                <span className="sr-only">{THEIRS}: </span>
                {alert}
              </span>
            </dd>
            <dd className="mt-1.5 flex gap-2.5 text-sm font-medium text-paper">
              <Tick />
              <span>
                <span className="sr-only">{OURS}: </span>
                {ours}
              </span>
            </dd>
          </div>
        ))}
      </dl>
        <p aria-hidden className="flex gap-5 border-t border-white/[0.07] py-3 text-[11px] text-paper/50">
          <span className="flex gap-1.5">
            <Dash />
            {THEIRS}
          </span>
          <span className="flex gap-1.5">
            <Tick />
            {OURS}
          </span>
        </p>
      </div>
    </div>
  );
}

const BUY_BOX: [string, string[]][] = [
  ["Markets", ["Los Angeles County", "Phoenix metro"]],
  ["Asset type", ["Multifamily"]],
  ["Size", ["8+ units"]],
  ["Strategy", ["Value-add"]],
  ["Must-haves", ["Room to add ADUs", "Built before 1990"]],
  ["Deal-breakers", ["Flood zone", "Rent-restricted"]],
];

function BuyBox() {
  return (
    <figure className={card}>
      <p className={label}>A sample buy box</p>
      <dl className="mt-4 divide-y divide-white/[0.07]">
        {BUY_BOX.map(([name, chips]) => (
          <div key={name} className="grid grid-cols-[7.5rem_1fr] items-baseline gap-3 py-3">
            <dt className="text-[13px] text-paper/55">{name}</dt>
            <dd className="flex flex-wrap gap-1.5">
              {chips.map((c) => (
                <span
                  key={c}
                  className={`rounded-full border px-2.5 py-1 text-xs font-medium ${
                    name === "Deal-breakers"
                      ? "border-white/15 text-paper/60 line-through decoration-accent/80"
                      : "border-white/20 text-paper"
                  }`}
                >
                  {c}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

function LotSplit() {
  const line = { vectorEffect: "non-scaling-stroke" as const, strokeWidth: 1 };
  const lot = "fill-white/[0.03] stroke-paper/40";
  const home = "fill-paper/20 stroke-paper/55";
  // Dashed: allowed, not built.
  const possible = "fill-accent/30 stroke-accent";
  return (
    <figure className={diagram}>
      <svg viewBox="0 0 340 104" className="w-full" role="img" aria-label="One lot with one home becomes two lots with up to two homes each">
        <path d="M0 101.5h340" className="stroke-paper/15" {...line} />
        <rect x="10" y="10" width="120" height="84" rx="2" className={lot} {...line} />
        <rect x="46" y="34" width="48" height="36" rx="1.5" className={home} {...line} />
        <path d="M152 52h28m-7-7 7 7-7 7" className="fill-none stroke-paper/45" strokeLinecap="round" strokeLinejoin="round" {...line} />
        <rect x="202" y="10" width="62" height="84" rx="2" className={lot} {...line} />
        <rect x="268" y="10" width="62" height="84" rx="2" className={lot} {...line} />
        {[214, 280].map((x) => (
          <g key={x}>
            <rect x={x} y="22" width="38" height="26" rx="1.5" className={home} {...line} />
            <rect x={x} y="56" width="38" height="26" rx="1.5" className={possible} strokeDasharray="3 3" {...line} />
          </g>
        ))}
      </svg>
      <div aria-hidden className="mt-3 grid grid-cols-[41%_18%_41%] text-center text-sm text-paper/60">
        <span>One lot, one home</span>
        <span />
        <span>Two lots, up to four homes</span>
      </div>
    </figure>
  );
}

const VISUALS: Record<VisualKey, () => React.JSX.Element> = {
  funnel: Funnel,
  "scan-day": ScanDay,
  compare: Compare,
  "buy-box": BuyBox,
  "lot-split": LotSplit,
};

export function SectionVisual({ name }: { name: VisualKey }) {
  const Visual = VISUALS[name];
  return <Visual />;
}
