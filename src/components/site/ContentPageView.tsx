import Link from "next/link";
import { faqsFor, type ContentPage, type Section } from "@/data/content";
import ContactCta from "./ContactCta";
import FaqList from "./FaqList";
import StepList from "./StepList";

function SectionBlock({ section }: { section: Section }) {
  return (
    <section className="border-t border-white/10 py-12 md:grid md:grid-cols-[1fr_1.9fr] md:gap-12">
      <h2 className="text-xl font-semibold tracking-tight text-balance md:text-2xl">{section.heading}</h2>
      <div className="mt-5 space-y-4 md:mt-0">
        {section.body?.map((p) => (
          <p key={p} className="text-[15px] leading-relaxed text-paper/70">
            {p}
          </p>
        ))}
        {section.steps && <StepList steps={section.steps} />}
        {section.bullets && (
          <ul className="space-y-2.5">
            {section.bullets.map((b) => (
              <li key={b} className="grid grid-cols-[1rem_1fr] text-[15px] leading-relaxed text-paper/70">
                <span aria-hidden className="text-accent">
                  ·
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default function ContentPageView({ page }: { page: ContentPage }) {
  const faqs = faqsFor(page);
  return (
    <article className="mx-auto max-w-5xl px-6 pb-24">
      <nav aria-label="Breadcrumb" className="pt-10 text-xs text-paper/45">
        <Link href="/" className="hover:text-paper">
          Home
        </Link>
        <span aria-hidden className="mx-2">
          /
        </span>
        <span aria-current="page">{page.label}</span>
      </nav>
      <header className="max-w-3xl pt-8 pb-14">
        <h1 className="text-4xl font-semibold tracking-tight text-balance md:text-5xl">{page.h1}</h1>
        <div className="mt-6 space-y-4">
          {page.intro.map((p) => (
            <p key={p} className="text-base leading-relaxed text-paper/75 md:text-lg">
              {p}
            </p>
          ))}
        </div>
      </header>
      {page.sections.map((s) => (
        <SectionBlock key={s.heading} section={s} />
      ))}
      {faqs.length > 0 && (
        <section className={page.faqs === "all" ? "pb-16" : "border-t border-white/10 py-12"}>
          {page.faqs !== "all" && (
            <h2 className="mb-8 text-xl font-semibold tracking-tight md:text-2xl">Related questions</h2>
          )}
          <FaqList faqs={faqs} />
          {page.faqs !== "all" && (
            <p className="mt-6 text-sm text-paper/60">
              <Link href="/faq" className="underline underline-offset-4 hover:text-paper">
                All questions
              </Link>
            </p>
          )}
        </section>
      )}
      <ContactCta />
    </article>
  );
}
