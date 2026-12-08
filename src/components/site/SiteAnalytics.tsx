"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { track } from "@/lib/track";

// Page views and real-visitor speed come from the two components below (no
// cookies, nothing stored on the visitor's device). The listeners record the
// interactions that are the same on every page, by watching the document, so
// the components themselves stay free of tracking code.

/** Where on the page a contact link sits. */
function placement(el: Element): string {
  if (el.closest("[aria-labelledby='cta-heading']")) return "closing";
  if (el.closest("footer")) return "footer";
  if (el.closest("#mobile-menu")) return "menu";
  if (el.closest("header, nav")) return "header";
  if (el.closest(".journey-landing")) return "hero";
  return "body";
}

export default function SiteAnalytics() {
  const pathname = usePathname();

  // Once for the life of the tab.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href^='mailto:']");
      if (!link) return;
      // A button that opens the prefilled buy-box email, or the plain address.
      const kind = (link.getAttribute("href") ?? "").includes("?") ? "buy_box_email" : "address";
      track("contact_click", { placement: placement(link), kind, page: location.pathname });
    };
    // `toggle` does not bubble, so it is caught on the way down.
    const onToggle = (e: Event) => {
      const d = e.target;
      if (d instanceof HTMLDetailsElement && d.open && d.id) track("faq_open", { id: d.id, page: location.pathname });
    };
    let errors = 0;
    const onError = (e: ErrorEvent) => {
      if (errors++ >= 3) return; // a broken page can throw every frame
      track("js_error", { message: String(e.message).slice(0, 120), page: location.pathname });
    };
    document.addEventListener("click", onClick);
    document.addEventListener("toggle", onToggle, true);
    window.addEventListener("error", onError);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("toggle", onToggle, true);
      window.removeEventListener("error", onError);
    };
  }, []);

  // Per page: which written sections were seen, and how far inner pages were read.
  useEffect(() => {
    const seenSections = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.getAttribute("aria-labelledby");
          if (!entry.isIntersecting || !id || seenSections.has(id)) continue;
          seenSections.add(id);
          track("section_view", { section: id.replace(/-heading$/, ""), page: pathname });
        }
      },
      { rootMargin: "0px 0px -35% 0px" },
    );
    document.querySelectorAll("section[aria-labelledby]").forEach((s) => observer.observe(s));

    if (document.title.startsWith("Page not found") || document.querySelector("[data-not-found]")) {
      track("not_found", { page: pathname });
    }

    // The homepage's depth is the journey's own events; a scroll percentage of
    // a ten-screen track would say nothing.
    const marks = pathname === "/" ? [] : [25, 50, 75, 100];
    const onScroll = () => {
      const room = document.documentElement.scrollHeight - window.innerHeight;
      const pct = room <= 0 ? 100 : (window.scrollY / room) * 100;
      while (marks.length && pct >= marks[0] - 1) track("scroll_depth", { depth: marks.shift()!, page: pathname });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  return (
    <>
      <Analytics />
      <SpeedInsights />
    </>
  );
}
