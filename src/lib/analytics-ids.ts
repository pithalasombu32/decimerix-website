/**
 * Optional analytics IDs, read at build time. Each is validated against its
 * expected format so a malformed value can never be injected into inline scripts.
 * Empty or invalid values disable that integration entirely.
 */
const pick = (value: string | undefined, pattern: RegExp) => {
  const v = (value || "").trim();
  return pattern.test(v) ? v : "";
};

export const analyticsIds = {
  /** Google Analytics 4 measurement ID, e.g. G-XXXXXXXXXX */
  gaId: pick(process.env.NEXT_PUBLIC_GA_ID, /^G-[A-Z0-9]{4,20}$/),
  /** Meta Pixel ID: digits only */
  metaPixelId: pick(process.env.NEXT_PUBLIC_META_PIXEL_ID, /^\d{6,20}$/),
};
