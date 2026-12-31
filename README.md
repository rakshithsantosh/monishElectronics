# Monish Electronics — LED & LCD TV Repair

Single-page Next.js website for **Monish Electronics** in Bangalore, built to help customers with a broken TV start a WhatsApp chat quickly.

## Editing Business Details

All business facts live in one typed file: [`src/config/site.ts`](src/config/site.ts).

- **Required fields:** `whatsappNumber` (country code + digits only, no `+` or spaces) and `city`. Production builds (`npm run build`) fail with an error if either is still a placeholder.
- **Optional fields:** `googleMapsUrl`, `openingHours`, `yearsInBusiness`, `warranty.coverage`, `visitFee`, `priceRanges`, `brandsRepaired`, `areasServed`, `repairTurnaround`, `paymentMethods`, `reviews`, `photos`, `googleReviewsUrl`, `analyticsId`. Leave any unknown value as `undefined` or `[]` and its section or item will stay hidden cleanly.
- **Environment variables (optional):**
  - `NEXT_PUBLIC_SITE_URL` — canonical production URL (used for `sitemap.ts`, `robots.ts`, and Open Graph metadata).
  - `NEXT_PUBLIC_GA_ID` — Google Analytics measurement ID to enable `whatsapp_click` events.

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification Commands

```bash
npm run typecheck
npm run lint
npm run build
```

Because `output: "export"` is enabled in `next.config.ts`, `npm run build` outputs a fully static site to `out/`.

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in [Vercel](https://vercel.com/new) (framework preset: **Next.js**).
3. Optionally set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_GA_ID` in Project Settings → Environment Variables.
4. Click **Deploy**.
