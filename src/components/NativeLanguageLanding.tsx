import Link from "next/link";
import FaqJsonLd from "@/components/FaqJsonLd";
import { BASE_URL } from "@/lib/academyFacts";
import type { NativeLanguagePage } from "@/data/nativeLanguagePages";

const ENGLISH_NOTE: Record<string, { label: string; text: string }> = {
  fi: { label: "Tuntien kieli: englanti", text: "Kaikki tunnit pidetään englanniksi (Koraani luetaan arabiaksi). Tämä sivu on suomeksi, jotta vanhemmat ymmärtävät palvelun." },
  da: { label: "Undervisningssprog: engelsk", text: "Al undervisning foregår på engelsk (Koranen reciteres på arabisk). Denne side er på dansk, så forældre kan forstå tilbuddet." },
  es: { label: "Idioma de las clases: inglés", text: "Todas las clases se imparten en inglés (el Corán se recita en árabe). Esta página está en español para que las familias entiendan el servicio." },
  it: { label: "Lingua delle lezioni: inglese", text: "Tutte le lezioni si tengono in inglese (il Corano viene recitato in arabo). Questa pagina è in italiano per aiutare le famiglie a capire il servizio." },
  fr: { label: "Langue des cours : anglais", text: "Tous les cours sont donnés en anglais (le Coran est récité en arabe). Cette page est en français pour aider les familles à comprendre le service." },
};

export function nativeMetadata(p: NativeLanguagePage) {
  const url = `${BASE_URL}${p.path}`;
  return {
    title: { absolute: p.metaTitle },
    description: p.metaDescription,
    keywords: p.keywords,
    alternates: {
      canonical: url,
      languages: {
        [p.lang]: url,
        "x-default": `${BASE_URL}/online-quran-classes`,
      },
    },
    openGraph: {
      title: p.metaTitle,
      description: p.metaDescription,
      url,
      type: "website" as const,
      locale: p.ogLocale,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: p.metaTitle }],
    },
    twitter: { card: "summary_large_image" as const, title: p.metaTitle, description: p.metaDescription, images: ["/og-image.png"] },
  };
}

export default function NativeLanguageLanding({ page: p }: { page: NativeLanguagePage }) {
  const url = `${BASE_URL}${p.path}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: p.h1,
        description: p.metaDescription,
        inLanguage: p.lang,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: p.breadcrumbHome, item: BASE_URL },
          { "@type": "ListItem", position: 2, name: p.h1, item: url },
        ],
      },
    ],
  };

  return (
    <div lang={p.lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="page-hero">
        <div className="max-w-[1200px] mx-auto px-4 page-hero-content">
          <h1>{p.h1}</h1>
          <p>{p.intro}</p>
          {ENGLISH_NOTE[p.lang] && <p style={{ fontWeight: 700, color: "var(--gold-lt)" }}>🗣️ {ENGLISH_NOTE[p.lang].label}</p>}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 24 }}>
            <Link href="/free-quran-classes-online" className="btn-primary-np">{p.ctaButton}</Link>
          </div>
        </div>
      </div>

      <section>
        <div className="max-w-[1000px] mx-auto px-4">
          {ENGLISH_NOTE[p.lang] && (
            <div role="note" style={{ background: "#fff8e6", border: "1px solid var(--gold)", borderRadius: 12, padding: "14px 20px", marginBottom: 20, fontSize: ".95rem", lineHeight: 1.7, color: "#374151" }}>
              <strong>🗣️ {ENGLISH_NOTE[p.lang].label}.</strong> {ENGLISH_NOTE[p.lang].text}
            </div>
          )}
          <div
            style={{ background: "rgba(10,110,79,.06)", borderLeft: "4px solid var(--emerald)", borderRadius: 12, padding: "22px 28px", marginBottom: 40, fontSize: ".95rem", lineHeight: 1.75, color: "#374151" }}
          >
            <strong style={{ color: "var(--emerald)" }}>{p.quickAnswerLabel} </strong>
            {p.quickAnswer}
          </div>

          <h2 className="section-title" style={{ textAlign: "center", marginBottom: 28 }}>{p.sectionTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
            {p.points.map((pt) => (
              <div key={pt.title} style={{ background: "var(--ivory)", border: "1px solid var(--border)", borderRadius: 14, padding: "20px 22px" }}>
                <h3 style={{ fontWeight: 700, color: "var(--emerald)", marginBottom: 6 }}>{pt.title}</h3>
                <p style={{ color: "var(--slate)", fontSize: ".92rem", lineHeight: 1.7, margin: 0 }}>{pt.text}</p>
              </div>
            ))}
          </div>

          <h2 className="section-title" style={{ textAlign: "center", marginBottom: 20 }}>{p.stepsTitle}</h2>
          <ol style={{ maxWidth: 720, margin: "0 auto 48px", paddingLeft: 22, color: "var(--slate)", lineHeight: 1.9 }}>
            {p.steps.map((s) => <li key={s}>{s}</li>)}
          </ol>

          <h2 className="section-title" style={{ textAlign: "center", marginBottom: 20 }}>{p.faqTitle}</h2>
          <FaqJsonLd faqs={p.faqs.map((f) => ({ q: f.q, a: f.a }))} pageUrl={url} />
          <div style={{ maxWidth: 800, margin: "0 auto 48px" }}>
            {p.faqs.map((f) => (
              <details key={f.q} className="faq-acc" style={{ border: "1px solid var(--border)", borderRadius: 10, marginBottom: 12, overflow: "hidden" }}>
                <summary style={{ padding: "16px 20px", fontWeight: 700, cursor: "pointer", background: "var(--ivory)" }}>{f.q}</summary>
                <p style={{ padding: "14px 20px", margin: 0, color: "var(--slate)", lineHeight: 1.7 }}>{f.a}</p>
              </details>
            ))}
          </div>

          <div style={{ textAlign: "center", background: "var(--ivory)", border: "1px solid var(--border)", borderRadius: 16, padding: "32px 20px", marginBottom: 24 }}>
            <h2 className="section-title">{p.ctaTitle}</h2>
            <p style={{ color: "var(--muted)", maxWidth: 560, margin: "10px auto 20px" }}>{p.ctaText}</p>
            <Link href="/free-quran-classes-online" className="btn-primary-np">{p.ctaButton}</Link>
          </div>
          <p style={{ textAlign: "center", fontSize: ".9rem" }}>
            <Link href={`/locations/${p.countrySlug}`} hrefLang="en" style={{ color: "var(--emerald)", fontWeight: 600 }}>{p.englishHubLabel}</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
