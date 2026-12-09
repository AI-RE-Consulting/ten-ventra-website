"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { trackOnce } from "@/lib/track";

export interface MatchCard {
  id: string;
  address: string;
  cityState: string;
  highlight: string;
  score: number;
  justListed: boolean;
  /** Map tile under the property, and where on it the property sits (0..1). */
  tile: string;
  at: [x: number, y: number];
}

// The sample matches as a row to drag through. It starts on the page's left
// edge and runs off the right side of the screen.
export default function MatchCarousel({ items }: { items: MatchCard[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLUListElement>(null);
  const [max, setMax] = useState(0);
  useEffect(() => {
    const measure = () => {
      if (wrap.current && row.current) setMax(Math.max(0, row.current.scrollWidth - wrap.current.clientWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  return (
    <div ref={wrap}>
      <motion.ul
        ref={row}
        drag="x"
        dragConstraints={{ left: -max, right: 0 }}
        onDragStart={() => trackOnce("carousel", "carousel_drag")}
        dragElastic={0.08}
        dragTransition={{ power: 0.25, timeConstant: 260 }}
        className="flex w-max cursor-grab touch-pan-y gap-4 select-none active:cursor-grabbing md:gap-5"
      >
        {items.map((m) => (
          <li
            key={m.id}
            className="w-[280px] overflow-hidden rounded-2xl bg-card ring-1 ring-white/[0.08] md:w-[380px]"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized local map tile */}
              <img
                src={m.tile}
                alt=""
                loading="lazy"
                draggable={false}
                className="h-full w-full scale-[1.02] object-cover"
                style={{ objectPosition: `${m.at[0] * 100}% ${m.at[1] * 100}%` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
              <span
                className={`absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_1px_5px_rgba(0,0,0,0.7)] ring-2 ring-white ${
                  m.justListed ? "bg-accent" : "bg-beacon"
                }`}
                style={{ left: `${m.at[0] * 100}%`, top: `${m.at[1] * 100}%` }}
              />
              {m.justListed && (
                <span className="absolute top-3 left-3 rounded-full bg-accent px-2.5 py-1 text-xs leading-none font-semibold text-white">
                  Just listed
                </span>
              )}
            </div>
            <div className="flex items-end justify-between gap-4 p-5">
              <div className="min-w-0">
                <p className="truncate text-lg font-semibold tracking-[-0.01em]">{m.address}</p>
                <p className="mt-1 truncate text-sm text-paper/60">{m.highlight}</p>
              </div>
              <p className="font-serif text-4xl leading-[0.85] tracking-[-0.02em] text-beacon tabular-nums">{m.score}</p>
            </div>
          </li>
        ))}
      </motion.ul>
    </div>
  );
}
