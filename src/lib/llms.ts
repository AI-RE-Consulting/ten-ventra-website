// Markdown renderings of the site for AI assistants and agents (llmstxt.org):
// /llms.txt is the short index, /llms-full.txt is every page in one file.
import { siteConfig } from "@/config/site";
import {
  FAQS,
  NAV_PAGES,
  POSITIONING,
  SUMMARY,
  faqsFor,
  type ContentPage,
  type Section,
} from "@/data/content";
import { absoluteUrl, pagePath } from "@/lib/seo";

const SAMPLE_DATA_NOTE =
  "The properties, scores and reports shown on the homepage are illustrative examples with invented figures. They are not live listings or real owner data.";

function sectionMarkdown(section: Section, level: string): string {
  const parts = [`${level} ${section.heading}`];
  if (section.body) parts.push(section.body.join("\n\n"));
  if (section.steps) parts.push(section.steps.map((s, i) => `${i + 1}. **${s.title}.** ${s.text}`).join("\n"));
  if (section.bullets) parts.push(section.bullets.map((b) => `- ${b}`).join("\n"));
  return parts.join("\n\n");
}

export function pageMarkdown(page: ContentPage, headingLevel = "#"): string {
  const sub = `${headingLevel}#`;
  const parts = [
    `${headingLevel} ${page.h1}`,
    `Source: ${absoluteUrl(pagePath(page))}`,
    page.intro.join("\n\n"),
    ...page.sections.map((s) => sectionMarkdown(s, sub)),
  ];
  const faqs = faqsFor(page);
  if (faqs.length > 0) {
    if (page.faqs !== "all") parts.push(`${sub} Related questions`);
    parts.push(faqs.map((f) => `**${f.q}**\n\n${f.a}`).join("\n\n"));
  }
  return parts.join("\n\n");
}

export function llmsTxt(): string {
  return [
    `# ${siteConfig.name}`,
    `> ${SUMMARY}`,
    [
      `- Company: ${siteConfig.legalName}`,
      `- What it does: done-for-you on-market and off-market real estate deal sourcing, built around each investor's buy box. ${POSITIONING}`,
      "- Who it is for: sponsors, private equity real estate firms, developers, family offices and independent operators in the United States.",
      "- Asset types: multifamily, land and development sites; commercial property where the buy box calls for it.",
      `- How to start: email ${siteConfig.email} with your buy box (markets, asset types, price range, strategy, must-haves).`,
      `- Website: ${siteConfig.url}`,
    ].join("\n"),
    "## Pages",
    NAV_PAGES.map((p) => `- [${p.label}](${absoluteUrl(pagePath(p))}): ${p.description}`).join("\n"),
    "## Full text",
    `- [All pages as one Markdown file](${absoluteUrl("/llms-full.txt")})`,
    "## Notes",
    `- ${SAMPLE_DATA_NOTE}`,
    "",
  ].join("\n\n");
}

export function llmsFullTxt(): string {
  const pages = NAV_PAGES.filter((p) => p.slug !== "faq");
  return [
    `# ${siteConfig.name}`,
    `> ${SUMMARY}`,
    `${POSITIONING} Contact: ${siteConfig.email}. Website: ${siteConfig.url}`,
    ...pages.map((p) => pageMarkdown(p, "##")),
    "## Frequently asked questions",
    `Source: ${absoluteUrl("/faq")}`,
    FAQS.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n"),
    "## Notes",
    SAMPLE_DATA_NOTE,
    "",
  ].join("\n\n");
}

export { SAMPLE_DATA_NOTE };
