# Ten Ventra — tenventra.ai

Scroll-driven site: a Mapbox satellite globe dives into the Los Angeles off-market
chapter, flies to the Phoenix on-market chapter, and lands on contact. Built with
Next.js 16, React 19, Tailwind 4, motion, Lenis, and mapbox-gl.

All property data on the site is fictional: real street names, invented numbers
and figures. The ADU feasibility reports in `public/reports/` are hand-drawn
vector recreations of engine output with parcel numbers and coordinates removed.

## Development

```bash
pnpm install
pnpm dev
```

Requires `NEXT_PUBLIC_MAPBOX_TOKEN` in `.env.local` (never committed). Without it
the site renders the static fallback. The same variable must be set in the Vercel
project (Production and Preview) with a URL-restricted Mapbox token.

## Checks

```bash
pnpm typecheck
pnpm test
pnpm build
```

## Search and AI discoverability

Handoff notes, verification steps and the remaining work are in [`docs/seo/`](docs/seo/README.md).

The journey is client-rendered, so the text that search engines and AI assistants
read is produced on the server:

- The homepage server-renders the headline, then `HomeContent` (what we do, how it
  works, FAQ) in normal flow below the scroll track. Journey progress is measured
  against the track, not the document, so content below it does not move the camera.
- `src/data/content.ts` is the single source for the content pages
  (`/off-market-deal-sourcing`, `/on-market-deal-sourcing`, `/how-it-works`,
  `/california-sb9-sb1123-deal-sourcing`, `/faq`, `/about`), the JSON-LD, the sitemap
  and `/llms.txt` + `/llms-full.txt`. Add a page by adding an entry there; bump
  `CONTENT_UPDATED` when copy changes.
- Everything in `content.ts` is public and gets quoted by search engines and
  assistants. Only state what is true today: no client names, no fees, no invented numbers.
- `src/app/robots.ts`, `sitemap.ts`, `manifest.ts` and `opengraph-image.tsx` generate
  the crawler files and the social card. `src/lib/seo.ts` holds metadata and JSON-LD.
- Optional Vercel variables `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION`
  emit the ownership tags for Google Search Console and Bing Webmaster Tools.
- Company profile URLs (LinkedIn, X) go in `siteConfig.sameAs`.

## Structure

- `src/components/journey/` — the scroll journey (Journey.tsx orchestrates; a
  MotionValue progress in [0,1] drives the camera, overlays, and text).
- `src/lib/cameraPath.ts` — camera keyframes and easing; `src/lib/chapters.ts` —
  chapter rest points and snap. Timeline constants are also mirrored in
  ChapterOverlay/Journey/Washes/Nav/ContactOverlay: retune them together.
- `src/data/` — journey copy (`copy.ts`), long-form content (`content.ts`) and
  fictional property data.
- `src/components/site/` and `src/app/(site)/` — the content pages; `src/components/home/`
  — the homepage sections below the journey.
