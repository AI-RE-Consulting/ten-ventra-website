import { siteConfig } from "@/config/site";
import { COPY } from "@/data/copy";
import { mailtoHref } from "@/lib/mailto";
import { Arrow, btnPrimary, inlineLink } from "./ui";

// The closing ask on every page: the largest headline after the page's own,
// on a surface with a low red glow so it reads as the end, not another card.
export default function ContactCta() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0f0f12] px-6 py-20 text-center md:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-[radial-gradient(55%_90%_at_50%_100%,rgba(224,52,43,0.26),transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />
      <div className="relative">
        <h2 id="cta-heading" className="font-serif text-4xl leading-[1.04] font-medium tracking-[-0.02em] md:text-6xl md:tracking-[-0.03em]">
          {COPY.contact.title}
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-lg leading-[1.6] text-paper/70">
          Markets, asset types, price range, strategy. The more specific, the better. The button opens an email with
          the questions already in it, and a 20-minute call covers the rest.
        </p>
        <a href={mailtoHref(siteConfig.email, COPY.contact.email)} className={`${btnPrimary} mt-8`}>
          {COPY.contact.cta}
          <Arrow />
        </a>
        <p className="mt-6 text-sm text-paper/60">
          {COPY.contact.other}{" "}
          <a href={`mailto:${siteConfig.email}`} className={`${inlineLink} inline-block py-2`}>
            {siteConfig.email}
          </a>
        </p>
      </div>
    </section>
  );
}
