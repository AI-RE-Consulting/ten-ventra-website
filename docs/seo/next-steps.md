# Next steps

In order. Items 1 to 4 finish this work; the rest build on it.

## To ship

1. View the Vercel preview with the real globe. If the globe is missing, see
   "The globe on a Vercel preview" in [verification.md](verification.md).
2. Get the founders' answers on the open decisions in [README.md](README.md)
   and edit `src/data/content.ts` to match. Bump `CONTENT_UPDATED`.
3. Open a pull request into `main` and merge. Production deploys from `main`.
4. Run the post-deploy checks in [verification.md](verification.md).

## Search engine setup (needs account access)

5. Google Search Console: add the property, set `GOOGLE_SITE_VERIFICATION` in
   Vercel, redeploy, verify, submit `/sitemap.xml`.
6. Bing Webmaster Tools: same with `BING_SITE_VERIFICATION`. Bing's index is
   what ChatGPT search reads.
7. Add the company's public profile URLs (LinkedIn first) to `siteConfig.sameAs`
   in `src/config/site.ts`. They become `sameAs` in the Organization JSON-LD.

## Off-site (no code)

Rankings for non-brand terms, and whether assistants recommend the company,
depend mostly on other sites mentioning and linking to it.

8. Fill in the LinkedIn company page with the same one-paragraph description
   as `SUMMARY` in `content.ts`.
9. Ask hosts of any podcast or event the founders appeared on to link to tenventra.ai.
10. Create or claim profiles where assistants look companies up: Crunchbase,
    and commercial real estate and proptech directories.
11. Use the same company description everywhere. Consistency is what makes an
    assistant's answer about the company stable.

## Site follow-ups

12. Baseline, then track: ask ChatGPT, Claude, Perplexity and Gemini a fixed
    set of questions ("done-for-you real estate deal sourcing companies",
    "who can source off-market multifamily deals for me", "SB 9 lot split deal
    sourcing") and record the answers monthly. Record Search Console
    impressions for the same terms.
13. More pages for specific searches, each an entry in `PAGES`: a market page
    per active market, a page per asset type, and pages for individual
    strategies. Only for markets and strategies actually served.
14. An articles section for explanatory pieces (for example what a buy box is,
    how distress signals are read). These are what assistants cite.
15. A named-founder About page and, if available, a client quote or case study
    with permission.
16. Per-page share images, if pages get shared individually.
17. Analytics: Vercel Analytics or similar, to see which pages bring enquiries.

## Observations outside this work

Noticed while working; not changed.

- The journey copy in `src/data/copy.ts` writes "buy-box"; the new long-form
  copy writes "buy box", which is how people search. Pick one.
- The off-market rail copy lists outreach channels. Confirm the list against
  current practice before it is quoted elsewhere.
- `MapCanvas.tsx` treats a 401 as an immediate map error but not a 403, so a
  refused token waits out the 12-second watchdog before the fallback appears.
