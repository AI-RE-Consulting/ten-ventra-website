import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { COPY } from "@/data/copy";
import { NAV_PAGES } from "@/data/content";
import { mailtoHref } from "@/lib/mailto";

export default function SiteHeader() {
  return (
    <header className="border-b border-white/10">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 py-5">
        <Link href="/" aria-label={`${siteConfig.name} home`}>
          <Image src="/logo-white.png" alt={siteConfig.name} width={144} height={32} priority className="h-8 w-auto" />
        </Link>
        <nav aria-label="Main" className="order-3 w-full md:order-none md:w-auto">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-paper/70">
            {NAV_PAGES.map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}`} className="transition-colors hover:text-paper">
                  {p.nav}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={mailtoHref(siteConfig.email, COPY.contact.email)}
          className="rounded-full border border-paper/35 px-4 py-1.5 text-xs font-medium tracking-widest uppercase transition-colors hover:border-paper"
        >
          {COPY.contact.cta}
        </a>
      </div>
    </header>
  );
}
