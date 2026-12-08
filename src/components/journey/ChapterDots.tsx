"use client";

import { useState } from "react";
import { useMotionValueEvent, type MotionValue } from "motion/react";
import { CHAPTERS, nearestRestIndex, type ChapterId } from "@/lib/chapters";

const LABELS: Record<ChapterId, string> = {
  landing: "the start",
  offmarket: "off market: Los Angeles",
  onmarket: "on market: Phoenix",
  overview: "what we do",
};

// Shown beside a tick on hover.
const SHORT: Record<ChapterId, string> = {
  landing: "Start",
  offmarket: "Off market",
  onmarket: "On market",
  overview: "What we do",
};

export default function ChapterDots({
  progress,
  onSelect,
}: {
  progress: MotionValue<number>;
  onSelect: (rest: number) => void;
}) {
  const [active, setActive] = useState(0);
  useMotionValueEvent(progress, "change", (p) => setActive(nearestRestIndex(p)));
  // Ticks, not dots: the active one is longer. Always paper with a dark edge,
  // which reads over any imagery, so there is no theme to follow.
  return (
    <div className="fixed top-1/2 right-0 z-40 flex -translate-y-1/2 flex-col items-end max-md:hidden">
      {CHAPTERS.map((c, i) => (
        <button
          key={c.id}
          type="button"
          aria-label={`Go to ${LABELS[c.id]}`}
          aria-current={i === active ? "step" : undefined}
          onClick={() => onSelect(c.rest)}
          className="group relative flex h-6 w-14 cursor-pointer items-center justify-end pr-5 [filter:drop-shadow(0_0_2px_rgba(0,0,0,0.75))]"
        >
          <span className="pointer-events-none absolute right-full mr-1 text-xs font-medium whitespace-nowrap text-paper opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
            {SHORT[c.id]}
          </span>
          <span
            className={`block bg-paper transition-[width,opacity] duration-500 ease-out-expo ${
              i === active ? "h-[1.5px] w-7 opacity-100" : "h-px w-4 opacity-55 group-hover:opacity-90"
            }`}
          />
        </button>
      ))}
    </div>
  );
}
