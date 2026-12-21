import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { cities, getCity, getCityKeywords, isCityIndexable } from "@/data/cities";
import { getCityLandingPageData, isRebuiltCity } from "@/data/cityLandingPages";
import RebuiltCityView from "@/components/RebuiltCityView";
import { getDisplayRates } from "@/lib/currency/rates";
import { getCountryMarket } from "@/data/countryMarkets";
import { getCityGuide } from "@/data/cityGuides";
import { getLocation } from "@/data/locations";
import { CONTACT, FAMILY_DISCOUNTS, PRICING_PLANS, TRIAL } from "@/lib/academyFacts";
import { ORGANIZATION_REF } from "@/lib/organizationSchema";
import { strengthenGeoTitle } from "@/lib/geoTitle";
import { getCurrencyNote, getLocale, getOpenGraphLocale } from "@/lib/geoSeo";
import { toWeeklyWorkload } from "@/lib/jsonLd";
import { CheckCircle, Clock, MapPin, Shield, BookOpen, Users } from "lucide-react";
import CTAForm from "@/components/CTAForm";
import WhatsAppLink from "@/components/WhatsAppLink";
import CountryQuranClassesGuide from "@/components/CountryQuranClassesGuide";
import FaqJsonLd from "@/components/FaqJsonLd";
import LocationConversionBar from "@/components/LocationConversionBar";
import LocationHeroCtaCard from "@/components/LocationHeroCtaCard";

interface Props {
  params: Promise<{ city: string }>;
}

export const dynamicParams = false;
export const revalidate = false;

