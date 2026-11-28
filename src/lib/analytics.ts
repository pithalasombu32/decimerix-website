/**
 * Analytics event helper. Sends to Vercel Analytics custom events and,
 * when NEXT_PUBLIC_GA_ID is set, to Google Analytics 4 as well.
 */
import { track as vercelTrack } from "@vercel/analytics";

type Props = Record<string, string | number | boolean | null>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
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
