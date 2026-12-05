import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { FAQS, PAGES, SUMMARY, type ContentPage, type Faq } from "@/data/content";

export const absoluteUrl = (path = "/") => new URL(path, siteConfig.url).toString();

export const pagePath = (page: ContentPage) => `/${page.slug}`;

const ORG_ID = `${siteConfig.url}/#organization`;
const SITE_ID = `${siteConfig.url}/#website`;

// The root opengraph-image route. Child pages that set their own openGraph object
// lose the inherited image, so they name it explicitly.
const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name}: real estate deal sourcing, done for you`,
};

/** Per-page metadata. The root layout supplies everything not set here. */
export function pageMetadata(page: ContentPage): Metadata {
  const url = pagePath(page);
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    // A page-level openGraph object replaces the layout's, so restate the shared fields.
    openGraph: {
      title: `${page.title} | ${siteConfig.name}`,
      description: page.description,
      url,
      siteName: siteConfig.name,
      type: "website",
      locale: "en_US",
      images: [OG_IMAGE],
    },
  };
}

type JsonLd = Record<string, unknown>;

/** Who the company is. Rendered on every page so the entity is always stated the same way. */
export function organizationJsonLd(): JsonLd {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: absoluteUrl("/icon.png"),
    image: absoluteUrl("/opengraph-image"),
    email: siteConfig.email,
    slogan: "Real estate deal sourcing, done for you.",
    description: SUMMARY,
    areaServed: { "@type": "Country", name: "United States" },
    knowsAbout: [
      "Real estate deal sourcing",
      "Off-market real estate deals",
      "On-market listing monitoring",
      "Buy box matching",
      "Skip tracing",
      "Distress signals",
      "Owner outreach",
      "Multifamily acquisitions",
      "ADU feasibility",
      "California SB 9 lot splits",
      "California SB 684 and SB 1123 small-lot subdivisions",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: siteConfig.email,
      availableLanguage: "English",
    },
    ...(siteConfig.sameAs.length > 0 ? { sameAs: siteConfig.sameAs } : {}),
  };
}

export function websiteJsonLd(): JsonLd {
  return {
    "@type": "WebSite",
    "@id": SITE_ID,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: "en-US",
    publisher: { "@id": ORG_ID },
  };
}

export function faqJsonLd(faqs: Faq[]): JsonLd {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceJsonLd(page: ContentPage): JsonLd {
  return {
    "@type": "Service",
    "@id": `${absoluteUrl(pagePath(page))}#service`,
    name: page.title,
    serviceType: page.serviceType,
    description: page.description,
    url: absoluteUrl(pagePath(page)),
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "United States" },
    audience: { "@type": "BusinessAudience", name: "Real estate investors, sponsors and developers" },
  };
}

export function breadcrumbJsonLd(page: ContentPage): JsonLd {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: page.label, item: absoluteUrl(pagePath(page)) },
    ],
  };
}

export function webPageJsonLd(page: ContentPage): JsonLd {
  return {
    "@type": "WebPage",
    "@id": `${absoluteUrl(pagePath(page))}#webpage`,
    url: absoluteUrl(pagePath(page)),
    name: page.title,
    description: page.description,
    isPartOf: { "@id": SITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en-US",
  };
}

/** Wraps nodes in one @graph and escapes "<" so the JSON cannot close its script tag. */
export function jsonLdScript(nodes: JsonLd[]): string {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(/</g, "\\u003c");
}

export const ALL_PATHS = ["/", ...PAGES.map(pagePath)];
export const ALL_FAQS = FAQS;
