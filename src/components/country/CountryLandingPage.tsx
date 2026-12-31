import LocalTrialPlanner from "@/components/LocalTrialPlanner";
import { getCountryLocalFacts } from "@/data/countryLocalFacts";
import { strengthenGeoTitle } from "@/lib/geoTitle";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, ChevronRight, Clock, MessageCircle, MessageSquare, Phone } from "lucide-react";
import CTAForm from "@/components/CTAForm";
import WhatsAppLink from "@/components/WhatsAppLink";
import FaqJsonLd from "@/components/FaqJsonLd";
import LocationConversionBar from "@/components/LocationConversionBar";
import CountryQuranClassesGuide from "@/components/CountryQuranClassesGuide";
import PlainCountryGuide, { plainText, richText } from "@/components/country/PlainCountryGuide";
import {
  BASE_URL,
  CONTACT,
  PRICING_PLANS,
  TRIAL,
  TRIAL_OFFER,
  TRUSTPILOT,
} from "@/lib/academyFacts";
import { ORGANIZATION_REF, WEBSITE_ID } from "@/lib/organizationSchema";
import { getCountryHubHreflang, getLocale, getOpenGraphLocale } from "@/lib/geoSeo";
import { toWeeklyWorkload } from "@/lib/jsonLd";
import { getCountryGuide } from "@/data/countryGuides";
import { plainCountryGuides } from "@/data/plainCountryGuides";
import { getCountryMarket, isSharedCountryFaq, type CountryContent } from "@/data/countryMarkets";
import { getLocation } from "@/data/locations";
import { getCitiesByCountrySlug, isCityIndexable } from "@/data/cities";
import { trustpilotReviews } from "@/data/trustpilotReviews";
import UkCountryPage from "@/components/country/UkCountryPage";
import AustraliaCountryPage from "@/components/country/AustraliaCountryPage";
import CanadaCountryPage from "@/components/country/CanadaCountryPage";
import GermanyCountryPage from "@/components/country/GermanyCountryPage";
import IrelandCountryPage from "@/components/country/IrelandCountryPage";
import KuwaitCountryPage from "@/components/country/KuwaitCountryPage";
import NetherlandsCountryPage from "@/components/country/NetherlandsCountryPage";
import BangladeshCountryPage from "@/components/country/BangladeshCountryPage";
import BelgiumCountryPage from "@/components/country/BelgiumCountryPage";
import DenmarkCountryPage from "@/components/country/DenmarkCountryPage";
import FinlandCountryPage from "@/components/country/FinlandCountryPage";
import FranceCountryPage from "@/components/country/FranceCountryPage";
import IndiaCountryPage from "@/components/country/IndiaCountryPage";
import IndonesiaCountryPage from "@/components/country/IndonesiaCountryPage";
import ItalyCountryPage from "@/components/country/ItalyCountryPage";
import MalaysiaCountryPage from "@/components/country/MalaysiaCountryPage";
import NigeriaCountryPage from "@/components/country/NigeriaCountryPage";
import NorwayCountryPage from "@/components/country/NorwayCountryPage";
import OmanCountryPage from "@/components/country/OmanCountryPage";
import PakistanCountryPage from "@/components/country/PakistanCountryPage";
import SingaporeCountryPage from "@/components/country/SingaporeCountryPage";
import SouthAfricaCountryPage from "@/components/country/SouthAfricaCountryPage";
import SpainCountryPage from "@/components/country/SpainCountryPage";
import SwedenCountryPage from "@/components/country/SwedenCountryPage";
import SwitzerlandCountryPage from "@/components/country/SwitzerlandCountryPage";
import TurkeyCountryPage from "@/components/country/TurkeyCountryPage";
import NewZealandCountryPage from "@/components/country/NewZealandCountryPage";
import QatarCountryPage from "@/components/country/QatarCountryPage";
import SaudiCountryPage from "@/components/country/SaudiCountryPage";
import UaeCountryPage from "@/components/country/UaeCountryPage";
import UsaCountryPage from "@/components/country/UsaCountryPage";

