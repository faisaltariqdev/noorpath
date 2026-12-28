import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT } from "@/lib/academyFacts";
import WhatsAppLink from "@/components/WhatsAppLink";
import { PageCopyFaqs, PageCopySections } from "@/components/PageCopySections";
import { getPageCopy } from "@/lib/pageCopy";
import FaqJsonLd from "@/components/FaqJsonLd";

export const revalidate = false;

const copy = getPageCopy("/safeguarding");

export const metadata: Metadata = {
  title: { absolute: copy.title },
  description: copy.description,
  alternates: { canonical: "https://www.noorpath.online/safeguarding" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.noorpath.online",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Safeguarding",
      item: "https://www.noorpath.online/safeguarding",
    },
  ],
};

export default function SafeguardingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="page-hero">
        <div className="max-w-[1200px] mx-auto px-4 page-hero-content">
          <nav aria-label="Breadcrumb" style={{ marginBottom: 16 }}>
            <Link href="/" style={{ color: "var(--gold-lt)", fontSize: ".85rem" }}>
              Home
            </Link>
            <span style={{ color: "rgba(255,255,255,.4)", margin: "0 8px" }}>›</span>
            <span style={{ color: "rgba(255,255,255,.6)", fontSize: ".85rem" }}>
              Safeguarding
            </span>
          </nav>
          <h1>{copy.h1}</h1>
          <p className="np-quick-answer" style={{ maxWidth: 760 }}>{copy.answer}</p>
          <Link href="/contact" className="btn-primary-np" style={{ marginTop: 20 }}>
            {copy.button} →
          </Link>
        </div>
      </div>

      <section>
        <div className="max-w-[1200px] mx-auto px-4">
          <PageCopySections copy={copy} />

          <div className="content-card" style={{ marginTop: 28 }}>
            <h2
              style={{
                fontFamily: "var(--font-playfair), serif",
                fontSize: "1.25rem",
                marginBottom: 12,
              }}
            >
              Contact us about a concern
            </h2>
            <p style={{ color: "var(--muted)", lineHeight: 1.8, margin: 0 }}>
              Email{" "}
              <Link href={`mailto:${CONTACT.email}`} style={{ color: "var(--emerald)" }}>
                {CONTACT.email}
              </Link>{" "}
              or use{" "}
              <WhatsAppLink
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--emerald)" }}
              >
                NoorPath WhatsApp
              </WhatsAppLink>
              . Contact local emergency or child-protection services when
              immediate help is required.
            </p>
          </div>

          <FaqJsonLd faqs={copy.faqs} pageUrl="https://www.noorpath.online/safeguarding" />
          <div style={{ marginTop: 40 }}>
            <PageCopyFaqs copy={copy} />
          </div>
        </div>
      </section>
    </>
  );
}
