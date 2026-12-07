import type { Metadata } from "next";
import Link from "next/link";
import {
  CANCELLATION_NOTICE_DAYS,
  CONTACT,
  REFUND_WINDOW_DAYS,
  TRIAL_OFFER,
} from "@/lib/academyFacts";
import WhatsAppLink from "@/components/WhatsAppLink";

export const revalidate = false;

export const metadata: Metadata = {
  title: {
    absolute: `Refund & Cancellation Policy | ${REFUND_WINDOW_DAYS}-Day Refund | NoorPath Academy`,
  },
  description: `NoorPath Academy refund policy: full refund if you ask within ${REFUND_WINDOW_DAYS} days of your first paid class, cancel with ${CANCELLATION_NOTICE_DAYS} days' notice and no cancellation fee. ${TRIAL_OFFER}.`,
  alternates: { canonical: "https://www.noorpath.online/refund-policy" },
};

const items = [
  {
    title: "Try before you pay",
    text: `Every new student gets ${TRIAL_OFFER}, with no credit card needed. Paid enrolment starts only after you are happy with the tutor and the lessons.`,
  },
  {
    title: `${REFUND_WINDOW_DAYS}-day full refund`,
    text: `If you ask within ${REFUND_WINDOW_DAYS} days of your first paid class, NoorPath refunds the fees you paid in full.`,
  },
  {
    title: "After the refund window",
    text: `After ${REFUND_WINDOW_DAYS} days, fees already paid are not refundable, but any remaining scheduled sessions in that paid period may still be used.`,
  },
  {
    title: "Cancelling your plan",
    text: `You may cancel with at least ${CANCELLATION_NOTICE_DAYS} days' notice before your next billing date. NoorPath does not charge a cancellation fee.`,
  },
  {
    title: "Your legal rights",
    text: "This policy does not limit any consumer rights that cannot be waived under the law where you live.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.noorpath.online" },
    { "@type": "ListItem", position: 2, name: "Refund Policy", item: "https://www.noorpath.online/refund-policy" },
  ],
};

export default function RefundPolicyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="page-hero">
        <div className="max-w-[1200px] mx-auto px-4 page-hero-content">
          <nav aria-label="Breadcrumb" style={{ marginBottom: 16 }}>
            <Link href="/" style={{ color: "var(--gold-lt)", fontSize: ".85rem" }}>Home</Link>
            <span style={{ color: "rgba(255,255,255,.4)", margin: "0 8px" }}>›</span>
            <span style={{ color: "rgba(255,255,255,.6)", fontSize: ".85rem" }}>Refund Policy</span>
          </nav>
          <h1>Refund &amp; Cancellation Policy</h1>
          <p>Clear terms for parents and students, in plain language.</p>
        </div>
      </div>

      <section>
        <div className="max-w-[900px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {items.map((item) => (
              <div key={item.title} className="content-card">
                <h2 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "1.1rem", marginBottom: 9 }}>
                  {item.title}
                </h2>
                <p style={{ color: "var(--muted)", lineHeight: 1.7, margin: 0 }}>{item.text}</p>
              </div>
            ))}
          </div>

          <div className="content-card" style={{ marginTop: 28 }}>
            <h2 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "1.25rem", marginBottom: 12 }}>
              How to ask for a refund or cancel
            </h2>
            <p style={{ color: "var(--muted)", lineHeight: 1.8, margin: 0 }}>
              Email{" "}
              <Link href={`mailto:${CONTACT.email}`} style={{ color: "var(--emerald)" }}>{CONTACT.email}</Link>{" "}
              or message{" "}
              <WhatsAppLink href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--emerald)" }}>
                NoorPath on WhatsApp
              </WhatsAppLink>{" "}
              with the student&apos;s name and your request. This page summarises our{" "}
              <Link href="/terms-of-service" style={{ color: "var(--emerald)" }}>Terms of Service</Link>
              ; see also our <Link href="/pricing" style={{ color: "var(--emerald)" }}>pricing</Link> page.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
