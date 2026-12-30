import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import WhatsAppLink from "@/components/WhatsAppLink";
import CTAForm from "@/components/CTAForm";
import InteractiveNooraniQaidaSection from "@/components/home/InteractiveNooraniQaidaSection";
import HowClassesWork from "@/components/home/HowClassesWork";
import HolyQuranPublicSection from "@/components/home/HolyQuranPublicSection";
import ParentPortalSection from "@/components/home/ParentPortalSection";
import LessonFinder from "@/components/LessonFinder";
import MadrasahVsOnlineComparison from "@/components/MadrasahVsOnlineComparison";
import TripleGuaranteeBadge from "@/components/TripleGuaranteeBadge";
import FreeResourceLeadMagnet from "@/components/FreeResourceLeadMagnet";
import FaqJsonLd from "@/components/FaqJsonLd";
import {
  featuredTrustpilotReviews,
  getTrustpilotAggregateFromReviews,
} from "@/data/trustpilotReviews";
import {
  CANCELLATION_NOTICE_DAYS,
  CONTACT,
  ENROLLED_STUDENTS_DISPLAY,
  FAMILY_DISCOUNTS,
  PRICING_PLANS,
  REFUND_WINDOW_DAYS,
  TRIAL,
  TRIAL_OFFER,
  TRUSTPILOT,
  TUTOR_FACTS,
} from "@/lib/academyFacts";
import { PRIORITY_MARKETS } from "@/lib/geoSeo";
import {
  Baby, Star, Users, PlayCircle, MapPin, Layers, Award, Globe, CheckCircle, Clock, Shield, Video, Lock, GraduationCap, Landmark, BookOpen, Music, Brain, PenLine, Gamepad2,
  ChevronDown,
} from "lucide-react";

export const revalidate = false;

export const metadata: Metadata = {
  // Keyword-first homepage title with brand preserved at the end. The brand is still
  // present in the SERP title-link and site-name sources; the leading keyword phrase
  // targets commercial queries while the pipe keeps NoorPath visible.
  title: {
    absolute: "Online Quran Classes for Kids & Adults | NoorPath Academy",
  },
  description:
    `Learn Quran online with a personal tutor. Choose Noorani Qaida, Tajweed or Hifz for kids and adults. Try ${TRIAL.classes} free ${TRIAL.durationMinutes}-minute lessons. No card needed.`,
  // No trailing slash — consistent with trailingSlash:false in next.config.ts
  alternates: { canonical: "https://www.noorpath.online" },
  openGraph: {
    title: "Online Quran Classes for Kids & Adults | NoorPath Academy",
    description: `Learn Quran online with a personal tutor. Choose Noorani Qaida, Tajweed or Hifz for kids and adults. Try ${TRIAL.classes} free ${TRIAL.durationMinutes}-minute lessons. No card needed.`,
    url: "https://www.noorpath.online",
    type: "website",
    siteName: "NoorPath Academy",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "NoorPath Academy — Online Quran Learning" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NoorPath Academy | Online Quran Classes — Free Trial",
    description: "Live 1-on-1 online Quran classes for kids and adults. Noorani Qaida, Tajweed, Hifz & Arabic. 3 free trial sessions.",
    images: ["/og-image.png"],
  },
};

const courseCards = [
  { icon: <BookOpen size={22} />, title: "Noorani Qaida", desc: "Arabic letters, vowel signs and reading foundations", level: "Beginner", href: "/courses/noorani-qaida-online" },
  { icon: <Music size={22} />, title: "Tajweed Rules", desc: "Guided recitation and practical rule application", level: "Beginner–Advanced", href: "/courses/tajweed-classes-online" },
  { icon: <Brain size={22} />, title: "Hifz Program", desc: "Structured memorization and revision goals", level: "Intermediate–Advanced", href: "/hifz-quran-online" },
  { icon: <Baby size={22} />, title: "Kids All-in-One", desc: "Qaida, selected daily duas and short Hadith topics", level: "Ages 4–12", href: "/online-quran-classes-for-kids" },
  { icon: <PenLine size={22} />, title: "Arabic Language", desc: "Quranic and Modern Standard Arabic study", level: "All levels", href: "/courses/arabic-language-online" },
  { icon: <Landmark size={22} />, title: "Islamic Studies", desc: "Fiqh, Seerah, Aqeedah, morals & Islamic character", level: "All ages", href: "/courses/islamic-studies-online" },
];

const priorityCountries = PRIORITY_MARKETS.slice(0, 6).map(({ flag, country, slug }) => ({
  flag,
  country,
  href: `/locations/${slug}`,
}));

