import type { Metadata } from "next";
import Link from "next/link";
import CTAForm from "@/components/CTAForm";
import TrustPolicyStrip from "@/components/TrustPolicyStrip";
import AcademyFactsBlock from "@/components/AcademyFactsBlock";
import { ORGANIZATION_REF } from "@/lib/organizationSchema";
import { Gift } from "lucide-react";
import { TRIAL, TRIAL_OFFER, TRUSTPILOT } from "@/lib/academyFacts";
import { PageCopyFaqs, PageCopySections } from "@/components/PageCopySections";
import { getPageCopy } from "@/lib/pageCopy";

export const revalidate = false;

const copy = getPageCopy("/free-quran-classes-online");

export const metadata: Metadata = {
  title: { absolute: copy.title },
  description: copy.description,
  keywords: [
    "free quran classes online",
    "quran classes free trial no credit card",
    "free quran lessons online",
    "free online quran class",
    "free quran trial",
    "free quran learning",
    "free quran class for kids",
    "free quran course",
    "free islamic classes online",
    "free quran teacher online",
    "free quran education",
  ],
  alternates: { canonical: "https://www.noorpath.online/free-quran-classes-online" },
  openGraph: {
    title: "Online Quran Classes: 3 Free Trial Sessions | NoorPath",
    description:
      "Book 3 free 30-minute one-to-one online Quran trial sessions for kids or adults. No credit card; tutor and schedule availability are confirmed.",
    url: "https://www.noorpath.online/free-quran-classes-online",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Free Quran Classes Online — NoorPath Academy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NoorPath Academy | Free Quran Trial",
    description: "3 free 30-minute one-to-one online Quran trial sessions. No credit card.",
    images: ["/og-image.png"],
  },
};

const faqs = copy.faqs;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Free Online Quran Classes — Trial",
      description:
        `NoorPath Academy offers new learners ${TRIAL_OFFER}, one-to-one and online, with no credit card required.`,
      provider: ORGANIZATION_REF,
      serviceType: "Free Online Quran Trial Sessions",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        name: `${TRIAL.classes} Free ${TRIAL.durationMinutes}-Minute Trial Quran Classes`,
        description: "No credit card required. Tutor availability is confirmed after your request.",
      },
      url: "https://www.noorpath.online/free-quran-classes-online",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.noorpath.online" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Free Quran Classes Online",
          item: "https://www.noorpath.online/free-quran-classes-online",
        },
      ],
    },
  ],
};

