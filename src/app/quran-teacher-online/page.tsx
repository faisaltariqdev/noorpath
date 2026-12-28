import type { Metadata } from "next";
import Link from "next/link";
import {
  BASE_URL,
  ORGANIZATION_REF,
  WEBSITE_ID,
} from "@/lib/organizationSchema";
import { PRIORITY_MARKETS } from "@/lib/geoSeo";
import { CheckCircle } from "lucide-react";
import { TRIAL, TRIAL_OFFER } from "@/lib/academyFacts";
import CTAForm from "@/components/CTAForm";
import { PageCopyFaqs, PageCopySections } from "@/components/PageCopySections";
import { getPageCopy } from "@/lib/pageCopy";

export const revalidate = false;

const copy = getPageCopy("/quran-teacher-online");

const PAGE_URL = `${BASE_URL}/quran-teacher-online`;

export const metadata: Metadata = {
  title: { absolute: copy.title },
  description: copy.description,
  keywords: [
    "online quran teacher",
    "quran teacher online",
    "online quran tutor",
    "quran tutor online",
    "find quran teacher",
    "quran teacher for kids",
    "quran teacher for adults",
    "female quran teacher online",
    "private quran tutor",
    "1 to 1 quran teacher",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Online Quran Teacher — 1-to-1 Tutor Matching",
    description:
      "A factual guide to requesting and evaluating an online Quran teacher for reading, Tajweed, Hifz, children or adults.",
    url: PAGE_URL,
    type: "website",
    images: [
      {
        url: "/marketing/family-evening-quran.jpg",
        width: 1024,
        height: 683,
        alt: "Family preparing for a live online Quran lesson at home",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Quran Teacher | NoorPath Academy",
    description:
      "Request a one-to-one Quran teacher match by learning goal, level, timezone and tutor preference.",
    images: ["/marketing/family-evening-quran.jpg"],
  },
};

const faqs = copy.faqs;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Online Quran Teacher — 1-on-1 Live Classes",
      description:
        "Online Quran teacher matching for one-to-one lessons for children and adults, including Quran reading, Tajweed, Hifz and female tutor requests.",
      provider: ORGANIZATION_REF,
      serviceType: "Online Quran Teaching",
      areaServed: PRIORITY_MARKETS.map(({ country }) => ({
        "@type": "Country",
        name: country,
      })),
      inLanguage: "en",
      offers: {
        "@type": "Offer",
        price: String(TRIAL.price),
        priceCurrency: TRIAL.priceCurrency,
        description: `${TRIAL_OFFER}; no credit card required; tutor availability confirmed after request`,
        url: `${BASE_URL}/free-quran-classes-online`,
      },
      termsOfService: `${BASE_URL}/terms-of-service`,
      url: PAGE_URL,
    },
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      name: "Online Quran Teacher and Tutor Matching",
      description:
        "How to request, evaluate and verify an online Quran teacher match for a child or adult learner.",
      url: PAGE_URL,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": `${PAGE_URL}#service` },
      inLanguage: "en",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
          "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
        { "@type": "ListItem", position: 2, name: "Online Quran Classes", item: `${BASE_URL}/online-quran-classes` },
        { "@type": "ListItem", position: 3, name: "Online Quran Teacher", item: PAGE_URL },
      ],
    },
  ],
};

