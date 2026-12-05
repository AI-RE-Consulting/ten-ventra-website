import { siteConfig } from "@/config/site";
import { COPY } from "@/data/copy";
import { mailtoHref } from "@/lib/mailto";

export default function ContactCta() {
  return (
    <section aria-labelledby="cta-heading" className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-12 text-center">
      <h2 id="cta-heading" className="text-2xl font-semibold tracking-tight md:text-3xl">
        {COPY.contact.title}
      </h2>
      <p className="mx-auto mt-3 max-w-md text-sm text-paper/65">
        Send us your markets, asset types, price range and strategy. We reply to set up a short call.
      </p>
      <a
        href={mailtoHref(siteConfig.email, COPY.contact.email)}
        className="mt-7 inline-block rounded-full bg-paper px-10 py-3.5 text-sm font-medium tracking-wide text-ink transition-transform duration-200 hover:scale-[1.03]"
      >
        {COPY.contact.cta}
      </a>
      <p className="mt-4 text-xs text-paper/50">
        {COPY.contact.other}{" "}
        <a href={`mailto:${siteConfig.email}`} className="underline underline-offset-2 hover:text-paper">
          {siteConfig.email}
        </a>
      </p>
    </section>
  );
}
