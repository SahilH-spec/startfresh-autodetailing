# Start Fresh Auto Detailing website

Static site for **startfreshauto.com**, built with [Astro](https://astro.build) and hosted on Cloudflare.

## Edit prices, services and policies

Almost everything lives in one file: **`src/data/business.ts`**. That includes package prices, add-ons, plans, offers, policies, FAQs, service-area cities, the phone number, the Square booking link and the tracking IDs. Change it there and every page, plus the Google schema markup, updates.

| What | Where |
|---|---|
| Prices, packages, add-ons, offers, policies, FAQs | `src/data/business.ts` |
| Work photos (gallery) | add to `src/assets/work/`, then list it in `src/data/photos.ts` |
| ZIP codes counted as "in our area" on the quote form | `src/data/zips.ts` |
| Page text | `src/pages/*.astro` (one file per page) |
| Colors and styles | `src/styles/global.css` |
| Old-URL redirects | `public/_redirects` |

## Pages

`/` · `/services/` · `/full-detail/` · `/interior-detailing/` · `/exterior-detailing/` · `/maintenance-plans/` · `/mobile-detailing/` · `/pricing/` · `/service-areas/` · `/gallery/` · `/about/` · `/faq/` · `/book/` · `/terms/` · `/privacy/` · 404

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs ./dist
```

## Deploy on Cloudflare

**Cloudflare Pages (connected to this GitHub repo):** Settings → Build → Build command `npm run build`, Build output directory `dist`. Each push to `main` deploys.

**Cloudflare Workers (static assets):** `wrangler.jsonc` is included, so run `npm run deploy`, or connect the repo under Workers & Pages → Create → Import a repository.

Set the `www` → apex redirect with a Cloudflare Redirect Rule (dashboard), not in `_redirects`.

## Draft: custom booking page (not live)

`/book-draft/` (with `/card-authorization-draft/`) is the custom booking flow that will replace Square booking. Both are noindex, left out of the sitemap and not linked from the site.

- Services, prices, durations, add-ons, rules and the current promo live in **`src/data/booking.ts`**.
- Planned backend: a CRM API on Cloudflare (D1 database + Google Calendar sync) for open times and saving bookings. Square is used only to save the card on file and take payment. The expected API endpoints are listed at the top of `src/pages/book-draft.astro`.
- Until `apiBase` is set in `booking.ts`, times come from the rules (Sat & Sun, 8 am–6 pm, 30-minute steps, 12 hours' notice, 60 days ahead) and the Book button just shows the confirmation screen.
