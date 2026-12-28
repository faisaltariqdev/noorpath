import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CTAForm from "@/components/CTAForm";
import TrustPolicyStrip from "@/components/TrustPolicyStrip";
import WhatsAppLink from "@/components/WhatsAppLink";
import FaqJsonLd from "@/components/FaqJsonLd";
import { ORGANIZATION_REF, BASE_URL } from "@/lib/organizationSchema";
import {
  CheckCircle,
  MessageCircle,
  Check,
} from "lucide-react";
import {
  FAMILY_DISCOUNTS,
  REFUND_WINDOW_DAYS,
  TRIAL,
  TRIAL_OFFER,
  RESCHEDULE_NOTICE_HOURS,
} from "@/lib/academyFacts";
import { serializeJsonLd } from "@/lib/jsonLd";
import { buildCourseWithPricingJsonLd } from "@/lib/courseJsonLd";
import { PageCopyFaqs, PageCopySections } from "@/components/PageCopySections";
import { getPageCopy } from "@/lib/pageCopy";

export const revalidate = false;

const copy = getPageCopy("/online-quran-classes-for-kids");

export const metadata: Metadata = {
  title: { absolute: copy.title },
  description: copy.description,
  keywords: [
    "online quran classes for kids",
    "quran classes for children",
    "online quran teacher for kids",
    "quran lessons for beginners",
    "kids quran classes with tajweed",
    "one-to-one quran classes for children",
    "quran classes for kids online",
    "learn quran online for kids",
    "female quran teacher for kids",
    "noorani qaida for kids online",
    "hifz for kids online",
    "safe online quran classes",
    "free quran trial for kids",
    "after school quran classes online",
  ],
  alternates: { canonical: "https://www.noorpath.online/online-quran-classes-for-kids" },
  openGraph: {
    title: "Online Quran Classes for Kids, One-to-One | NoorPath",
    description:
      "Help your child learn the Quran online with one-to-one lessons, qualified teachers, flexible timings and 3 free trial sessions at NoorPath Academy.",
    url: "https://www.noorpath.online/online-quran-classes-for-kids",
    images: [
      {
        url: "/marketing/kids-online-quran-class.jpg",
        width: 1200,
        height: 800,
        alt: "Online Quran Classes for Kids — NoorPath Academy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Quran Classes for Kids, One-to-One | NoorPath",
    description:
      "Help your child learn the Quran online with one-to-one lessons, qualified teachers, flexible timings and 3 free trial sessions at NoorPath Academy.",
    images: ["/marketing/kids-online-quran-class.jpg"],
  },
};

const PAGE_URL = `${BASE_URL}/online-quran-classes-for-kids`;

const faqs = copy.faqs;

const kidsCourseJsonLd = buildCourseWithPricingJsonLd({
  name: "Online Quran Classes for Kids",
  description:
    "Live one-to-one online Quran classes for children ages 4–12, with tutor matching for Noorani Qaida, Tajweed, Hifz, daily duas and Islamic studies.",
  url: PAGE_URL,
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Online Quran Classes for Kids | One-to-One Lessons – NoorPath",
      description:
        "Help your child learn the Quran online with one-to-one lessons, qualified teachers, flexible timings and 3 free trial sessions at NoorPath Academy.",
      isPartOf: { "@type": "WebSite", "@id": `${BASE_URL}/#website`, url: BASE_URL },
      about: { "@id": `${PAGE_URL}#service` },
      mainEntity: { "@id": `${PAGE_URL}#course` },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#kids-hero-title", ".np-quick-answer"],
      },
    },
    {
      ...kidsCourseJsonLd,
      educationalLevel: "Beginner to Advanced",
      typicalAgeRange: "4-12",
      inLanguage: ["en", "ar", "ur"],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Online Quran Classes for Kids",
      description:
        "Live 1-on-1 online Quran lessons for children ages 4–12 with personalized tutor matching for Noorani Qaida, Tajweed, Hifz, daily duas, and Islamic studies.",
      provider: ORGANIZATION_REF,
      serviceType: "Online Quran Education for Children",
      audience: { "@type": "Audience", audienceType: "Children ages 4–12 and their parents" },
      url: PAGE_URL,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        name: `${TRIAL.classes} Free ${TRIAL.durationMinutes}-Minute Quran Trial Sessions`,
        description: `${TRIAL_OFFER} with no credit card required. Tutor availability confirmed after request.`,
        url: `${BASE_URL}/free-quran-classes-online`,
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
        { "@type": "ListItem", position: 2, name: "Online Quran Classes", item: `${BASE_URL}/online-quran-classes` },
        { "@type": "ListItem", position: 3, name: "Online Quran Classes for Kids", item: PAGE_URL },
      ],
    },
  ],
};

