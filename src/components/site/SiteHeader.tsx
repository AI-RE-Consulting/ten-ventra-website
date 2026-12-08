import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { COPY } from "@/data/copy";
import { mailtoHref } from "@/lib/mailto";
import { DesktopLinks, MobileMenu } from "./NavLinks";
import { btnOutline } from "./ui";

// Same layout and links as the homepage nav (journey/Nav), so the header does
// not change shape when moving between the homepage and the other pages.
export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/80 text-paper backdrop-blur-md">
      <nav aria-label="Main" className="relative flex items-center justify-between px-6 py-3 md:py-4">
        <Link href="/" aria-label={`${siteConfig.name} home`}>
          <Image src="/logo-white.png" alt={siteConfig.name} width={144} height={32} priority className="h-8 w-auto" />
        </Link>
        <div className="flex items-center gap-3 lg:gap-6">
          <DesktopLinks />
          {/* On phones the menu carries this action. */}
          <a href={mailtoHref(siteConfig.email, COPY.contact.email)} className={`${btnOutline} max-sm:hidden`}>
            {COPY.contact.cta}
          </a>
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}