export default function QuranTeacherOnlinePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <div className="page-hero" style={{ paddingBottom: 100 }}>
        <div className="max-w-[1200px] mx-auto px-4 page-hero-content">
          <nav aria-label="Breadcrumb" style={{ marginBottom: 16 }}>
            <Link href="/" style={{ color: "var(--gold-lt)", fontSize: ".85rem" }}>Home</Link>
            <span style={{ color: "rgba(255,255,255,.4)", margin: "0 8px" }}>›</span>
            <span style={{ color: "rgba(255,255,255,.6)", fontSize: ".85rem" }}>Online Quran Teacher</span>
          </nav>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <span style={{ display: "inline-block", background: "rgba(232,184,75,.15)", border: "1px solid rgba(232,184,75,.3)", color: "var(--gold-lt)", borderRadius: 50, padding: "5px 16px", fontSize: ".8rem", fontWeight: 700, marginBottom: 16, letterSpacing: ".5px" }}>
                Tutor Matching · Availability Confirmed After Request
              </span>
              <h1>{copy.h1}</h1>
              <p className="np-quick-answer" style={{ maxWidth: 600 }}>{copy.answer}</p>
              <div style={{ display: "flex", gap: 12, marginTop: 28, flexWrap: "wrap" }}>
                <Link href="/courses" style={{ background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.3)", color: "#fff", padding: "14px 28px", borderRadius: 12, fontWeight: 600, textDecoration: "none", fontSize: "1rem" }}>
                  View All Courses
                </Link>
              </div>
              {/* Trust bar */}
              <div style={{ display: "flex", gap: 24, marginTop: 32, flexWrap: "wrap" }}>
                {["✅ 1-to-1 Lessons", `✅ ${TRIAL.classes} Free Trial Sessions`, "✅ Female Tutor Requests", "✅ Kids & Adults", "✅ Timezone Matching"].map((t) => (
                  <span key={t} style={{ color: "rgba(255,255,255,.8)", fontSize: ".83rem" }}>{t}</span>
                ))}
              </div>
            </div>
            <div className="cta-form-wrap">
              <h2 style={{ fontFamily: "'Playfair Display',serif", color: "#fff", fontSize: "1.35rem", marginBottom: 6, textAlign: "center" }}>
                Request Your Free Trial
              </h2>
              <p style={{ color: "rgba(255,255,255,.72)", fontSize: ".82rem", textAlign: "center", marginBottom: 16 }}>
                Share the learner and scheduling preferences; availability is confirmed after matching.
              </p>
              <CTAForm formVariant="quran-teacher-hero" idPrefix="quran-teacher-hero" />
            </div>
          </div>
        </div>
      </div>

      <section style={{ padding: "56px 0" }}>
        <div className="max-w-[1200px] mx-auto px-4">
          <PageCopySections copy={copy} />
        </div>
      </section>

      {/* What teachers teach */}
      <section style={{ padding: "72px 0", background: "var(--ivory)" }}>
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span style={{ color: "var(--emerald)", fontWeight: 700, fontSize: ".82rem", letterSpacing: "1px", textTransform: "uppercase" }}>What We Teach</span>
              <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(1.8rem,3vw,2.2rem)", color: "var(--charcoal)", marginTop: 8, marginBottom: 20 }}>
                Quran Teacher Matching by Subject
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {[
                  { emoji: "📖", title: "Noorani Qaida", desc: "Arabic letters, sounds, joining and reading foundations for complete beginners" },
                  { emoji: "🎵", title: "Tajweed Rules", desc: "Tajweed rule practice, including Noon Sakinah, Madd, and Ghunna" },
                  { emoji: "🧠", title: "Quran Hifz (Memorization)", desc: "Memorization and revision planning adapted to current retention and learning goals" },
                  { emoji: "📝", title: "Arabic Language", desc: "Quranic Arabic, grammar (Nahw & Sarf), vocabulary and understanding" },
                  { emoji: "🕌", title: "Islamic Studies", desc: "Fiqh, Seerah, Aqeedah, Islamic history and Akhlaq (character)" },
                  { emoji: "🤲", title: "Daily Duas for Kids", desc: "Essential supplications with Arabic, transliteration and meaning" },
                ].map((item) => (
                  <div key={item.title} style={{ display: "flex", gap: 14, alignItems: "flex-start", padding: "14px 16px", background: "#fff", borderRadius: 12, border: "1px solid var(--border)" }}>
                    <span style={{ fontSize: "1.5rem", flexShrink: 0 }}>{item.emoji}</span>
                    <div>
                      <div style={{ fontWeight: 700, color: "var(--charcoal)", marginBottom: 2, fontSize: ".95rem" }}>{item.title}</div>
                      <div style={{ color: "var(--muted)", fontSize: ".85rem" }}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={{ background: "linear-gradient(135deg, #0a3d28, #0d5436)", borderRadius: 24, padding: 36, textAlign: "center" }}>
                <div style={{ fontSize: "3rem", marginBottom: 16 }}>🕌</div>
                <h3 style={{ fontFamily: "'Playfair Display',serif", color: "#fff", fontSize: "1.4rem", marginBottom: 14 }}>
                  Start with {TRIAL.classes} Free Trial Sessions
                </h3>
                <p style={{ color: "rgba(255,255,255,.75)", marginBottom: 8, lineHeight: 1.7 }}>
                  We&apos;ll match a Quran teacher based on:
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24, textAlign: "left" }}>
                  {["Your child's age and current level", "Your preferred learning goals", "Your timezone and schedule", "Your preference for male/female teacher"].map((p) => (
                    <div key={p} style={{ display: "flex", gap: 10, alignItems: "center", color: "rgba(255,255,255,.85)", fontSize: ".87rem" }}>
                      <CheckCircle size={15} style={{ color: "var(--gold-lt)", flexShrink: 0 }} /> {p}
                    </div>
                  ))}
                </div>
                <Link href="/free-quran-classes-online" style={{ display: "block", background: "var(--gold)", color: "var(--charcoal)", padding: "14px", borderRadius: 12, fontWeight: 700, textDecoration: "none", fontSize: "1rem", marginBottom: 12 }}>
                  Start {TRIAL.classes} Free Trial Sessions →
                </Link>
                <div style={{ color: "rgba(255,255,255,.45)", fontSize: ".75rem" }}>No credit card required for the trial</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: "56px 0", background: "var(--ivory)", borderTop: "1px solid var(--border)" }}>
        <div className="max-w-[800px] mx-auto px-4">
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(1.5rem,2.5vw,1.9rem)", color: "var(--charcoal)", marginBottom: 12 }}>
            Request a teacher by country schedule
          </h2>
          <p style={{ color: "var(--muted)", fontSize: ".92rem", lineHeight: 1.75, marginBottom: 18 }}>
            Tutor matching considers your timezone and preferred lesson windows. Choose the learner&apos;s country:
          </p>
          <ul style={{ margin: 0, paddingLeft: 18, color: "var(--charcoal)", fontSize: ".92rem", lineHeight: 1.9 }}>
            <li>
              <Link href="/locations/online-quran-classes-uk" style={{ color: "var(--emerald)", fontWeight: 700 }}>
                Find an online Quran teacher for the UK
              </Link>
              {" "}— GMT/BST preferences noted in your request
            </li>
            <li>
              <Link href="/locations/online-quran-classes-usa" style={{ color: "var(--emerald)", fontWeight: 700 }}>
                Request a USA-timezone Quran tutor
              </Link>
              {" "}— share ET, CT, MT or PT when you book the trial
            </li>
            <li>
              <Link href="/locations/online-quran-classes-new-zealand" style={{ color: "var(--emerald)", fontWeight: 700 }}>
                Match a Quran teacher to New Zealand time
              </Link>
              {" "}— NZST/NZDT preferences noted in your request
            </li>
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "72px 0" }}>
        <div className="max-w-[1200px] mx-auto px-4">
          <PageCopyFaqs copy={copy} />
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h2 style={{ fontFamily: "'Playfair Display',serif", color: "#fff", fontSize: "clamp(1.8rem,3vw,2.4rem)", marginBottom: 16 }}>
            Request Your Online Quran Teacher
          </h2>
          <p style={{ color: "rgba(255,255,255,.75)", marginBottom: 28, maxWidth: 520, margin: "0 auto 28px" }}>
            One-to-one live classes. {TRIAL.classes} free {TRIAL.durationMinutes}-minute trial sessions
            with no credit card. Tutor availability is confirmed after your
            request.
          </p>
          <Link href="/free-quran-classes-online" className="btn-primary-np">
            Start {TRIAL.classes} Free Trial Sessions →
          </Link>
        </div>
      </section>
    </>
  );
}
