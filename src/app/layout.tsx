import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import JsonLd from "@/components/site/JsonLd";
import SiteAnalytics from "@/components/site/SiteAnalytics";
import { siteConfig } from "@/config/site";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
// Display face for headlines. Swap the family here to change it site-wide.
const display = Newsreader({ variable: "--font-newsreader", subsets: ["latin"], axes: ["opsz"] });

const title = `${siteConfig.name} | ${siteConfig.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  category: "Real estate",
  openGraph: {
    title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
  },
  // Let search results quote as much text and as large an image as they want.
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  // Ownership tokens from Google Search Console and Bing Webmaster Tools. Set the
  // variables in Vercel; nothing is emitted while they are unset.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0c",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable} antialiased`}>
      <body className="bg-ink text-paper font-sans">
        <JsonLd nodes={[organizationJsonLd(), websiteJsonLd()]} />
        {children}
        <SiteAnalytics />
      </body>
    </html>
  );
}
