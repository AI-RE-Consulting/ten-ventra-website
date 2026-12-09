"use client";

import { useImperativeHandle, useMemo, useRef } from "react";
import type mapboxgl from "mapbox-gl";
import { PROPERTIES } from "@/data/properties";
import { rankDelay, rankProperties } from "./ChapterRail";

export interface PinLayerHandle {
  update(map: mapboxgl.Map): void;
}

export default function PinLayer({
  kind,
  active,
  selectedId,
  onSelect,
  ref,
}: {
  kind: "off" | "on";
  active: boolean;
  selectedId?: string;
  onSelect?: (id: string) => void;
  ref: React.Ref<PinLayerHandle>;
}) {
  const items = useMemo(() => PROPERTIES.filter((p) => p.kind === kind), [kind]);
  // A pin lands with its row in the rail, so both are ordered by rank.
  const rankOf = useMemo(() => new Map(rankProperties(items).map((p, i) => [p.id, i])), [items]);
  const els = useRef<(HTMLDivElement | null)[]>([]);

  useImperativeHandle(
    ref,
    () => ({
      update(map) {
        items.forEach((prop, i) => {
          const el = els.current[i];
          if (!el) return;
          const pt = map.project([prop.lng, prop.lat]);
          el.style.transform = `translate(${pt.x}px, ${pt.y}px)`;
        });
      },
    }),
    [items],
  );

  return (
    <div className="absolute inset-0 overflow-hidden">
      {items.map((prop, i) => {
        const rank = rankOf.get(prop.id) ?? 0;
        const selected = prop.id === selectedId;
        return (
          <div
            key={prop.id}
            ref={(el) => {
              els.current[i] = el;
            }}
            className={`absolute top-0 left-0 will-change-transform ${selected ? "z-10" : ""}`}
          >
            <div
              style={{ transitionDelay: active ? `${rankDelay(rank)}ms` : "0ms" }}
              className={`-translate-x-1/2 -translate-y-1/2 transition-[opacity,scale] duration-500 ease-spring ${
                active ? "scale-100 opacity-100" : "scale-50 opacity-0"
              }`}
            >
              {/* Padding widens the tap target; the negative margin cancels it in
                  layout so the pin's geometry (and its ping ring) stay put. */}
              <button
                type="button"
                aria-label={`View ${prop.address}`}
                onClick={() => onSelect?.(prop.id)}
                className={`-m-4 block p-4 ${active ? "pointer-events-auto cursor-pointer" : "pointer-events-none"}`}
              >
                <span className="relative block">
                  <span
                    className={`block rounded-full shadow-[0_1px_5px_rgba(0,0,0,0.7)] ring-2 ring-white transition-[width,height] duration-300 ease-out-expo ${
                      selected ? "h-4 w-4" : "h-3 w-3"
                    } ${prop.justListed ? "bg-accent" : "bg-beacon"}`}
                  />
                  <span
                    className={`absolute -inset-1.5 animate-ping rounded-full border ${
                      prop.justListed ? "border-accent" : "border-beacon"
                    } ${selected ? "opacity-90" : "opacity-45"}`}
                    style={{ animationDuration: selected ? "2s" : "3.2s" }}
                  />
                  {prop.justListed && (
                    <span className="absolute -top-7 left-1/2 -translate-x-1/2 rounded-full bg-accent px-2 py-[3px] text-[10px] leading-none font-semibold tracking-[0.04em] whitespace-nowrap text-white ring-1 ring-white/30">
                      Just listed
                    </span>
                  )}
                  {/* Ties the selected pin to its card in the rail. It sits on the
                      rail's side of the pin, clear of the report panel. */}
                  <span
                    className={`glass-dark absolute top-1/2 right-full mr-2.5 -translate-y-1/2 rounded-md px-2 py-1 text-[11px] leading-none font-medium whitespace-nowrap text-paper transition-opacity duration-200 max-md:hidden ${
                      selected ? "opacity-100 delay-150" : "opacity-0"
                    }`}
                  >
                    <span className="mr-1.5 text-paper/55 tabular-nums">{String(rank + 1).padStart(2, "0")}</span>
                    {prop.address}
                  </span>
                </span>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