export default function FreeQuranClassesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="page-hero" style={{ paddingBottom: 100 }}>
        <div className="max-w-[1200px] mx-auto px-4 page-hero-content">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_.9fr] gap-10 items-start">
          <div>
          <nav aria-label="Breadcrumb" style={{ marginBottom: 16 }}>
            <Link href="/" style={{ color: "var(--gold-lt)", fontSize: ".85rem" }}>
              Home
            </Link>
            <span style={{ color: "rgba(255,255,255,.4)", margin: "0 8px" }}>›</span>
            <span style={{ color: "rgba(255,255,255,.6)", fontSize: ".85rem" }}>Free Quran Classes Online</span>
          </nav>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(232,184,75,.15)",
              border: "1px solid rgba(232,184,75,.3)",
              borderRadius: 50,
              padding: "6px 18px",
              marginBottom: 16,
            }}
          >
            <Gift size={16} style={{ color: "var(--gold-lt)" }} />
            <span style={{ color: "var(--gold-lt)", fontSize: ".82rem", fontWeight: 700 }}>
              {TRIAL.classes} FREE TRIAL SESSIONS — No credit card
            </span>
          </div>
          <h1>{copy.h1}</h1>
          <p className="np-quick-answer" style={{ maxWidth: 580 }}>{copy.answer}</p>
          <div style={{ display: "flex", gap: 12, marginTop: 28, flexWrap: "wrap" }}>
            <Link
              href="#trial"
              style={{
                background: "var(--gold)",
                color: "var(--charcoal)",
                padding: "14px 32px",
                borderRadius: 12,
                fontWeight: 700,
                textDecoration: "none",
                fontSize: "1rem",
              }}
            >
              {copy.button} →
            </Link>
            <Link
              href="/pricing"
              style={{
                border: "1px solid rgba(255,255,255,.45)",
                color: "#fff",
                padding: "14px 24px",
                borderRadius: 12,
                fontWeight: 600,
                textDecoration: "none",
                fontSize: ".95rem",
              }}
            >
              View USD pricing
            </Link>
          </div>
          <div style={{ display: "flex", gap: 24, marginTop: 28, flexWrap: "wrap" }}>
            {[
              "✓ No trial fee",
              "✓ No credit card",
              "✓ Live 1-to-1 class",
              "✓ Tutor details confirmed",
              "✓ Timezone matching",
            ].map((t) => (
              <span key={t} style={{ color: "rgba(255,255,255,.8)", fontSize: ".83rem" }}>
                {t}
              </span>
            ))}
          </div>
          </div>

          {/* Trial form in the hero, so visitors arriving from "Book Free Trial" buttons see it straight away */}
          <div
            id="trial"
            style={{
              background: "rgba(255,255,255,.07)",
              border: "1px solid rgba(255,255,255,.16)",
              borderRadius: 20,
              padding: "26px 24px",
              boxShadow: "0 24px 60px rgba(0,0,0,.35)",
              scrollMarginTop: 100,
            }}
          >
            <div style={{ textAlign: "center", marginBottom: 16 }}>
              <span
                style={{
                  display: "inline-block",
                  background: "var(--gold)",
                  color: "var(--charcoal)",
                  fontWeight: 800,
                  fontSize: ".72rem",
                  padding: "5px 12px",
                  borderRadius: 20,
                  textTransform: "uppercase",
                  letterSpacing: ".5px",
                  marginBottom: 9,
                }}
              >
                {TRIAL.classes} free trial sessions · No card
              </span>
              <h2 style={{ color: "#fff", fontSize: "1.5rem", marginBottom: 5 }}>Book Your Free Trial</h2>
              <p style={{ color: "rgba(255,255,255,.7)", fontSize: ".84rem", lineHeight: 1.55 }}>
                Tell us the learner&apos;s level and the times that suit you.
              </p>
            </div>
            <CTAForm idPrefix="free-hero-trial" formVariant="free-trial-hero" />
          </div>
          </div>
        </div>
      </div>

      <section style={{ padding: "56px 0" }}>
        <div className="max-w-[1200px] mx-auto px-4">
          <PageCopySections copy={copy} />
        </div>
      </section>

      <section style={{ padding: "72px 0" }}>
        <div className="max-w-[900px] mx-auto px-4">
          <h2
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: "2rem",
              color: "var(--charcoal)",
              textAlign: "center",
              marginBottom: 16,
            }}
          >
            What you can check before you book
          </h2>
          <p style={{ color: "var(--muted)", textAlign: "center", marginBottom: 28, lineHeight: 1.7 }}>
            Trustpilot score {TRUSTPILOT.score}/5 from {TRUSTPILOT.reviewCount} reviews (checked {TRUSTPILOT.lastChecked}
            ). Read current reviews on{" "}
            <a href={TRUSTPILOT.url} rel="noopener noreferrer" style={{ color: "var(--emerald)", fontWeight: 700 }}>
              Trustpilot
            </a>
            . 
          </p>
          <div className="content-card">
            <h3 style={{ fontSize: "1.1rem", marginBottom: 12, color: "var(--charcoal)" }}>
              After the trial — course paths
            </h3>
            <ul style={{ margin: 0, paddingLeft: 20, color: "var(--muted)", lineHeight: 1.8, fontSize: ".92rem" }}>
              <li>
                <Link href="/noorani-qaida" style={{ color: "var(--emerald)", fontWeight: 600 }}>
                  Noorani Qaida
                </Link>{" "}
                — letter and decoding foundations
              </li>
              <li>
                <Link href="/learn-tajweed-online" style={{ color: "var(--emerald)", fontWeight: 600 }}>
                  Tajweed
                </Link>{" "}
                — rules applied in live recitation
              </li>
              <li>
                <Link href="/hifz-quran-online" style={{ color: "var(--emerald)", fontWeight: 600 }}>
                  Hifz
                </Link>{" "}
                — new memorisation plus revision (no fixed completion promise)
              </li>
              <li>
                <Link href="/online-quran-classes-for-adults" style={{ color: "var(--emerald)", fontWeight: 600 }}>
                  Adults
                </Link>{" "}
                and{" "}
                <Link href="/online-quran-classes-for-kids" style={{ color: "var(--emerald)", fontWeight: 600 }}>
                  kids
                </Link>{" "}
                programme pages
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section style={{ padding: "56px 0", background: "var(--ivory)" }}>
        <div className="max-w-[900px] mx-auto px-4">
          <h2
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: "1.75rem",
              color: "var(--charcoal)",
              textAlign: "center",
              marginBottom: 20,
            }}
          >
            Lesson times by country
          </h2>
          <p style={{ color: "var(--muted)", textAlign: "center", marginBottom: 24, lineHeight: 1.7 }}>
            See your country page for lesson times, then book your trial here. All lessons are online.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
            {[
              ["/locations/online-quran-classes-uk", "UK"],
              ["/locations/online-quran-classes-usa", "USA"],
              ["/locations/online-quran-classes-canada", "Canada"],
              ["/locations/online-quran-classes-australia", "Australia"],
              ["/locations/online-quran-classes-singapore", "Singapore"],
              ["/locations/online-quran-classes-hong-kong", "Hong Kong"],
              ["/locations/online-quran-classes-spain", "Spain"],
              ["/locations/online-quran-classes-new-zealand", "New Zealand"],
            ].map(([href, label]) => (
              <Link
                key={href}
                href={href}
                style={{
                  fontSize: ".85rem",
                  fontWeight: 600,
                  color: "var(--emerald)",
                  textDecoration: "none",
                  border: "1px solid var(--border)",
                  borderRadius: 20,
                  padding: "6px 14px",
                  background: "#fff",
                }}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "72px 0" }}>
        <div className="max-w-[760px] mx-auto px-4">
          <PageCopyFaqs copy={copy} heading="Common questions about the free trial" />

          {/* Parent trust policy — who teaches, missed class, switch tutor, cancel */}
          <TrustPolicyStrip heading="What happens after the trial — four straight answers" className="mt-10" />
        </div>
      </section>

      <AcademyFactsBlock />

      <section className="cta-section" id="cta">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2
                style={{
                  fontFamily: "'Playfair Display',serif",
                  color: "#fff",
                  fontSize: "clamp(1.8rem,3vw,2.4rem)",
                  marginBottom: 16,
                }}
              >
                Book your free trial sessions
              </h2>
              <p style={{ color: "rgba(255,255,255,.75)", lineHeight: 1.7 }}>
                {TRIAL.classes} sessions, {TRIAL.durationMinutes} minutes each. Live. 1-to-1. Tutor match confirmed. No credit card.
              </p>
              <p style={{ marginTop: 12, fontSize: ".85rem", color: "rgba(255,255,255,.7)" }}>
                Already submitted a request? View our{" "}
                <Link href="/thank-you" style={{ color: "var(--gold-lt)", textDecoration: "underline" }}>
                  trial confirmation &amp; lesson preparation checklist
                </Link>.
              </p>
            </div>
            <div className="cta-form-wrap">
              <CTAForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
