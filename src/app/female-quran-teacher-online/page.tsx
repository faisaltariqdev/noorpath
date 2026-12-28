import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  BarChart3,
  BookOpen,
  CheckCircle,
  ClipboardCheck,
  MessageCircle,
} from "lucide-react";
import CTAForm from "@/components/CTAForm";
import WhatsAppLink from "@/components/WhatsAppLink";
import FaqJsonLd from "@/components/FaqJsonLd";
import {
  BASE_URL,
  CANCELLATION_NOTICE_DAYS,
  CONTACT,
  PRICING_PLANS,
  RESCHEDULE_NOTICE_HOURS,
  SERVICE_FACTS,
  TRIAL,
  TRIAL_OFFER,
  TUTOR_FACTS,
} from "@/lib/academyFacts";
import { ORGANIZATION_REF, WEBSITE_ID } from "@/lib/organizationSchema";
import { toWeeklyWorkload } from "@/lib/jsonLd";
import { PageCopyFaqs, PageCopySections } from "@/components/PageCopySections";
import { getPageCopy } from "@/lib/pageCopy";

export const revalidate = false;

const copy = getPageCopy("/female-quran-teacher-online");

const PAGE_URL = `${BASE_URL}/female-quran-teacher-online`;
const META_TITLE = copy.title;
const META_DESCRIPTION = copy.description;
const HERO_IMAGE = {
  src: "/marketing/female-hafiza-tutor.jpg",
  width: 1200,
  height: 800,
  alt: "A female Quran teacher guiding a young girl through a live one-to-one online Quran lesson on a laptop",
};
const CTA_LABEL = `Start ${TRIAL.classes} Free Trial Sessions`;
const AVAILABILITY_NOTE = "A female tutor is assigned subject to availability and confirmation before your trial.";
const WHATSAPP_TEXT =
  "Assalamu Alaikum. I would like to request a female Quran teacher and book a free trial. Please share female tutor availability for my time zone.";