const whyPoints = [
  { icon: <CheckCircle size={22} />, title: "Live One-to-One Lessons", desc: "Each online lesson is held live with one learner and one tutor." },
  { icon: <Users size={22} />, title: "Family Plans", desc: `${FAMILY_DISCOUNTS[0].discountPercent}% off for ${FAMILY_DISCOUNTS[0].siblings}, with larger listed discounts for additional siblings.` },
  { icon: <Clock size={22} />, title: "Flexible Scheduling", desc: "Tutor matching considers the learner's timezone and current tutor availability." },
  { icon: <Shield size={22} />, title: "Female Tutor Requests", desc: "Families may request a female tutor; matching is confirmed based on needs, schedule, and availability." },
];

const faqs = [
  {
    q: "What is the official NoorPath Academy website?",
    a: "The official website is https://www.noorpath.online. NoorPath Academy provides live one-to-one online Quran classes. It is not affiliated with noor-path.com, noorpathquranacademy.com, noorpathacademy.com or the noorpath.net apps.",
  },
  { q: "How do online Quran classes work?", a: "Classes are live on Zoom or Google Meet, with one tutor and one learner. You need a phone, tablet or computer with a stable internet connection. The tutor shares the learning material on screen. Lessons are not pre-recorded." },
  { q: "What age groups do you accept?", a: "NoorPath accepts trial requests for children from age 4, teenagers, adults and older learners. Tutor matching considers the learner's age, current level and lesson goals." },
  { q: "Do you offer free trial sessions?", a: `Yes. New learners get ${TRIAL_OFFER} with no credit card required. Tutor availability is confirmed after the request.` },
  { q: "Are there family discount plans?", a: `Yes. Published sibling discounts are ${FAMILY_DISCOUNTS.map((item) => `${item.siblings}: ${item.discountPercent}% off`).join("; ")}. Contact us to confirm the applicable plan.` },
  { q: "Can I request a female Quran teacher?", a: `Yes. ${TUTOR_FACTS.femaleTutors} Choose a female tutor when you book the free trial. We match every learner by level, needs, timezone and tutor availability.` },
  { q: "What is Noorani Qaida?", a: "Noorani Qaida is a step-by-step beginner course for reading the Arabic of the Quran. It starts with single letters, then short vowels, joining letters and first words." },
  { q: "How long does it take to complete Noorani Qaida?", a: "Completion time is individual and depends on the learner's starting level, lesson frequency, practice, and pace. The tutor can suggest an illustrative learning path after assessing the learner." },
  { q: "Do parents get a portal to track progress?", a: "Yes. Enrolled families receive secure Parent Portal access (admin.noorpath.online) to check homework, daily progress, quizzes, attendance, reports, and announcements for all children — on phone or computer." },
  {
    q: "Can I stay with my child during a trial?",
    a: "Yes. A parent or guardian books the trial and stays the main contact. You can sit in or stay nearby. Ask the tutor to show you one thing your child can practise between lessons.",
  },
];

const homepagePlans = PRICING_PLANS.map((plan) => ({
  ...plan,
  highlight: plan.name === "Standard",
  features: [
    `${plan.sessionsPerWeek} live one-to-one ${plan.sessionsPerWeek === 1 ? "class" : "classes"} per week`,
    `${plan.sessionMinutes}-minute sessions`,
  ],
}));

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.noorpath.online/#webpage",
      url: "https://www.noorpath.online",
      name: "NoorPath Academy | Online Quran Classes for Kids & Adults",
      isPartOf: { "@type": "WebSite", "@id": "https://www.noorpath.online/#website", url: "https://www.noorpath.online" },
      inLanguage: "en",
      mainEntity: { "@id": "https://www.noorpath.online/#organization" },
      about: [
        { "@id": "https://www.noorpath.online/#organization" },
        { "@type": "Thing", name: "Quran", alternateName: ["Qur'an", "Koran"], sameAs: "https://en.wikipedia.org/wiki/Quran" },
        { "@type": "Thing", name: "Tajwid", alternateName: ["Tajweed"], sameAs: "https://en.wikipedia.org/wiki/Tajwid" },
        { "@type": "Thing", name: "Hifz", alternateName: ["Quran memorization", "Hifz ul Quran"], sameAs: "https://en.wikipedia.org/wiki/Hifz" },
        { "@type": "Thing", name: "Noorani Qaida", alternateName: ["Noorani Qaidah", "Qaida"] },
      ],
      mentions: [
        { "@type": "Thing", name: "Arabic", sameAs: "https://en.wikipedia.org/wiki/Arabic" },
        { "@type": "Thing", name: "Islamic studies", sameAs: "https://en.wikipedia.org/wiki/Islamic_studies" },
      ],
      audience: [
        { "@type": "Audience", audienceType: "Parents of Muslim children" },
        { "@type": "Audience", audienceType: "Adult beginners and new Muslims" },
      ],
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#home h1", "#home .np-quick-answer"],
      },
    },
    {
      "@type": "ItemList",
      name: "NoorPath Academy Online Courses",
      itemListElement: [
        { "@type": "ListItem", position: 1, url: "https://www.noorpath.online/courses/noorani-qaida-online", name: "Noorani Qaida Online" },
        { "@type": "ListItem", position: 2, url: "https://www.noorpath.online/learn-tajweed-online", name: "Learn Tajweed Online" },
        { "@type": "ListItem", position: 3, url: "https://www.noorpath.online/hifz-quran-online", name: "Hifz Quran Online" },
        { "@type": "ListItem", position: 4, url: "https://www.noorpath.online/online-quran-classes-for-kids", name: "Online Quran Classes for Kids" },
        { "@type": "ListItem", position: 5, url: "https://www.noorpath.online/courses/arabic-language-online", name: "Arabic Language Online" },
        { "@type": "ListItem", position: 6, url: "https://www.noorpath.online/courses/islamic-studies-online", name: "Islamic Studies Online" },
      ],
    },
  ],
};

