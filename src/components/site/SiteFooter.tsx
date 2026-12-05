import Link from "next/link";
import { siteConfig } from "@/config/site";
import { COPY } from "@/data/copy";
import { NAV_PAGES } from "@/data/content";
import { SAMPLE_DATA_NOTE } from "@/lib/llms";

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 text-paper">
      <div className="mx-auto grid max-w-5xl gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-sm font-semibold">{siteConfig.name}</p>
          <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-paper/60">
            Done-for-you real estate deal sourcing, on market and off market, built around your buy box.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="text-[10px] font-medium tracking-[0.2em] text-paper/45 uppercase">Explore</p>
          <ul className="mt-4 space-y-2 text-[13px] text-paper/70">
            <li>
              <Link href="/" className="transition-colors hover:text-paper">
                Home
              </Link>
            </li>
            {NAV_PAGES.map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}`} className="transition-colors hover:text-paper">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-[10px] font-medium tracking-[0.2em] text-paper/45 uppercase">Contact</p>
          <p className="mt-4 text-[13px] text-paper/70">
            <a href={`mailto:${siteConfig.email}`} className="underline underline-offset-4 hover:text-paper">
              {siteConfig.email}
            </a>
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-5xl px-6 pb-10">
        <p className="max-w-2xl text-[11px] leading-relaxed text-paper/40">{SAMPLE_DATA_NOTE}</p>
        <p className="mt-3 text-[11px] text-paper/40">{COPY.footer}</p>
      </div>
    </footer>
  );
}