export const metadata: Metadata = {
  title: { absolute: META_TITLE },
  description: META_DESCRIPTION,
  keywords: [
    "female quran teacher online",
    "online female quran tutor",
    "female quran teacher for kids",
    "female quran teacher for adults",
    "online quran classes with female teacher",
    "female quran tutor for sisters",
    "learn quran online with female teacher",
    "female quran teacher for beginners",
  ],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: META_TITLE,
    description: META_DESCRIPTION,
    url: PAGE_URL,
    type: "website",
    siteName: "NoorPath Academy",
    images: [{ url: HERO_IMAGE.src, width: HERO_IMAGE.width, height: HERO_IMAGE.height, alt: HERO_IMAGE.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title: META_TITLE,
    description: META_DESCRIPTION,
    images: [HERO_IMAGE.src],
  },
};

const timeLinks = [
  { href: "/locations/online-quran-classes-usa", label: "USA" },
  { href: "/locations/online-quran-classes-canada", label: "Canada" },
  { href: "/locations/online-quran-classes-uk", label: "UK" },
  { href: "/online-quran-classes/london", label: "London" },
  { href: "/online-quran-classes/birmingham", label: "Birmingham" },
  { href: "/online-quran-classes/bradford", label: "Bradford" },
  { href: "/online-quran-classes/manchester", label: "Manchester" },
  { href: "/locations/online-quran-classes-ireland", label: "Ireland (incl. Dublin)" },
  { href: "/locations/online-quran-classes-australia", label: "Australia" },
  { href: "/locations/online-quran-classes-new-zealand", label: "New Zealand" },
  { href: "/locations/online-quran-classes-germany", label: "Germany" },
  { href: "/locations/online-quran-classes-france", label: "France" },
  { href: "/locations/online-quran-classes-spain", label: "Spain" },
  { href: "/locations/online-quran-classes-uae", label: "UAE" },
  { href: "/locations/online-quran-classes-saudi-arabia", label: "Saudi Arabia" },
  { href: "/locations/online-quran-classes-qatar", label: "Qatar" },
  { href: "/locations/online-quran-classes-kuwait", label: "Kuwait" },
  { href: "/locations/online-quran-classes-oman", label: "Oman" },
  { href: "/locations/online-quran-classes-singapore", label: "Singapore" },
  { href: "/locations/online-quran-classes-hong-kong", label: "Hong Kong" },
  { href: "/locations/online-quran-classes-nigeria", label: "Nigeria" },
  { href: "/online-quran-classes/lagos", label: "Lagos" },
  { href: "/locations/online-quran-classes-nigeria", label: "Abuja" },
  { href: "/online-quran-classes/port-harcourt", label: "Port Harcourt" },
];


const portalFeatures = [
  { icon: <ClipboardCheck size={18} />, label: "Attendance for each class" },
  { icon: <BookOpen size={18} />, label: "Homework and quizzes" },
  { icon: <BarChart3 size={18} />, label: "Daily progress" },
  { icon: <MessageCircle size={18} />, label: "Teacher reports" },
];

const faqs = copy.faqs;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: copy.h1,
      description: META_DESCRIPTION,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": `${PAGE_URL}#service` },
      mainEntity: { "@id": `${PAGE_URL}#course` },
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${BASE_URL}${HERO_IMAGE.src}`,
        width: HERO_IMAGE.width,
        height: HERO_IMAGE.height,
      },
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Female Quran Teacher Online",
      description:
        "Live one-to-one online Quran lessons with a female tutor for girls, children and adult women, covering Noorani Qaida, Quran reading, Tajweed, Hifz, daily duas and Islamic studies. Female tutor assignment is subject to availability and confirmed before the trial. Online only.",
      provider: ORGANIZATION_REF,
      serviceType: "Online Quran Education",
      audience: [
        { "@type": "PeopleAudience", audienceType: "Parents of girls and young children" },
        { "@type": "PeopleAudience", audienceType: "Adult women learning Quran" },
      ],
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: PAGE_URL,
        availableLanguage: "English",
      },
      offers: {
        "@type": "Offer",
        name: TRIAL_OFFER,
        price: String(TRIAL.price),
        priceCurrency: TRIAL.priceCurrency,
        description: `${TRIAL_OFFER}; no credit card required; ${TRIAL.availabilityNote}`,
        url: `${PAGE_URL}#trial`,
      },
      termsOfService: `${BASE_URL}/terms-of-service`,
      url: PAGE_URL,
    },
    {
      // Same one-to-one programme and published plans as /pricing; instances derive from PRICING_PLANS.
      "@type": "Course",
      "@id": `${PAGE_URL}#course`,
      name: "Online Quran Classes with a Female Teacher",
      description:
        "One-to-one online Quran lessons with a female tutor, subject to availability: Noorani Qaida, Quran reading, Tajweed, Hifz, daily duas and Islamic studies.",
      url: PAGE_URL,
      provider: ORGANIZATION_REF,
      inLanguage: "en",
      isAccessibleForFree: false,
      teaches: ["Noorani Qaida", "Quran reading", "Tajweed", "Hifz"],
      hasCourseInstance: PRICING_PLANS.map((plan) => ({
        "@type": "CourseInstance",
        name: `${plan.name} — ${plan.sessionsPerWeek}x ${plan.sessionMinutes} min per week`,
        description: plan.description,
        courseMode: "online",
        courseWorkload: toWeeklyWorkload(plan.sessionsPerWeek, plan.sessionMinutes),
        instructor: ORGANIZATION_REF,
        location: { "@type": "VirtualLocation", url: PAGE_URL },
        offers: {
          "@type": "Offer",
          category: "Subscription",
          url: `${BASE_URL}/pricing`,
          availability: "https://schema.org/InStock",
        },
      })),
      offers: [
        {
          "@type": "Offer",
          name: TRIAL_OFFER,
          price: String(TRIAL.price),
          priceCurrency: TRIAL.priceCurrency,
          category: "Free trial",
          url: `${PAGE_URL}#trial`,
          availability: "https://schema.org/InStock",
        },
        ...PRICING_PLANS.map((plan) => ({
          "@type": "Offer",
          name: `${plan.name} plan`,
          category: "Subscription",
          url: `${BASE_URL}/pricing`,
          availability: "https://schema.org/InStock",
        })),
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
        { "@type": "ListItem", position: 2, name: "Female Quran Teacher Online", item: PAGE_URL },
      ],
    },
  ],
};

