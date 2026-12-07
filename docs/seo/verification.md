# Verification

## Local checks

```bash
pnpm install
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

## What a crawler receives

Build and start without a Mapbox token, then read the raw HTML:

```bash
pnpm build && PORT=3100 pnpm start
curl -s localhost:3100/ | grep -o '<h1[^>]*>[^<]*'      # headline is in the HTML
curl -s localhost:3100/robots.txt
curl -s localhost:3100/sitemap.xml
curl -s localhost:3100/llms.txt
curl -s localhost:3100/llms-full.txt | wc -w            # about 3,200 words
curl -s -o og.png localhost:3100/opengraph-image        # 1200x630 PNG
```

Results on 2026-12-05: the homepage HTML carried about 860 words, one `<h1>`,
links to all six content pages and the JSON-LD blocks. Every content page had
a canonical URL, `og:image` and `twitter:image`.

## The scroll journey

Without `NEXT_PUBLIC_MAPBOX_TOKEN` the site shows `StaticFallback`, so the
journey cannot be seen. `journey-check.mjs` builds around that: it intercepts
Mapbox requests and serves an empty style, so the journey runs with a blank globe.

```bash
NEXT_PUBLIC_MAPBOX_TOKEN=pk.test pnpm build
NEXT_PUBLIC_MAPBOX_TOKEN=pk.test PORT=3100 pnpm start
# in another terminal; needs Playwright (npx playwright install chromium)
node docs/seo/journey-check.mjs ./journey-shots
```

It prints one line per step, at 1440x900 and 390x844. Expected:

| Step | Expected scroll position |
| --- | --- |
| near progress 0.33 | snaps to 0.34 of the track |
| near progress 0.98 | snaps to the end of the track (contact) |
| past the track | stays where it was put; no snap back |
| "Get in touch" in the nav | lands on the end of the track |
| FAQ link on the contact screen | navigates to `/faq` |

All of these passed on 2026-12-05 with no console errors. Rebuild without the
placeholder token afterwards. Stop any earlier `next start` first: a stale
server serves the old build and returns 500 for the new chunks.

With a real token in `.env.local`, `pnpm dev` shows the real globe and is the
better check.

## The globe on a Vercel preview

If a preview shows the static page instead of the globe, the map failed to load.
The code swaps to `StaticFallback` in that case. Check in the browser console:

- A 401 or 403 from `api.mapbox.com`: the token is URL-restricted and the
  preview domain is not on its list. The page shows the headline on black for
  about 12 seconds (the watchdog in `MapCanvas.tsx`), then the static version.
- No Mapbox request at all: `NEXT_PUBLIC_MAPBOX_TOKEN` is not set for the
  Preview environment in Vercel. The static version appears immediately.
- "Reduce motion" turned on in the OS also selects the static version, by design.

Vercel's deployment thumbnail is an automated screenshot and usually misses the
globe. It is not evidence either way.

## After deploy to production

1. View source on `https://tenventra.ai/` and confirm the headline and the
   written sections are in the HTML.
2. Open `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/opengraph-image`.
3. Run the homepage and one service page through Google's Rich Results Test
   and the Schema Markup Validator.
4. Paste the URL into LinkedIn's Post Inspector and a Slack message to see the share card.
5. Run Lighthouse on mobile for `/` and one content page; record LCP and CLS.
6. In Search Console, inspect `/` and request indexing; submit the sitemap.
