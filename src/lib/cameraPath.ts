export interface CameraPose {
  center: [number, number]; // [lng, lat]
  zoom: number;
  bearing: number;
  pitch: number;
}

export interface CameraKeyframe extends CameraPose {
  at: number; // progress 0..1
  // The move ENDING at this keyframe is a hop between two places: one arc that
  // lifts, travels and lands, rather than a zoom out followed by a zoom in.
  hop?: boolean;
}

// Choreography from the spec (docs/superpowers/specs/2026-08-09-scroll-journey-design.md §5).
// Rests: 0 landing · 0.34 LA · 0.66 Phoenix · 1 contact. Zoom hard cap: 12.5.
// Three moves only, each between two holds: one dive from the globe into LA,
// one hop to Phoenix, one rise straight back to the globe.
export const DEFAULT_CAMERA_PATH: CameraKeyframe[] = [
  { at: 0.0, center: [-145, 20], zoom: 1.4, bearing: 0, pitch: 0 },
  { at: 0.07, center: [-145, 20], zoom: 1.4, bearing: 0, pitch: 0 },
  { at: 0.34, center: [-118.335, 34.035], zoom: 12.4, bearing: -12, pitch: 48 },
  { at: 0.42, center: [-118.335, 34.035], zoom: 12.4, bearing: -12, pitch: 48 },
  { at: 0.66, center: [-112.06, 33.49], zoom: 12.3, bearing: 8, pitch: 45, hop: true },
  { at: 0.76, center: [-112.06, 33.49], zoom: 12.3, bearing: 8, pitch: 45 },
  { at: 0.94, center: [-112.06, 33.49], zoom: 1.7, bearing: 0, pitch: 0 },
  { at: 1.0, center: [-112.06, 33.49], zoom: 1.7, bearing: 0, pitch: 0 },
];

export function lerpLng(a: number, b: number, t: number): number {
  const delta = ((b - a + 540) % 360) - 180;
  return a + delta * t;
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
// Every move starts and ends at rest, so even scrolling never jolts the camera.
const smooth = (t: number) => t * t * (3 - 2 * t);

// Zoom-weighted pan progress (van Wijk-style): keeps on-screen lateral speed
// steady so the camera stays visually locked on its target. Zooming in, the
// pan front-loads while the view is still wide and the final approach is a
// straight-down zoom; zooming out, the camera lifts straight up first and
// slides away only once wide.
function panT(t: number, za: number, zb: number): number {
  const dz = zb - za;
  if (Math.abs(dz) < 0.5) return t;
  return (1 - Math.pow(2, -dz * t)) / (1 - Math.pow(2, -dz));
}

// The camera looks straight down while high and tilts toward the horizon only
// in the half of a move nearest the ground: it tips forward as it arrives and
// levels out as it leaves.
function tiltT(t: number, dz: number): number {
  if (Math.abs(dz) < 0.5) return t;
  return dz > 0 ? smooth(clamp01(t * 2 - 1)) : 1 - smooth(clamp01(1 - t * 2));
}

const mercatorY = (lat: number) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) / (2 * Math.PI);

const HOP_CURVE = 2; // van Wijk's rho: higher lifts the arc further off the ground
const HOP_VIEW = 1200; // reference viewport width in px; the arc's height depends on it

