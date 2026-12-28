import type { Metadata } from "next";
import Link from "next/link";
import CTAForm from "@/components/CTAForm";
import TrustPolicyStrip from "@/components/TrustPolicyStrip";
import FaqJsonLd from "@/components/FaqJsonLd";
import { ORGANIZATION_REF } from "@/lib/organizationSchema";
import { } from "lucide-react";
import { TRIAL, TRIAL_OFFER, TUTOR_FACTS } from "@/lib/academyFacts";
import { buildCourseWithPricingJsonLd } from "@/lib/courseJsonLd";
import { PageCopyFaqs, PageCopySections } from "@/components/PageCopySections";
import { getPageCopy } from "@/lib/pageCopy";

export const revalidate = false;

const copy = getPageCopy("/online-quran-classes-for-adults");

export const metadata: Metadata = {
  title: { absolute: copy.title },
  description: copy.description,
  keywords: [
    "online quran classes for adults", "quran for adults online", "learn quran as an adult",
    "adult quran classes", "quran classes beginners adults", "tajweed for adults online",
    "online quran teacher for adults", "learn quran online adult", "quran for adult beginners",
    "online quran classes for adults uk", "online quran classes for adults usa",
    "quran classes for women online", "adult hifz program online", "learn to read quran as adult",
  ],
  alternates: { canonical: "https://www.noorpath.online/online-quran-classes-for-adults" },
  openGraph: {
    title: "Online Quran Classes for Adults | NoorPath Academy",
    description: "Private online Quran classes for adults, from complete beginners to Tajweed and Hifz. Tutor matching and a free trial.",
    url: "https://www.noorpath.online/online-quran-classes-for-adults",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Online Quran Classes for Adults — NoorPath Academy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Quran Classes for Adults | NoorPath Academy",
    description: "Private Quran classes for adult learners — beginners to Hifz. 3 free trial sessions.",
    images: ["/og-image.png"],
  },
};

const faqs = copy.faqs;

const adultsCourseJsonLd = buildCourseWithPricingJsonLd({
  name: "Online Quran Classes for Adults",
  description:
    "Private one-to-one online Quran classes for adult learners of all levels — Qaida, Tajweed, Hifz, Arabic, and Islamic studies.",
  url: "https://www.noorpath.online/online-quran-classes-for-adults",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...adultsCourseJsonLd,
      educationalLevel: "Beginner to Advanced",
      typicalAgeRange: "18+",
      inLanguage: ["en", "ar", "ur"],
    },
    {
      "@type": "Service",
      "@id": "https://www.noorpath.online/online-quran-classes-for-adults#service",
      name: "Online Quran Classes for Adults",
      description: "Private 1-on-1 online Quran classes for adult learners of all levels — Qaida, Tajweed, Hifz, Arabic, and Islamic studies. 3 free trial sessions.",
      provider: ORGANIZATION_REF,
      serviceType: "Online Quran Education",
      audience: { "@type": "Audience", audienceType: "Adult Muslim learners — complete beginners to advanced" },
      url: "https://www.noorpath.online/online-quran-classes-for-adults",
      offers: {
        "@type": "Offer",
        category: "Subscription",
        availability: "https://schema.org/InStock",
        description: `Monthly plans. ${TRIAL_OFFER}.`,
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.noorpath.online" },
        { "@type": "ListItem", position: 2, name: "Online Quran Classes", item: "https://www.noorpath.online/online-quran-classes" },
        { "@type": "ListItem", position: 3, name: "For Adults", item: "https://www.noorpath.online/online-quran-classes-for-adults" },
      ],
    },
  ],
};

export default function OnlineQuranClassesForAdultsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="page-hero">
        <div className="max-w-[1200px] mx-auto px-4 page-hero-content">
          <nav aria-label="Breadcrumb" style={{ marginBottom: 16 }}>
            <Link href="/" style={{ color: "var(--gold-lt)", fontSize: ".85rem" }}>Home</Link>
            <span style={{ color: "rgba(255,255,255,.4)", margin: "0 8px" }}>›</span>
            <Link href="/online-quran-classes" style={{ color: "var(--gold-lt)", fontSize: ".85rem" }}>Online Quran Classes</Link>
            <span style={{ color: "rgba(255,255,255,.4)", margin: "0 8px" }}>›</span>
            <span style={{ color: "rgba(255,255,255,.6)", fontSize: ".85rem" }}>For Adults</span>
          </nav>
          <h1>{copy.h1}</h1>
          <p className="np-quick-answer" style={{ maxWidth: 760 }}>{copy.answer}</p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 24 }}>
            <a href="#cta" className="btn-primary-np">{copy.button} →</a>
            <Link href="/courses" className="btn-outline-np" style={{ color: "#fff", borderColor: "rgba(255,255,255,.5)" }}>View All Courses</Link>
          </div>
        </div>
      </div>

      <section>
        <div className="max-w-[1200px] mx-auto px-4">
          <div style={{ marginBottom: 40 }}>
            <PageCopySections copy={copy} />
          </div>

          {/* Related links */}
          <div style={{ background: "var(--ivory)", border: "1px solid var(--border)", borderRadius: 14, padding: "20px 24px", marginBottom: 40 }}>
            <strong style={{ color: "var(--charcoal)", fontSize: ".9rem" }}>Related pages: </strong>
            {[
              ["/learn-quran-online", "Learn Quran Online"],
              ["/female-quran-teacher-online", "Female Quran Teacher"],
              ["/hifz-quran-online", "Hifz Online"],
              ["/learn-tajweed-online", "Tajweed Online"],
              ["/online-quran-classes", "All Classes"],
              ["/online-quran-for-beginners", "Quran for Beginners"],
              ["/blog/learn-quran-online-adult-beginner-guide", "Adult Beginner Guide"],
              ["/blog/adult-embarrassed-to-learn-quran-beginner", "If You Feel Embarrassed to Start"],
              ["/quran-classes-for-working-professionals", "Classes for Working Professionals"],
            ].map(([href, label]) => (
              <Link key={href as string} href={href as string} style={{ color: "var(--emerald)", fontWeight: 600, fontSize: ".88rem", marginLeft: 12, textDecoration: "none" }}>
                → {label}
              </Link>
            ))}
          </div>

          {/* Trust policy — who teaches, missed class, switch tutor, cancel */}
          <TrustPolicyStrip learner="me" />

          {/* FAQ */}
          <FaqJsonLd faqs={faqs} pageUrl="https://www.noorpath.online/online-quran-classes-for-adults" />
          <PageCopyFaqs copy={copy} heading="Common questions from adult learners" />
        </div>
      </section>

      <section className="cta-section" id="cta">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 style={{ fontFamily: "var(--font-playfair), serif", color: "#fff", fontSize: "2rem", marginBottom: 16 }}>
                It&apos;s Never Too Late — Start<br /><em style={{ color: "var(--gold-lt)" }}>Your Quran Journey Today</em>
              </h2>
              <p style={{ color: "rgba(255,255,255,.75)", marginBottom: 20 }}>
                {TRIAL_OFFER} with no credit card required. {TUTOR_FACTS.credentials}
              </p>
            </div>
            <div className="cta-form-wrap">
              <h3 style={{ fontFamily: "var(--font-playfair), serif", color: "#fff", fontSize: "1.2rem", marginBottom: 20, textAlign: "center" }}>
                Start {TRIAL.classes} Free Trial Sessions
              </h3>
              <CTAForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
