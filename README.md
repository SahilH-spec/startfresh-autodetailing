# Start Fresh Auto Detailing website

Static site for **startfreshauto.com**, built with [Astro](https://astro.build) and hosted on Cloudflare.

## Edit prices, services and policies

Almost everything lives in one file: **`src/data/business.ts`**. That includes package prices, add-ons, plans, offers, policies, FAQs, service-area cities, the phone number, the booking page link (`/book/`), the Square gift card link and the tracking IDs. Change it there and every page, plus the Google schema markup, updates.

| What | Where |
|---|---|
| Prices, packages, add-ons, offers, policies, FAQs | `src/data/business.ts` |
| Work photos (gallery) | add to `src/assets/work/`, then list it in `src/data/photos.ts` |
| ZIP codes counted as "in our area" on the quote form | `src/data/zips.ts` |
| Page text | `src/pages/*.astro` (one file per page) |
| Colors and styles | `src/styles/global.css` |
| Old-URL redirects | `public/_redirects` |

## Pages

`/` · `/services/` · `/full-detail/` · `/interior-detailing/` · `/exterior-detailing/` · `/maintenance-plans/` · `/mobile-detailing/` · `/pricing/` · `/locations/` · `/gallery/` · `/about/` · `/faq/` · `/book/` · `/terms/` · `/privacy/` · 404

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

## Booking page (`/book/`)

Every Book Now button links to `/book/`, our own booking flow. Square is used only to save the card on file (and for gift cards).

- Services, prices, rules, promo, consent wording, Turnstile key and Square settings live in **`src/data/booking.ts`**.
- It talks to the CRM at `https://os.startfreshauto.com/api/public` (contract: `docs/WEBSITE_BOOKING.md` in the startfresh-CRM repo). Open times come from `/availability` (business hours, CRM jobs and Google Calendar), and bookings are posted to `/bookings` with photos, the Square card token and the Turnstile token.
- Square settings (`square.env`, `appId`, `locationId`) must match the CRM's `SQUARE_ENV`. A card token from one environment can't be saved in the other; the booking still goes through, and the customer is told we'll send a card link.
- The CRM only accepts requests from startfreshauto.com, www and localhost:4321, so Cloudflare preview URLs can't load times or book.
- Conversions: `booking_complete` (dataLayer), the Google Ads booking conversion and Meta `Schedule` fire once a booking is saved. Book Now taps send only a `click_book` dataLayer event.
- Set `apiBase` to `''` to run the page offline (times come from the rules and nothing is saved).
