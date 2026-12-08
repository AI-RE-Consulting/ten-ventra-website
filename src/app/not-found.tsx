import Link from "next/link";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import { Arrow, btnPrimary } from "@/components/site/ui";
import { SatelliteBand } from "@/components/site/Visuals";
import { NAV_PAGES } from "@/data/content";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main data-not-found className="relative overflow-hidden">
        <SatelliteBand slug="not-found" />
        <div className="relative mx-auto grid min-h-[70vh] max-w-6xl place-items-center px-6 py-24 text-center">
          <div>
            <p
              aria-hidden
              className="pointer-events-none font-serif text-[clamp(120px,24vw,240px)] leading-[0.8] text-paper/[0.07] select-none"
            >
              404
            </p>
            <h1 className="-mt-6 font-serif text-4xl leading-[1.06] font-medium tracking-[-0.02em] md:-mt-10 md:text-[56px] md:tracking-[-0.03em]">
              Page not found
            </h1>
            <p className="mt-6 text-lg text-paper/70">That page does not exist. These do:</p>
            <Link href="/" className={`${btnPrimary} mt-8`}>
              Back to home
              <Arrow />
            </Link>
            <ul className="mx-auto mt-12 grid max-w-3xl gap-px overflow-hidden rounded-xl bg-white/10 text-left ring-1 ring-white/10 sm:grid-cols-3">
              {NAV_PAGES.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/${p.slug}`}
                    className="group flex items-center justify-between gap-3 bg-ink px-5 py-4 text-sm text-paper/80 transition-colors duration-200 hover:bg-[#131316] hover:text-paper"
                  >
                    {p.label}
                    <Arrow className="text-paper/40" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
