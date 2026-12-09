import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { COPY } from "@/data/copy";
import { pageBySlug, type ContentPage } from "@/data/content";
import { SAMPLE_DATA_NOTE } from "@/lib/llms";
import { inlineLink } from "./ui";

const pages = (...slugs: string[]): ContentPage[] => slugs.flatMap((s) => pageBySlug(s) ?? []);
const COLUMNS: { title: string; pages: ContentPage[] }[] = [
  {
    title: "Services",
    pages: pages("off-market-deal-sourcing", "on-market-deal-sourcing", "california-sb9-sb1123-deal-sourcing"),
  },
  { title: "Company", pages: pages("how-it-works", "faq", "about") },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div className="sm:col-span-2 md:col-span-1">
          <Link href="/" aria-label={`${siteConfig.name} home`} className="inline-block">
            <Image src="/logo-white.png" alt={siteConfig.name} width={144} height={32} className="h-7 w-auto" />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/60">
            Done-for-you real estate deal sourcing, on market and off market, built from scratch around your buy box.
          </p>
        </div>
        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <p className="text-sm font-medium text-paper">{col.title}</p>
            <ul className="mt-3 text-sm text-paper/70">
              {col.pages.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${p.slug}`} className="block py-2 transition-colors duration-200 hover:text-paper">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <p className="text-sm font-medium text-paper">Contact</p>
          <p className="mt-3 text-sm text-paper/70">
            <a href={`mailto:${siteConfig.email}`} className={`${inlineLink} inline-block py-2`}>
              {siteConfig.email}
            </a>
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-6 pb-10">
        <div className="flex flex-wrap justify-between gap-x-10 gap-y-3 border-t border-white/[0.08] pt-6 text-xs leading-relaxed text-paper/50">
          <p>{COPY.footer}</p>
          <p className="max-w-md">{SAMPLE_DATA_NOTE}</p>
        </div>
      </div>
    </footer>
  );
}
