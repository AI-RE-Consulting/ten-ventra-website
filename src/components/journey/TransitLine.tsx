"use client";

import { motion, useTransform, type MotionValue } from "motion/react";

export default function TransitLine({
  progress,
  text,
  sub,
  range,
  theme = "dark",
}: {
  progress: MotionValue<number>;
  text: string;
  sub?: string;
  range: [number, number, number, number];
  theme?: "dark" | "light";
}) {
  const dark = theme === "dark";
  const opacity = useTransform(progress, range, [0, 1, 1, 0]);
  // The line resolves out of a blur more than it slides.
  const y = useTransform(progress, [range[0], range[3]], [14, -14]);
  const filter = useTransform(progress, range, ["blur(8px)", "blur(0px)", "blur(0px)", "blur(6px)"]);
  return (
    <motion.div
      style={{ opacity, y, filter }}
      className="pointer-events-none fixed inset-x-0 top-[38%] z-20 px-6 text-center"
    >
      {/* Shade behind the words: pale ground (desert, cloud) would swallow them. */}
      {dark && (
        <div
          aria-hidden
          className="absolute top-1/2 left-1/2 -z-10 h-[340px] w-[min(1100px,96vw)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(10,10,12,0.6),transparent_68%)]"
        />
      )}
      <p
        className={`mx-auto max-w-4xl font-serif text-[32px] leading-[1.05] font-medium tracking-[-0.02em] text-balance md:text-[56px] md:tracking-[-0.025em] ${
          dark
            ? "text-paper [text-shadow:0_1px_3px_rgba(0,0,0,0.5),0_2px_22px_rgba(0,0,0,0.8)]"
            : "text-ink [text-shadow:0_0_3px_rgba(247,246,243,0.9),0_0_20px_rgba(247,246,243,0.95)]"
        }`}
      >
        {text}
      </p>
      {sub && (
        <p
          className={`mt-4 text-base md:text-lg ${
            dark
              ? "text-paper/85 [text-shadow:0_1px_16px_rgba(0,0,0,0.85)]"
              : "text-ink/80 [text-shadow:0_1px_16px_rgba(247,246,243,0.95)]"
          }`}
        >
          {sub}
        </p>
      )}
    </motion.div>
  );
}
