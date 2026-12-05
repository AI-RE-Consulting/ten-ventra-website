import Link from "next/link";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import { NAV_PAGES } from "@/data/content";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-6 py-28">
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Page not found</h1>
        <p className="mt-5 text-base text-paper/70">That page does not exist. These do:</p>
        <ul className="mt-6 space-y-2 text-[15px]">
          <li>
            <Link href="/" className="underline underline-offset-4 hover:text-paper">
              Home
            </Link>
          </li>
          {NAV_PAGES.map((p) => (
            <li key={p.slug}>
              <Link href={`/${p.slug}`} className="underline underline-offset-4 hover:text-paper">
                {p.label}
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
