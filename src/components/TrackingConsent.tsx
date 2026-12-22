"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Script from "next/script";
import FacebookPixel from "@/components/FacebookPixel";
import TikTokPixel from "@/components/TikTokPixel";
import { captureAttribution } from "@/lib/leadAttribution";
import { GA_ID, GOOGLE_ADS_ID } from "@/lib/analyticsIds";
import { isNoorPathWhatsAppHref, trackWhatsAppClick } from "@/lib/trackWhatsAppClick";

type ConsentChoice = "analytics" | "essential";

const STORAGE_KEY = "noorpath-consent-v1";
const CONSENT_EVENT = "noorpath-consent-change";
export const OPEN_SETTINGS_EVENT = "noorpath-open-cookie-settings";

const CONSENT_GRANTED = {
  analytics_storage: "granted",
  ad_storage: "granted",
  ad_user_data: "granted",
  ad_personalization: "granted",
} as const;

const CONSENT_DENIED = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
} as const;

/**
 * Google Consent Mode v2. Google tags still load only after "Accept analytics";
 * the default is set to denied first, then updated to granted, so every Google
 * hit carries an explicit consent signal.
 */
const GOOGLE_TAG_BOOTSTRAP = [
  "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}",
  `gtag('consent','default',${JSON.stringify({ ...CONSENT_DENIED, wait_for_update: 500 })});`,
  `gtag('consent','update',${JSON.stringify(CONSENT_GRANTED)});`,
  "gtag('js',new Date());",
  `gtag('config','${GA_ID}',{page_path:window.location.pathname});`,
  `gtag('config','${GOOGLE_ADS_ID}');`,
].join("");

function getConsentSnapshot(): ConsentChoice | null {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === "analytics" || saved === "essential" ? saved : null;
}

function subscribeToConsent(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(CONSENT_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(CONSENT_EVENT, onStoreChange);
  };
}

export function hasAnalyticsConsent() {
  return (
    typeof window !== "undefined" &&
    window.localStorage.getItem(STORAGE_KEY) === "analytics"
  );
}

export default function TrackingConsent() {
  const choice = useSyncExternalStore(
    subscribeToConsent,
    getConsentSnapshot,
    () => null,
  );
  const [settingsOpen, setSettingsOpen] = useState(false);

  // The footer "Cookie settings" link (CookieSettingsLink) reopens this panel.
  useEffect(() => {
    const open = () => setSettingsOpen(true);
    window.addEventListener(OPEN_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, open);
  }, []);

  // Remember ad tags (utm_*, ttclid) for this session so the trial form can report the lead's source.
  useEffect(() => {
    captureAttribution();
  }, []);

  // One listener tracks every click on a NoorPath WhatsApp link, wherever it is rendered.
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a[href]");
      if (link && isNoorPathWhatsAppHref(link.getAttribute("href"))) {
        trackWhatsAppClick();
      }
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  function saveChoice(nextChoice: ConsentChoice) {
    const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
    // If tags already loaded on this page and consent is withdrawn, tell Google straight away.
    if (nextChoice === "essential" && typeof gtag === "function") {
      gtag("consent", "update", CONSENT_DENIED);
    }
    window.localStorage.setItem(STORAGE_KEY, nextChoice);
    window.dispatchEvent(new Event(CONSENT_EVENT));
    setSettingsOpen(false);
  }

  return (
    <>
      {choice === "analytics" && (
        <>
          <FacebookPixel />
          <TikTokPixel />
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID || GOOGLE_ADS_ID}`}
            strategy="afterInteractive"
          />
          <Script id="noorpath-google-tags" strategy="afterInteractive">
            {GOOGLE_TAG_BOOTSTRAP}
          </Script>
        </>
      )}

      {choice === null || settingsOpen ? (
        // Compact sheet: on phones it sits above the sticky WhatsApp / Book bar so both stay usable.
        <div
          role="dialog"
          aria-label="Cookie preferences"
          aria-live="polite"
          className="np-consent"
        >
          <div className="np-consent-title">Your privacy choices</div>
          <p className="np-consent-text">
            NoorPath uses essential storage for your preferences. With your
            permission, we also use Google, Meta and TikTok tools to understand visits
            and measure enquiries. Read our{" "}
            <Link href="/privacy-policy" style={{ color: "var(--emerald)", textDecoration: "underline" }}>
              Privacy Policy
            </Link>
            .
          </p>
          <div className="np-consent-actions">
            <button
              type="button"
              onClick={() => saveChoice("analytics")}
              className="np-consent-btn np-consent-accept"
            >
              Accept analytics
            </button>
            <button
              type="button"
              onClick={() => saveChoice("essential")}
              className="np-consent-btn np-consent-essential"
            >
              Essential only
            </button>
          </div>
        </div>
      ) : (
        null
      )}
    </>
  );
}
