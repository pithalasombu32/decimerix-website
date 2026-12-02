import type { NextConfig } from "next";

/*
 * Content Security Policy.
 * Built at build time so third parties are allowed only when their env var is set.
 *
 * Exceptions, kept minimal:
 *  - script-src 'unsafe-inline': Next.js App Router streams page data through inline
 *    <script> tags and the GA and Pixel loaders are inline. Nonces would force every page
 *    to render dynamically, so this static site uses the inline allowance instead.
 *    'unsafe-eval' is NOT allowed.
 *  - style-src 'unsafe-inline': React style attributes (chart bars, next/image) need it.
 * WhatsApp (wa.me) and tel:/mailto: are plain navigations and need no CSP entry.
 */
const gaEnabled = /^G-[A-Z0-9]{4,20}$/.test((process.env.NEXT_PUBLIC_GA_ID || "").trim());
const pixelEnabled = /^\d{6,20}$/.test((process.env.NEXT_PUBLIC_META_PIXEL_ID || "").trim());
const isPreview = process.env.VERCEL_ENV === "preview";

const csp = {
  "default-src": ["'self'"],
  "script-src": [
    "'self'",
    "'unsafe-inline'",
    "https://va.vercel-scripts.com",
    ...(gaEnabled ? ["https://www.googletagmanager.com"] : []),
    ...(pixelEnabled ? ["https://connect.facebook.net"] : []),
    ...(isPreview ? ["https://vercel.live"] : []),
  ],
  "style-src": ["'self'", "'unsafe-inline'", ...(isPreview ? ["https://vercel.live"] : [])],
  "img-src": [
    "'self'",
    "data:",
    "blob:",
    ...(gaEnabled ? ["https://www.googletagmanager.com", "https://*.google-analytics.com"] : []),
    ...(pixelEnabled ? ["https://www.facebook.com"] : []),
    ...(isPreview ? ["https://vercel.live", "https://vercel.com"] : []),
  ],
  "font-src": ["'self'", "data:", ...(isPreview ? ["https://vercel.live"] : [])],
  "connect-src": [
    "'self'",
    "https://vitals.vercel-insights.com",
    ...(gaEnabled
      ? ["https://www.googletagmanager.com", "https://*.google-analytics.com", "https://*.analytics.google.com"]
      : []),
    ...(pixelEnabled ? ["https://www.facebook.com", "https://connect.facebook.net"] : []),
    ...(isPreview ? ["https://vercel.live", "wss://ws-us3.pusher.com"] : []),
  ],
  "frame-src": [...(isPreview ? ["https://vercel.live"] : ["'none'"])],
  "object-src": ["'none'"],
  "base-uri": ["'self'"],
  "form-action": ["'self'"],
  "frame-ancestors": ["'none'"],
  "upgrade-insecure-requests": [],
};

const contentSecurityPolicy = Object.entries(csp)
  .map(([k, v]) => (v.length ? `${k} ${v.join(" ")}` : k))
  .join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/quote", destination: "/pricing#estimator", permanent: false },
      { source: "/gst", destination: "/gst-filing", permanent: true },
    ];
  },
};

export default nextConfig;
