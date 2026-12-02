# Deployment guide

## 1. Deploy to Vercel

1. Sign in to [vercel.com](https://vercel.com) with the GitHub account that owns the `Decimerix-website` repository.
2. Select **Add New → Project**, then import `Decimerix-website`.
3. Vercel detects Next.js automatically. Keep the default build settings.
4. Add the environment variables from section 2, then select **Deploy**.

Every push to `main` deploys to production. Every other branch or pull request gets a preview URL. Preview deployments set `robots.txt` to disallow indexing.

## 2. Environment variables

Set these in **Project → Settings → Environment Variables**. The template is `.env.example`.

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes | `https://www.decimerix.com`. Used for canonical URLs, sitemap and schema |
| `RESEND_API_KEY` | Yes, unless a webhook is used | Sends enquiry emails |
| `ENQUIRY_TO_EMAIL` | No | Inbox for enquiries. Default `info@decimerix.com` |
| `ENQUIRY_FROM_EMAIL` | Recommended | Sender on the verified domain, e.g. `Decimerix Website <website@decimerix.com>` |
| `SEND_CONFIRMATION_EMAIL` | No | `true` sends an acknowledgement to the visitor |
| `ENQUIRY_WEBHOOK_URL` | No | Second delivery channel (Google Sheets, Zapier, Make, CRM) |
| `ENQUIRY_WEBHOOK_SECRET` | No | Sent as `X-Webhook-Secret` to the webhook |
| `NEXT_PUBLIC_GA_ID` | No | Google Analytics 4 ID. Vercel Analytics needs no key |
| `NEXT_PUBLIC_META_PIXEL_ID` | No | Meta Pixel ID (digits only). Leave empty to keep the Pixel off |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | No | Google Search Console verification code |

Redeploy after changing any variable.

## 3. Set up email delivery with Resend

1. Create an account at [resend.com](https://resend.com).
2. Go to **Domains → Add Domain**, then enter `decimerix.com`.
3. Add the DNS records that Resend shows (SPF, DKIM and optionally DMARC) at your domain registrar. Wait until the domain shows **Verified**.
4. Go to **API Keys → Create API Key** with "Sending access", then copy it into `RESEND_API_KEY` in Vercel.
5. Submit a test enquiry on the live site and confirm that it arrives at `info@decimerix.com`.

The free Resend tier covers 3,000 emails a month, which is ample for enquiry volume.

## 4. Connect the domain

Do this only when you are ready to replace the current website.

1. In Vercel, open **Project → Settings → Domains** and add `www.decimerix.com` and `decimerix.com`.
2. Set `decimerix.com` to redirect to `www.decimerix.com`.
3. At your registrar, add the records that Vercel shows. Typically:
   - `A` record for `@` → `76.76.21.21`
   - `CNAME` for `www` → `cname.vercel-dns.com`
4. HTTPS is issued automatically once DNS resolves.

Do not delete existing `MX` or email `TXT` records; they keep `info@decimerix.com` working.

## 5. Enable analytics

- **Vercel Analytics:** in **Project → Analytics**, select **Enable**. Page views and these custom events are recorded: `click_whatsapp`, `click_call`, `enquiry_submitted`.
- **Google Analytics 4 (optional):** set `NEXT_PUBLIC_GA_ID`. The same events are sent to GA4.
- **Meta Pixel (optional):** set `NEXT_PUBLIC_META_PIXEL_ID`. The Pixel loads only when this is set, and a successful enquiry also fires a `Lead` event. The Content Security Policy allows Facebook hosts only when the ID is set, so redeploy after adding it.

## 6. Search engine setup

1. In Google Search Console, add the `https://www.decimerix.com` property and verify it with `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` or a DNS record.
2. Submit `https://www.decimerix.com/sitemap.xml`.
3. When the Google Business Profile verification completes, add its public URL to `social.googleBusinessProfile` in `src/config/site.ts` and use `https://www.decimerix.com` as the website on the profile.

## 7. Content Security Policy

`next.config.ts` builds the CSP at build time. Google Analytics and Meta Pixel hosts are allowed only when their env vars are set; Vercel toolbar hosts only on preview deployments. `script-src` and `style-src` keep `'unsafe-inline'` because Next.js App Router uses inline scripts and React uses inline styles; `'unsafe-eval'` is never allowed. If you add a new third-party script, add its host there.

## 8. Optional hardening

- **Global rate limiting:** the built-in limiter works per server instance. For a strict global limit, add a Vercel Firewall rate limit rule on `/api/enquiry`, or replace `src/lib/rate-limit.ts` with Upstash Redis.
- **Bot protection:** Cloudflare Turnstile can be added to both forms if spam increases.

## 9. Pre-launch checklist

| Check | Status |
|---|---|
| `RESEND_API_KEY` set and domain verified | Pending |
| Test the enquiry form and estimator on production | Pending |
| Confirm the "respond within one business day" commitment in `site.ts` | Pending |
| Prices in `src/config/pricing.ts` match the approved price list | Done |
| Domain connected | Pending |
| Search Console verified and sitemap submitted | Pending |
| Google Business Profile URL added to `social.googleBusinessProfile` | Pending verification |
