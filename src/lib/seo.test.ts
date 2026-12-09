import { describe, it, expect } from "vitest";
import { siteConfig } from "@/config/site";
import { FAQS, HOME_FAQ_IDS, NAV_PAGES, PAGES, faqsFor } from "@/data/content";
import { llmsFullTxt, llmsTxt } from "@/lib/llms";
import { ALL_PATHS, absoluteUrl, faqJsonLd, jsonLdScript, organizationJsonLd, pageMetadata } from "@/lib/seo";

describe("content pages", () => {
  it("have unique slugs, titles and descriptions", () => {
    for (const key of ["slug", "title", "description"] as const) {
      const values = PAGES.map((p) => p[key]);
      expect(new Set(values).size).toBe(values.length);
    }
  });

  it("keep titles and descriptions inside what a search result shows", () => {
    for (const p of PAGES) {
      // The layout appends " | Ten Ventra"; Google cuts titles near 60-65 characters.
      expect(`${p.title} | ${siteConfig.name}`.length, p.slug).toBeLessThanOrEqual(78);
      expect(p.description.length, p.slug).toBeGreaterThanOrEqual(110);
      expect(p.description.length, p.slug).toBeLessThanOrEqual(160);
    }
    expect(siteConfig.description.length).toBeLessThanOrEqual(160);
  });

  it("resolve every FAQ they reference", () => {
    const ids = new Set(FAQS.map((f) => f.id));
    expect(ids.size).toBe(FAQS.length);
    for (const p of PAGES) {
      if (Array.isArray(p.faqs)) for (const id of p.faqs) expect(ids.has(id), `${p.slug}: ${id}`).toBe(true);
    }
    for (const id of HOME_FAQ_IDS) expect(ids.has(id), id).toBe(true);
    expect(faqsFor(PAGES.find((p) => p.slug === "faq")!)).toHaveLength(FAQS.length);
  });

  it("are all linked from the nav and listed in the sitemap", () => {
    expect(NAV_PAGES.map((p) => p.slug).sort()).toEqual(PAGES.map((p) => p.slug).sort());
    expect(ALL_PATHS).toEqual(["/", ...PAGES.map((p) => `/${p.slug}`)]);
  });

  it("set a canonical URL on their own path", () => {
    for (const p of PAGES) expect(pageMetadata(p).alternates?.canonical).toBe(`/${p.slug}`);
  });
});

describe("public copy", () => {
  // Two standing rules for public copy (docs/seo/README.md): no "brokerage", no prices.
  it("never calls the company a brokerage and never quotes a price", () => {
    const text = llmsFullTxt() + siteConfig.description;
    expect(text).not.toMatch(/brokerage/i);
    expect(text).not.toMatch(/\$\s?\d/);
  });
});

describe("structured data", () => {
  it("describes the organization with absolute URLs", () => {
    const org = organizationJsonLd();
    expect(org.url).toBe(siteConfig.url);
    expect(org.logo).toBe(`${siteConfig.url}/icon.png`);
    expect(org.email).toBe(siteConfig.email);
    expect(absoluteUrl("/faq")).toBe(`${siteConfig.url}/faq`);
  });

  it("cannot break out of its script tag", () => {
    const out = jsonLdScript([faqJsonLd([{ id: "x", group: "company", q: "</script><script>alert(1)", a: "a" }])]);
    expect(out).not.toContain("<");
    expect(JSON.parse(out)["@graph"][0].mainEntity[0].name).toBe("</script><script>alert(1)");
  });
});

describe("llms.txt", () => {
  it("links every page and the full-text file", () => {
    const index = llmsTxt();
    expect(index.startsWith(`# ${siteConfig.name}\n\n> `)).toBe(true);
    for (const p of PAGES) expect(index).toContain(`(${siteConfig.url}/${p.slug})`);
    expect(index).toContain(`${siteConfig.url}/llms-full.txt`);
  });

  it("carries every page heading and every FAQ in the full text", () => {
    const full = llmsFullTxt();
    for (const p of PAGES.filter((x) => x.slug !== "faq")) expect(full).toContain(`## ${p.h1}`);
    for (const f of FAQS) expect(full).toContain(`### ${f.q}`);
  });
});
