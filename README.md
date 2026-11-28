# Decimerix Finalutions website

Website for Decimerix Finalutions, a team of accounting professionals that provides bookkeeping, accounting, GST and TDS compliance support and MIS reporting to startups and SMEs.

Built with Next.js 16 (App Router), React 19, Tailwind CSS 4 and Zod. Hosted on Vercel.

## 1. Pages

| Route | Purpose |
|---|---|
| `/` | Home: hero, introduction, services, why Decimerix, engagement process, pricing overview, call to action |
| `/about` | About Us: positioning, support areas, values, client profile |
| `/services` | Six service sections with jump navigation and enquiry links |
| `/pricing` | Volume tiers, pricing factors, interactive calculator, FAQs |
| `/contact` | Contact channels and enquiry form |
| `/privacy` | Privacy policy (DPDP Act, 2023) |
| `/api/enquiry` | Server endpoint for both forms |

## 2. Where to change things

| Task | File |
|---|---|
| Change prices, tier ranges or tier inclusions | `src/config/pricing.ts` |
| Change complexity scoring for the calculator | `complexityRules` in `src/config/pricing.ts` |
| Add, remove or edit services | `src/config/services.ts` |
| Contact details, response time, navigation, SEO text | `src/config/site.ts` |
| Add the Google Business Profile or LinkedIn link | `profiles` in `src/config/site.ts` |
| Brand colours and fonts | `@theme` block in `src/app/globals.css` |
| Logo | `public/brand/` (original file preserved, unaltered) |

### Setting a price

Each tier has `monthlyFrom: null`, which displays "Quoted after review". To publish an indicative starting price, set a number:

```ts
{ id: "starter", ..., monthlyFrom: 7500 }   // shows "₹7,500 / month onwards"
```

Every price on the site, including the calculator, updates automatically. All prices are labelled indicative, and the calculator always states that it is not a quotation.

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

Other commands: `npm run build`, `npm run start`, `npm run typecheck`.

## 4. Deployment and environment

See [DEPLOYMENT.md](./DEPLOYMENT.md).

## 5. Security measures on forms

- Shared Zod validation in the browser and on the server.
- Honeypot field and a minimum fill time to filter bots silently.
- Same origin check, JSON only, 20 KB body limit.
- Rate limit of 5 submissions per IP per 10 minutes for each server instance.
- All values are HTML escaped in emails; no data is stored on the website itself.
- Security headers: HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy.
