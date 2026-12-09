"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { HEADER_PAGES } from "@/data/content";
import { COPY } from "@/data/copy";
import { mailtoHref } from "@/lib/mailto";
import { track } from "@/lib/track";
import { btnPrimary } from "./ui";

// The page links shared by the homepage nav and the header on every other
// page. Colors come from the parent (currentColor), so the same links work on
// the homepage, where the nav changes tone as the journey scrolls.

export function DesktopLinks() {
  const pathname = usePathname();
  return (
    <ul className="hidden items-center gap-x-1 text-[13px] lg:flex">
      {HEADER_PAGES.map((p) => {
        const current = pathname === `/${p.slug}`;
        return (
          <li key={p.slug}>
            <Link
              href={`/${p.slug}`}
              aria-current={current ? "page" : undefined}
              className={`rounded-md px-2.5 py-1.5 transition-[opacity,background-color] duration-200 hover:bg-white/[0.07] hover:opacity-100 ${
                current ? "opacity-100" : "opacity-70"
              }`}
            >
              {p.nav}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function MobileMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    // A tap or a focus move anywhere outside the menu closes it.
    const onOutside = (e: Event) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => setOpen(false);
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    wide.addEventListener("change", onWide);
    // The page behind stays put while the menu is open.
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);
  return (
    <div ref={wrapRef} className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => {
          if (!open) track("nav_menu_open", { page: pathname });
          setOpen((o) => !o);
        }}
        className="-mr-2 flex h-11 w-11 cursor-pointer flex-col items-center justify-center gap-[5px]"
      >
        <span
          className={`h-[1.5px] w-5 bg-current transition-transform duration-200 ${open ? "translate-y-[3.25px] rotate-45" : ""}`}
        />
        <span
          className={`h-[1.5px] w-5 bg-current transition-transform duration-200 ${open ? "-translate-y-[3.25px] -rotate-45" : ""}`}
        />
      </button>
      {open && (
        <>
          <div
            aria-hidden
            onClick={() => setOpen(false)}
            className="absolute inset-x-0 top-full h-dvh bg-ink/70 backdrop-blur-sm"
          />
          <div
            id="mobile-menu"
            className="absolute inset-x-0 top-full animate-[menu_220ms_var(--ease-out-expo)] border-y border-white/10 bg-ink px-6 pt-2 pb-6 text-paper shadow-2xl"
          >
            <ul className="divide-y divide-white/10 text-lg">
              {[{ slug: "", nav: "Home" }, ...HEADER_PAGES].map((p) => {
                const current = pathname === `/${p.slug}`;
                return (
                  <li key={p.slug}>
                    <Link
                      href={`/${p.slug}`}
                      aria-current={current ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={`flex h-14 items-center gap-3 ${current ? "text-paper" : "text-paper/75"}`}
                    >
                      {p.nav}
                      {current && <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <a href={mailtoHref(siteConfig.email, COPY.contact.email)} className={`${btnPrimary} mt-5 w-full`}>
              {COPY.contact.cta}
            </a>
          </div>
        </>
      )}
    </div>
  );
}
