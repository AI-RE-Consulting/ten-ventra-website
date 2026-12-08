import Link from "next/link";
import { FAQ_GROUPS, faqsFor, type ContentPage, type Faq, type Section, type VisualKey } from "@/data/content";
import ContactCta from "./ContactCta";
import { EXHIBIT_FOR } from "./Exhibits";
import FaqList from "./FaqList";
import StepList from "./StepList";
import { Arrow, textLink } from "./ui";
import { SatelliteBand, SectionVisual } from "./Visuals";

// Keeps a bill number together ("SB 9", "AB 1033") when a heading wraps.
const tidy = (text: string) => text.replace(/\b(SB|AB|HB) (\d)/g, "$1 $2").replace(/buy box/g, "buy box");

// Where a section's diagram sits: under the heading in the left column, above
// the text, beside the bullets, or across the page under everything.
const PLACE: Record<VisualKey, "aside" | "lead" | "beside" | "wide"> = {
  funnel: "aside",
  "lot-split": "aside",
  "scan-day": "lead",
  "buy-box": "beside",
  compare: "wide",
};

const rule = "border-t border-white/[0.12]";
// One rhythm: every section has the same space above and below.
const pad = "py-16 md:py-24";
const h2 = "font-serif text-[28px] leading-[1.15] font-medium tracking-[-0.015em] text-balance md:text-4xl md:tracking-[-0.02em]";
const prose = "max-w-[58ch] text-lg leading-[1.6] text-paper/75";
// Heading in a narrow left column that stays in view while its text scrolls.
const split = "md:grid md:grid-cols-12 md:gap-x-8";
const splitHead = "md:col-span-4 md:sticky md:top-24 md:self-start";
const splitBody = "mt-6 md:col-span-7 md:col-start-6 md:mt-1";

function SectionLink({ link }: { link: NonNullable<Section["link"]> }) {
  return (
    <Link href={link.href} className={`${textLink} mt-2`}>
      {link.label}
      <Arrow />
    </Link>
  );
}

