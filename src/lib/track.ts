import { track as send } from "@vercel/analytics";

// Every measured interaction on the site goes through here, so the list below
// is the whole of what is recorded and the destination can be swapped in one
// place. No event carries anything about who the visitor is: no names, no email
// addresses, no free text.
export type TrackEvent =
  | "contact_click" // a mailto link was clicked: the site's conversion
  | "journey_reach" // first time a chapter of the journey is reached
  | "journey_map_ready" // the globe finished starting up
  | "journey_fallback" // the static page was shown instead of the globe
  | "report_open"
  | "report_close"
  | "property_select"
  | "section_view" // a written section scrolled into view
  | "scroll_depth" // inner pages: 25, 50, 75, 100
  | "faq_open"
  | "carousel_drag"
  | "nav_menu_open"
  | "not_found"
  | "js_error";

type Props = Record<string, string | number | boolean | null>;

const seen = new Set<string>();

export function track(name: TrackEvent, props?: Props) {
  if (typeof window === "undefined") return;
  if (process.env.NODE_ENV !== "production") {
    // Nothing is sent outside production; this is how to see events locally.
    console.debug("[track]", name, props ?? {});
    (window as Window & { __tracked?: unknown[] }).__tracked?.push([name, props ?? {}]);
    return;
  }
  send(name, props);
}

/** Records the event at most once per page load for a given key. */
export function trackOnce(key: string, name: TrackEvent, props?: Props) {
  if (seen.has(key)) return;
  seen.add(key);
  track(name, props);
}
