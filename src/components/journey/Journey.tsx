"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useMotionValue } from "motion/react";
import type mapboxgl from "mapbox-gl";
import Lenis from "lenis";
import { cameraAt, nextSpinOffset } from "@/lib/cameraPath";
import { snapTarget } from "@/lib/chapters";
import { createSettleDetector } from "@/lib/settle";
import { easings } from "@/lib/easing";
import { detectFallbackReason, supportsWebGL, type FallbackReason } from "@/lib/fallback";
import { COPY } from "@/data/copy";
import { trackOnce } from "@/lib/track";
import Washes from "./Washes";
import Nav from "./Nav";
import ChapterDots from "./ChapterDots";
import Landing from "./Landing";
import TransitLine from "./TransitLine";
import ChapterOverlay from "./ChapterOverlay";
import StaticFallback from "./StaticFallback";
import type { PinLayerHandle } from "./PinLayer";

// mapbox-gl is the heaviest thing on the page. Loading it as its own chunk keeps it
// out of the first bundle, so the headline is interactive before the globe arrives.
const MapCanvas = dynamic(() => import("./MapCanvas"), { ssr: false });

// The track's height is set in CSS for both breakpoints, and is the same in the
// server HTML as after hydration: the document must not change height on load,
// or the browser restores the scroll position against the wrong page (Back and
// reload would land somewhere else).
const TRACK_CLASS = "journey-track h-[734vh] md:h-[940vh]";

// The climb back to space after Phoenix has nothing to read, so it is scrolled
// through faster than the rest: journey progress past CLIMB_FROM advances
// 1 / CLIMB_PACE times as fast per pixel. The track above is shorter by the
// same amount (it was 780vh and 1000vh at an even pace), so everything before
// the climb takes exactly the scroll it did.
const CLIMB_FROM = 0.76;
const CLIMB_PACE = 0.72;
const CLIMB_AT = CLIMB_FROM / (CLIMB_FROM + (1 - CLIMB_FROM) * CLIMB_PACE); // as a share of the scroll
/** Share of the track scrolled (0..1) to journey progress, and back. */
const toProgress = (r: number) =>
  r < CLIMB_AT ? (r / CLIMB_AT) * CLIMB_FROM : CLIMB_FROM + ((r - CLIMB_AT) / (1 - CLIMB_AT)) * (1 - CLIMB_FROM);
const toScroll = (p: number) =>
  p < CLIMB_FROM ? (p / CLIMB_FROM) * CLIMB_AT : CLIMB_AT + ((p - CLIMB_FROM) / (1 - CLIMB_FROM)) * (1 - CLIMB_AT);

// How far the written sections overlap the end of the journey, in vh.
const OVERLAP_VH = 45;
// Share of the screen height the globe is lifted by, easing in over the final rise.
const liftAt = (p: number) => {
  const t = Math.min(1, Math.max(0, (p - 0.8) / 0.14));
  return 0.34 * t * t * (3 - 2 * t);
};

// Points along the journey whose imagery is fetched ahead of time: the whole
// path, closely enough spaced that no view in between needs a tile these miss.
const PRELOAD_AT = Array.from({ length: 59 }, (_, i) => 0.07 + i * 0.015);

