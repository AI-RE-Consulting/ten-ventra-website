# SEO and AI discoverability: handoff

Start here. This folder records the search (SEO) and AI-assistant (GEO) work on
tenventra.ai: what was found, what changed, what is still open and how to check it.

This repository is public. Company context that is not public (clients, terms,
legal position) lives in the private brain repo, not here. Where a decision
below depends on it, this file says so and stops.

- [verification.md](verification.md): how to check the work, locally and after deploy
- [next-steps.md](next-steps.md): what is left, in order
- [journey-check.mjs](journey-check.mjs): browser script that drives the scroll journey with a stubbed map

## Status (2026-12-07)

| | |
| --- | --- |
| Branch | `claude/gifted-mendel-s3y61t` (pushed to origin) |
| Base | `main` at `7569317` |
| Pull request | none opened |
| Merged / live | no |
| Vercel preview | built successfully; not yet viewed with the real map (see "Not verified") |
| Checks | `pnpm typecheck`, `pnpm lint`, `pnpm test` (50 tests), `pnpm build` all pass |

## What was wrong

The homepage is a client-rendered scroll journey. `Journey.tsx` returned an empty
`<div>` until it had run in the browser, so the server HTML for `/` contained no
text. Crawlers that do not run JavaScript, which includes the AI crawlers
(GPTBot, ClaudeBot, PerplexityBot and others), received an empty page. Search
engines that do run JavaScript saw about 150 words plus fictional sample addresses.

The site was also one page, with no `robots.txt`, no sitemap, no canonical URL,
no structured data, no social image, and a meta description that did not
contain the terms people search for.

## What changed

### Homepage

- `src/components/journey/Journey.tsx`
  - Before detection finishes (server render and first paint) it renders
    `Landing` and `Nav` in the same position the journey uses, plus a
    one-screen spacer. The headline is in the HTML and nothing moves on hydration.
  - Scroll progress is measured against the track element (`trackRef`,
    `trackLimitRef`), not `lenis.limit`. The page continues below the track,
    and document-relative progress would have moved the camera while reading.
  - `MapCanvas` is loaded with `next/dynamic` (`ssr: false`), so mapbox-gl is
    its own chunk.
- `src/components/home/HomeContent.tsx` (new): written sections in normal flow
  rising over the end of the track: what we do, how it works, who it is for, FAQ, contact.
  It is `relative z-50` because it rises over the journey's fixed overlays, and
  its background runs from clear to solid so the first headline sits on the
  globe. Keep both if you restyle it.
- `src/components/journey/ContactOverlay.tsx`: a row of links to the content
  pages above the copyright line.
- `src/components/journey/StaticFallback.tsx`: no longer owns `<main>` or the
  footer; `src/app/page.tsx` does.

### Content pages

`src/app/(site)/[slug]/page.tsx` prerenders one page per entry in
`src/data/content.ts`:

| Path | Targets |
| --- | --- |
| `/off-market-deal-sourcing` | off-market deal sourcing, skip tracing, distress signals |
| `/on-market-deal-sourcing` | new-listing matching, buy box alerts |
| `/how-it-works` | process, what a client provides |
| `/california-sb9-sb1123-deal-sourcing` | SB 9, SB 684, SB 1123, ADU site sourcing |
| `/faq` | definitions and questions assistants get asked |
| `/about` | the company as an entity |

Shared pieces are in `src/components/site/`.

### Crawler and agent files

| File | Produces |
| --- | --- |
| `src/app/robots.ts` | `/robots.txt`, allows all, names the AI crawlers |
| `src/app/sitemap.ts` | `/sitemap.xml` from `ALL_PATHS`, dated by `CONTENT_UPDATED` |
| `src/app/manifest.ts` | `/manifest.webmanifest` |
| `src/app/opengraph-image.tsx` | `/opengraph-image`, the 1200x630 share card |
| `src/app/llms.txt/route.ts`, `src/app/llms-full.txt/route.ts` | Markdown index and full text for agents |
| `src/lib/seo.ts` | per-page metadata and JSON-LD (Organization, WebSite, WebPage, Service, FAQPage, BreadcrumbList) |
| `src/lib/llms.ts` | the Markdown renderings |
| `src/app/layout.tsx` | default metadata, robots directives, verification tags, Organization JSON-LD |

### One source for copy

`src/data/content.ts` feeds the pages, the homepage sections, the JSON-LD, the
sitemap and both llms files. `SUMMARY` is the one-paragraph description of the
company and is reused verbatim (About page, FAQ, JSON-LD, both llms files), on
purpose: assistants repeat the description they see most consistently. The
visible homepage says the same thing shorter, in the "we" voice, so the page
does not repeat one paragraph three times.

`src/lib/seo.test.ts` guards title and description lengths, FAQ references,
nav and sitemap coverage, canonical URLs and the two copy rules below.

## Rules for public copy

Everything in `content.ts` is quoted by search engines and assistants.

- State only what is true of the business today.
- No client names, no fees or prices, no vendor names, no invented numbers,
  no testimonials or ratings that do not exist.
- Do not describe the company as a brokerage. A test enforces this and the
  no-prices rule. The reasons are in the private brain; do not relax either
  without the founders.
- Property data on the homepage is fictional. The footer and `llms.txt` say so.

## Open decisions for the founders

Copy that was written from internal notes and has not been approved line by line:

1. The meta description in `src/config/site.ts` was rewritten. Confirm the wording.
2. No pricing is published anywhere. Decide whether to add a pricing answer to the FAQ.
3. "Four times a day" and "within a few hours" for new listings. Confirm both are safe to state.
4. "Your data team, built from scratch around your buy box." is used as the positioning line.
5. The California page. Confirm it against the brain before promoting it.
   Removing it is one entry in `PAGES` and one slug in `NAV_SLUGS`.
6. The About page names no people. Named founders would help credibility.

## Not verified

- The live site before this work. tenventra.ai was unreachable from the
  environment the work was done in, so the audit is from the code.
- The preview with the real satellite globe. No Mapbox token was available;
  the journey was tested with a stubbed map (`journey-check.mjs`).
- Core Web Vitals. No Lighthouse or field data was collected.
- Structured data in Google's Rich Results Test (needs a public URL).
