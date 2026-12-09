"use client";

import { useEffect, useRef, useState } from "react";
import { Arrow } from "@/components/site/ui";
import type { Property } from "@/data/properties";
import { COPY } from "@/data/copy";

export const buyBox = (p: Property) => p.scores.find((s) => s.label === "Buy box")?.value ?? 0;
const distress = (p: Property) => p.scores.find((s) => s.label === "Distress")?.value;
export const rankProperties = (properties: Property[]) =>
  [...properties].sort((a, b) => buyBox(b) - buyBox(a));

// Everything in a chapter arrives on one curve, and row N lands with pin N
// (PinLayer uses the same delay).
export const rankDelay = (rank: number) => 260 + Math.min(rank, 5) * 60;
const enterEase = "transition-[opacity,transform] duration-500 ease-out-expo";

export default function ChapterRail({
  theme,
  title,
  sub,
  chips,
  properties,
  active,
  initialRank = 1,
  selectedId: controlledSelectedId,
  onSelectedChange,
  onViewReport,
}: {
  theme: "dark" | "light";
  title: string;
  sub?: string;
  chips: { label: string; on: boolean }[];
  properties: Property[];
  active: boolean;
  initialRank?: number;
  selectedId?: string;
  onSelectedChange?: (id: string) => void;
  onViewReport?: (p: Property) => void;
}) {
  const dark = theme === "dark";
  const shown = rankProperties(properties);
  const [internalSelectedId, setInternalSelectedId] = useState(
    shown[initialRank - 1]?.id ?? shown[0]?.id,
  );
  // Controlled when the parent passes selectedId (so map-pin clicks can drive
  // the rail); uncontrolled otherwise (StaticFallback).
  const selectedId = controlledSelectedId ?? internalSelectedId;
  const select = (id: string) => {
    setInternalSelectedId(id);
    onSelectedChange?.(id);
  };
  const selected = shown.find((p) => p.id === selectedId);
  const listRef = useRef<HTMLDivElement | null>(null);
  const expandedRef = useRef<HTMLDivElement | null>(null);
  // Keep the expanded card visible inside the list (matters on the mobile
  // sheet, where the default-expanded card can start below the fold). Scroll
  // the container directly — scrollIntoView could also scroll the document,
  // which would move the journey itself.
  useEffect(() => {
    const list = listRef.current;
    const card = expandedRef.current;
    if (!active || !list || !card) return;
    const top = card.offsetTop - list.offsetTop;
    const bottom = top + card.offsetHeight;
    if (top < list.scrollTop || bottom > list.scrollTop + list.clientHeight) {
      const target = card.offsetHeight > list.clientHeight ? top : bottom - list.clientHeight;
      list.scrollTo({ top: Math.max(0, target), behavior: "smooth" });
    }
  }, [active, selectedId]);

  const muted = dark ? "text-paper/60" : "text-ink/65";
  const hairline = dark ? "border-white/10" : "border-black/10";
  const green = dark ? "bg-beacon" : "bg-[#1c9a2b]";
  const reportButton = `group flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] text-[13px] font-medium transition-[background-color,transform] duration-200 active:scale-[0.98] ${
    dark ? "bg-paper text-ink hover:bg-white" : "bg-ink text-paper hover:bg-black"
  }`;

  return (
    <div
      className={`absolute top-[88px] bottom-6 left-5 flex w-[352px] flex-col overflow-hidden rounded-[20px] p-5 transition-[opacity,transform] duration-700 ease-out-expo md:bottom-auto md:left-6 md:max-h-[calc(100dvh-112px)] 2xl:w-[384px] ${
        dark ? "glass-dark text-paper" : "glass-light text-ink"
      } ${
        active
          ? "pointer-events-auto translate-x-0 translate-y-0 opacity-100"
          : "pointer-events-none opacity-0 max-md:translate-y-6 md:-translate-x-6"
      } max-md:top-auto max-md:right-0 max-md:bottom-0 max-md:left-0 max-md:max-h-[58dvh] max-md:w-full max-md:rounded-b-none max-md:border-x-0! max-md:border-b-0! max-md:px-4 max-md:pt-2.5 max-md:pb-[max(1rem,env(safe-area-inset-bottom))]`}
    >
      <span aria-hidden className="mx-auto mb-3 h-1 w-9 flex-none rounded-full bg-current opacity-25 md:hidden" />
      <h2 className="font-serif text-[28px] leading-none font-medium tracking-[-0.01em] max-md:text-2xl">{title}</h2>
      {sub && <p className={`mt-2.5 text-[13px] leading-[1.45] text-pretty ${muted}`}>{sub}</p>}
      <div className="mt-3.5 flex flex-wrap gap-[5px] max-md:-mr-4 max-md:flex-none max-md:flex-nowrap max-md:overflow-x-auto max-md:pr-8 max-md:[mask-image:linear-gradient(to_right,black_82%,transparent)] max-md:[scrollbar-width:none]">
        {chips.map((chip, i) => (
          <span
            key={chip.label}
            style={{ transitionDelay: active ? `${150 + i * 40}ms` : "0ms" }}
            className={`flex h-[26px] flex-none items-center rounded-full border px-2.5 text-[11.5px] font-medium ${enterEase} ${
              active ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
            } ${
              dark
                ? chip.on
                  ? "border-white/15 bg-white/[0.08] text-paper"
                  : "border-white/15 text-paper/55"
                : chip.on
                  ? "border-black/10 bg-black/[0.05] text-ink"
                  : "border-black/10 text-ink/60"
            }`}
          >
            {chip.on && <span className={`mr-1.5 h-[5px] w-[5px] rounded-full ${green}`} />}
            {chip.label}
          </span>
        ))}
      </div>
      <p className={`mt-4 border-t pt-3 pb-2 text-xs font-medium max-md:mt-3 ${hairline} ${muted}`}>
        {COPY.rail.rankedSuffix}
      </p>
      <div
        ref={listRef}
        data-lenis-prevent
        className="rail-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain pb-3"
      >
        {shown.map((p, i) => {
          const d = distress(p);
          const rank = String(i + 1).padStart(2, "0");
          const isExpanded = p.id === selectedId;
          const enter = active ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0";
          const delay = { transitionDelay: active ? `${rankDelay(i)}ms` : "0ms" };
          if (isExpanded) {
            return (
              <div
                key={p.id}
                ref={expandedRef}
                style={delay}
                className={`my-1 rounded-[14px] border p-3.5 ${enterEase} ${enter} ${
                  dark ? "border-white/15 bg-white/[0.06]" : "border-black/10 bg-black/[0.04]"
                }`}
              >
                <div className="grid grid-cols-[18px_1fr_auto] items-start gap-x-2">
                  <span className={`pt-[3px] text-[11px] tabular-nums ${muted}`}>{rank}</span>
                  <div className="min-w-0">
                    <p className="text-[15px] leading-snug font-semibold">{p.address}</p>
                    <p className={`text-[11.5px] ${muted}`}>{p.cityState}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-serif text-[34px] leading-[0.9] tracking-[-0.02em] tabular-nums">{buyBox(p)}</p>
                  </div>
                </div>
                <dl
                  className={`mt-3 divide-y text-[12.5px] max-md:grid max-md:grid-cols-2 max-md:gap-x-6 max-md:divide-y-0 ${
                    dark ? "divide-white/[0.07]" : "divide-black/[0.07]"
                  }`}
                >
                  {p.stats.map((s) => (
                    <div key={s.label} className="flex justify-between gap-3 py-[7px] max-md:flex-col max-md:gap-0 max-md:py-1.5">
                      <dt className={muted}>{s.label}</dt>
                      <dd className="font-medium tabular-nums">{s.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-3 space-y-2.5">
                  {p.scores.map((s, n) => (
                    <div key={s.label}>
                      <div className={`flex justify-between text-xs font-medium ${muted}`}>
                        <span>{s.label}</span>
                        <span className="tabular-nums">{s.value}/100</span>
                      </div>
                      <div className={`mt-1.5 h-1 overflow-hidden rounded-full ${dark ? "bg-white/10" : "bg-black/10"}`}>
                        <div
                          className={`h-full rounded-full ${s.tone === "red" ? "bg-accent" : green}`}
                          style={{
                            width: active ? `${s.value}%` : "0%",
                            transition: `width 900ms ${450 + n * 120}ms cubic-bezier(0.16,1,0.3,1)`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                {p.report && onViewReport && (
                  <button type="button" onClick={() => onViewReport(p)} className={`${reportButton} mt-4 max-md:hidden`}>
                    {p.report.cta}
                    <Arrow />
                  </button>
                )}
              </div>
            );
          }
          return (
            <div key={p.id} style={delay} className={`${enterEase} ${enter}`}>
              {/* No rule against the heading above or the expanded card's own edge. */}
              {i > 0 && shown[i - 1].id !== selectedId && (
                <div aria-hidden className={`mx-1.5 border-t ${dark ? "border-white/[0.07]" : "border-black/[0.07]"}`} />
              )}
              <button
                type="button"
                onClick={() => select(p.id)}
                className={`flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2 py-2.5 text-left transition-colors duration-150 ${
                  dark ? "hover:bg-white/[0.06]" : "hover:bg-black/[0.05]"
                }`}
              >
                <span className={`w-[18px] flex-none text-[11px] tabular-nums ${muted}`}>{rank}</span>
                <span className="block min-w-0 flex-1">
                  <span className="block truncate text-[13.5px] leading-tight font-semibold">{p.address}</span>
                  <span className={`mt-0.5 block truncate text-[11.5px] ${muted}`}>{p.highlight}</span>
                </span>
                <span className="block flex-none text-right">
                  <span className="block text-[15px] leading-none font-semibold tabular-nums">{buyBox(p)}</span>
                  {d !== undefined && (
                    <span className="mt-1 block text-[10.5px] leading-none text-accent tabular-nums">Distress {d}</span>
                  )}
                </span>
              </button>
            </div>
          );
        })}
      </div>
      {/* On a phone the report button would sit below the fold inside the list,
          so it is pinned to the foot of the sheet instead. */}
      {selected?.report && onViewReport && (
        <button type="button" onClick={() => onViewReport(selected)} className={`${reportButton} mt-1 flex-none md:hidden`}>
          {selected.report.cta}
          <Arrow />
        </button>
      )}
    </div>
  );
}
