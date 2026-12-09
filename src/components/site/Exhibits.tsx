import { PROPERTIES, type Property } from "@/data/properties";

// Small exhibits: the same sample properties the journey shows, as the thing
// each service produces. Used on the homepage cards and beside the intro of the
// matching page. Decorative, so hidden from assistive tech. They speak the
// journey's language: the map behind, green for fit, red for distress and new.

const score = (p: Property, label: string) => p.scores.find((s) => s.label === label)?.value;
const stat = (p: Property, label: string) => p.stats.find((s) => s.label === label)?.value;
const byFit = (kind: Property["kind"]) =>
  PROPERTIES.filter((p) => p.kind === kind).sort(
    (a, b) => (score(b, "Buy box") ?? 0) - (score(a, "Buy box") ?? 0),
  );

const exhibit =
  "relative h-56 overflow-hidden rounded-xl bg-card text-xs ring-1 ring-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]";
// Solid enough to read where a chip sits over the map.
const fitChip = "rounded-md bg-[#0f2a15]/90 px-1.5 py-0.5 text-[11px] font-semibold text-beacon tabular-nums";

// Mid-City Los Angeles, where the off-market sample properties sit (public/tiles).
const LA_TILES = ["13/1402/3270", "13/1403/3270"];

export function RankedExhibit() {
  return (
    <div aria-hidden className={exhibit}>
      <div className="absolute inset-y-0 right-0 flex w-[70%] opacity-55 saturate-[0.7]">
        {LA_TILES.map((t) => (
          // eslint-disable-next-line @next/next/no-img-element -- pre-sized local map tile
          <img key={t} src={`/tiles/${t}.webp`} alt="" loading="lazy" className="h-full w-1/2 flex-none object-cover" />
        ))}
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--color-card)_38%,rgba(17,17,20,0.72)_70%,rgba(17,17,20,0.35))]" />
      <span className="absolute top-[13%] right-[24%] h-2 w-2 rounded-full bg-beacon shadow-[0_0_0_5px_rgba(51,225,68,0.2)] ring-2 ring-white" />
      <span className="absolute top-[86%] right-[40%] h-1.5 w-1.5 rounded-full bg-beacon ring-2 ring-white/80" />
      <div className="relative p-4">
        <p className="text-[13px] font-medium text-paper/60">Ranked by buy box fit</p>
        <ul className="mt-2.5 divide-y divide-white/[0.07]">
          {byFit("off")
            .slice(0, 3)
            .map((p, i) => (
              <li key={p.id} className="flex items-center gap-3 py-2.5">
                <span className="text-[11px] text-paper/45 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-semibold text-paper">{p.address}</span>
                  <span className="block truncate text-[11px] text-accent/90">{p.highlight}</span>
                </span>
                <span className={fitChip}>{score(p, "Buy box")}</span>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}

export function AlertExhibit() {
  const fresh = PROPERTIES.filter((p) => p.justListed);
  return (
    <div aria-hidden className={`${exhibit} p-4`}>
      <p className="text-[13px] font-medium text-paper/60">New matches</p>
      <div className="mt-3 space-y-2">
        {fresh.map((p) => (
          <div key={p.id} className="rounded-lg bg-white/[0.05] px-3 py-2.5 ring-1 ring-white/10">
            <p className="flex items-center justify-between gap-3 text-[11px] text-paper/60">
              <span className="flex items-center gap-1.5 font-medium text-paper/80">
                <span className="h-1.5 w-1.5 flex-none rounded-full bg-accent" />
                Just listed
              </span>
              <span className="whitespace-nowrap">{stat(p, "Listed")}</span>
            </p>
            <p className="mt-1.5 flex items-center justify-between gap-3">
              <span className="truncate text-[13px] font-semibold text-paper">{p.address}</span>
              <span className={fitChip}>{score(p, "Buy box")}</span>
            </p>
            <p className="truncate text-[11px] text-paper/55">
              {p.cityState} · Lot {stat(p, "Lot")}
            </p>
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-card to-transparent" />
    </div>
  );
}

export function ReportExhibit() {
  const p = PROPERTIES.find((x) => x.report && x.kind === "off");
  if (!p?.report) return null;
  return (
    <div aria-hidden className={exhibit}>
      {/* Cropped to the site plan: at this size the whole sheet would be unreadable. */}
      {/* eslint-disable-next-line @next/next/no-img-element -- static local SVG, no optimization needed */}
      <img src={p.report.src} alt="" loading="lazy" className="h-full w-full bg-sheet object-cover object-[50%_32%]" />
      <p className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-ink/90 px-4 py-2.5 text-[11px] text-paper/70 backdrop-blur-sm">
        <span className="truncate font-medium text-paper">{p.address}</span>
        <span className="whitespace-nowrap">{stat(p, "SB-1211 ADU")}</span>
      </p>
    </div>
  );
}

/** The exhibit that illustrates a content page, by slug. */
export const EXHIBIT_FOR: Partial<Record<string, () => React.JSX.Element | null>> = {
  "off-market-deal-sourcing": RankedExhibit,
  "on-market-deal-sourcing": AlertExhibit,
  "california-sb9-sb1123-deal-sourcing": ReportExhibit,
};
