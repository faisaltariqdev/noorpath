import type { Metadata } from "next";
import Link from "next/link";
import { TRIAL } from "@/lib/academyFacts";
import { buildStandardCourseJsonLd } from "@/lib/courseJsonLd";
import { BookOpen, Clock, Star } from "lucide-react";
import { PageCopyFaqs, PageCopySections } from "@/components/PageCopySections";
import { getPageCopy } from "@/lib/pageCopy";


export const revalidate = false;

const copy = getPageCopy("/online-quran-for-beginners");

export const metadata: Metadata = {
  title: { absolute: copy.title },
  description: copy.description,
  keywords: ["online quran for beginners", "quran for beginners", "learn quran for beginners", "quran beginners course", "start learning quran online", "quran from scratch", "noorani qaida for beginners", "how to learn quran online", "quran learning for beginners adults", "quran basics online"],
  alternates: { canonical: "https://www.noorpath.online/online-quran-for-beginners" },
  openGraph: {
    title: "Online Quran Classes for Beginners, 1-to-1 | NoorPath",
    description: "Start learning Quran from scratch with Noorani Qaida and a step-by-step live lesson path. Free trial request.",
    url: "https://www.noorpath.online/online-quran-for-beginners",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Online Quran for Beginners — NoorPath Academy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Quran for Beginners | NoorPath Academy",
    description: "Learn Quran from zero with Noorani Qaida and live one-to-one lessons. Free trial.",
    images: ["/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    buildStandardCourseJsonLd({
      name: "Online Quran for Beginners",
      description:
        "Beginner Quran program covering Arabic letters, Noorani Qaida, and foundational recitation with Tajweed for children and adults.",
      url: "https://www.noorpath.online/online-quran-for-beginners",
      workload: "PT30M",
      availableLanguage: ["English", "Urdu", "Arabic"],
    }),
    {
      "@type": "FAQPage",
      mainEntity: copy.faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.noorpath.online" },
        { "@type": "ListItem", position: 2, name: "Online Quran for Beginners", item: "https://www.noorpath.online/online-quran-for-beginners" },
      ],
    },
  ],
};

export default function OnlineQuranBeginnersPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <div className="page-hero">
        <div className="max-w-[1200px] mx-auto px-4 page-hero-content">
          <nav aria-label="Breadcrumb" style={{ marginBottom: 16 }}>
            <Link href="/" style={{ color: "var(--gold-lt)", fontSize: ".85rem" }}>Home</Link>
            <span style={{ color: "rgba(255,255,255,.4)", margin: "0 8px" }}>›</span>
            <span style={{ color: "rgba(255,255,255,.6)", fontSize: ".85rem" }}>Online Quran for Beginners</span>
          </nav>
          <span style={{ display: "inline-block", background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.2)", color: "rgba(255,255,255,.85)", borderRadius: 50, padding: "5px 16px", fontSize: ".8rem", fontWeight: 600, marginBottom: 16 }}>
            📖 Start from Zero — No Prior Knowledge Needed
          </span>
          <h1>{copy.h1}</h1>
          <p className="np-quick-answer" style={{ maxWidth: 760 }}>{copy.answer}</p>
          <div style={{ display: "flex", gap: 12, marginTop: 28, flexWrap: "wrap" }}>
            <Link href="/free-quran-classes-online" style={{ background: "var(--gold)", color: "var(--charcoal)", padding: "14px 28px", borderRadius: 12, fontWeight: 700, textDecoration: "none", fontSize: "1rem" }}>
              {copy.button} →
            </Link>
            <Link href="/courses/noorani-qaida-online" style={{ background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.3)", color: "#fff", padding: "14px 28px", borderRadius: 12, fontWeight: 600, textDecoration: "none", fontSize: "1rem" }}>
              View Noorani Qaida Course
            </Link>
          </div>
          <div style={{ display: "flex", gap: 20, marginTop: 28, flexWrap: "wrap" }}>
            {[
              { icon: <BookOpen size={14} />, label: "No prior knowledge needed" },
              { icon: <Star size={14} />, label: "Ages 4 to seniors" },
              { icon: <Clock size={14} />, label: "Free 30-min trial" },
            ].map((item) => (
              <span key={String(item.label)} style={{ display: "flex", alignItems: "center", gap: 6, color: "rgba(255,255,255,.8)", fontSize: ".83rem" }}>
                {item.icon} {item.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <section style={{ padding: "56px 0" }}>
        <div className="max-w-[1200px] mx-auto px-4">
          <PageCopySections copy={copy} />
        </div>
      </section>

      {/* Why start now */}
      <section style={{ padding: "72px 0", background: "var(--ivory)" }}>
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="max-w-[760px] mx-auto">
            <div>
              <span style={{ color: "var(--emerald)", fontWeight: 700, fontSize: ".82rem", letterSpacing: "1px", textTransform: "uppercase" }}>Start Today</span>
              <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(1.8rem,3vw,2.2rem)", color: "var(--charcoal)", marginTop: 8, marginBottom: 20 }}>
                What can you recognise already?
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {[
                  { icon: "١", title: "Spot the dots", desc: "Compare ب and ت. Which has a dot underneath? Point to it again when someone swaps their order." },
                  { icon: "٢", title: "Listen for the vowel", desc: "Try بَ then بِ. The first sounds like a short ba and the second like a short bi. Notice which mark moved." },
                  { icon: "٣", title: "Find the letter in a word", desc: "Look at بَاب. Can you find both letters with a dot underneath? Ask a tutor to show you why the shapes differ." },
                  { icon: "٤", title: "Tell the teacher where to begin", desc: "If the shapes look familiar but the sounds feel uncertain, bring that example to the first lesson." },
                ].map((item) => (
                  <div key={item.title} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                    <span style={{ fontSize: "1.6rem", flexShrink: 0 }}>{item.icon}</span>
                    <div>
                      <div style={{ fontWeight: 700, color: "var(--charcoal)", marginBottom: 2 }}>{item.title}</div>
                      <div style={{ fontSize: ".87rem", color: "var(--muted)", lineHeight: 1.65 }}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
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
            Begin Your Quran Journey Today
          </h2>
          <p style={{ color: "rgba(255,255,255,.75)", marginBottom: 28, maxWidth: 520, margin: "0 auto 28px" }}>
            Start from your current level with a live one-to-one lesson. Request a free trial before choosing a paid plan.
          </p>
          <Link href="/free-quran-classes-online" className="btn-primary-np">
            Start {TRIAL.classes} Free Trial Sessions →
          </Link>
        </div>
      </section>
    </>
  );
}