const CTA_LABEL = `Start ${TRIAL.classes} Free Trial Sessions`;

const COURSES = [
  { title: "Noorani Qaida", href: "/noorani-qaida" },
  { title: "Quran Reading", href: "/learn-quran-online" },
  { title: "Tajweed", href: "/learn-tajweed-online" },
  { title: "Hifz Quran", href: "/hifz-quran-online" },
  { title: "Daily Duas and Kalmas", href: "/courses/daily-duas-for-kids" },
  { title: "Islamic Studies", href: "/courses/islamic-studies-online" },
];

const cardStyle = {
  border: "1px solid var(--border)",
  borderRadius: 18,
  background: "#fff",
  padding: 24,
  boxShadow: "var(--shadow-sm)",
} as const;

const iconBadgeStyle = {
  width: 42,
  height: 42,
  borderRadius: 12,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  background: "rgba(13,92,74,.08)",
  color: "var(--emerald)",
  marginBottom: 12,
} as const;

const inlineLinkStyle = {
  color: "var(--emerald)",
  fontWeight: 700,
  display: "inline-flex",
  alignItems: "center",
  gap: 4,
  fontSize: ".9rem",
} as const;

const chipLinkStyle = {
  fontSize: ".82rem",
  fontWeight: 600,
  color: "var(--emerald)",
  border: "1px solid var(--border)",
  borderRadius: 20,
  padding: "6px 14px",
  background: "#fff",
} as const;

function pageUrl(slug: string): string {
  return `${BASE_URL}/locations/${slug}`;
}

/** "4 November 2026" → "2026-11-04", read as a calendar date (no time-zone shift). */
function isoFromReviewedDate(reviewedDate: string): string | undefined {
  const parsed = Date.parse(`${reviewedDate} 12:00 UTC`);
  return Number.isNaN(parsed) ? undefined : new Date(parsed).toISOString().slice(0, 10);
}

