"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, transform, useMotionValue, useMotionValueEvent, useTransform, type MotionValue } from "motion/react";
import { PROPERTIES, OFF_FILTERS, ON_FILTERS, type Property } from "@/data/properties";
import { COPY } from "@/data/copy";
import { track, trackOnce } from "@/lib/track";
import ChapterRail, { rankProperties } from "./ChapterRail";
import PinLayer, { type PinLayerHandle } from "./PinLayer";
import ReportPanel from "./ReportPanel";

const CONFIG = {
  off: {
    theme: "dark" as const,
    fade: [0.285, 0.315, 0.405, 0.44] as [number, number, number, number],
    activeSpan: [0.3, 0.42] as const,
    title: COPY.offMarket.title,
    sub: COPY.offMarket.sub,
    filters: OFF_FILTERS,
    expandedRank: 1,
  },
  on: {
    theme: "light" as const,
    fade: [0.615, 0.645, 0.745, 0.79] as [number, number, number, number],
    activeSpan: [0.63, 0.775] as const,
    title: COPY.onMarket.title,
    sub: COPY.onMarket.sub,
    filters: ON_FILTERS,
    expandedRank: 1,
  },
};

// The top deal's report opens by itself as the chapter arrives: the deliverable
// is the point of the chapter, so it has to be up before a visitor scrolls on.
const AUTO_REPORT_DELAY_MS = 300;

// Scrolled past quickly, a chapter would flash a half-built panel and half-landed
// pins. Above this speed (journey progress per second) the chapter stays hidden,
// and it builds once the scroll has been slower than that for a moment.
const FAST_SCROLL = 0.2;
const CALM_AFTER_MS = 140;
const SPEED_WINDOW_MS = 50;

// The chapter fades with the scroll, so stopping part-way through the fade
// would leave it half visible. A visitor who comes to rest anywhere in the
// chapter's range gets the whole chapter: after this pause it finishes fading
// in by itself and stays until they scroll out of the range.
const REST_AFTER_MS = 350;

export default function ChapterOverlay({
  progress,
  kind,
  pinsRef,
}: {
  progress: MotionValue<number>;
  kind: "off" | "on";
  pinsRef: React.Ref<PinLayerHandle>;
}) {
  const cfg = CONFIG[kind];
  const [rested, setRested] = useState(false);
  const rest = useMotionValue(0);
  useEffect(() => {
    const controls = animate(rest, rested ? 1 : 0, { duration: rested ? 0.5 : 0.25 });
    return () => controls.stop();
  }, [rested, rest]);
  const opacity = useTransform(() => Math.max(transform(progress.get(), cfg.fade, [0, 1, 1, 0]), rest.get()));
  const [active, setActive] = useState(false);
  const [reportOf, setReportOf] = useState<Property | null>(null);
  // Set once the visitor closes the report or picks a property themselves;
  // cleared when the chapter is left, so the next visit plays again.
  const [handsOn, setHandsOn] = useState(false);
  const [calm, setCalm] = useState(true);
  // active, rested and calm are mirrored here so the scroll handler knows this
  // frame whether the chapter is showing, without waiting for a render.
  const motionRef = useRef({ p: 0, t: 0, timer: 0, rest: 0, active: false, rested: false, calm: true });
  useEffect(
    () => () => {
      window.clearTimeout(motionRef.current.timer);
      window.clearTimeout(motionRef.current.rest);
    },
    [],
  );
  useMotionValueEvent(progress, "change", (p) => {
    const m = motionRef.current;
    const now = performance.now();
    // Speed is measured over a stretch of time, never between two frames: a
    // frame that arrives late (the chapter's own first render causes one) is
    // followed by one that arrives early, and across those few milliseconds an
    // ordinary scroll reads as a fast one. That cancelled the build just as it
    // started and restarted it a moment later.
    let speed = 0;
    if (!m.t) {
      m.p = p;
      m.t = now;
    } else if (now - m.t >= SPEED_WINDOW_MS) {
      speed = (Math.abs(p - m.p) / (now - m.t)) * 1000;
      m.p = p;
      m.t = now;
    }
    // Only holds a chapter back; one that has started building is never
    // cancelled for speed, it leaves by scrolling out of its range.
    const showing = (m.active || m.rested) && m.calm;
    if (speed > FAST_SCROLL && !showing) {
      m.calm = false;
      setCalm(false);
      window.clearTimeout(m.timer);
      m.timer = window.setTimeout(() => {
        m.calm = true;
        setCalm(true);
      }, CALM_AFTER_MS);
    }
    m.active = p > cfg.activeSpan[0] && p < cfg.activeSpan[1];
    setActive(m.active);
    const inRange = p > cfg.fade[0] && p < cfg.fade[3];
    window.clearTimeout(m.rest);
    if (inRange) {
      m.rest = window.setTimeout(() => {
        m.rested = true;
        setRested(true);
      }, REST_AFTER_MS);
    } else {
      m.rested = false;
      setRested(false);
      setReportOf(null);
      setHandsOn(false);
    }
  });
  const properties = PROPERTIES.filter((p) => p.kind === kind);
  const featured = rankProperties(properties)[cfg.expandedRank - 1];
  const [selectedId, setSelectedId] = useState(() => featured?.id);
  const shown = (active || rested) && calm;
  const chapter = kind === "off" ? "off_market" : "on_market";
  useEffect(() => {
    // Counted when the chapter is actually on screen, not when it is scrolled past.
    if (shown) trackOnce(`reach-${chapter}`, "journey_reach", { chapter });
  }, [shown, chapter]);
  const handleSelect = (id: string, via: "pin" | "card") => {
    setSelectedId(id);
    setReportOf(null);
    setHandsOn(true);
    track("property_select", { chapter, via });
  };
  useEffect(() => {
    if (!shown || handsOn || !featured?.report) return;
    // On phones the report covers the whole screen, so it stays opt-in there.
    if (!window.matchMedia("(min-width: 768px)").matches) return;
    const timer = window.setTimeout(() => {
      setReportOf(featured);
      trackOnce(`auto-report-${chapter}`, "report_open", { chapter, auto: true });
    }, AUTO_REPORT_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [shown, handsOn, featured, chapter]);
  return (
    <motion.div style={{ opacity }} inert={!shown} className="pointer-events-none fixed inset-0 z-20">
      <div className={`absolute inset-0 transition-opacity duration-200 ${shown ? "opacity-100" : "opacity-0"}`}>
      <PinLayer
        kind={kind}
        active={shown}
        selectedId={selectedId}
        onSelect={(id) => handleSelect(id, "pin")}
        ref={pinsRef}
      />
      <ChapterRail
        theme={cfg.theme}
        title={cfg.title}
        sub={cfg.sub}
        chips={cfg.filters}
        properties={properties}
        active={shown}
        initialRank={cfg.expandedRank}
        selectedId={selectedId}
        onSelectedChange={(id) => handleSelect(id, "card")}
        onViewReport={(p) => {
          setReportOf(p);
          track("report_open", { chapter, auto: false });
        }}
      />
      {reportOf && (
        <ReportPanel
          key={reportOf.id}
          property={reportOf}
          theme={cfg.theme}
          onClose={() => {
            track("report_close", { chapter });
            setReportOf(null);
            setHandsOn(true);
          }}
        />
      )}
      </div>
    </motion.div>
  );
}