const trustStats = [
  { value: "1-to-1", label: "Private Live Lessons" },
  { value: `${TRIAL.classes} Free`, label: `${TRIAL.durationMinutes}-Min Trial Sessions` },
  { value: "No Card", label: "Required for Trial" },
  { value: "Flexible", label: "Timezone Scheduling" },
  { value: "Available", label: "Female Quran Tutors" },
];

export default function OnlineQuranClassesForKidsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* ══════════════════════════════════════════════════════════════
          SECTION 1 — HERO
          ══════════════════════════════════════════════════════════════ */}
      <header className="page-hero">
        <div className="max-w-[1200px] mx-auto px-4 page-hero-content">
          <nav aria-label="Breadcrumb" style={{ marginBottom: 16 }}>
            <Link href="/" style={{ color: "var(--gold-lt)", fontSize: ".85rem" }}>Home</Link>
            <span style={{ color: "rgba(255,255,255,.4)", margin: "0 8px" }}>›</span>
            <Link href="/online-quran-classes" style={{ color: "var(--gold-lt)", fontSize: ".85rem" }}>Online Quran Classes</Link>
            <span style={{ color: "rgba(255,255,255,.4)", margin: "0 8px" }}>›</span>
            <span style={{ color: "rgba(255,255,255,.75)", fontSize: ".85rem" }}>For Kids</span>
          </nav>

          <h1 id="kids-hero-title">{copy.h1}</h1>

          <p className="np-quick-answer" style={{ maxWidth: 760, fontSize: "1.05rem", lineHeight: 1.8, marginBottom: 20 }}>{copy.answer}</p>

          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center", marginTop: 26 }}>
            <a href="#trial-form" className="btn-primary-np" style={{ textDecoration: "none" }}>
              {copy.button} →
            </a>
            <WhatsAppLink
              href={`https://wa.me/923124877906?text=${encodeURIComponent(
                "Assalamu Alaikum! I would like to book the free Quran trial sessions for my child at NoorPath Academy. Please share details."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-np"
              style={{ color: "#fff", borderColor: "rgba(255,255,255,.55)" }}
            >
              <MessageCircle size={17} aria-hidden="true" style={{ marginRight: 6 }} />
              WhatsApp Us
            </WhatsAppLink>
            <Link href="/pricing" className="btn-outline-np" style={{ color: "#fff", borderColor: "rgba(255,255,255,.55)" }}>
              View Pricing &amp; Plans
            </Link>
            <span style={{ color: "rgba(255,255,255,.75)", fontSize: ".85rem", display: "inline-flex", alignItems: "center", gap: 6 }}>
              ✓ Ages 4–12 · Female tutors available · Timezone matching ·{" "}
              <Link href="/online-quran-classes-for-4-year-olds" style={{ color: "var(--gold-lt)", textDecoration: "underline" }}>Starting at 4?</Link>
            </span>
          </div>
        </div>
      </header>

      {/* TRUST STATS BAR */}
      <section style={{ background: "var(--emerald)", padding: "18px 0" }} aria-label="Key Service Highlights">
        <div className="max-w-[1200px] mx-auto px-4">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "20px 36px" }}>
            {trustStats.map((s) => (
              <div key={s.label} style={{ textAlign: "center" }}>
                <div style={{ color: "#fff", fontWeight: 800, fontSize: "1.15rem" }}>{s.value}</div>
                <div style={{ color: "rgba(255,255,255,.85)", fontSize: ".76rem", fontWeight: 500 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HERO VISUAL & CLASS SNAPSHOT */}
      <section style={{ padding: "44px 0 20px" }}>
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-12">
            <div style={{ borderRadius: 18, overflow: "hidden", border: "1px solid var(--border)", position: "relative" }}>
              <Image
                src="/marketing/kids-online-quran-class.jpg"
                alt="Child learning Quran online at home with a live one-to-one tutor on a tablet"
                width={900}
                height={600}
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </div>
            <div>
              <span className="section-eyebrow">An example for a beginner</span>
              <h2 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "1.65rem", color: "var(--charcoal)", margin: "8px 0 14px" }}>
                What happens when my child guesses a letter?
              </h2>
              <p style={{ color: "var(--muted)", lineHeight: 1.75, marginBottom: 18 }}>
                Imagine your child mixes up <span lang="ar" dir="rtl">ب</span> and <span lang="ar" dir="rtl">ت</span>.
                A tutor might cover the rest of the line and ask, “Where are the dots?” Then they can
                put both letters in a different order. If your child can pick out the letters without
                copying, you have a specific skill to practise tomorrow.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {[
                  { v: "1-on-1", l: "Private live video sessions" },
                  { v: "Interactive", l: "Visual letter games & drills" },
                  { v: "Ages 4+", l: "Beginner-friendly progression" },
                  { v: "No Card", l: "3 free trial sessions to start" },
                ].map((x) => (
                  <div key={x.l} style={{ background: "rgba(10,110,79,.05)", borderRadius: 12, padding: "12px 14px" }}>
                    <div style={{ fontWeight: 800, color: "var(--emerald)", fontSize: "1.05rem" }}>{x.v}</div>
                    <div style={{ fontSize: ".76rem", color: "var(--muted)", marginTop: 2 }}>{x.l}</div>
                  </div>
                ))}
              </div>
              <p style={{ fontSize: ".88rem", color: "var(--muted)", margin: 0 }}>
                Explore our wider academic curriculum in the{" "}
                <Link href="/online-quran-classes" style={{ color: "var(--emerald)", fontWeight: 600 }}>
                  main online Quran classes guide
                </Link>{" "}
                or start with our{" "}
                <Link href="/free-quran-classes-online" style={{ color: "var(--emerald)", fontWeight: 600 }}>
                  free trial session details
                </Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: "56px 0" }}>
        <div className="max-w-[1200px] mx-auto px-4">
          <PageCopySections copy={copy} />
          <p style={{ color: "var(--slate)", lineHeight: 1.75, margin: "28px 0 0" }}>
            <strong>Two or more children?</strong> Sibling discounts:{" "}
            {FAMILY_DISCOUNTS.map((d) => `${d.siblings} ${d.discountPercent}%`).join(", ")}. Lesson times are arranged in your own time
            zone. See times for the <Link href="/locations/online-quran-classes-uk" style={{ color: "var(--emerald)", fontWeight: 700 }}>UK</Link>,{" "}
            <Link href="/locations/online-quran-classes-usa" style={{ color: "var(--emerald)", fontWeight: 700 }}>USA</Link>,{" "}
            <Link href="/locations/online-quran-classes-canada" style={{ color: "var(--emerald)", fontWeight: 700 }}>Canada</Link>,{" "}
            <Link href="/locations/online-quran-classes-australia" style={{ color: "var(--emerald)", fontWeight: 700 }}>Australia</Link> or{" "}
            <Link href="/locations" style={{ color: "var(--emerald)", fontWeight: 700 }}>another country</Link>.
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 6 — PARENT PORTAL AND PROGRESS
          ══════════════════════════════════════════════════════════════ */}
      <section style={{ background: "linear-gradient(180deg, #f7faf8, #fff)", padding: "72px 0", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }} aria-labelledby="portal-heading">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="section-eyebrow">Full Transparency for Families</span>
              <h2 id="portal-heading" className="section-title">
                Parent Portal &amp; Progress Tracking
              </h2>
              <p style={{ color: "var(--muted)", lineHeight: 1.75, marginBottom: 20 }}>
                We believe parents should never be left wondering how their child is progressing. NoorPath provides enrolled
                families with a dedicated, secure Parent Portal to follow each lesson&apos;s outcome:
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 24 }}>
                {[
                  {
                    title: "Live Attendance Tracking",
                    desc: "View confirmed class dates, completed sessions, and upcoming recurring slots at a glance.",
                  },
                  {
                    title: "Homework & Reading Assignments",
                    desc: "See exact Noorani Qaida pages, Surah verses, or daily duas assigned by the teacher for home review.",
                  },
                  {
                    title: "Milestone & Surah Completion",
                    desc: "Celebrate tangible progress as your child finishes Qaida modules, masters Tajweed rules, and memorizes Surahs.",
                  },
                  {
                    title: "Teacher Feedback Notes",
                    desc: "Read direct remarks from your child's tutor highlighting pronunciation accuracy, effort, and areas to reinforce.",
                  },
                  {
                    title: "Straightforward Rescheduling",
                    desc: `Need to adjust a session for a family event or doctor visit? Request a move with ${RESCHEDULE_NOTICE_HOURS} hours' notice directly through student support.`,
                  },
                ].map((item) => (
                  <div key={item.title} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <div style={{ width: 22, height: 22, borderRadius: "50%", background: "rgba(10,110,79,.12)", color: "var(--emerald)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                      <Check size={14} />
                    </div>
                    <div>
                      <strong style={{ color: "var(--charcoal)", fontSize: ".92rem", display: "block" }}>{item.title}</strong>
                      <span style={{ color: "var(--muted)", fontSize: ".85rem", lineHeight: 1.6 }}>{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a href="#trial-form" className="btn-primary-np" style={{ textDecoration: "none" }}>
                  Start {TRIAL.classes} Free Trial Sessions →
                </a>
                <Link href="/pricing" className="btn-outline-np" style={{ textDecoration: "none" }}>
                  View Family Pricing Plans
                </Link>
              </div>
            </div>

            <div style={{ borderRadius: 18, overflow: "hidden", border: "1px solid var(--border)", boxShadow: "0 12px 36px rgba(10,110,79,.08)" }}>
              <Image
                src="/marketing/parent-portal-promo.jpg"
                alt="NoorPath Academy Parent Portal preview showing student attendance, homework tasks, and progress reports"
                width={800}
                height={550}
                sizes="(max-width: 1024px) 100vw, 550px"
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* STRUGGLING CHILD DIAGNOSTIC RESOURCES */}
      <section style={{ padding: "64px 0" }} aria-labelledby="kids-support-heading">
        <div className="max-w-[1200px] mx-auto px-4">
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <span className="section-eyebrow">Parent Support &amp; Problem Solving</span>
            <h2 id="kids-support-heading" className="section-title">
              When Quran Learning Feels Challenging at Home
            </h2>
            <p style={{ color: "var(--muted)", maxWidth: 720, margin: "12px auto 0", lineHeight: 1.75 }}>
              If your child resists sitting down or struggles to remember letters, it is almost always a signal about fatigue,
              session length, or teacher rapport — not lack of ability. Read our family guides:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              {
                href: "/blog/child-wont-sit-for-quran-class",
                title: "Child Won't Sit for Class",
                desc: "Why 10 calm minutes beat 40 tearful ones, and how to reset your child's learning routine positively.",
              },
              {
                href: "/blog/quran-homework-kids-wont-practice",
                title: "Refusing Daily Practice",
                desc: "How to turn homework into an easy 5-minute daily echo instead of a stressful family struggle.",
              },
              {
                href: "/blog/child-forgets-arabic-letters",
                title: "Forgetting Arabic Letters",
                desc: "Understanding what letter confusion signals and the spaced-repetition method that cements memory.",
              },
              {
                href: "/blog/quran-classes-for-adhd-kids",
                title: "Quran Learning & ADHD",
                desc: "Short lesson bursts, movement breaks, and how a private 1-on-1 tutor adapts pacing.",
              },
              {
                href: "/blog/quran-classes-for-autistic-kids",
                title: "Autism-Friendly Quran Lessons",
                desc: "How to teach Quran to an autistic child: listening first, short predictable sessions and a calm setup.",
              },
              {
                href: "/blog/quran-for-children-with-dyslexia",
                title: "Dyslexia & Arabic Letters",
                desc: "One letter at a time, look-alike letters kept apart, and full harakat for children who find reading hard.",
              },
              {
                href: "/online-madrasah",
                title: "Online Madrasah for Kids",
                desc: "Quran reading, daily duas and Islamic studies together, one-to-one at home.",
              },
              {
                href: "/special-needs-quran-classes",
                title: "Special Needs Quran Classes",
                desc: "Short private 1-on-1 lessons for autism, ADHD, dyslexia, speech delay or anxiety.",
              },
              {
                href: "/blog/quran-classes-for-shy-or-anxious-kids",
                title: "Shy or Anxious Reciters",
                desc: "How private 1-on-1 teaching removes peer pressure and builds gentle recitation confidence.",
              },
              {
                href: "/blog/bilingual-kids-learning-quran-arabic",
                title: "Bilingual Children & Arabic",
                desc: "How English-first and mixed-language homes build correct pronunciation without native Arabic speakers.",
              },
              {
                href: "/blog/single-parent-flexible-quran-classes-for-kids",
                title: "Flexible Family Routines",
                desc: "How busy working parents and single caregivers coordinate dependable weekend or evening slots.",
              },
              {
                href: "/blog/female-quran-teacher-for-kids",
                title: "Female Tutors for Daughters",
                desc: "Finding an experienced, patient female Hafiza tutor for your daughter in a safe home setting.",
              },
            ].map((guide) => (
              <Link key={guide.href} href={guide.href} style={{ textDecoration: "none" }}>
                <div className="content-card" style={{ height: "100%", borderTop: "3px solid var(--emerald)" }}>
                  <h3 style={{ fontSize: ".92rem", fontWeight: 700, color: "var(--charcoal)", marginBottom: 6 }}>
                    {guide.title} →
                  </h3>
                  <p style={{ color: "var(--muted)", fontSize: ".82rem", lineHeight: 1.6, margin: 0 }}>
                    {guide.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Published parent trust strip */}
          <TrustPolicyStrip />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 7 — FAQS
          ══════════════════════════════════════════════════════════════ */}
      <section style={{ background: "var(--ivory)", padding: "72px 0", borderTop: "1px solid var(--border)" }}>
        <div className="max-w-[800px] mx-auto px-4">
          <FaqJsonLd faqs={faqs} pageUrl={PAGE_URL} />
          <PageCopyFaqs copy={copy} />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 8 — FINAL CTA & TRIAL BOOKING FORM
          ══════════════════════════════════════════════════════════════ */}
      <section className="cta-section" id="trial-form" style={{ scrollMarginTop: 80 }}>
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span
                style={{
                  color: "var(--gold-lt)",
                  fontWeight: 800,
                  fontSize: ".78rem",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  display: "block",
                  marginBottom: 10,
                }}
              >
                No Credit Card Required · Free 1-on-1 Trial
              </span>
              <h2
                style={{
                  fontFamily: "var(--font-playfair), serif",
                  color: "#fff",
                  fontSize: "clamp(1.9rem, 4vw, 2.6rem)",
                  lineHeight: 1.25,
                  marginBottom: 18,
                }}
              >
                Give Your Child a Meaningful Quran Learning Journey
              </h2>
              <p style={{ color: "rgba(255,255,255,.8)", lineHeight: 1.75, marginBottom: 20, fontSize: "1rem" }}>
                Book {TRIAL_OFFER} today. Experience our live one-to-one teaching,
                see how your child connects with the tutor, and receive a clear personal learning recommendation before choosing any paid plan.
              </p>

              <div style={{ display: "grid", gap: 10, marginBottom: 28 }}>
                {[
                  `3 free 30-minute private lessons (no charge, no card)`,
                  "Male & female Quran teachers available",
                  "Scheduled in your local timezone around school hours",
                  `Sibling discounts from ${FAMILY_DISCOUNTS[0].discountPercent}% to ${FAMILY_DISCOUNTS[2].discountPercent}%`,
                  `${REFUND_WINDOW_DAYS}-day full refund after your first paid class`,
                  "Cancel anytime with 7 days' notice before renewal",
                ].map((item) => (
                  <div key={item} style={{ display: "flex", alignItems: "center", gap: 10, color: "rgba(255,255,255,.9)", fontSize: ".9rem" }}>
                    <CheckCircle size={17} style={{ color: "var(--gold-lt)", flexShrink: 0 }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                <WhatsAppLink
                  href={`https://wa.me/923124877906?text=${encodeURIComponent(
                    "Assalamu Alaikum! I would like to book the free Quran trial sessions for my child. Please share available lesson times."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-np"
                  style={{ color: "#fff", borderColor: "rgba(255,255,255,.6)", textDecoration: "none" }}
                >
                  <MessageCircle size={17} aria-hidden="true" style={{ marginRight: 6 }} />
                  Inquire on WhatsApp
                </WhatsAppLink>
                <Link href="/pricing" style={{ color: "var(--gold-lt)", fontSize: ".88rem", textDecoration: "underline" }}>
                  Compare monthly lesson plans →
                </Link>
              </div>
            </div>

            <div className="cta-form-wrap" id="cta">
              <h3
                style={{
                  fontFamily: "var(--font-playfair), serif",
                  color: "#fff",
                  fontSize: "1.3rem",
                  marginBottom: 16,
                  textAlign: "center",
                }}
              >
                Start {TRIAL.classes} Free Trial Sessions
              </h3>
              <p style={{ color: "rgba(255,255,255,.75)", fontSize: ".82rem", textAlign: "center", margin: "-6px 0 16px" }}>
                Takes 30 seconds · No credit card required · Tutor availability confirmed
              </p>
              <CTAForm idPrefix="kids-trial" formVariant="kids-bottom" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
