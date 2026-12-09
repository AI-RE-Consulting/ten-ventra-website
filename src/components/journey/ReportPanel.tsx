"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Close } from "@/components/site/ui";
import type { Property } from "@/data/properties";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function ReportPanel({
  property,
  theme,
  onClose,
}: {
  property: Property;
  theme: "dark" | "light";
  onClose: () => void;
}) {
  const dark = theme === "dark";
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  if (!property.report) return null;
  return (
    <>
      {/* On a phone the report is a sheet over the chapter; dim what is behind it. */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
        className="pointer-events-auto absolute inset-0 z-20 bg-black/55 md:hidden"
      />
      <motion.div
        initial={{ opacity: 0, x: 32, scale: 0.985 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: EASE }}
        role="dialog"
        aria-label={`ADU feasibility report for ${property.address}`}
        className={`pointer-events-auto absolute top-[88px] right-14 z-10 flex flex-col ${
          // A landscape diagram needs a wider panel to stay legible, but not so
          // wide that it covers the pins beside it.
          wide ? "md:w-[min(38vw,560px)]" : "md:w-[clamp(340px,30vw,520px)]"
        } overflow-hidden rounded-[20px] ${
          dark ? "glass-dark text-paper" : "glass-light text-ink"
        } max-md:inset-x-0 max-md:top-auto max-md:bottom-0 max-md:z-30 max-md:max-h-[86dvh] max-md:rounded-b-none max-md:border-x-0! max-md:border-b-0!`}
      >
        <div className="flex items-center justify-between gap-3 py-3.5 pr-3.5 pl-5">
          <div className="min-w-0">
            <p className={`text-xs font-medium ${dark ? "text-paper/60" : "text-ink/65"}`}>
              ADU feasibility report
            </p>
            <p className="mt-1 flex items-center gap-2 font-serif text-[19px] leading-tight font-medium">
              <span
                aria-hidden
                className={`h-1.5 w-1.5 flex-none rounded-full ${property.justListed ? "bg-accent" : dark ? "bg-beacon" : "bg-[#1c9a2b]"}`}
              />
              <span className="truncate">{property.address}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close report"
            className={`flex h-11 w-11 flex-none cursor-pointer items-center justify-center rounded-full transition-colors duration-150 md:h-9 md:w-9 ${
              dark ? "bg-white/10 hover:bg-white/20" : "bg-black/5 hover:bg-black/10"
            }`}
          >
            <Close />
          </button>
        </div>
        {/* The report is a sheet of paper set into the panel, with its own corners. */}
        <div
          data-lenis-prevent
          className="m-2 mt-0 min-h-0 flex-1 overflow-auto overscroll-contain rounded-[14px] bg-sheet p-2 max-md:mb-[max(0.5rem,env(safe-area-inset-bottom))]"
        >
          {/* The diagram wipes in from the top, as if being drawn. */}
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            transition={{ duration: 0.55, delay: 0.15, ease: EASE }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- static local SVG, no optimization needed */}
            <img
              src={property.report.src}
              alt={`ADU feasibility report for ${property.address}`}
              onLoad={(e) => setWide(e.currentTarget.naturalWidth > e.currentTarget.naturalHeight * 1.3)}
              className={`block h-auto w-full object-contain md:max-h-[calc(100dvh-200px)] ${
                // A landscape sheet is unreadable at phone width: show it larger and let it pan.
                wide ? "max-md:w-[165%] max-md:max-w-none" : ""
              }`}
            />
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}
