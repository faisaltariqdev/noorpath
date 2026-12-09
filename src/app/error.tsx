"use client"; // Error boundaries must be Client Components

import Link from "next/link";
import { useEffect } from "react";
import { CONTACT } from "@/lib/academyFacts";

export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div
      role="alert"
      style={{
        minHeight: "60vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "48px 16px",
        background: "var(--ivory)",
      }}
    >
      <div style={{ maxWidth: 520, textAlign: "center" }}>
        <h1 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "1.8rem", color: "var(--charcoal)", marginBottom: 12 }}>
          Something went wrong on this page
        </h1>
        <p style={{ color: "var(--muted)", lineHeight: 1.7, marginBottom: 24 }}>
          Please try again. If it keeps happening, you can still reach NoorPath Academy on WhatsApp or by email at{" "}
          <a href={`mailto:${CONTACT.email}`} style={{ color: "var(--emerald)", fontWeight: 600 }}>
            {CONTACT.email}
          </a>
          .
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button type="button" className="btn-primary" onClick={() => unstable_retry()}>
            Try again
          </button>
          <Link href="/" className="btn-outline">
            Go to homepage
          </Link>
          <a href={CONTACT.whatsappUrl} className="btn-outline" target="_blank" rel="noopener noreferrer">
            WhatsApp us
          </a>
        </div>
      </div>
    </div>
  );
}