export default function HomePage() {
  const trustpilotAggregate = getTrustpilotAggregateFromReviews();

  return (
    <div className="home-cv">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ══════════════════════════════
          HERO
      ══════════════════════════════ */}
      <section
        className="hero"
        id="home"
        style={{
          background: "linear-gradient(135deg, #041f14 0%, #0a3d28 40%, #0a6e4f 100%)",
          position: "relative",
          display: "flex",
          alignItems: "center",
          paddingTop: 140,   /* 40px promo bar + 62px navbar + some breathing room */
          paddingBottom: 60,
          overflow: "hidden",
        }}
      >
        {/* Background glow orbs — promoted to their own compositor layer so the
            blur filter doesn't re-trigger a full-page repaint on every frame. */}
        <div style={{ position:"absolute", top:"8%", left:"10%", width:420, height:420, borderRadius:"50%", background:"#0f8f66", opacity:.2, filter:"blur(80px)", pointerEvents:"none", willChange:"transform", contain:"strict" }} />
        <div style={{ position:"absolute", top:"60%", right:"5%", width:300, height:300, borderRadius:"50%", background:"#c9922a", opacity:.15, filter:"blur(70px)", pointerEvents:"none", willChange:"transform", contain:"strict" }} />
        <div style={{ position:"absolute", top:"30%", left:"55%", width:260, height:260, borderRadius:"50%", background:"#14b882", opacity:.12, filter:"blur(70px)", pointerEvents:"none", willChange:"transform", contain:"strict" }} />

        <div className="max-w-[1200px] mx-auto px-4 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center">
            {/* Left */}
            <div>
              <div className="hidden lg:inline-flex" style={{ alignItems: "center", gap: 8, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.15)", borderRadius: 50, padding: "8px 18px", marginBottom: 20 }}>
                <span style={{ width: 8, height: 8, background: "var(--gold)", borderRadius: "50%", display: "inline-block" }} />
                <span style={{ color: "rgba(255,255,255,.85)", fontSize: ".82rem", fontFamily: "'Amiri',serif" }}>
                  اقْرَأْ بِاسْمِ رَبِّكَ — &quot;Read in the name of your Lord&quot;
                </span>
              </div>

              <h1 style={{ color: "#fff", fontSize: "clamp(2.2rem, 5vw, 3.5rem)", fontWeight: 700, lineHeight: 1.12, marginBottom: 18 }}>
                NoorPath Academy<br />
                <span style={{ fontWeight: 600, fontSize: "0.72em", display: "block", marginTop: 10, lineHeight: 1.25 }}>
                  Online Quran classes for <em style={{ color: "var(--gold-lt)", fontStyle: "italic" }}>kids and adults</em>
                </span>
              </h1>
              
              <p className="np-quick-answer" style={{ color: "rgba(255,255,255,.92)", fontSize: "1.05rem", lineHeight: 1.7, marginBottom: 24, maxWidth: 540 }}>
                Your child or you, one tutor, live on screen. NoorPath Academy teaches online only, from first Arabic letters to Tajweed and Hifz.
                Try <strong style={{ color: "var(--gold-lt)" }}>{TRIAL_OFFER}</strong> before choosing a plan.
              </p>

              <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 12 }}>
                <Link href="/free-quran-classes-online" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "linear-gradient(135deg,#c9922a,#d4a030)", color: "#1a1a2e", fontWeight: 700, padding: "16px 34px", borderRadius: 50, textDecoration: "none", fontSize: ".96rem", boxShadow: "0 8px 28px rgba(201,146,42,.45)", letterSpacing: ".2px" }}>
                  <PlayCircle size={18} /> Book Free Trial Now
                </Link>
                <Link href="#starting-point" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,.08)", color: "#fff", fontWeight: 600, padding: "16px 28px", borderRadius: 50, textDecoration: "none", border: "1.5px solid rgba(255,255,255,.25)", fontSize: ".93rem", backdropFilter: "blur(8px)" }}>
                  <MapPin size={16} /> Find my starting point
                </Link>
                <Link href="/noorani-qaida/games" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(20,184,130,.15)", color: "#86efac", fontWeight: 600, padding: "16px 26px", borderRadius: 50, textDecoration: "none", border: "1.5px solid rgba(74,222,128,.35)", fontSize: ".93rem", backdropFilter: "blur(8px)" }}>
                  <Gamepad2 size={18} /> Free Qaida Games
                </Link>
              </div>

              {/* Hero trust micro-copy strip */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 16px", marginBottom: 28 }}>
                {[
                  `✓ Join ${ENROLLED_STUDENTS_DISPLAY} students`,
                  "✓ No credit card required",
                  `✓ ${TRIAL.classes} free classes`,
                  `★ ${TRUSTPILOT.score}/5 on Trustpilot (${TRUSTPILOT.reviewCount} reviews)`,
                ].map((item) => (
                  <span key={item} style={{ color: "rgba(255,255,255,.72)", fontSize: ".78rem", fontWeight: 600 }}>
                    {item}
                  </span>
                ))}
              </div>

            </div>

            {/* Right: what a live class looks like */}
            <Image
              src="/marketing/home-live-class.png"
              alt="Cartoon of an online Quran class: a tutor on a laptop screen points to the Arabic letter Ba while a boy and a girl wave"
              width={1200}
              height={956}
              sizes="(max-width: 1024px) 100vw, 580px"
              loading="eager"
              fetchPriority="high"
              className="order-first lg:order-none"
              style={{ width: "100%", height: "auto", display: "block", borderRadius: 24, border: "1px solid rgba(255,255,255,.18)", boxShadow: "0 24px 60px -24px rgba(0,0,0,.55)" }}
            />
          </div>
        </div>

      </section>

      {/* ── TRUST BAR ── */}
      <div className="trust-bar">
        <div className="max-w-[1200px] mx-auto px-4">
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16 }}>
            <span className="trust-label">Location-specific class information:</span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              {priorityCountries.map(({ flag, country, href }) => (
                <Link key={href} href={href} className="trust-logo-item" style={{ textDecoration: "none" }}>
                  {flag} {country}
                </Link>
              ))}
              <Link href="/locations" className="trust-logo-item" style={{ textDecoration: "none", fontWeight: 700 }}>All locations →</Link>
            </div>
          </div>
        </div>
      </div>

      <HowClassesWork />

      <LessonFinder />

      {/* ── COURSES ── */}
      <section id="courses" style={{ background: "#fff" }}>
        <div className="max-w-[1200px] mx-auto px-4">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="section-eyebrow" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><Layers size={13} /> Learning Paths</span>
            <h2 className="section-title">Which course fits your <em className="accent">learning goal?</em></h2>
            <p className="section-desc center">Choose Qaida for reading the script, Tajweed for recitation, or Hifz for memorisation and revision. You can ask a tutor to help you decide.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courseCards.map((c) => (
              <div key={c.title} className="course-card" style={{ gap: 12 }}>
                <div style={{ color: "var(--emerald)", width: 44, height: 44, background: "rgba(10,110,79,.1)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>{c.icon}</div>
                <div>
                  <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.15rem", fontWeight: 700, color: "var(--charcoal)", marginBottom: 6 }}>{c.title}</h3>
                  <p style={{ color: "var(--muted)", fontSize: ".88rem", lineHeight: 1.65, margin: 0 }}>{c.desc}</p>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto", paddingTop: 12, borderTop: "1px solid var(--border)" }}>
                  <span style={{ fontSize: ".73rem", color: "var(--emerald)", fontWeight: 700, textTransform: "uppercase", letterSpacing: ".6px", background: "rgba(10,110,79,.08)", padding: "3px 10px", borderRadius: 50 }}>{c.level}</span>
                  <Link href={c.href} style={{ background: "var(--emerald)", color: "#fff", padding: "8px 18px", borderRadius: 10, fontSize: ".83rem", fontWeight: 600, textDecoration: "none" }}>
                    Enroll →
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 36 }}>
            <Link href="/courses" className="btn-outline-np">View All Courses & Pricing →</Link>
          </div>
        </div>
      </section>

      {/* ── INTERACTIVE NOORANI QAIDA (SEO hub section) ── */}
      <InteractiveNooraniQaidaSection />
      <HolyQuranPublicSection />

      {/* ── PARENT PORTAL ── */}
      <ParentPortalSection />

      {/* ── WHY NOORPATH ── */}
      <section id="why" style={{ background: "var(--ivory)" }}>
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="section-eyebrow" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><CheckCircle size={13} /> Why Choose Us</span>
              <h2 className="section-title">Why Families Choose <em className="accent">NoorPath for Online Quran Learning</em></h2>
              <p className="section-desc">One tutor and one learner in every lesson, from Noorani Qaida to Hifz, at a time that suits your family.</p>
              <Link href="/free-quran-classes-online" className="btn-primary-np">Start Free Trial →</Link>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {whyPoints.map((w, i) => (
                <div key={w.title} className="why-card">
                  <div style={{ color: "#fff", width: 46, height: 46, flexShrink: 0, borderRadius: 12, background: i % 2 === 0 ? "var(--emerald)" : "linear-gradient(135deg,var(--emerald-mid),var(--emerald))", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(10,110,79,.25)" }}>{w.icon}</div>
                  <div>
                    <div style={{ fontWeight: 700, color: "var(--charcoal)", marginBottom: 4, fontSize: ".97rem" }}>{w.title}</div>
                    <div style={{ color: "var(--muted)", fontSize: ".86rem", lineHeight: 1.65 }}>{w.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS (real Trustpilot reviews) ── */}
      <section id="testimonials" style={{ background: "#fff" }}>
        <div className="max-w-[1200px] mx-auto px-4">
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <span className="section-eyebrow" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><Star size={13} /> Parent Reviews</span>
            <h2 className="section-title">What families say about <em className="accent">NoorPath</em></h2>
            {/* Trustpilot score badge */}
            <a
              href={TRUSTPILOT.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: 10, marginTop: 16, background: "#f7f9f8", border: "1px solid var(--border)", borderRadius: 12, padding: "10px 20px", textDecoration: "none" }}
            >
              <span style={{ color: "#007f55", fontSize: "1.05rem", letterSpacing: 2 }}>{"★".repeat(Math.round(trustpilotAggregate.ratingValue))}</span>
              <span style={{ color: "var(--charcoal)", fontWeight: 800, fontSize: ".95rem" }}>According to Trustpilot: {trustpilotAggregate.ratingValue}/5 rating</span>
              <span style={{ color: "var(--muted)", fontSize: ".82rem" }}>· {trustpilotAggregate.reviewCount} reviews · last checked {TRUSTPILOT.lastChecked}</span>
              <span style={{ color: "#007f55", fontWeight: 800, fontSize: ".9rem" }}>★ Trustpilot</span>
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredTrustpilotReviews.map((t) => (
              <div key={t.name} className="testimonial-card">
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: "#00b67a" }} />
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <span style={{ color: "#007f55", fontSize: "1.15rem", letterSpacing: 2 }}>{"★".repeat(t.stars)}</span>
                  <span style={{ fontSize: ".76rem", color: "var(--muted)" }}>{t.date}</span>
                </div>
                <div style={{ fontWeight: 700, color: "var(--charcoal)", fontSize: ".95rem", marginBottom: 8 }}>{t.title}</div>
                <p style={{ color: "var(--slate)", fontSize: ".91rem", lineHeight: 1.78, marginBottom: 20, fontStyle: "italic" }}>&quot;{t.text}&quot;</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, paddingTop: 14, borderTop: "1px solid rgba(10,110,79,.08)" }}>
                  <strong style={{ color: "var(--charcoal)", fontSize: ".92rem" }}>{t.name} <span style={{ fontWeight: 500, color: "var(--muted)", fontSize: ".82rem" }}>· {t.country}</span></strong>
                  <span style={{ fontSize: ".78rem", color: "#007f55", fontWeight: 700 }}>★ Published on Trustpilot · last checked {TRUSTPILOT.lastChecked}</span>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 32 }}>
            <a
              href={TRUSTPILOT.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-np"
              style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
            >
              Read all reviews on Trustpilot →
            </a>
          </div>
        </div>
      </section>

      {/* ── PRICING PREVIEW ── */}
      <section id="pricing" style={{ background: "var(--cream)" }}>
        <div className="max-w-[1200px] mx-auto px-4">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="section-eyebrow" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><Award size={13} /> Pricing</span>
            <h2 className="section-title">Compare <em className="accent">monthly plans</em></h2>
            <p className="section-desc center">Plans are monthly and depend on how many lessons you take each week. Siblings get a discount, and you can cancel with {CANCELLATION_NOTICE_DAYS} days&apos; notice. See current fees on the <Link href="/pricing">pricing page</Link>.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {homepagePlans.map((p) => (
              <div key={p.name} className={p.highlight ? "pricing-card-highlight" : "pricing-card"}>
                {p.highlight && (
                  <div style={{ display: "inline-block", background: p.highlight ? "var(--gold)" : "rgba(10,110,79,.1)", color: p.highlight ? "var(--charcoal)" : "var(--emerald)", fontSize: ".72rem", fontWeight: 700, padding: "5px 14px", borderRadius: 50, textTransform: "uppercase", letterSpacing: ".5px", marginBottom: 14 }}>
                    Standard Plan
                  </div>
                )}
                <div style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.3rem", fontWeight: 700, color: p.highlight ? "#fff" : "var(--charcoal)", marginBottom: 10 }}>{p.name}</div>
                <div style={{ display: "flex", justifyContent: "center", alignItems: "baseline", gap: 2, marginBottom: 8 }}>
                  <span style={{ fontSize: "2.6rem", fontWeight: 800, color: p.highlight ? "#fff" : "var(--emerald)", lineHeight: 1 }}>{p.sessionsPerWeek}</span>
                  <span style={{ color: p.highlight ? "rgba(255,255,255,.55)" : "var(--muted)", fontSize: ".85rem" }}>{p.sessionsPerWeek === 1 ? "lesson a week" : "lessons a week"}</span>
                </div>
                <p style={{ color: p.highlight ? "rgba(255,255,255,.7)" : "var(--muted)", fontSize: ".83rem", marginBottom: 18, lineHeight: 1.5 }}>{p.description}</p>
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 24px 0", textAlign: "left", display: "flex", flexDirection: "column", gap: 10 }}>
                  {p.features.map((f) => (
                    <li key={f} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: ".85rem", color: p.highlight ? "rgba(255,255,255,.85)" : "var(--slate)" }}>
                      <span style={{ width: 18, height: 18, background: p.highlight ? "rgba(74,222,128,.2)" : "rgba(10,110,79,.12)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: ".7rem", color: p.highlight ? "#4ade80" : "var(--emerald)", fontWeight: 700 }}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/free-quran-classes-online" style={{ display: "block", background: p.highlight ? "var(--gold)" : "var(--emerald)", color: p.highlight ? "var(--charcoal)" : "#fff", padding: "13px 0", borderRadius: 12, fontWeight: 700, textDecoration: "none", fontSize: ".92rem", textAlign: "center", letterSpacing: ".2px" }}>
                  Start Free Trial →
                </Link>
                <div style={{ color: p.highlight ? "rgba(255,255,255,.4)" : "var(--muted)", fontSize: ".73rem", marginTop: 10 }}>{TRIAL.classes} free trial sessions · No credit card</div>
              </div>
            ))}
          </div>
          <p style={{ textAlign: "center", color: "var(--muted)", fontSize: ".85rem" }}>
            {REFUND_WINDOW_DAYS}-day full refund after the first paid class · Cancel with {CANCELLATION_NOTICE_DAYS} days&apos; notice before the next billing date · <Link href="/pricing" style={{ color: "var(--emerald)", fontWeight: 600 }}>View full pricing details →</Link>
          </p>
        </div>
      </section>

      {/* ── FAQ ── */}
      <FaqJsonLd faqs={faqs} pageUrl="https://www.noorpath.online" />
      <section id="faq" aria-labelledby="faq-heading" style={{ background: "var(--ivory)" }}>
        <div className="max-w-[1200px] mx-auto px-4 home-faq">
          <div className="home-faq-intro">
            <span className="section-eyebrow">FAQ</span>
            <h2 id="faq-heading" className="section-title">Frequently Asked <em className="accent">Questions</em> About NoorPath Academy</h2>
            <Image
              src="/marketing/home-faq.png"
              alt="Cartoon of two children and an owl with question marks above them"
              width={960}
              height={622}
              sizes="(max-width: 1024px) 100vw, 440px"
              loading="lazy"
            />
            <p>Cannot find your answer? Send us a message.</p>
            <div className="home-faq-actions">
              <WhatsAppLink className="btn-primary-np" href={`${CONTACT.whatsappUrl}?text=${encodeURIComponent("Assalamu alaikum NoorPath. I have a question about your classes.")}`}>
                Ask on WhatsApp
              </WhatsAppLink>
              <Link href="/free-quran-classes-online" className="btn-outline-np">Book Free Trial</Link>
            </div>
          </div>
          <div className="home-faq-list">
            {faqs.map((f, i) => (
              <details key={f.q} name="home-faq" open={i === 0}>
                <summary>
                  <h3>{f.q}</h3>
                  <ChevronDown size={20} aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── MADRASAH VS ONLINE COMPARISON ── */}
      <MadrasahVsOnlineComparison compact />

      {/* ── TRIPLE GUARANTEE ── */}
      <div className="max-w-[1200px] mx-auto px-4">
        <TripleGuaranteeBadge />
      </div>

      {/* ── FREE LEAD MAGNET DOWNLOAD ── */}
      <FreeResourceLeadMagnet />

      {/* ── CTA ── */}
      <section className="cta-section" id="cta">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, marginBottom: 20 }}>
                <span className="section-eyebrow" style={{ background: "rgba(255,255,255,.1)", color: "rgba(255,255,255,.9)", borderColor: "rgba(255,255,255,.2)", margin: 0 }}>
                  <GraduationCap size={13} style={{ display: "inline", verticalAlign: "middle", marginRight: 5 }} />{TRIAL.classes} Free Trial Sessions
                </span>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.15)", borderRadius: 50, padding: "5px 14px", fontSize: ".78rem", color: "rgba(255,255,255,.8)", fontWeight: 600 }}>
                  Tutor availability confirmed after request
                </div>
              </div>
              <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(2rem,4vw,2.8rem)", fontWeight: 700, color: "#fff", marginBottom: 20 }}>
                Start Your Quran Journey<br />
                <em style={{ color: "var(--gold-lt)" }}>With a Free Trial</em>
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {[
                  [<CheckCircle size={18} key="1" />,`${TRIAL_OFFER} — no credit card needed`],
                  [<Video size={18} key="2" />,"Live 1-on-1 online lessons"],
                  [<Lock size={18} key="3" />,`${REFUND_WINDOW_DAYS}-day full refund after your first paid class`],
                  [<Award size={18} key="4" />,"Tutor matching based on learner needs and availability"],
                ].map(([icon, text]) => (
                  <div key={String(text)} style={{ display: "flex", alignItems: "center", gap: 12, color: "rgba(255,255,255,.85)", fontSize: ".92rem" }}>
                    <span style={{ color: "var(--gold-lt)", flexShrink: 0 }}>{icon}</span> {text}
                  </div>
                ))}
              </div>
            </div>
            <div className="cta-form-wrap">
              <div style={{ textAlign: "center", marginBottom: 6 }}>
                <span style={{ display: "inline-block", background: "var(--gold)", color: "var(--charcoal)", fontWeight: 800, fontSize: ".7rem", letterSpacing: ".5px", padding: "4px 14px", borderRadius: 20, textTransform: "uppercase" }}>
                  {`${TRIAL.classes} Free Classes · No Card`}
                </span>
              </div>
              <h3 style={{ fontFamily: "'Playfair Display',serif", color: "#fff", fontSize: "1.3rem", marginBottom: 6, textAlign: "center", lineHeight: 1.25 }}>
                Start Your Quran Journey Today
              </h3>
              <p style={{ color: "rgba(255,255,255,.6)", fontSize: ".8rem", textAlign: "center", marginBottom: 18 }}>
                {ENROLLED_STUDENTS_DISPLAY} students enrolled · Reply within 24 hours
              </p>
              <CTAForm />
            </div>
          </div>
        </div>
      </section>

      {/* ── INTERNAL LINKS HUB ── */}
      <section style={{ background: "var(--ivory)", padding: "60px 0", borderTop: "1px solid var(--border)" }}>
        <div className="max-w-[1200px] mx-auto px-4">
          {/* Quick links grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1rem", color: "var(--charcoal)", marginBottom: 14, borderBottom: "2px solid var(--emerald)", paddingBottom: 8 }}>
                📚 Popular Courses
              </h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  ["/courses/noorani-qaida-online", "Learn Noorani Qaida Online"],
                  ["/courses/tajweed-classes-online", "Online Tajweed Classes"],
                  ["/hifz-quran-online", "Online Quran Hifz Program"],
                  ["/online-quran-classes-for-kids", "Online Quran Classes for Kids"],
                  ["/female-quran-teacher-online", "Female Quran Teacher Online"],
                  ["/noorani-qaida/games", "Free Noorani Qaida Games & Quizzes"],
                  ["/courses/arabic-language-online", "Arabic Language Course Online"],
                  ["/courses/islamic-studies-online", "Islamic Studies Online"],
                  ["/pricing", "Quran Class Pricing & Plans"],
                  ["/blog/noorpath-academy-vision-online-quran-education", "Our Vision & Mission"],
                ].map(([href, label]) => (
                  <li key={String(label)}>
                    <Link href={String(href)} style={{ color: "var(--muted)", fontSize: ".85rem", textDecoration: "none", display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ color: "var(--emerald)", fontWeight: 700 }}>→</span> {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1rem", color: "var(--charcoal)", marginBottom: 14, borderBottom: "2px solid var(--emerald)", paddingBottom: 8 }}>
                <Globe size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: 6 }} />Locations We Serve
              </h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                {priorityCountries.map(({ flag, country, href }) => (
                  <li key={href}>
                    <Link href={href} style={{ color: "var(--muted)", fontSize: ".85rem", textDecoration: "none", display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ color: "var(--emerald)", fontWeight: 700 }}>→</span> {flag} Online Quran Classes {country}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/locations" style={{ color: "var(--emerald)", fontSize: ".85rem", textDecoration: "none", fontWeight: 700 }}>→ View all locations</Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1rem", color: "var(--charcoal)", marginBottom: 14, borderBottom: "2px solid var(--emerald)", paddingBottom: 8 }}>
                <MapPin size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: 6 }} />Popular Pages
              </h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  ["/learn-quran-online", "Learn Quran Online"],
                  ["/online-quran-classes-for-kids", "Online Quran Classes for Kids"],
                  ["/learn-tajweed-online", "Learn Tajweed Online"],
                  ["/hifz-quran-online", "Hifz Quran Online"],
                  ["/quran-teacher-online", "Online Quran Teacher"],
                  ["/free-quran-classes-online", "Free Quran Classes Online"],
                  ["/online-quran-for-beginners", "Online Quran for Beginners"],
                  ["/one-on-one-quran-classes", "One-on-One Quran Classes"],
                  ["/quran-classes-for-sisters", "Quran Classes for Sisters"],
                  ["/quran-classes-for-working-professionals", "Classes for Working Professionals"],
                  ["/female-quran-teacher-online", "Female Quran Teacher Online"],
                  ["/online-quran-classes-for-adults", "Quran Classes for Adults"],
                  ["/online-quran-classes", "Online Quran Classes"],
                  ["/online-quran-classes-no-masjid-nearby", "No Masjid Nearby? Learn Online"],
                  ["/quran-classes-near-me", "Quran Classes Near Me (Online)"],
                  ["/learn-quran-as-a-revert", "Learn Quran as a Revert"],
                  ["/special-needs-quran-classes", "Special Needs Quran Classes"],
                  ["/online-madrasah", "Online Madrasah for Kids"],
                  ["/nazra-quran-online", "Nazra Quran Online"],
                  ["/online-quran-classes-in-urdu", "Quran Classes in Urdu"],
                  ["/pricing", "Pricing & Plans"],
                  ["/about", "About NoorPath Academy"],
                  ["/founder", "Founder"],
                  ["/contact", "Contact NoorPath Academy"],
                  ["/blog", "Islamic Blog & Resources"],
                ].map(([href, label]) => (
                  <li key={String(label)}>
                    <Link href={String(href)} style={{ color: "var(--muted)", fontSize: ".85rem", textDecoration: "none", display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ color: "var(--emerald)", fontWeight: 700 }}>→</span> {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div style={{ borderTop: "1px solid var(--border)", paddingTop: 24 }}>
            <p style={{ color: "var(--muted)", fontSize: ".88rem", maxWidth: 820, margin: "0 auto", lineHeight: 1.8, textAlign: "center" }}>
              <strong style={{ color: "var(--charcoal)" }}>NoorPath Academy</strong> is an{" "}
              <Link href="/online-quran-classes" style={{ color: "var(--emerald)", fontWeight: 600 }}>online-only Quran academy</Link>.
              Start with <Link href="/online-quran-for-beginners" style={{ color: "var(--emerald)", fontWeight: 600 }}>Quran lessons for beginners</Link>,{" "}
              <Link href="/learn-tajweed-online" style={{ color: "var(--emerald)", fontWeight: 600 }}>Tajweed lessons</Link> or{" "}
              <Link href="/courses/daily-duas-for-kids" style={{ color: "var(--emerald)", fontWeight: 600 }}>daily duas for children</Link>, and
              meet your <Link href="/quran-teacher-online" style={{ color: "var(--emerald)", fontWeight: 600 }}>online Quran teacher</Link> in a free trial.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
