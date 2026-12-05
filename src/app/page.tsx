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