export async function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  const c = getCity(city);
  if (!c) return {};
  if (isRebuiltCity(c.slug)) {
    const rebuilt = getCityLandingPageData(c.slug)!;
    return {
      title: {
        absolute: strengthenGeoTitle(rebuilt.metaTitle),
      },
      description: rebuilt.metaDescription,
      keywords: [rebuilt.primaryKeyword, ...rebuilt.secondaryKeywords, ...getCityKeywords(c)],
      alternates: {
        canonical: isCityIndexable(c.slug)
          ? `https://www.noorpath.online/online-quran-classes/${c.slug}`
          : `https://www.noorpath.online/locations/${c.countrySlug}`,
      },
      ...(isCityIndexable(c.slug) ? {} : { robots: { index: false, follow: true } }),
      openGraph: {
        title: strengthenGeoTitle(rebuilt.metaTitle),
        description: rebuilt.metaDescription,
        url: `https://www.noorpath.online/online-quran-classes/${c.slug}`,
        locale: getOpenGraphLocale(c.countrySlug),
        images: [{ url: "/marketing/family-evening-quran.jpg", width: 1200, height: 800, alt: rebuilt.primaryKeyword }],
      },
      twitter: {
        card: "summary_large_image",
        title: rebuilt.metaTitle,
        description: rebuilt.metaDescription,
        images: ["/marketing/family-evening-quran.jpg"],
      },
    };
  }

  const guide = getCityGuide(c.slug);
  const oneToOne = getLocale(c.countrySlug) === "en-US" ? "1-on-1" : "1-to-1";
  const description =
    guide?.description ??
    `Online Quran classes in ${c.city} for kids and adults — live ${oneToOne} Noorani Qaida, Tajweed and Hifz lessons. Request a preferred ${c.timezone} time, subject to tutor matching.`;
  const indexable = isCityIndexable(c.slug);
  // Thin template cities: noindex + canonical to country hub so Google consolidates signals
  // away from near-duplicate city URLs (GSC still shows pre-noindex crawls until recrawl).
  const canonical = indexable
    ? `https://www.noorpath.online/online-quran-classes/${c.slug}`
    : `https://www.noorpath.online/locations/${c.countrySlug}`;
  return {
    title: {
      absolute: strengthenGeoTitle(`Online Quran Classes in ${c.city} — Live 1-on-1`),
    },
    description,
    keywords: getCityKeywords(c),
    alternates: { canonical },
    ...(indexable ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      title: `Online Quran Classes in ${c.city} — Live 1-on-1 | NoorPath Academy`,
      description: `Live 1-on-1 online Quran classes for families in ${c.city} with NoorPath Academy. ${c.timezone} lesson windows for kids and adults, plus 3 free 30-minute trial sessions.`,
      url: `https://www.noorpath.online/online-quran-classes/${c.slug}`,
      locale: getOpenGraphLocale(c.countrySlug),
      images: [{ url: "/marketing/family-evening-quran.jpg", width: 1200, height: 800, alt: `Online Quran Classes ${c.city}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `Online Quran Classes in ${c.city} | NoorPath Academy`,
      description: `Request live 1-on-1 online Quran lessons in ${c.city} with NoorPath Academy. 3 free 30-minute trial classes, no credit card required.`,
      images: ["/marketing/family-evening-quran.jpg"],
    },
  };
}

export default async function CityPage({ params }: Props) {
  const { city } = await params;
  const c = getCity(city);
  if (!c) notFound();

  const country = getLocation(c.countrySlug);
  const siblingCities = cities
    .filter(
      (x) =>
        x.countrySlug === c.countrySlug &&
        x.slug !== c.slug &&
        isCityIndexable(x.slug),
    )
    .slice(0, 2);
  const indexable = isCityIndexable(c.slug);
  const locale = getLocale(c.countrySlug);
  const currencyNote = getCurrencyNote(c.countrySlug);
  const cityGuide = getCityGuide(c.slug);
  const memorisation = locale === "en-US" ? "memorization" : "memorisation";
  const waText = encodeURIComponent(
    `Assalamu Alaikum, I want to book the free Quran trial sessions for my family in ${c.city}. Please share tutor availability for ${c.timezone}.`
  );

  const faqs = [
    {
      q: `Are there online Quran classes for kids in ${c.city}?`,
      a: `Yes. NoorPath offers live 1-on-1 online classes covering Noorani Qaida, Tajweed, short surahs, duas and optional Hifz. Request a ${c.timezone} lesson time; tutor availability is confirmed after matching.`,
    },
    {
      q: `How much do online Quran classes cost in ${c.city}?`,
      a: `The ${PRICING_PLANS[0].name} plan is $${PRICING_PLANS[0].monthlyPriceUsd}/month for ${PRICING_PLANS[0].sessionsPerMonth} ${PRICING_PLANS[0].sessionMinutes}-minute sessions. The ${TRIAL.classes} ${TRIAL.durationMinutes}-minute trial sessions are free, with no credit card required. Published family discounts are ${FAMILY_DISCOUNTS.map(({ siblings, discountPercent }) => `${siblings}: ${discountPercent}%`).join(", ")}.`,
    },
    {
      q: `Do you have a female Quran teacher for daughters in ${c.city}?`,
      a: `You can request a female tutor for a learner in ${c.city}. Female tutor and ${c.timezone} availability are subject to matching.`,
    },
    {
      q: `What times can I request for after-school Quran classes in ${c.city}?`,
      a: `You can request a weekday evening or weekend time in ${c.timezone}. A recurring lesson time is confirmed after a suitable tutor is matched.`,
    },
    {
      q: `Can beginners start Noorani Qaida online in ${c.city}?`,
      a: `Absolutely. Complete beginners — kids and adults — start with Noorani Qaida (Arabic letters, sounds, joining) before Quran reading. A live tutor corrects pronunciation in real time.`,
    },
    {
      q: `How does online Quran learning compare with a local madrasa in ${c.city}?`,
      a: `A 1-on-1 online lesson offers dedicated recitation time and avoids travel, while a local madrasa may offer in-person community learning. Families can choose either format or combine them according to their needs.`,
    },
  ];

  const pageUrl = `https://www.noorpath.online/online-quran-classes/${c.slug}`;
  const courseId = `${pageUrl}#course`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `Online Quran Classes in ${c.city}`,
        description: `NoorPath Academy offers live 1-on-1 online Quran lessons for learners in ${c.city}, ${c.country}. Tutor and timezone availability are confirmed after matching.`,
        provider: ORGANIZATION_REF,
        areaServed: { "@type": "City", name: c.city, containedInPlace: { "@type": "Country", name: c.country } },
        serviceType: "Online Quran Education",
        inLanguage: locale,
        url: `https://www.noorpath.online/online-quran-classes/${c.slug}`,
        offers: {
          "@type": "Offer",
          price: String(TRIAL.price),
          priceCurrency: TRIAL.priceCurrency,
          description: `${TRIAL.durationMinutes}-minute trial; no credit card required`,
        },
      },
      // Page-level Course is emitted only for indexable cities. Thin template cities are
      // noindex + canonicalised to the country hub, so giving them their own Course entity
      // would scale near-duplicate markup across URLs that should not rank on their own.
      ...(indexable
        ? [
            {
              "@type": "Course",
              "@id": courseId,
              name: `Online Quran Classes in ${c.city}`,
              description: `Live 1-on-1 online Quran lessons for learners in ${c.city}, ${c.country}: Noorani Qaida for beginners, Quran reading, Tajweed, Hifz and Arabic, scheduled in ${c.timezone} with tutor matching confirmed after the request.`,
              url: pageUrl,
              provider: ORGANIZATION_REF,
              inLanguage: locale,
              courseMode: "online",
              isAccessibleForFree: false,
              teaches: [
                "Noorani Qaida",
                "Quran reading",
                "Tajweed rules",
                `Hifz (Quran ${memorisation})`,
                "Arabic language",
              ],
              audience: [
                { "@type": "Audience", audienceType: "Parents" },
                { "@type": "Audience", audienceType: "Adult learners" },
              ],
              hasCourseInstance: PRICING_PLANS.map((plan) => ({
                "@type": "CourseInstance",
                name: `${plan.name} — ${plan.sessionsPerWeek}x ${plan.sessionMinutes} min per week`,
                description: plan.description,
                courseMode: "online",
                courseWorkload: toWeeklyWorkload(plan.sessionsPerWeek, plan.sessionMinutes),
                instructor: ORGANIZATION_REF,
                inLanguage: locale,
                location: { "@type": "VirtualLocation", url: pageUrl },
                offers: {
                  "@type": "Offer",
                  price: String(plan.monthlyPriceUsd),
                  priceCurrency: "USD",
                  category: "Subscription",
                  url: "https://www.noorpath.online/pricing",
                  availability: "https://schema.org/InStock",
                },
              })),
              offers: [
                {
                  "@type": "Offer",
                  name: `Free ${TRIAL.durationMinutes}-minute trial`,
                  price: String(TRIAL.price),
                  priceCurrency: TRIAL.priceCurrency,
                  category: "Free trial",
                  description: `${TRIAL.durationMinutes}-minute trial; no credit card required`,
                  availability: "https://schema.org/InStock",
                },
                ...PRICING_PLANS.map((plan) => ({
                  "@type": "Offer",
                  name: `${plan.name} plan`,
                  price: String(plan.monthlyPriceUsd),
                  priceCurrency: "USD",
                  category: "Subscription",
                  url: "https://www.noorpath.online/pricing",
                  availability: "https://schema.org/InStock",
                })),
              ],
            },
          ]
        : []),
      {
        "@type": "WebPage",
        name: `Online Quran Classes in ${c.city}`,
        url: pageUrl,
        inLanguage: locale,
        isPartOf: { "@type": "WebSite", url: "https://www.noorpath.online" },
        ...(indexable
          ? {
              mainEntity: { "@id": courseId },
              speakable: {
                "@type": "SpeakableSpecification",
                cssSelector: ["#city-hero-title"],
              },
            }
          : {}),
      },
      ...(cityGuide
        ? [
            {
              "@type": "Article",
              headline: cityGuide.title,
              description: cityGuide.description,
              mainEntityOfPage: `https://www.noorpath.online/online-quran-classes/${c.slug}`,
              author: ORGANIZATION_REF,
              publisher: ORGANIZATION_REF,
              dateModified: "2026-07-15",
              inLanguage: locale,
              about: {
                "@type": "Service",
                name: `Online Quran Classes in ${c.city}`,
              },
            },
          ]
        : []),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.noorpath.online" },
          { "@type": "ListItem", position: 2, name: "Locations", item: "https://www.noorpath.online/locations" },
          { "@type": "ListItem", position: 3, name: c.country, item: `https://www.noorpath.online/locations/${c.countrySlug}` },
          { "@type": "ListItem", position: 4, name: c.city, item: `https://www.noorpath.online/online-quran-classes/${c.slug}` },
        ],
      },
    ],
  };

  const isNorthAmerica =
    CONTACT.usaLineActive &&
    (c.countrySlug === "online-quran-classes-usa" ||
      c.countrySlug === "online-quran-classes-canada");

  if (isRebuiltCity(c.slug)) {
    const rebuilt = getCityLandingPageData(c.slug)!;
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <RebuiltCityView
          data={rebuilt}
          pageUrl={pageUrl}
          rates={await getDisplayRates()}
          currency={getCountryMarket(rebuilt.countrySlug)?.currency ?? "USD"}
        />
      </>
    );
  }

  return (
    <>
      {indexable && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      )}

      <div className="page-hero">
        <div className="max-w-[1200px] mx-auto px-4 page-hero-content">
          <nav aria-label="Breadcrumb" style={{ marginBottom: 16 }}>
            <Link href="/" style={{ color: "var(--gold-lt)", fontSize: ".85rem" }}>Home</Link>
            <span style={{ color: "rgba(255,255,255,.4)", margin: "0 8px" }}>›</span>
            <Link href="/locations" style={{ color: "var(--gold-lt)", fontSize: ".85rem" }}>Locations</Link>
            <span style={{ color: "rgba(255,255,255,.4)", margin: "0 8px" }}>›</span>
            <Link href={`/locations/${c.countrySlug}`} style={{ color: "var(--gold-lt)", fontSize: ".85rem" }}>{c.country}</Link>
            <span style={{ color: "rgba(255,255,255,.4)", margin: "0 8px" }}>›</span>
            <span style={{ color: "rgba(255,255,255,.6)", fontSize: ".85rem" }}>{c.city}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <div style={{ fontSize: "2.8rem", marginBottom: 8 }}>{c.flag}</div>
              <h1 id="city-hero-title" style={{ marginBottom: 12 }}>Online Quran Classes in {c.city}</h1>
              <p style={{ maxWidth: 560, marginBottom: 0 }}>
                Live 1-on-1 Quran tutors for kids &amp; adults in {c.city} — Noorani Qaida, Tajweed, Hifz and female teachers,
                with {c.timezone} scheduling subject to tutor matching.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 16 }}>
                {[
                  "✓ Live 1-on-1 classes from $29/mo",
                  "✓ Free 30-min trial — no credit card required",
                  "✓ Parent Portal to track homework & progress",
                ].map((b) => (
                  <div key={b} style={{ color: "#fff", fontSize: ".92rem", fontWeight: 500 }}>{b}</div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap" }}>
                {[
                  { icon: "🕐", label: c.timezone },
                  { icon: "💻", label: "Remote online lessons" },
                  { icon: "💻", label: "Online only" },
                ].map((item) => (
                  <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,.1)", borderRadius: 20, padding: "6px 14px", fontSize: ".82rem", color: "rgba(255,255,255,.9)" }}>
                    <span>{item.icon}</span> {item.label}
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 22, alignItems: "center" }}>
                <a href="#trial" className="btn-primary-np">Book Free Trial →</a>
                {isNorthAmerica ? (
                  <>
                    <a
                      href={CONTACT.usaCallUrl}
                      className="btn-outline-np"
                      style={{ color: "#fff", borderColor: "rgba(255,255,255,.5)", textDecoration: "none" }}
                    >
                      📞 Call {CONTACT.usaPhoneDisplay}
                    </a>
                    <a
                      href={CONTACT.usaSmsUrl}
                      className="btn-outline-np"
                      style={{ color: "var(--gold-lt)", borderColor: "rgba(201,146,42,.6)", textDecoration: "none" }}
                    >
                      💬 Text / SMS
                    </a>
                    <WhatsAppLink
                      href={`${CONTACT.whatsappUrl}?text=${waText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline-np"
                      style={{ color: "rgba(255,255,255,.85)", borderColor: "rgba(255,255,255,.3)", fontSize: ".82rem" }}
                    >
                      WhatsApp
                    </WhatsAppLink>
                  </>
                ) : (
                  <WhatsAppLink
                    href={`${CONTACT.whatsappUrl}?text=${waText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-np"
                    style={{ color: "#fff", borderColor: "rgba(255,255,255,.5)" }}
                  >
                    WhatsApp Us
                  </WhatsAppLink>
                )}
              </div>
              <div style={{ marginTop: 22 }}>
                <LocationHeroCtaCard
                  whatsappText={`Assalamu Alaikum, I want to book the free Quran trial sessions for my family in ${c.city}. Please share tutor availability for ${c.timezone}.`}
                  isNorthAmerica={isNorthAmerica}
                />
              </div>
            </div>

            <div
              id="trial"
              style={{
                background: "rgba(255,255,255,.08)",
                border: "1px solid rgba(255,255,255,.18)",
                borderRadius: 20,
                padding: "22px 22px 18px",
                backdropFilter: "blur(8px)",
              }}
            >
              <div style={{
                display: "inline-block", background: "var(--gold)", color: "var(--charcoal)",
                fontSize: ".72rem", fontWeight: 800, padding: "4px 12px", borderRadius: 20, marginBottom: 10,
              }}>
                {`$${TRIAL.price} Trial · No card needed`}
              </div>
              <h2 style={{ fontFamily: "var(--font-playfair), serif", color: "#fff", fontSize: "1.25rem", marginBottom: 6 }}>
                Start in {c.city} — Free Trial
              </h2>
              <p style={{ color: "rgba(255,255,255,.7)", fontSize: ".85rem", marginBottom: 14, lineHeight: 1.55 }}>
                Tell us the learner&apos;s level and preferred {c.timezone} time. Availability is confirmed after tutor matching.
              </p>
              <CTAForm />
              <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "16px 0 12px" }}>
                <span style={{ flex: 1, height: 1, background: "rgba(255,255,255,.18)" }} />
                <span style={{ color: "rgba(255,255,255,.6)", fontSize: ".78rem", fontWeight: 600 }}>OR</span>
                <span style={{ flex: 1, height: 1, background: "rgba(255,255,255,.18)" }} />
              </div>
              <WhatsAppLink
                href={`${CONTACT.whatsappUrl}?text=${encodeURIComponent(`Assalamu Alaikum, I want a free Quran trial for ${c.city}. Please share tutor availability.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  width: "100%",
                  background: "#25D366",
                  color: "#0b3d2e",
                  padding: "13px",
                  borderRadius: 12,
                  fontWeight: 800,
                  fontSize: ".95rem",
                  textDecoration: "none",
                }}
              >
                WhatsApp us now — faster reply
              </WhatsAppLink>
            </div>
          </div>
        </div>
      </div>

      {/* Visual strip */}
      <section style={{ padding: "36px 0 0", background: "var(--ivory)" }}>
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { src: "/marketing/kids-online-quran-class.jpg", alt: `Kids online Quran class for families in ${c.city}`, caption: "Kids · live 1-on-1" },
              { src: "/marketing/female-hafiza-tutor.jpg", alt: `Female Quran teacher option for daughters in ${c.city}`, caption: "Female tutor requests" },
              { src: "/marketing/kids-hifz-memorisation.jpg", alt: `Online Hifz memorisation for kids in ${c.city}`, caption: "Hifz & memorisation" },
            ].map((img) => (
              <figure key={img.src} style={{ margin: 0, position: "relative", borderRadius: 16, overflow: "hidden", border: "1px solid var(--border)", background: "#fff" }}>
                <Image src={img.src} alt={img.alt} width={800} height={534} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" style={{ width: "100%", height: 200, objectFit: "cover", display: "block" }} />
                <figcaption style={{ padding: "10px 14px", fontSize: ".82rem", fontWeight: 700, color: "var(--charcoal)" }}>{img.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section lang={locale} style={{ padding: "40px 0 56px", background: "var(--ivory)" }}>
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <div className="content-card" style={{ marginBottom: 28 }}>
                <h2 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "1.45rem", color: "var(--charcoal)", marginBottom: 14 }}>
                  Learn Quran Online in {c.city}
                </h2>
                <p style={{ color: "var(--muted)", lineHeight: 1.8, fontSize: "1rem", marginBottom: 14 }}>
                  NoorPath Academy accepts requests for live 1-on-1 online Quran lessons from learners in {c.city}; this does not imply a physical branch or established local customer base.
                  Whether the learner is starting Noorani Qaida, studying Tajweed, beginning Hifz, or learning as an adult, tutor and {c.timezone} availability are confirmed after matching.
                </p>
                <p style={{ color: "var(--muted)", lineHeight: 1.8, fontSize: "1rem", margin: 0 }}>{c.localContext}</p>
              </div>

              {cityGuide && (
                <CountryQuranClassesGuide
                  guide={cityGuide}
                  eyebrow="City learning guide"
                />
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-7">
                {[
                  { icon: <Users size={20} />, title: `Kids Quran Classes in ${c.city}`, desc: "Live 1-on-1 lessons · tutor matched to stated needs" },
                  { icon: <Shield size={20} />, title: `Female Tutor Requests in ${c.city}`, desc: "Subject to tutor and timezone availability" },
                  { icon: <BookOpen size={20} />, title: `Noorani Qaida & Hifz`, desc: "Beginner and memorisation lesson options" },
                ].map((card) => (
                  <div key={card.title} className="content-card" style={{ margin: 0 }}>
                    <div style={{ color: "var(--emerald)", marginBottom: 10 }}>{card.icon}</div>
                    <h3 style={{ fontSize: ".92rem", fontWeight: 700, marginBottom: 6, color: "var(--charcoal)" }}>{card.title}</h3>
                    <p style={{ fontSize: ".82rem", color: "var(--muted)", margin: 0, lineHeight: 1.55 }}>{card.desc}</p>
                  </div>
                ))}
              </div>

              <div className="content-card" style={{ marginBottom: 28 }}>
                <h2 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "1.25rem", color: "var(--charcoal)", marginBottom: 8 }}>
                  Lesson Planning Details for {c.city}
                </h2>
                <p style={{ color: "var(--muted)", fontSize: ".88rem", marginBottom: 16, lineHeight: 1.6 }}>
                  {currencyNote} Learning pace varies by starting level, attendance, lesson frequency, and practice.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                  {[
                    { v: `$${PRICING_PLANS[0].monthlyPriceUsd}`, l: "Starter / month" },
                    { v: String(PRICING_PLANS[0].sessionsPerMonth), l: "Starter sessions" },
                    { v: `${TRIAL.durationMinutes} min`, l: "Trial duration" },
                    { v: `$${TRIAL.price}`, l: "Trial price" },
                  ].map((s) => (
                    <div key={s.l} style={{ textAlign: "center", background: "rgba(10,110,79,.05)", borderRadius: 12, padding: "14px 8px" }}>
                      <div style={{ fontWeight: 800, color: "var(--emerald)", fontSize: "1.15rem" }}>{s.v}</div>
                      <div style={{ fontSize: ".72rem", color: "var(--muted)", marginTop: 2 }}>{s.l}</div>
                    </div>
                  ))}
                </div>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: ".85rem" }}>
                    <thead>
                      <tr style={{ background: "var(--emerald)", color: "#fff" }}>
                        <th style={{ padding: "10px 12px", textAlign: "left" }}>Plan</th>
                        <th style={{ padding: "10px 12px", textAlign: "left" }}>Sessions / month</th>
                        <th style={{ padding: "10px 12px", textAlign: "left" }}>Minutes / session</th>
                        <th style={{ padding: "10px 12px", textAlign: "left" }}>USD / month</th>
                      </tr>
                    </thead>
                    <tbody>
                      {PRICING_PLANS.map((plan) => {
                        const row = [plan.name, plan.sessionsPerMonth, plan.sessionMinutes, `$${plan.monthlyPriceUsd}`];
                        return (
                        <tr key={plan.name} style={{ borderBottom: "1px solid var(--border)" }}>
                          {row.map((cell, i) => (
                            <td key={i} style={{ padding: "10px 12px", color: i === 0 ? "var(--charcoal)" : "var(--muted)", fontWeight: i === 0 ? 700 : 400 }}>{cell}</td>
                          ))}
                        </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {country && (
                <div className="content-card" style={{ marginBottom: 28, display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
                  <MapPin size={20} style={{ color: "var(--emerald)", flexShrink: 0 }} />
                  <span style={{ color: "var(--slate)", fontSize: ".92rem" }}>
                    Explore online lesson information for other areas in {c.country}.
                  </span>
                  <Link href={`/locations/${c.countrySlug}`} style={{ color: "var(--emerald)", fontWeight: 700, fontSize: ".9rem", textDecoration: "none", marginLeft: "auto" }}>
                    Online Quran Classes in {c.country} →
                  </Link>
                </div>
              )}

              <div className="content-card" style={{ marginBottom: 28 }}>
                <h2 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "1.25rem", color: "var(--charcoal)", marginBottom: 16 }}>
                  Popular Quran Courses in {c.city}
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {[
                    { href: "/online-quran-classes", label: "Online Quran Classes — Global lesson guide" },
                    { href: "/online-quran-classes-for-kids", label: `Online Quran Classes for Kids in ${c.city}` },
                    { href: "/courses/noorani-qaida-online", label: "Noorani Qaida Online — Arabic letters from scratch" },
                    { href: "/learn-tajweed-online", label: "Learn Tajweed Online — Recitation support" },
                    { href: "/hifz-quran-online", label: `Hifz Quran Online — Quran ${memorisation}` },
                    { href: "/female-quran-teacher-online", label: `Female Quran Teacher Online — For ${c.city} families` },
                  ].map((x) => (
                    <Link key={x.href} href={x.href} style={{ color: "var(--emerald)", fontWeight: 600, fontSize: ".9rem", textDecoration: "none" }}>
                      → {x.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="content-card" style={{ marginBottom: 28 }}>
                <h2 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "1.25rem", color: "var(--charcoal)", marginBottom: 16 }}>
                  Verify the Online Lesson Details
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {[
                    { href: "/our-tutors", label: "Tutor matching information" },
                    { href: "/pricing", label: "Published lesson pricing" },
                    { href: "/safeguarding", label: "Safeguarding information" },
                  ].map((item) => (
                    <Link key={item.href} href={item.href} style={{ color: "var(--emerald)", fontWeight: 600, fontSize: ".9rem", textDecoration: "none" }}>
                      → {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="content-card" style={{ marginBottom: 28 }}>
                <h2 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "1.25rem", color: "var(--charcoal)", marginBottom: 16 }}>
                  Online Lesson Options for {c.city}
                </h2>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  {[
                    "Tutor matching based on stated needs",
                    `${c.timezone} scheduling requests`,
                    "1-on-1 private lessons via Zoom",
                    "Female tutor request option",
                    "Tutor availability confirmed after matching",
                    "Noorani Qaida, Tajweed, Hifz & Arabic",
                    `Sibling discounts: ${FAMILY_DISCOUNTS.map(({ siblings, discountPercent }) => `${siblings} ${discountPercent}%`).join(" · ")}`,
                    `${TRIAL.durationMinutes}-minute trial — $${TRIAL.price}, no card`,
                  ].map((item) => (
                    <div key={item} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: 12, background: "rgba(10,110,79,.04)", borderRadius: 10 }}>
                      <CheckCircle size={16} style={{ color: "var(--emerald)", marginTop: 1, flexShrink: 0 }} />
                      <span style={{ fontSize: ".85rem", color: "var(--slate)" }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <FaqJsonLd faqs={faqs} pageUrl={pageUrl} />
              <div className="content-card" style={{ marginBottom: 28 }}>
                <h2 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "1.25rem", color: "var(--charcoal)", marginBottom: 16 }}>
                  FAQs — Quran Classes in {c.city}
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {faqs.map((f) => (
                    <div key={f.q}>
                      <h3 style={{ fontSize: ".95rem", fontWeight: 700, color: "var(--charcoal)", marginBottom: 6 }}>{f.q}</h3>
                      <p style={{ color: "var(--muted)", lineHeight: 1.75, fontSize: ".88rem", margin: 0 }}>{f.a}</p>
                    </div>
                  ))}
                </div>
              </div>

              {siblingCities.length > 0 && (
                <div>
                  <h3 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "1.1rem", color: "var(--charcoal)", marginBottom: 14 }}>
                    Other Cities in {c.country}
                  </h3>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {siblingCities.map((s) => (
                      <Link key={s.slug} href={`/online-quran-classes/${s.slug}`} style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", background: "#fff", border: "1px solid var(--border)", borderRadius: 10, fontSize: ".83rem", color: "var(--charcoal)", fontWeight: 600 }}>
                        {s.flag} {s.city}
                      </Link>
                    ))}
                    <Link href="/locations" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", background: "rgba(10,110,79,.08)", border: "1px solid rgba(10,110,79,.2)", borderRadius: 10, fontSize: ".83rem", color: "var(--emerald)", fontWeight: 600 }}>
                      All Locations →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <div>
              <div className="content-card" style={{ marginBottom: 20, padding: 0, overflow: "hidden" }}>
                <Image
                  src="/marketing/family-evening-quran.jpg"
                  alt={`Family evening online Quran class in ${c.city}`}
                  width={800}
                  height={534}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ width: "100%", height: 180, objectFit: "cover", display: "block" }}
                />
                <div style={{ padding: "16px 18px" }}>
                  <p style={{ fontSize: ".85rem", color: "var(--muted)", margin: 0, lineHeight: 1.55 }}>
                    Request after-school Quran lessons from home in {c.city}. A recurring {c.timezone} time is confirmed after tutor matching.
                  </p>
                </div>
              </div>
              <div className="content-card" style={{ marginBottom: 20 }}>
                <h3 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "1rem", color: "var(--charcoal)", marginBottom: 14 }}>
                  <Clock size={16} style={{ display: "inline", marginRight: 6, color: "var(--emerald)" }} />
                  Class Timings ({c.timezone})
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {["Morning preference", "After-school preference", "Evening preference", "Weekend preference"].map((t) => (
                    <div key={t} style={{ fontSize: ".85rem", color: "var(--slate)", padding: "8px 10px", background: "var(--ivory)", borderRadius: 8 }}>
                      🕐 {t}
                    </div>
                  ))}
                </div>
                <a href="#trial" style={{ display: "block", marginTop: 16, textAlign: "center", background: "var(--emerald)", color: "#fff", padding: "12px", borderRadius: 12, fontWeight: 700, textDecoration: "none", fontSize: ".92rem" }}>
                  Reserve Free Trial →
                </a>
                <div style={{ marginTop: 12, textAlign: "center", color: "var(--muted)", fontSize: ".75rem" }}>
                  Tutor availability is confirmed after your request.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h2 style={{ fontFamily: "var(--font-playfair), serif", color: "#fff", fontSize: "2rem", marginBottom: 16 }}>
            Start Quran Learning in {c.city} Today
          </h2>
          <p style={{ color: "rgba(255,255,255,.75)", marginBottom: 28 }}>
            Request a tutor and preferred {c.timezone} lesson time. Availability is confirmed after matching.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#trial" className="btn-primary-np">Start {TRIAL.classes} Free Trial Sessions →</a>
            <WhatsAppLink
              href={`${CONTACT.whatsappUrl}?text=${waText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-np"
              style={{ color: "#fff", borderColor: "rgba(255,255,255,.5)" }}
            >
              Chat on WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </section>

      <LocationConversionBar
        whatsappText={`Assalamu Alaikum, I want to book the free Quran trial sessions for my family in ${c.city}. Please share tutor availability for ${c.timezone}.`}
      />
    </>
  );
}