function Bullets({ items, cells }: { items: string[]; cells: boolean }) {
  // What the reader gets is set as a grid of cells; a list of inputs stays a list.
  if (cells) {
    return (
      <ul className="grid gap-px overflow-hidden rounded-xl bg-white/10 ring-1 ring-white/10 sm:grid-cols-2">
        {items.map((b, i) => (
          <li key={b} className="bg-ink p-5 md:p-6">
            <span aria-hidden className="text-[11px] font-medium text-paper/40 tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            <p className="mt-2 text-base leading-relaxed text-paper/85">{b}</p>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="space-y-3">
      {items.map((b) => (
        <li key={b} className={`grid grid-cols-[1.25rem_1fr] ${prose}`}>
          <span aria-hidden className="mt-[0.8em] h-px w-2.5 bg-paper/35" />
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

function SectionBlock({ section }: { section: Section }) {
  const place = section.visual ? PLACE[section.visual] : undefined;
  const visual = section.visual && <SectionVisual name={section.visual} />;

  if (section.layout === "note") {
    return (
      <section className="pb-16 md:pb-24">
        <div className="max-w-2xl border-l border-white/20 pl-5">
          <h2 className="text-base font-medium text-paper/85">{section.heading}</h2>
          {section.body?.map((p) => (
            <p key={p} className="mt-2 text-sm leading-relaxed text-paper/60">
              {p}
            </p>
          ))}
        </div>
      </section>
    );
  }

  if (section.layout === "statement") {
    const paragraphs = section.body ?? [];
    return (
      <section className={`${rule} ${pad}`}>
        <h2 className="max-w-4xl font-serif text-4xl leading-[1.06] font-medium tracking-[-0.02em] text-balance md:text-[52px] md:tracking-[-0.025em]">
          {tidy(section.heading)}
        </h2>
        <div className={`mt-8 ${paragraphs.length > 1 ? "grid gap-x-16 gap-y-4 md:grid-cols-2" : ""}`}>
          {paragraphs.map((p) => (
            <p key={p} className={prose}>
              {p}
            </p>
          ))}
        </div>
        {section.link && (
          <div className="mt-6">
            <SectionLink link={section.link} />
          </div>
        )}
      </section>
    );
  }

  if (place === "beside") {
    return (
      <section className={`${rule} ${pad}`}>
        <h2 className={`${h2} max-w-2xl`}>{tidy(section.heading)}</h2>
        <div className="mt-8 grid items-start gap-10 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-5">{section.bullets && <Bullets items={section.bullets} cells={false} />}</div>
          <div className="lg:col-span-6 lg:col-start-7">{visual}</div>
        </div>
      </section>
    );
  }

  return (
    <section className={`${rule} ${pad}`}>
      <div className={split}>
        <div className={splitHead}>
          <h2 className={h2}>{tidy(section.heading)}</h2>
          {place === "aside" && <div className="mt-8 max-md:hidden">{visual}</div>}
        </div>
        <div className={`${splitBody} space-y-5`}>
          {place === "lead" && <div className="pb-4">{visual}</div>}
          {section.body?.map((p) => (
            <p key={p} className={prose}>
              {p}
            </p>
          ))}
          {section.steps && <StepList steps={section.steps} />}
          {section.bullets && <Bullets items={section.bullets} cells />}
          {/* On a phone the left column is gone, so its diagram follows the text. */}
          {place === "aside" && <div className="pt-4 md:hidden">{visual}</div>}
          {section.link && <SectionLink link={section.link} />}
        </div>
      </div>
      {place === "wide" && <div className="mt-12">{visual}</div>}
    </section>
  );
}

// /faq: every question, under the topic headings, with the topics listed in a
// rail that stays in view.
function FaqGroups({ faqs }: { faqs: Faq[] }) {
  const groups = FAQ_GROUPS.map((g) => ({ ...g, faqs: faqs.filter((f) => f.group === g.id) }));
  return (
    <div className={`${rule} ${split} ${pad}`}>
      <nav aria-label="Topics" className="max-md:hidden md:sticky md:top-24 md:col-span-3 md:self-start">
        <ul className="space-y-1">
          {groups.map((g) => (
            <li key={g.id}>
              <a
                href={`#${g.id}`}
                className="flex items-baseline justify-between gap-3 py-1.5 text-sm text-paper/60 transition-colors duration-200 hover:text-paper"
              >
                {g.title}
                <span className="text-[11px] text-paper/40 tabular-nums">{g.faqs.length}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="space-y-14 md:col-span-8 md:col-start-5">
        {groups.map((g) => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-heading`} className="scroll-mt-24">
            <h2 id={`${g.id}-heading`} className="mb-5 font-serif text-2xl font-medium tracking-tight">
              {g.title}
            </h2>
            <FaqList faqs={g.faqs} openFirst={g === groups[0]} />
          </section>
        ))}
      </div>
    </div>
  );
}

export default function ContentPageView({ page }: { page: ContentPage }) {
  const faqs = faqsFor(page);
  const Exhibit = EXHIBIT_FOR[page.slug];
  return (
    <div className="relative">
      <SatelliteBand slug={page.slug} />
      <article className="relative mx-auto max-w-6xl px-6 pb-20 md:pb-24">
        <nav aria-label="Breadcrumb" className="pt-10 text-sm text-paper/55 md:pt-14">
          <Link href="/" className="-my-3 inline-block py-3 transition-colors duration-200 hover:text-paper">
            Home
          </Link>
          <span aria-hidden className="mx-2.5 text-paper/30">
            /
          </span>
          <span aria-current="page">{page.label}</span>
        </nav>
        <header
          className={`pt-6 pb-16 md:pb-24 ${Exhibit ? "lg:grid lg:grid-cols-[1.45fr_1fr] lg:items-end lg:gap-16" : ""}`}
        >
          <div className="max-w-3xl">
            <h1 className="font-serif text-4xl leading-[1.06] font-medium tracking-[-0.02em] text-balance md:text-5xl lg:text-[56px] lg:leading-[1.04] lg:tracking-[-0.03em]">
              {tidy(page.h1)}
            </h1>
            <div className="mt-6 max-w-[56ch] space-y-4">
              {page.intro.map((p, i) => (
                <p key={p} className={i === 0 ? "text-lg leading-[1.55] text-paper/90 md:text-xl" : "text-lg leading-[1.6] text-paper/70"}>
                  {p}
                </p>
              ))}
            </div>
          </div>
          {Exhibit && (
            // No caption: the footer on every page says the samples are illustrative.
            <div className="mt-10 md:max-lg:max-w-md lg:mt-0">
              <Exhibit />
            </div>
          )}
        </header>
        {page.sections.map((s) => (
          <SectionBlock key={s.heading} section={s} />
        ))}
        {page.faqs === "all" ? (
          <FaqGroups faqs={faqs} />
        ) : (
          faqs.length > 0 && (
            <section className={`${rule} ${split} ${pad}`}>
              <div className={splitHead}>
                <h2 className={h2}>Related questions</h2>
                <Link href="/faq" className={`${textLink} mt-3`}>
                  All questions
                  <Arrow />
                </Link>
              </div>
              <div className={splitBody}>
                <FaqList faqs={faqs} />
              </div>
            </section>
          )
        )}
        <div>
          <ContactCta />
        </div>
      </article>
    </div>
  );
}
