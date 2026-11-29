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

`/book-draft/` (with `/card-authorization-draft/`) is the custom booking flow that replaces Square booking. Both are noindex, left out of the sitemap and not linked from the site.

- Services, prices, rules, promo, consent wording, Turnstile key and Square settings live in **`src/data/booking.ts`**.
- It talks to the CRM at `https://os.startfreshauto.com/api/public` (contract: `docs/WEBSITE_BOOKING.md` in the startfresh-CRM repo): open times from `/availability`, bookings posted to `/bookings` with photos, the Square card token and the Turnstile token.
- Square is used only to save the card (Web Payments SDK, currently **sandbox**). For launch, set `square.env` to `production`, the Production Application ID, and location `LPJ7BN58FR9GA`.
- The CRM only accepts requests from startfreshauto.com, www and localhost:4321, so Cloudflare preview URLs can't load times or book.
- Set `apiBase` to `''` to run the page offline (times from the rules, nothing saved).
