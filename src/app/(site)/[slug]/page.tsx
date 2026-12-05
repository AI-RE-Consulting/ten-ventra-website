import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContentPageView from "@/components/site/ContentPageView";
import JsonLd from "@/components/site/JsonLd";
import { PAGES, faqsFor, pageBySlug } from "@/data/content";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, serviceJsonLd, webPageJsonLd } from "@/lib/seo";

// Every content page is prerendered at build time; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return PAGES.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = pageBySlug((await params).slug);
  return page ? pageMetadata(page) : {};
}

export default async function ContentRoute({ params }: Props) {
  const page = pageBySlug((await params).slug);
  if (!page) notFound();
  const faqs = faqsFor(page);
  return (
    <>
      <JsonLd
        nodes={[
          webPageJsonLd(page),
          breadcrumbJsonLd(page),
          ...(page.serviceType ? [serviceJsonLd(page)] : []),
          ...(faqs.length > 0 ? [faqJsonLd(faqs)] : []),
        ]}
      />
      <ContentPageView page={page} />
    </>
  );
}
