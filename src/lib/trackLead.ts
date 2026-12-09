"use client";

import { GA_ID, GOOGLE_ADS_ID, GOOGLE_ADS_LEAD_LABEL } from "@/lib/analyticsIds";

type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

/**
 * The single place a trial request is reported to Google.
 * Sends one GA4 `generate_lead` and, when a label is configured, one Google Ads conversion.
 * No personal data is sent. Call only after analytics consent.
 */
export function trackTrialLead(formVariant: string): void {
  const gtag = (window as GtagWindow).gtag;
  if (typeof gtag !== "function") return;

  try {
    gtag("event", "generate_lead", {
      send_to: GA_ID,
      form_variant: formVariant,
      page_path: window.location.pathname,
      lead_source: "trial_form",
      value: 1,
      currency: "USD",
      transport_type: "beacon",
    });
    if (GOOGLE_ADS_LEAD_LABEL) {
      gtag("event", "conversion", {
        send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_LEAD_LABEL}`,
        value: 1,
        currency: "USD",
        transport_type: "beacon",
      });
    }
  } catch {
    /* ignore */
  }
}