/** Metadata for a country landing page; throws if the country has no template content. */
export function countryLandingMetadata(slug: string): Metadata {
  const content = getCountryMarket(slug)?.content;
  if (!content) throw new Error(`No country landing content for ${slug}`);
  const url = pageUrl(slug);
  return {
    title: { absolute: strengthenGeoTitle(content.metaTitle) },
    description: content.metaDescription,
    alternates: { canonical: url, languages: getCountryHubHreflang() },
    robots: { index: true, follow: true },
    openGraph: {
      title: content.metaTitle,
      description: content.metaDescription,
      url,
      type: "website",
      locale: getOpenGraphLocale(slug),
      siteName: "NoorPath Academy",
      images: [
        {
          url: content.heroImage.src,
          width: content.heroImage.width,
          height: content.heroImage.height,
          alt: content.heroImage.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: content.metaTitle,
      description: content.metaDescription,
      images: [content.heroImage.src],
    },
  };
}

function buildJsonLd(slug: string, content: CountryContent, countryLabel: string) {
  const url = pageUrl(slug);
  const inLanguage = getLocale(slug);
  const countryGuide = content.guide === "country" ? getCountryGuide(slug) : undefined;
  const plainGuide = content.guide === "plain" ? plainCountryGuides[slug] : undefined;
  const article =
    plainGuide
      ? {
          headline: plainGuide.title,
          description: content.metaDescription,
          author: ORGANIZATION_REF,
          dateModified: isoFromReviewedDate(plainGuide.reviewedDate),
        }
      : countryGuide
        ? {
            headline: countryGuide.title,
            description: countryGuide.description,
            author: ORGANIZATION_REF,
            dateModified: isoFromReviewedDate(countryGuide.reviewedDate),
          }
        : undefined;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: content.h1,
        description: content.metaDescription,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": `${url}#service` },
        mainEntity: { "@id": `${url}#course` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        inLanguage,
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${BASE_URL}${content.heroImage.src}`,
          width: content.heroImage.width,
          height: content.heroImage.height,
        },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `Online Quran Classes in ${countryLabel}`,
        description: `Live one-to-one online Quran lessons for children and adults in ${countryLabel}: Noorani Qaida, Quran reading, Tajweed, Hifz, daily duas and Islamic studies, scheduled in the learner's local time after tutor matching. Delivered online only; NoorPath has no office in ${countryLabel}.`,
        provider: ORGANIZATION_REF,
        serviceType: "Online Quran Education",
        areaServed: { "@type": "Country", name: countryLabel },
        audience: [
          { "@type": "PeopleAudience", audienceType: `Parents of children learning Quran in ${countryLabel}` },
          { "@type": "PeopleAudience", audienceType: `Adult Quran learners in ${countryLabel}` },
        ],
        offers: {
          "@type": "Offer",
          name: TRIAL_OFFER,
          price: String(TRIAL.price),
          priceCurrency: TRIAL.priceCurrency,
          description: `${TRIAL_OFFER}; no credit card required; ${TRIAL.availabilityNote}`,
          url: `${url}#trial`,
        },
        termsOfService: `${BASE_URL}/terms-of-service`,
        url,
      },
      {
        // Instances and offers derive from PRICING_PLANS so lesson counts never drift from /pricing.
        "@type": "Course",
        "@id": `${url}#course`,
        name: `Online Quran Classes in ${countryLabel}`,
        description: `One-to-one online Quran lessons for children and adults in ${countryLabel}, covering Noorani Qaida, Quran reading, Tajweed, Hifz, daily duas and Islamic studies.`,
        url,
        provider: ORGANIZATION_REF,
        inLanguage,
        isAccessibleForFree: false,
        teaches: COURSES.map((course) => course.title),
        hasCourseInstance: PRICING_PLANS.map((plan) => ({
          "@type": "CourseInstance",
          name: `${plan.name} — ${plan.sessionsPerWeek}x ${plan.sessionMinutes} min per week`,
          description: plan.description,
          courseMode: "online",
          courseWorkload: toWeeklyWorkload(plan.sessionsPerWeek, plan.sessionMinutes),
          instructor: ORGANIZATION_REF,
          inLanguage,
          location: { "@type": "VirtualLocation", url },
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
            url: `${url}#trial`,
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
      ...(article
        ? [
            {
              "@type": "Article",
              "@id": `${url}#guide`,
              headline: article.headline,
              description: article.description,
              mainEntityOfPage: { "@id": `${url}#webpage` },
              author: article.author,
              publisher: ORGANIZATION_REF,
              ...(article.dateModified ? { dateModified: article.dateModified } : {}),
              inLanguage,
            },
          ]
        : []),
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: "Locations", item: `${BASE_URL}/locations` },
          { "@type": "ListItem", position: 3, name: `Online Quran Classes ${countryLabel}`, item: url },
        ],
      },
    ],
  };
}

function NorthAmericaPhoneLine() {
  if (!CONTACT.usaLineActive) return null;
  const linkStyle = { display: "inline-flex", alignItems: "center", gap: 6, color: "var(--gold-lt)", fontWeight: 700, fontSize: ".86rem" } as const;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px 16px", marginTop: 14 }}>
      <span style={{ color: "rgba(255,255,255,.7)", fontSize: ".82rem" }}>
        US &amp; Canada line ({CONTACT.usaAvailableHours}):
      </span>
      <a href={CONTACT.usaCallUrl} style={linkStyle}>
        <Phone size={15} aria-hidden="true" /> Call {CONTACT.usaPhoneDisplay}
      </a>
      <a href={CONTACT.usaSmsUrl} style={linkStyle}>
        <MessageSquare size={15} aria-hidden="true" /> Text / SMS
      </a>
    </div>
  );
}

