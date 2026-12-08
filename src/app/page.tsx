import type { Metadata } from "next";
import HomeContent from "@/components/home/HomeContent";
import Journey from "@/components/journey/Journey";
import JsonLd from "@/components/site/JsonLd";
import SiteFooter from "@/components/site/SiteFooter";
import { FAQS, HOME_FAQ_IDS } from "@/data/content";
import { faqJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  const faqs = HOME_FAQ_IDS.flatMap((id) => FAQS.find((f) => f.id === id) ?? []);
  return (
    <>
      <JsonLd nodes={[faqJsonLd(faqs)]} />
      <a
        href="#what-heading"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-paper focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
      >
        Skip to content
      </a>
      {/* Without scripts there is no journey: one screen of headline, then the text. */}
      <noscript>
        <style>{".journey-track{height:100dvh!important}.journey-pull{margin-top:0!important}.journey-landing{position:absolute!important}"}</style>
      </noscript>
      <div aria-hidden className="preloader">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element -- already preloaded by the nav's logo */}
          <img src="/logo-white.png" alt="" width={144} height={32} className="h-8 w-auto" />
          <i />
        </div>
      </div>
      <main>
        <Journey />
        <HomeContent />
      </main>
      {/* Above the journey's fixed overlays, like HomeContent. */}
      <div className="relative z-50 bg-ink">
        <SiteFooter />
      </div>
    </>
  );
}
