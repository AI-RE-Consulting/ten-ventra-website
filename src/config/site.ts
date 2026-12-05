export const siteConfig = {
  name: "Ten Ventra",
  legalName: "Ten Ventra, Inc.",
  tagline: "Real estate deal sourcing", // tab title: "Ten Ventra | Real estate deal sourcing" (chosen 2026-09-05)
  // Meta description and social-card text. Search results show about 155 characters.
  description:
    "Done-for-you real estate deal sourcing. Ten Ventra matches every new listing to your buy box and runs off-market owner outreach to find deals worth pursuing.",
  url: "https://tenventra.ai",
  email: "hello@tenventra.ai",
  // Public profiles for this company (LinkedIn company page, X, Crunchbase...). Full URLs.
  // They go into the Organization structured data as sameAs, which is how search engines
  // and AI assistants tie the profiles to this site. Empty until the profiles are ready.
  sameAs: [] as string[],
} as const;

export type SiteConfig = typeof siteConfig;
