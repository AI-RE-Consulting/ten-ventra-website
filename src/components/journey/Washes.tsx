"use client";

import { motion, useTransform, type MotionValue } from "motion/react";

export default function Washes({
  progress,
  dim,
}: {
  progress: MotionValue<number>;
  dim: MotionValue<number>;
}) {
  // A little vignette stays through Phoenix so the panels lift off the map, and
  // the paper wash is kept faint: any more and the imagery turns to haze.
  const vignette = useTransform(progress, [0, 0.4, 0.55, 0.8, 0.94], [0.45, 0.3, 0.2, 0.2, 0.45]);
  const wash = useTransform(progress, [0.6, 0.645, 0.76, 0.86], [0, 0.05, 0.08, 0]);
  const dimOpacity = useTransform(dim, [0, 1], [0, 0.86]);
  return (
    <div className="pointer-events-none fixed inset-0 z-10">
      <motion.div
        style={{ opacity: vignette }}
        className="absolute inset-0 [box-shadow:inset_0_0_180px_60px_rgba(0,0,0,0.9)]"
      />
      <motion.div style={{ opacity: wash }} className="absolute inset-0 bg-paper" />
      <motion.div style={{ opacity: dimOpacity }} className="absolute inset-0 bg-ink" />
    </div>
  );
}
