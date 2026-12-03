/**
 * Analytics event helper. Sends to Vercel Analytics custom events and,
 * when configured, to Google Analytics 4 and the Meta Pixel.
 */
import { track as vercelTrack } from "@vercel/analytics";

type Props = Record<string, string | number | boolean | null>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function track(event: string, props: Props = {}) {
  try {
    vercelTrack(event, props);
    window.gtag?.("event", event, props);
  } catch {
    /* analytics must never break the page */
  }
}

/** Successful enquiry: existing events plus a Meta Pixel Lead when the Pixel is loaded. */
export function trackEnquiry(props: Props = {}) {
  track("enquiry_submitted", props);
  try {
    window.fbq?.("track", "Lead", props);
  } catch {
    /* ignore */
  }
}