export default async function CountryLandingPage({ slug }: { slug: string }) {
  const market = getCountryMarket(slug);
  const content = market?.content;
  if (!market || !content) throw new Error(`No country landing content for ${slug}`);
  const countryLabel = getLocation(slug)?.country ?? content.countryName;
  const allCityLinks = [
    ...content.cityLinks,
    ...getCitiesByCountrySlug(slug)
      .filter((c) => isCityIndexable(c.slug) && !content.cityLinks.some((l) => l.href === `/online-quran-classes/${c.slug}`))
      .map((c) => ({ label: c.city, href: `/online-quran-classes/${c.slug}` })),
  ];

  const countryGuide = content.guide === "country" ? getCountryGuide(slug) : undefined;
  const plainGuide = content.guide === "plain" ? plainCountryGuides[slug] : undefined;
  const reviewCountry = content.reviewCountry;
  const localReviews = reviewCountry ? trustpilotReviews.filter((review) => review.country.includes(reviewCountry)) : [];
  const whatsappUrl = `${CONTACT.whatsappUrl}?text=${encodeURIComponent(content.whatsappText)}`;
  const faqs = content.faqs.filter((faq) => !isSharedCountryFaq(faq));
  const jsonLd = buildJsonLd(slug, content, countryLabel);
  const url = pageUrl(slug);

  const ctaLabel = plainGuide ? `Book ${TRIAL.classes} Free Trial Lessons` : CTA_LABEL;
  // One zone (or one summer/winter pair) is already named in the intro; cards only help multi-zone countries.
  const showZoneCards = content.timeZones.length > 2;

  const structuredData = (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <FaqJsonLd faqs={faqs.map((faq) => ({ q: faq.q, a: plainText(faq.a) }))} pageUrl={url} />
    </>
  );
  const finalCta = (
    <section
      aria-labelledby="country-final-cta-heading"
      style={{ background: "linear-gradient(135deg, var(--emerald-dk, #0a3d32), var(--emerald, #0d5c4a))" }}
    >
      <div className="max-w-[1100px] mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 id="country-final-cta-heading" style={{ color: "#fff", fontSize: "clamp(1.6rem, 4vw, 2.2rem)", marginBottom: 12, lineHeight: 1.25 }}>
              Book from {content.countryName}
            </h2>
            <p style={{ color: "rgba(255,255,255,.82)", lineHeight: 1.7, marginBottom: 20 }}>
              {TRIAL_OFFER}, no card.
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
            {content.northAmericaLine && <NorthAmericaPhoneLine />}
          </div>
          <div style={{ background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.16)", borderRadius: 20, padding: "24px 22px" }}>
            <h3 style={{ color: "#fff", fontSize: "1.2rem", textAlign: "center", marginBottom: 14 }}>{ctaLabel}</h3>
            <CTAForm defaultCountry={content.formCountry} idPrefix="country-final-trial" formVariant="country-final" />
          </div>
        </div>
      </div>
    </section>
  );

  if (slug === "online-quran-classes-uk" && plainGuide) {
    return (
      <>
        {structuredData}
        <UkCountryPage
          content={content}
          guide={plainGuide}
          timezone={getLocation(slug)?.timezone ?? "UK time"}
          ctaLabel={ctaLabel}
          whatsappUrl={whatsappUrl}
          courses={COURSES.slice(0, 4)}
          cityLinks={allCityLinks}
          facts={getCountryLocalFacts(slug)}
          faqs={faqs}
        />
        <LocationConversionBar whatsappText={content.whatsappText} />
      </>
    );
  }

  const photoPage = {
    content,
    countryLabel,
    timezone: getLocation(slug)?.timezone ?? "your city’s time zone",
    ctaLabel,
    whatsappUrl,
    courses: COURSES.slice(0, 4),
    cityLinks: allCityLinks,
    facts: getCountryLocalFacts(slug),
    faqs,
  };
  const photoView =
    slug === "online-quran-classes-usa" && plainGuide ? <UsaCountryPage {...photoPage} guide={plainGuide} />
    : slug === "online-quran-classes-canada" && countryGuide ? <CanadaCountryPage {...photoPage} guide={countryGuide} />
    : slug === "online-quran-classes-australia" && countryGuide ? <AustraliaCountryPage {...photoPage} guide={countryGuide} />
    : slug === "online-quran-classes-uae" && countryGuide ? <UaeCountryPage {...photoPage} guide={countryGuide} reviews={localReviews} />
    : slug === "online-quran-classes-saudi-arabia" && countryGuide ? <SaudiCountryPage {...photoPage} guide={countryGuide} />
    : slug === "online-quran-classes-germany" && countryGuide ? <GermanyCountryPage {...photoPage} guide={countryGuide} />
    : slug === "online-quran-classes-ireland" && countryGuide ? <IrelandCountryPage {...photoPage} guide={countryGuide} />
    : slug === "online-quran-classes-qatar" && countryGuide ? <QatarCountryPage {...photoPage} guide={countryGuide} />
    : slug === "online-quran-classes-kuwait" && countryGuide ? <KuwaitCountryPage {...photoPage} guide={countryGuide} />
    : slug === "online-quran-classes-new-zealand" && countryGuide ? <NewZealandCountryPage {...photoPage} guide={countryGuide} />
    : slug === "online-quran-classes-netherlands" && countryGuide ? <NetherlandsCountryPage {...photoPage} guide={countryGuide} />
    : slug === "online-quran-classes-bangladesh" && countryGuide ? <BangladeshCountryPage {...photoPage} guide={countryGuide} />
    : slug === "online-quran-classes-belgium" && countryGuide ? <BelgiumCountryPage {...photoPage} guide={countryGuide} />
    : slug === "online-quran-classes-denmark" && countryGuide ? <DenmarkCountryPage {...photoPage} guide={countryGuide} />
    : slug === "online-quran-classes-finland" && countryGuide ? <FinlandCountryPage {...photoPage} guide={countryGuide} />
    : slug === "online-quran-classes-france" && countryGuide ? <FranceCountryPage {...photoPage} guide={countryGuide} />
    : slug === "online-quran-classes-india" && countryGuide ? <IndiaCountryPage {...photoPage} guide={countryGuide} />
    : slug === "online-quran-classes-indonesia" && countryGuide ? <IndonesiaCountryPage {...photoPage} guide={countryGuide} />
    : slug === "online-quran-classes-italy" && countryGuide ? <ItalyCountryPage {...photoPage} guide={countryGuide} />
    : slug === "online-quran-classes-malaysia" && countryGuide ? <MalaysiaCountryPage {...photoPage} guide={countryGuide} />
    : slug === "online-quran-classes-nigeria" && countryGuide ? <NigeriaCountryPage {...photoPage} guide={countryGuide} />
    : slug === "online-quran-classes-norway" && countryGuide ? <NorwayCountryPage {...photoPage} guide={countryGuide} />
    : slug === "online-quran-classes-oman" && countryGuide ? <OmanCountryPage {...photoPage} guide={countryGuide} />
    : slug === "online-quran-classes-pakistan" && countryGuide ? <PakistanCountryPage {...photoPage} guide={countryGuide} reviews={localReviews} />
    : slug === "online-quran-classes-singapore" && countryGuide ? <SingaporeCountryPage {...photoPage} guide={countryGuide} />
    : slug === "online-quran-classes-south-africa" && countryGuide ? <SouthAfricaCountryPage {...photoPage} guide={countryGuide} />
    : slug === "online-quran-classes-spain" && countryGuide ? <SpainCountryPage {...photoPage} guide={countryGuide} />
    : slug === "online-quran-classes-sweden" && countryGuide ? <SwedenCountryPage {...photoPage} guide={countryGuide} />
    : slug === "online-quran-classes-switzerland" && countryGuide ? <SwitzerlandCountryPage {...photoPage} guide={countryGuide} />
    : slug === "online-quran-classes-turkey" && countryGuide ? <TurkeyCountryPage {...photoPage} guide={countryGuide} />
    : null;
  if (photoView) {
    return (
      <>
        {structuredData}
        {photoView}
        <LocationConversionBar whatsappText={content.whatsappText} />
      </>
    );
  }

  return (
    <>
      {structuredData}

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
            <Link href="/locations" style={{ color: "var(--gold-lt)", fontSize: ".85rem" }}>
              Locations
            </Link>
            <span aria-hidden="true" style={{ color: "rgba(255,255,255,.4)", margin: "0 8px" }}>
              ›
            </span>
            <span aria-current="page" style={{ color: "rgba(255,255,255,.65)", fontSize: ".85rem" }}>
              {countryLabel}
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
                {content.eyebrow}
              </span>
              <h1 id="country-hero-title">{content.h1}</h1>
              <p style={{ maxWidth: 610, marginBottom: 24 }}>{content.hook}</p>

              <p style={{ display: "flex", alignItems: "flex-start", gap: 10, margin: "0 0 24px", color: "rgba(255,255,255,.92)", fontSize: ".94rem", lineHeight: 1.55 }}>
                <CheckCircle size={18} aria-hidden="true" style={{ color: "var(--gold-lt)", flexShrink: 0, marginTop: 2 }} />
                {content.scheduleBullet}
              </p>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a href="#trial" className="btn-primary-np">
                  {ctaLabel}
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
              {content.northAmericaLine && <NorthAmericaPhoneLine />}

              <p style={{ color: "rgba(255,255,255,.65)", fontSize: ".78rem", lineHeight: 1.6, marginTop: 16, maxWidth: 580 }}>
                {content.hideNoOfficeNote
                  ? "Lessons are live over video."
                  : `NoorPath teaches online only and has no office in ${content.countryName}.`}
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
                <h2 style={{ color: "#fff", fontSize: "1.5rem", marginBottom: 5 }}>Book Your Free Trial</h2>
                <p style={{ color: "rgba(255,255,255,.8)", fontSize: ".84rem", lineHeight: 1.55 }}>{TRIAL_OFFER}, no card</p>
              </div>
              <CTAForm defaultCountry={content.formCountry} idPrefix="country-hero-trial" formVariant="country-hero" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick answer + why online */}
      <section aria-labelledby={plainGuide ? "country-quick-answer" : "country-why-heading"}>
        <div className="max-w-[1200px] mx-auto px-4">
          <div
            className="np-quick-answer"
            style={{
              background: "rgba(10,110,79,.06)",
              borderLeft: "4px solid var(--emerald)",
              borderRadius: 12,
              padding: "20px 24px",
              marginBottom: plainGuide ? 0 : 40,
            }}
          >
            <h2 id="country-quick-answer" style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: 6 }}>{content.quickAnswer.q}</h2>
            <p style={{ margin: 0, color: "var(--slate)", lineHeight: 1.75 }}>{content.quickAnswer.a}</p>
          </div>

          {!plainGuide && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center" style={{ marginBottom: 36 }}>
            <div>
              <span className="section-eyebrow">Learning from home</span>
              <h2 id="country-why-heading" className="section-title">
                Why families in {content.countryName} choose <em className="accent">online Quran learning</em>
              </h2>
              <p className="section-desc">
                {content.whyIntro} See how{" "}
                <Link href="/online-quran-classes" style={{ color: "var(--emerald)", fontWeight: 600 }}>
                  online Quran classes
                </Link>
                {" "}work.
              </p>
            </div>
            <div style={{ position: "relative", aspectRatio: "3 / 2", borderRadius: 20, overflow: "hidden" }}>
              <Image src={content.heroImage.src} alt={content.heroImage.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" style={{ objectFit: "cover" }} />
            </div>
          </div>
          )}
        </div>
      </section>

      {plainGuide && (
        <section id="country-guide" style={{ background: "var(--ivory)" }}>
          <div className="max-w-[1000px] mx-auto px-4">
            <PlainCountryGuide guide={plainGuide} />
          </div>
        </section>
      )}

      {/* Time zones */}
      <section aria-labelledby="country-timezones-heading" style={{ background: "var(--ivory)" }}>
        <div className="max-w-[1200px] mx-auto px-4">
          <h2 id="country-timezones-heading" className="section-title">
            Class times in <em className="accent">{content.countryName}</em>
          </h2>
          {!plainGuide && (
            <p className="section-desc" style={{ maxWidth: 760 }}>
              {content.timeZonesIntro}
            </p>
          )}
          <LocalTrialPlanner country={content.countryName} timezone={getLocation(slug)?.timezone ?? "your city’s time zone"} />
          {showZoneCards && !plainGuide && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {content.timeZones.map((tz) => (
              <div key={tz.zone} style={{ ...cardStyle, padding: 20 }}>
                <span style={iconBadgeStyle} aria-hidden="true">
                  <Clock size={20} />
                </span>
                <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: 4 }}>{tz.zone}</h3>
                <p style={{ color: "var(--muted)", fontSize: ".88rem", lineHeight: 1.6, margin: 0 }}>{tz.detail}</p>
              </div>
            ))}
          </div>
          )}
          {!plainGuide && (
          <div style={{ ...cardStyle, marginTop: 20, background: "rgba(201,146,42,.06)" }}>
          {showZoneCards && (
              <p style={{ color: "var(--muted)", fontSize: ".92rem", lineHeight: 1.7, margin: "0 0 8px" }}>{content.clockNote}</p>
            )}
            <p style={{ color: "var(--muted)", fontSize: ".92rem", lineHeight: 1.7, margin: 0 }}>{content.schoolWeek}</p>
          </div>
          )}
          {allCityLinks.length > 0 && (
            <div style={{ marginTop: 20 }}>
              <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: 10 }}>City scheduling notes</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {allCityLinks.map((city) => (
                  <Link key={city.href} href={city.href} style={chipLinkStyle}>
                    {city.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
          {content.localNotes && content.localNotes.length > 0 && (
            <div style={{ marginTop: 28 }}>
              <h3 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: 12 }}>Notes for families in {content.countryName}</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {content.localNotes.map((note) => (
                  <div key={note.title} style={{ ...cardStyle, padding: 20 }}>
                    <h4 style={{ fontSize: ".98rem", fontWeight: 700, marginBottom: 6 }}>{note.title}</h4>
                    <p style={{ color: "var(--muted)", fontSize: ".88rem", lineHeight: 1.65, margin: note.link ? "0 0 10px" : 0 }}>{note.body}</p>
                    {note.link && (
                      <Link href={note.link.href} style={inlineLinkStyle}>
                        {note.link.label} <ChevronRight size={16} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Fees, policies and reviews: details live on their own pages, so they are linked, not repeated here */}
      <section aria-labelledby="country-policy-heading">
        <div className="max-w-[1000px] mx-auto px-4">
          <h2 id="country-policy-heading" className="section-title">
            Courses <em className="accent">and policies</em>
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {COURSES.slice(0, 4).map((course) => (
              <Link key={course.title} href={course.href} style={chipLinkStyle}>
                {course.title}
              </Link>
            ))}
            <Link href="/online-quran-classes-for-kids" style={chipLinkStyle}>Kids</Link>
            <Link href="/online-quran-classes-for-adults" style={chipLinkStyle}>Adults</Link>
            <Link href="/female-quran-teacher-online" style={chipLinkStyle}>Female teacher</Link>
            <Link href="/pricing" style={chipLinkStyle}>Fees</Link>
            <Link href="/refund-policy" style={chipLinkStyle}>Refunds</Link>
            <Link href="/safeguarding" style={chipLinkStyle}>Safeguarding</Link>
            <Link href="/our-tutors" style={chipLinkStyle}>Our tutors</Link>
            <a href={TRUSTPILOT.url} target="_blank" rel="noopener noreferrer" style={chipLinkStyle}>
              Trustpilot {TRUSTPILOT.score}/5 ({TRUSTPILOT.reviewCount} reviews)
            </a>
          </div>
          {localReviews.length > 0 && (
            <div style={{ marginTop: 28 }}>
              <h3 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: 12 }}>
                Reviews from families in {content.countryName}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {localReviews.map((review) => (
                  <figure key={review.name} style={{ ...cardStyle, padding: 20, margin: 0 }}>
                    <div aria-label={`${review.stars} out of 5 stars`} style={{ color: "#007f55", letterSpacing: 2, marginBottom: 8 }}>
                      {"★".repeat(review.stars)}
                    </div>
                    <blockquote style={{ margin: "0 0 10px", color: "var(--slate)", fontSize: ".92rem", lineHeight: 1.7 }}>
                      &ldquo;{review.text}&rdquo;
                    </blockquote>
                    <figcaption style={{ fontSize: ".84rem", color: "var(--muted)" }}>
                      <strong style={{ color: "var(--charcoal)" }}>{review.name}</strong> · {review.country} · {review.date} ·{" "}
                      <a href={TRUSTPILOT.url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--emerald)" }}>
                        Trustpilot
                      </a>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Long-form guide */}
      {countryGuide && (
        <section id="country-guide" style={{ background: "var(--ivory)" }}>
          <div className="max-w-[1000px] mx-auto px-4">
            <CountryQuranClassesGuide guide={countryGuide} eyebrow={`Guide for families in ${content.countryName}`} />
          </div>
        </section>
      )}

      {/* Local facts (sourced) */}
      {getCountryLocalFacts(slug).length > 0 && (
        <section aria-labelledby="country-facts-heading">
          <div className="max-w-[900px] mx-auto px-4">
            <span className="section-eyebrow">Local facts</span>
            <h2 id="country-facts-heading" className="section-title">
              Planning Quran lessons in {content.countryName}: <em className="accent">facts from official sources</em>
            </h2>
            <ul style={{ listStyle: "none", padding: 0, margin: "16px 0 0", display: "grid", gap: 12 }}>
              {getCountryLocalFacts(slug).map((f) => (
                <li key={f.text} style={{ background: "#fff", border: "1px solid var(--border, #e2e8f0)", borderRadius: 12, padding: "14px 18px", lineHeight: 1.7 }}>
                  {f.text}{" "}
                  <a href={f.url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--emerald)", fontSize: ".85rem" }}>
                    ({f.source}, {f.year})
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section aria-labelledby="country-faq-heading">
        <div className="max-w-[900px] mx-auto px-4">
          <span className="section-eyebrow">FAQ</span>
          <h2 id="country-faq-heading" className="section-title">
            Online Quran classes in {content.countryName}: <em className="accent">common questions</em>
          </h2>
          <div style={{ display: "grid", gap: 12, marginTop: 8 }}>
            {faqs.map((faq) => (
              <details key={faq.q} style={{ ...cardStyle, padding: "18px 22px" }}>
                <summary style={{ cursor: "pointer", listStyle: "revert" }}>
                  <h3 style={{ display: "inline", fontSize: "1rem", fontWeight: 700 }}>{faq.q}</h3>
                </summary>
                <p style={{ color: "var(--muted)", fontSize: ".93rem", lineHeight: 1.7, margin: "10px 0 0" }}>{richText(faq.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {finalCta}

      <LocationConversionBar whatsappText={content.whatsappText} />
    </>
  );
}