export default function Journey() {
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const offPinsRef = useRef<PinLayerHandle | null>(null);
  const onPinsRef = useRef<PinLayerHandle | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const isMobileRef = useRef(false);
  const trackRef = useRef<HTMLDivElement | null>(null);
  // Scroll distance of the journey itself. The page continues below the track
  // (HomeContent), so progress is measured against the track, not the document.
  const trackLimitRef = useRef(0);
  const progress = useMotionValue(0);
  // 0 to 1 as the written sections slide up under the nav, past the journey.
  const over = useMotionValue(0);
  // 0 to 1 over the first stretch past the journey: dims the globe behind the text.
  const dim = useMotionValue(0);
  const [fallback, setFallback] = useState<FallbackReason | null | undefined>(undefined);
  const [mapReady, setMapReady] = useState(false);
  const redrawRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const apply = () => {
      isMobileRef.current = mq.matches;
    };
    apply();
    mq.addEventListener("change", apply);

    const detect = () => {
      setFallback(
        detectFallbackReason({
          hasToken: Boolean(process.env.NEXT_PUBLIC_MAPBOX_TOKEN),
          hasWebGL: supportsWebGL(),
          reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        }),
      );
    };
    detect();

    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    // Why a visitor got the static page instead of the globe.
    if (fallback) trackOnce("fallback", "journey_fallback", { reason: fallback });
  }, [fallback]);

  useEffect(() => {
    if (fallback !== null) return;
    const track = trackRef.current;
    if (!track) return;
    const measure = () => {
      const old = trackLimitRef.current;
      const next = Math.max(0, track.offsetTop + track.offsetHeight - window.innerHeight);
      trackLimitRef.current = next;
      redrawRef.current = true; // the camera's framing depends on the viewport
      // After a real resize or rotation, keep the visitor at the same point of
      // the journey rather than the same pixel. Small changes (a phone's address
      // bar hiding) are left alone: correcting those mid-swipe would judder.
      const lenis = lenisRef.current;
      if (lenis && old > 0 && Math.abs(next - old) > 150) {
        const y = lenis.scroll;
        lenis.scrollTo(y <= old ? (y / old) * next : next + (y - old), { immediate: true });
      }
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [fallback]);

  useEffect(() => {
    if (fallback !== null) return;
    const lenis = new Lenis({ smoothWheel: true, lerp: 0.12 });
    lenisRef.current = lenis;
    // Fire as the scroll coasts to a stop, so a snap reads as the end of the
    // visitor's own gesture rather than the page moving later by itself.
    const settled = createSettleDetector(5, 0.0003);
    let spin = 0;
    let lastTime = performance.now();
    let snapping = false;
    let snapDeadline = 0;
    let raf = 0;
    let lastP = -1;
    let lastSpin = -1;

    const frame = (time: number) => {
      lenis.raf(time);
      const dt = Math.min(100, time - lastTime);
      lastTime = time;
      const limit = trackLimitRef.current;
      const p = limit > 0 ? toProgress(Math.min(1, Math.max(0, lenis.scroll / limit))) : 0;
      progress.set(p);
      dim.set(Math.min(1, Math.max(0, (lenis.scroll - limit) / (window.innerHeight * 0.4))));
      over.set(Math.min(1, Math.max(0, (lenis.scroll - limit - (window.innerHeight * (1 - OVERLAP_VH / 100) - 90)) / 60)));

      const map = mapRef.current;
      if (map) {
        spin = nextSpinOffset(spin, p, dt);
        const pose = cameraAt(p);
        // Nothing to redraw while the visitor is at rest or reading below.
        if (p !== lastP || spin !== lastSpin || redrawRef.current) {
          redrawRef.current = false;
          lastP = p;
          lastSpin = spin;
          // A phone screen is narrower than the globe at desktop zoom, so the
          // wide views pull back further there; city views are unchanged.
          const wide = Math.min(1, Math.max(0, (4 - pose.zoom) / 2.3));
          const zoom = pose.zoom - (isMobileRef.current ? 0.75 * wide : 0);
          map.jumpTo({
            // Lifts the globe into the upper part of the screen at the end,
            // leaving room below it for the written sections' headline.
            padding: { top: 0, left: 0, right: 0, bottom: liftAt(p) * window.innerHeight },
            center: [pose.center[0] + spin, pose.center[1]],
            zoom,
            bearing: pose.bearing,
            pitch: pose.pitch * (isMobileRef.current ? 0.6 : 1),
          });
        }
      }

      if (snapping && time > snapDeadline) snapping = false;

      if (!snapping && settled(p)) {
        const target = snapTarget(p);
        if (target !== null) {
          snapping = true;
          snapDeadline = time + 1000; // snap duration 0.8s + margin
          lenis.scrollTo(toScroll(target) * limit, {
            duration: 0.8,
            easing: easings.outCubic,
            onComplete: () => {
              snapping = false;
            },
          });
        }
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [fallback, progress, over, dim]);

  const scrollToProgress = (p: number) => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    lenis.scrollTo(toScroll(p) * trackLimitRef.current, { duration: 1.6, easing: easings.outExpo });
  };

  const track = (
    <>
      <div ref={trackRef} className={TRACK_CLASS} aria-hidden />
      {/* Pulls the written sections up into the end of the journey, so their
          headline rises under the globe as the camera finishes climbing. */}
      <div className="journey-pull" style={{ marginTop: `-${OVERLAP_VH}vh` }} aria-hidden />
    </>
  );

  // Server render and first paint: the headline and nav exactly where the journey
  // puts them, and the track at its full height, so the page has its text before
  // any script runs and nothing moves or resizes when the journey takes over.
  if (fallback === undefined) {
    return (
      <>
        <Nav over={over} />
        <Landing progress={progress} />
        {track}
      </>
    );
  }
  if (fallback !== null) return <StaticFallback />;

  return (
    <>
      {/* First in the document, so the keyboard reaches it before anything else. */}
      <Nav over={over} />
      <MapCanvas
        onReady={(map) => {
          mapRef.current = map;
          setMapReady(true);
          // Time from the start of the page load to a usable globe.
          trackOnce("map-ready", "journey_map_ready", { ms: Math.round(performance.now() / 100) * 100 });
          // Fetch the imagery for the rest of the journey while the visitor is
          // still on the first screen, in the order they will meet it, so the
          // dive lands on sharp tiles instead of loading them in on arrival.
          // Skipped for visitors who have asked their browser to save data.
          const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } })
            .connection;
          const frugal = connection?.saveData || /(^|-)2g$|^3g$/.test(connection?.effectiveType ?? "");
          const timers = frugal
            ? []
            : PRELOAD_AT.map((p, i) =>
                window.setTimeout(() => {
                  const pose = cameraAt(p);
                  map.jumpTo({ ...pose, pitch: pose.pitch * (isMobileRef.current ? 0.6 : 1), preloadOnly: true });
                }, 300 + i * 70),
              );
          map.once("remove", () => timers.forEach((t) => window.clearTimeout(t)));
          // Pins are placed as the map draws each frame, so they stay glued to
          // the imagery instead of running a frame ahead of it.
          map.on("render", () => {
            const p = progress.get();
            if (p > 0.22 && p < 0.53) offPinsRef.current?.update(map);
            if (p > 0.53 && p < 0.82) onPinsRef.current?.update(map);
          });
        }}
        onFail={(reason) => {
          mapRef.current = null;
          // The fallback is a much shorter page; start it from the top.
          window.scrollTo(0, 0);
          setFallback(reason);
        }}
      />
      <Washes progress={progress} dim={dim} />
      <Landing progress={progress} />
      {/* The chapters need the map under them: without it they would be panels
          and pins over a black screen. */}
      {mapReady && <ChapterOverlay progress={progress} kind="off" pinsRef={offPinsRef} />}
      {mapReady && <ChapterOverlay progress={progress} kind="on" pinsRef={onPinsRef} />}
      {/* Hard gap rule: every line fully exits ≥0.025 of progress before its
          chapter overlay starts fading in, and starts ≥0.01 after the previous
          overlay is fully out — no text is ever on screen with chapter UI. */}
      <TransitLine
        progress={progress}
        text={COPY.offMarket.approach}
        sub={COPY.offMarket.approachSub}
        range={[0.12, 0.15, 0.2, 0.23]}
      />
      <TransitLine
        progress={progress}
        text={COPY.onMarket.approach}
        sub={COPY.onMarket.approachSub}
        range={[0.53, 0.555, 0.577, 0.595]}
      />
      <ChapterDots progress={progress} onSelect={scrollToProgress} />
      {track}
    </>
  );
}