const chipLinkStyle = {
  fontSize: ".8rem",
  fontWeight: 600,
  color: "var(--emerald)",
  border: "1px solid var(--border)",
  borderRadius: 20,
  padding: "4px 12px",
  background: "#fff",
} as const;

export default function FemaleQuranTeacherPage() {
  const whatsappUrl = `${CONTACT.whatsappUrl}?text=${encodeURIComponent(WHATSAPP_TEXT)}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* Hero */}
      <div className="page-hero">
        <div className="max-w-[1200px] mx-auto px-4 page-hero-content">
          <nav aria-label="Breadcrumb" style={{ marginBottom: 18 }}>
            <Link href="/" style={{ color: "var(--gold-lt)", fontSize: ".85rem" }}>
              Home
            </Link>
            <span aria-hidden="true" style={{ color: "rgba(255,255,255,.4)", margin: "0 8px" }}>
              ›
            </span>
            <span aria-current="page" style={{ color: "rgba(255,255,255,.65)", fontSize: ".85rem" }}>
              Female Quran Teacher Online
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <span
                style={{
                  display: "inline-flex",
                  color: "var(--gold-lt)",
                  fontWeight: 700,
                  fontSize: ".8rem",
                  letterSpacing: ".8px",
                  textTransform: "uppercase",
                  marginBottom: 14,
                }}
              >
                Female Quran tutor requests
              </span>
              <h1 id="female-hero-title">{copy.h1}</h1>
              <p className="np-quick-answer" style={{ maxWidth: 610, marginBottom: 24 }}>{copy.answer}</p>

              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 24px", display: "grid", gap: 11 }}>
                {[
                  "Private one-to-one live lessons",
                  "Female tutor requests for children and sisters",
                  "Beginner-friendly, from the Arabic alphabet upward",
                  "Flexible scheduling in your own time zone",
                  `${TRIAL_OFFER} — no credit card`,
                ].map((item) => (
                  <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <CheckCircle
                      size={18}
                      aria-hidden="true"
                      style={{ color: "var(--gold-lt)", flexShrink: 0, marginTop: 2 }}
                    />
                    <span style={{ color: "rgba(255,255,255,.92)", fontSize: ".94rem", lineHeight: 1.55 }}>{item}</span>
                  </li>
                ))}
              </ul>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a href="#trial" className="btn-primary-np">
                  {copy.button}
                </a>
                <WhatsAppLink
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-np"
                  style={{ color: "#fff", borderColor: "rgba(255,255,255,.5)" }}
                >
                  <MessageCircle size={16} aria-hidden="true" /> Contact Us on WhatsApp
                </WhatsAppLink>
              </div>

              <p
                style={{
                  color: "rgba(255,255,255,.7)",
                  fontSize: ".8rem",
                  lineHeight: 1.6,
                  marginTop: 16,
                  maxWidth: 580,
                }}
              >
                {TUTOR_FACTS.femaleTutors} {AVAILABILITY_NOTE} NoorPath teaches online only and has no physical
                branches.
              </p>
            </div>

            <div
              id="trial"
              style={{
                background: "rgba(255,255,255,.07)",
                border: "1px solid rgba(255,255,255,.16)",
                borderRadius: 20,
                padding: "26px 24px",
                boxShadow: "0 24px 60px rgba(0,0,0,.35)",
                backdropFilter: "blur(6px)",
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
                <h2 style={{ color: "#fff", fontSize: "1.5rem", marginBottom: 5 }}>Request a Female Tutor</h2>
                <p style={{ color: "rgba(255,255,255,.7)", fontSize: ".84rem", lineHeight: 1.55 }}>
                  Mention &ldquo;female tutor&rdquo; in your message, with your time zone and the learner&apos;s level.
                </p>
              </div>
              <CTAForm idPrefix="female-hero-trial" formVariant="female-hero" />
            </div>
          </div>
        </div>
      </div>

      {/* Service facts */}
      <section style={{ padding: "28px 0", background: "var(--ivory)" }}>
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {SERVICE_FACTS.map((fact) => (
              <div key={fact.label} style={{ textAlign: "center", padding: "12px 8px" }}>
                <div style={{ color: "var(--emerald)", fontWeight: 800, fontSize: "1.25rem", marginBottom: 3 }}>
                  {fact.value}
                </div>
                <div style={{ color: "var(--muted)", fontSize: ".78rem" }}>{fact.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="max-w-[1200px] mx-auto px-4">
          <PageCopySections copy={copy} />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center" style={{ marginTop: 40 }}>
            <div style={{ position: "relative", aspectRatio: "3 / 2", borderRadius: 20, overflow: "hidden" }}>
              <Image
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
              />
            </div>
            <div>
              <h2 style={{ fontSize: "1.35rem", marginBottom: 10 }}>Lesson times in your country</h2>
              <p style={{ color: "var(--slate)", lineHeight: 1.75 }}>
                All lessons are online and use your local time. Choose your country or city for more about lesson times.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {timeLinks.map((link) => (
                  <Link key={link.href} href={link.href} style={chipLinkStyle}>
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Parent portal */}
      <section aria-labelledby="female-portal-heading" style={{ background: "var(--ivory)" }}>
        <div className="max-w-[1000px] mx-auto px-4">
          <span className="section-eyebrow">For parents</span>
          <h2 id="female-portal-heading" className="section-title">
            Parent progress and <em className="accent">communication</em>
          </h2>
          <p className="section-desc">
            Enrolled families get secure Parent Portal access for each child. Scheduling messages go through the
            parent or guardian using NoorPath&apos;s official email or WhatsApp.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3" style={{ listStyle: "none", padding: 0, margin: "0 0 20px" }}>
            {portalFeatures.map((feature) => (
              <li
                key={feature.label}
                style={{ display: "flex", alignItems: "center", gap: 10, fontSize: ".93rem", fontWeight: 600 }}
              >
                <span style={{ color: "var(--emerald)", display: "inline-flex" }} aria-hidden="true">
                  {feature.icon}
                </span>
                {feature.label}
              </li>
            ))}
          </ul>
          <ul style={{ paddingLeft: 18, margin: 0, display: "grid", gap: 6, color: "var(--muted)", fontSize: ".9rem", lineHeight: 1.6 }}>
            <li>{TUTOR_FACTS.rematch}</li>
            <li>
              A class can be moved with {RESCHEDULE_NOTICE_HOURS} hours&apos; notice, subject to tutor availability.
            </li>
            <li>
              Plans can be cancelled with {CANCELLATION_NOTICE_DAYS} days&apos; notice before the next billing date.{" "}
              <Link href="/safeguarding" style={{ color: "var(--emerald)", fontWeight: 600 }}>
                Read the safeguarding guidance for parents
              </Link>
              .
            </li>
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <div className="max-w-[900px] mx-auto px-4">
          <FaqJsonLd faqs={faqs} pageUrl={PAGE_URL} />
          <PageCopyFaqs copy={copy} />
        </div>
      </section>

      {/* Final CTA */}
      <section
        aria-labelledby="female-final-cta-heading"
        style={{ background: "linear-gradient(135deg, var(--emerald-dk, #0a3d32), var(--emerald, #0d5c4a))" }}
      >
        <div className="max-w-[1100px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2
                id="female-final-cta-heading"
                style={{ color: "#fff", fontSize: "clamp(1.6rem, 4vw, 2.2rem)", marginBottom: 12, lineHeight: 1.25 }}
              >
                Find a Comfortable Way to Learn the Quran Online
              </h2>
              <p style={{ color: "rgba(255,255,255,.82)", lineHeight: 1.7, marginBottom: 20 }}>
                Send a short enquiry and mention the female tutor request. {AVAILABILITY_NOTE} Then attend{" "}
                {TRIAL_OFFER} — no credit card needed.
              </p>
              <WhatsAppLink
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  background: "#25D366",
                  color: "#0b3d2e",
                  padding: "13px 22px",
                  borderRadius: 12,
                  fontWeight: 800,
                  textDecoration: "none",
                }}
              >
                <MessageCircle size={18} aria-hidden="true" /> Contact Us on WhatsApp
              </WhatsAppLink>
            </div>
            <div
              style={{
                background: "rgba(255,255,255,.07)",
                border: "1px solid rgba(255,255,255,.16)",
                borderRadius: 20,
                padding: "24px 22px",
              }}
            >
              <h3 style={{ color: "#fff", fontSize: "1.2rem", textAlign: "center", marginBottom: 14 }}>{CTA_LABEL}</h3>
              <CTAForm idPrefix="female-final-trial" formVariant="female-final" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
