"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useTransform, type MotionValue } from "motion/react";
import { DesktopLinks, MobileMenu } from "@/components/site/NavLinks";
import { btnOutline } from "@/components/site/ui";
import { siteConfig } from "@/config/site";
import { COPY } from "@/data/copy";
import { mailtoHref } from "@/lib/mailto";

// The homepage nav. Same layout and links as SiteHeader on the other pages.
// Over the journey it sits on a soft dark fade so its light text reads on any
// imagery; once the written sections have risen underneath it (`over` reaches
// 1) it takes SiteHeader's dark bar.
export default function Nav({ over }: { over: MotionValue<number> }) {
  const fade = useTransform(over, [0, 1], [1, 0]);
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 top-0 z-[60] flex items-center justify-between px-6 py-3 text-paper md:py-4"
    >
      <motion.div
        aria-hidden
        style={{ opacity: fade }}
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-black/60 via-black/25 to-transparent"
      />
      <motion.div
        aria-hidden
        style={{ opacity: over }}
        className="absolute inset-0 -z-10 border-b border-white/10 bg-ink/80 backdrop-blur-md"
      />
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
  );
}
