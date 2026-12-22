"use client";

import { OPEN_SETTINGS_EVENT } from "@/components/TrackingConsent";

/** Footer link that reopens the cookie choice panel (replaces the floating button). */
export default function CookieSettingsLink() {
  return (
    <button
      type="button"
      className="np-cookie-settings-link"
      onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))}
    >
      Cookie settings
    </button>
  );
}
