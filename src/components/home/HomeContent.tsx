import Link from "next/link";
import ContactCta from "@/components/site/ContactCta";
import FaqList from "@/components/site/FaqList";
import StepList from "@/components/site/StepList";
import { FAQS, HOME_FAQ_IDS, HOW_IT_WORKS, POSITIONING, SUMMARY } from "@/data/content";

// The written version of the journey: what Ten Ventra does, in text that is in
// the server HTML. It sits in normal flow after the scroll track and slides up
// over the fixed contact screen, so z-50 and a solid background are required.

const ENGINES = [
  {
    href: "/off-market-deal-sourcing",
    title: "Off-market deal sourcing",
    text: "Every parcel in your market scanned against your buy box. Distress signals flag likely sellers, owners are skip traced and we run the outreach across calls, emails, letters and texts.",
    cta: "How off-market sourcing works",
  },
  {
    href: "/on-market-deal-sourcing",
    title: "On-market deal sourcing",
    text: "Every new listing in your markets checked against your buy box four times a day. The ones that fit reach your inbox within hours, ranked by fit.",
    cta: "How on-market sourcing works",
  },
  {
    href: "/california-sb9-sb1123-deal-sourcing",
    title: "Feasibility at market scale",
    text: "Where a strategy depends on a parcel-level test, such as an SB 9 lot split, a small-lot subdivision or added ADUs, the test runs across the whole market.",
    cta: "California strategies",
  },
];

const AUDIENCE = [
  "Sponsors and private equity real estate firms",
  "Developers and land buyers",
  "Family offices",
  "Independent operators",
];

const eyebrow = "text-[10px] font-medium tracking-[0.3em] text-paper/45 uppercase";
const h2 = "mt-4 text-3xl font-semibold tracking-tight text-balance md:text-4xl";

export default function HomeContent() {
  const faqs = HOME_FAQ_IDS.flatMap((id) => FAQS.find((f) => f.id === id) ?? []);
  return (
    <div className="relative z-50 rounded-t-3xl bg-ink text-paper">
      <div className="mx-auto max-w-5xl px-6">
        <section aria-labelledby="what-heading" className="py-20 md:py-28">
          <p className={eyebrow}>What we do</p>
          <h2 id="what-heading" className={`${h2} max-w-3xl`}>
            Real estate deal sourcing, built around your buy box
          </h2>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-paper/75 md:text-lg">{SUMMARY}</p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-paper/75 md:text-lg">{POSITIONING}</p>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-3">
            {ENGINES.map((e) => (
              <li key={e.href} className="flex flex-col bg-ink p-6">
                <h3 className="text-lg font-semibold tracking-tight">{e.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-paper/65">{e.text}</p>
                <Link
                  href={e.href}
                  className="mt-6 text-[13px] font-medium underline decoration-paper/30 underline-offset-4 transition-colors hover:decoration-paper"
                >
                  {e.cta}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="how-heading"
          className="border-t border-white/10 py-20 md:grid md:grid-cols-[1fr_1.6fr] md:gap-12"
        >
          <div>
            <p className={eyebrow}>How it works</p>
            <h2 id="how-heading" className={h2}>
              From buy box to deals worth pursuing
            </h2>
            <p className="mt-6 text-sm text-paper/60">
              <Link href="/how-it-works" className="underline underline-offset-4 hover:text-paper">
                More on how it works
              </Link>
            </p>
          </div>
          <div className="mt-10 md:mt-2">
            <StepList steps={HOW_IT_WORKS} />
          </div>
        </section>

        <section
          aria-labelledby="who-heading"
          className="border-t border-white/10 py-20 md:grid md:grid-cols-[1fr_1.6fr] md:gap-12"
        >
          <div>
            <p className={eyebrow}>Who it is for</p>
            <h2 id="who-heading" className={h2}>
              Investors with a clear buy box
            </h2>
          </div>
          <div className="mt-8 md:mt-2">
            <p className="text-[15px] leading-relaxed text-paper/70">
              Ten Ventra works with firms that know what they want to buy and want more of it found for them, across
              the United States. Multifamily, land and development sites are the core; commercial property is covered
              where the buy box calls for it.
            </p>
            <ul className="mt-6 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
              {AUDIENCE.map((a) => (
                <li key={a} className="grid grid-cols-[1rem_1fr] text-[15px] text-paper/80">
                  <span aria-hidden className="text-accent">
                    ·
                  </span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="faq-heading" className="border-t border-white/10 py-20">
          <p className={eyebrow}>Questions</p>
          <h2 id="faq-heading" className={`${h2} mb-10`}>
            Common questions
          </h2>
          <FaqList faqs={faqs} />
          <p className="mt-6 text-sm text-paper/60">
            <Link href="/faq" className="underline underline-offset-4 hover:text-paper">
              All questions
            </Link>
          </p>
        </section>

        <div className="pb-20">
          <ContactCta />
        </div>
      </div>
    </div>
  );
}
