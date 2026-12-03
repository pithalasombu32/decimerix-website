# Decimerix Finalutions website

Marketing site for Decimerix Finalutions: monthly bookkeeping and GST filing for small businesses. Fully remote, based in Chennai, India.

Built with Next.js 16 (App Router), React 19, Tailwind CSS 4 and Zod. Hosted on Vercel.

## 1. Pages

| Route | Purpose |
|---|---|
| `/` | Home: what we do, packages overview, how it works |
| `/about` | About Us, values, "not a CA firm" note |
| `/services` | Bookkeeping, GST filing, TDS add-on, additional services |
| `/pricing` | How fees are set (by transaction volume), inclusions, add-ons, transaction definition, FAQs, quote form |
| `/gst-filing` | GST landing page for ads, with enquiry form |
| `/contact` | Contact channels and enquiry form |
| `/terms` | Service terms |
| `/privacy` | Privacy policy (DPDP Act, 2023) |
| `/api/enquiry` | Server endpoint for the enquiry form |

`/gst` redirects permanently to `/gst-filing`.

## 2. Where to change things

| Task | File |
|---|---|
| Pricing copy, inclusions, add-ons, transaction definition (no fee figures) | `src/config/pricing.ts` |
| Service sections and enquiry form service list | `src/config/services.ts` |
| Contact details, location, social links, response time, navigation, SEO text | `src/config/site.ts` |
| Google Business Profile link (TODO) | `social.googleBusinessProfile` in `src/config/site.ts` |
| Brand colours, silver page background and fonts | `@theme` block in `src/app/globals.css` |
| Content Security Policy | `next.config.ts` |
| Logo | `public/brand/decimerix-logo.webp` (original source kept in `assets/brand-source/`, not deployed) |

### Prices

Prices are not published on the website: every page says pricing is based on transaction volume and leads to a quote request. No fee figures are in the source, so none can leak into the page HTML or browser bundle. The earlier price list, package cards and estimator are in git history at commit `6a42055` if you decide to publish prices later.

## 3. Local development

```bash
npm install
```

```bash
cp .env.example .env.local
```

```bash
npm run dev
```

Without `RESEND_API_KEY` or `ENQUIRY_WEBHOOK_URL`, form submissions are logged to the terminal in development. In production, a missing delivery channel returns an error that directs visitors to email or WhatsApp.

Other commands: `npm run build`, `npm run start`, `npm run typecheck`. `npm run lint` calls `next lint`, which Next.js 16 removed; ESLint is not configured in this repository.

## 4. Deployment and environment

See [DEPLOYMENT.md](./DEPLOYMENT.md).

## 5. Security measures on forms

- Shared Zod validation in the browser and on the server.
- Required consent linked to the terms and privacy policy.
- Honeypot field and a minimum fill time to filter bots silently.
- Same origin check, JSON only, 20 KB body limit.
- Rate limit of 5 submissions per IP per 10 minutes for each server instance.
- All values are HTML escaped in emails; no data is stored on the website itself.
- Security headers: Content-Security-Policy, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy.
