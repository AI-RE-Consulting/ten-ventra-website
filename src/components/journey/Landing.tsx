"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import { Arrow, btnPrimary } from "@/components/site/ui";
import { siteConfig } from "@/config/site";
import { COPY } from "@/data/copy";
import { mailtoHref } from "@/lib/mailto";

export default function Landing({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0, 0.04, 0.08], [1, 1, 0]);
  const y = useTransform(progress, [0, 0.08], [0, -40]);
  // Clickable only while it can be seen.
  const pointerEvents = useTransform(progress, (p) => (p < 0.06 ? ("auto" as const) : ("none" as const)));
  return (
    <motion.div
      style={{ opacity, y }}
      className="journey-landing pointer-events-none fixed inset-0 z-20 flex flex-col items-center justify-center px-6 text-center text-paper"
    >
      {/* A soft pool of shade behind the words, so they read over the bright
          side of the globe without a heavy text shadow. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_48%_36%_at_50%_48%,rgba(4,7,14,0.72),transparent_72%)] max-md:bg-[radial-gradient(ellipse_90%_34%_at_50%_48%,rgba(4,7,14,0.72),transparent_75%)]"
      />
      <h1 className="max-w-3xl font-serif text-[40px] leading-[1.02] font-medium tracking-[-0.025em] text-balance [text-shadow:0_1px_2px_rgba(0,0,0,0.4)] md:max-w-4xl md:text-7xl md:tracking-[-0.03em]">
        {COPY.landing.headline}
      </h1>
      <p className="mt-8 max-w-[36rem] text-base leading-relaxed text-paper/85 [text-shadow:0_1px_2px_rgba(0,0,0,0.5)] md:text-lg">
        {COPY.landing.sub}
      </p>
      <motion.a
        href={mailtoHref(siteConfig.email, COPY.contact.email)}
        style={{ pointerEvents }}
        className={`${btnPrimary} mt-8`}
      >
        {COPY.contact.cta}
        <Arrow />
      </motion.a>
      <div className="absolute bottom-9">
        <span className="sr-only">{COPY.landing.scrollCue}</span>
        <span aria-hidden className="relative block h-10 w-px overflow-hidden bg-paper/20">
          <span className="absolute inset-x-0 top-0 h-3.5 animate-[cue_2.2s_cubic-bezier(0.65,0,0.35,1)_infinite] bg-paper/80 motion-reduce:animate-none" />
        </span>
      </div>
    </motion.div>
  );
}