// One hop from a to b, t in 0..1 (van Wijk & Nuij, "Smooth and efficient zooming
// and panning"): the zoom follows a single arch and the ground keeps moving
// through the top of it, with the on-screen speed held steady throughout.
function hop(a: CameraKeyframe, b: CameraKeyframe, t: number): CameraPose {
  const dLng = ((b.center[0] - a.center[0] + 540) % 360) - 180;
  const dist = Math.hypot(dLng / 360, mercatorY(b.center[1]) - mercatorY(a.center[1])) * 512 * 2 ** a.zoom;
  const w0 = HOP_VIEW;
  const w1 = HOP_VIEW * 2 ** (a.zoom - b.zoom);
  const rho2 = HOP_CURVE * HOP_CURVE;
  const r = (end: 0 | 1) => {
    const k = (w1 * w1 - w0 * w0 + (end ? -1 : 1) * rho2 * rho2 * dist * dist) / (2 * (end ? w1 : w0) * rho2 * dist);
    return Math.log(Math.sqrt(k * k + 1) - k);
  };
  const r0 = r(0);
  const at = r0 + (r(1) - r0) * t;
  const width = (w0 * Math.cosh(r0)) / Math.cosh(at);
  const travelled = clamp01((w0 * (Math.cosh(r0) * Math.tanh(at) - Math.sinh(r0))) / rho2 / dist);
  const zoom = a.zoom - Math.log2(width / w0);
  // Level at the top of the arch, tilted at both ends.
  const apex = a.zoom - Math.log2(Math.cosh(r0));
  const tilt = smooth(clamp01((zoom - apex) / (lerp(a.zoom, b.zoom, travelled) - apex)));
  return {
    center: [lerpLng(a.center[0], b.center[0], travelled), lerp(a.center[1], b.center[1], travelled)],
    zoom,
    bearing: lerp(a.bearing, b.bearing, travelled) * tilt,
    pitch: lerp(a.pitch, b.pitch, travelled) * tilt,
  };
}

export function cameraAt(progress: number, path: CameraKeyframe[] = DEFAULT_CAMERA_PATH): CameraPose {
  const p = Math.min(1, Math.max(0, progress));
  const first = path[0];
  const last = path[path.length - 1];
  if (p <= first.at) {
    return { center: [...first.center], zoom: first.zoom, bearing: first.bearing, pitch: first.pitch };
  }
  if (p >= last.at) {
    return { center: [...last.center], zoom: last.zoom, bearing: last.bearing, pitch: last.pitch };
  }
  let i = 0;
  while (path[i + 1].at < p) i++;
  const a = path[i];
  const b = path[i + 1];
  const t = smooth((p - a.at) / (b.at - a.at));
  if (b.hop) return hop(a, b, t);
  const tc = panT(t, a.zoom, b.zoom);
  const tt = tiltT(t, b.zoom - a.zoom);
  return {
    center: [lerpLng(a.center[0], b.center[0], tc), lerp(a.center[1], b.center[1], tc)],
    zoom: lerp(a.zoom, b.zoom, t),
    bearing: lerp(a.bearing, b.bearing, tt),
    pitch: lerp(a.pitch, b.pitch, tt),
  };
}

const SPIN_DEG_PER_SEC = 1.6;
const SPIN_ZONE = 0.02; // progress below which the idle spin runs
const SPIN_RELEASE_RATE = 0.97; // per-16.67ms exponential approach to the target
const SPIN_GONE_BY = 0.11; // progress by which no offset may remain, however fast the scroll

export function nextSpinOffset(current: number, progress: number, dtMs: number): number {
  if (progress < SPIN_ZONE) return current + (dtMs / 1000) * SPIN_DEG_PER_SEC;
  if (current === 0) return 0;
  // Shortest-path release: past half a revolution the globe keeps turning
  // forward to the nearest wrap (360 ≡ 0); under half it unwinds backward.
  const target = 360 * Math.round(current / 360);
  const eased = (current - target) * Math.pow(SPIN_RELEASE_RATE, dtMs / 16.67);
  // The release takes seconds, and a fast scroll is over Los Angeles in one:
  // whatever offset is left there puts the camera over the wrong place. So the
  // offset is also capped by how far the dive has got, reaching zero while the
  // whole globe is still in view.
  const dive = Math.min(1, (progress - SPIN_ZONE) / (SPIN_GONE_BY - SPIN_ZONE));
  const cap = 180 * (1 - dive) ** 3;
  const left = Math.max(-cap, Math.min(cap, eased));
  return Math.abs(left) < 0.05 ? 0 : target + left;
}
