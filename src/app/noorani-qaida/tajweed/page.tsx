import ReadingPractice from "@/components/noorani-qaida/ReadingPractice";
import type { Metadata } from "next";
import { AlertCircle } from "lucide-react";
import { QAIDA_BASE_PATH, QAIDA_TAJWEED_TOPICS } from "@/data/noorani-qaida";
import { serializeJsonLd } from "@/lib/jsonLd";
import QaidaGamesWorksheetsGrid from "@/components/noorani-qaida/QaidaGamesWorksheetsGrid";
import {
  QAIDA_BASE_URL,
  QaidaBreadcrumbs,
  QaidaCallout,
  QaidaCourseCta,
  QaidaFaqs,
  QaidaPracticeSteps,
  QaidaRelatedLinks,
} from "@/components/noorani-qaida/QaidaSeoComponents";

// Recovery phase 2a (Dec 2026): the seven single-rule pages under /noorani-qaida/tajweed/{rule}
// were near-duplicates of each other; they 301 here (see src/data/recoveryRedirects.ts).

const PATH = `${QAIDA_BASE_PATH}/tajweed`;
const CELL = { padding: ".6rem .75rem", borderBottom: "1px solid var(--border)", textAlign: "left" as const, verticalAlign: "top" as const };
const URL = `${QAIDA_BASE_URL}/tajweed`;
const TITLE = "Tajweed Basics for Beginners: 7 Foundation Rules";
const DESCRIPTION =
  "Makharij, Noon Sakinah and Tanween, Meem Sakinah, Madd, Qalqalah, Ghunnah and Waqf on one page: what each rule is, examples, practice steps and common mistakes.";

const FAQS = [
  {
    question: "In what order should a beginner learn Tajweed rules?",
    answer:
      "A common order is the one on this page: articulation points first, then Noon Sakinah and Tanween, Meem Sakinah, Madd, Qalqalah, Ghunnah and finally stopping rules. Teachers and course editions vary, so follow your teacher's sequence where it differs.",
  },
  {
    question: "Do I need to finish Noorani Qaida before learning Tajweed?",
    answer:
      "Learners usually need to read letters, short vowels, Sukoon, Shaddah and Madd confidently first. Noorani Qaida builds that reading foundation, and many Qaida editions introduce some of these rules at the end.",
  },
  {
    question: "Can I learn Tajweed from this page alone?",
    answer:
      "This page helps with recognising where a rule applies and what to listen for. Accurate recitation still needs an audible model and correction from a qualified teacher or approved recitation.",
  },
  {
    question: "What is the difference between Ghunnah and Ikhfa?",
    answer:
      "Ghunnah is the nasal sound itself. Ikhfa is one of the rules for Noon Sakinah, Tanween and Meem Sakinah that decides how much of the letter is hidden; a Ghunnah is held as part of it.",
  },
];

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | NoorPath` },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    type: "article",
    images: [{
      url: "/resources/quran-pronunciation-troubleshooting.svg",
      width: 1200,
      height: 630,
      alt: "Tajweed basics for beginners",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/resources/quran-pronunciation-troubleshooting.svg"],
  },
};

export default function NooraniQaidaTajweedBasicsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LearningResource",
        "@id": `${URL}#resource`,
        name: TITLE,
        description: DESCRIPTION,
        url: URL,
        learningResourceType: "Tajweed foundation guide",
        educationalLevel: "Beginner",
        teaches: QAIDA_TAJWEED_TOPICS.map((topic) => topic.title),
        inLanguage: ["en", "ar"],
        isPartOf: { "@id": `${QAIDA_BASE_URL}#learning-resource` },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.noorpath.online" },
          { "@type": "ListItem", position: 2, name: "Noorani Qaida", item: QAIDA_BASE_URL },
          { "@type": "ListItem", position: 3, name: "Tajweed basics", item: URL },
        ],
      },
    ],
  };

  return (
    <article className="qaida-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      <header className="qaida-hero">
        <div className="qaida-container qaida-hero-grid">
          <div>
            <QaidaBreadcrumbs
              inverse
              items={[
                { label: "Home", href: "/" },
                { label: "Noorani Qaida", href: QAIDA_BASE_PATH },
                { label: "Tajweed basics" },
              ]}
            />
            <span className="qaida-eyebrow">Tajweed foundations · Beginner guide</span>
            <h1>Tajweed Basics for Beginners</h1>
            <p>
              Seven foundation rules on one page, in the order beginners usually meet them after
              Noorani Qaida. For each rule: what it is, how to spot it in the text, worked examples,
              a short practice routine and the most common mistake.
            </p>
          </div>
          <div className="qaida-arabic-hero" aria-label="Tajweed in Arabic">
            <span lang="ar" dir="rtl" style={{ fontSize: "clamp(3.8rem, 10vw, 7rem)" }}>التَّجْوِيد</span>
          </div>
        </div>
      </header>

      <div className="qaida-main">
        <div className="qaida-container">
          <section className="qaida-section" aria-labelledby="rules-overview-heading">
            <span className="qaida-eyebrow">At a glance</span>
            <h2 id="rules-overview-heading">The seven rules and what triggers them</h2>
            <div style={{ overflowX: "auto", marginTop: "1rem" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: ".95rem" }}>
                <thead>
                  <tr>{["#", "Rule", "Arabic", "What it covers"].map((h) => <th key={h} style={{ ...CELL, background: "var(--ivory)" }}>{h}</th>)}</tr>
                </thead>
                <tbody>
                  {QAIDA_TAJWEED_TOPICS.map((topic, index) => (
                    <tr key={topic.slug}>
                      <td style={CELL}>{index + 1}</td>
                      <td style={CELL}><a href={`#${topic.slug}`} style={{ color: "var(--emerald)", fontWeight: 600 }}>{topic.title}</a></td>
                      <td style={{ ...CELL, fontSize: "1.15rem", whiteSpace: "nowrap" }} lang="ar" dir="rtl">{topic.arabicTitle}</td>
                      <td style={CELL}>{topic.summary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {QAIDA_TAJWEED_TOPICS.map((topic, index) => (
            <section
              key={topic.slug}
              id={topic.slug}
              className="qaida-section"
              aria-labelledby={`${topic.slug}-heading`}
              style={{ scrollMarginTop: "90px" }}
            >
              <span className="qaida-eyebrow">Rule {index + 1} of {QAIDA_TAJWEED_TOPICS.length}</span>
              <h2 id={`${topic.slug}-heading`}>
                {topic.title} <span lang="ar" dir="rtl">({topic.arabicTitle})</span>
              </h2>
              <p>{topic.summary} {topic.explanation}</p>

              <div className="qaida-note-grid" style={{ marginTop: "1.25rem" }}>
                <QaidaCallout title="Mouth and sound cue">
                  <p>{topic.mouthGuide}</p>
                </QaidaCallout>
                <QaidaCallout title="How to spot it in the text" tone="blue">
                  <p>{topic.writingGuide}</p>
                </QaidaCallout>
              </div>

              <h3 style={{ marginTop: "1.5rem" }}>{topic.title} examples</h3>
              <div className="qaida-example-grid">
                {topic.examples.map((example) => (
                  <div className="qaida-example" key={`${example.arabic}-${example.transliteration}`}>
                    <span className="arabic" lang="ar" dir="rtl">{example.arabic}</span>
                    <strong>{example.transliteration}</strong>
                    {example.meaning && <small>{example.meaning}</small>}
                  </div>
                ))}
              </div>

              <h3 style={{ marginTop: "1.5rem" }}>How to practise {topic.title}</h3>
              <QaidaPracticeSteps steps={topic.practiceSteps} />
              <ReadingPractice slug={topic.slug} />

              <div className="qaida-note-grid" style={{ marginTop: "1.25rem" }}>
                <QaidaCallout title="Common mistake" tone="gold">
                  <p><AlertCircle size={17} aria-hidden="true" style={{ display: "inline", marginRight: ".4rem" }} />{topic.commonMistake}</p>
                </QaidaCallout>
                <QaidaCallout title="For parents">
                  <p>{topic.parentTip}</p>
                </QaidaCallout>
                <QaidaCallout title="For teachers" tone="gold">
                  <p>{topic.teacherTip}</p>
                </QaidaCallout>
              </div>
            </section>
          ))}

          <QaidaFaqs faqs={FAQS} />

          <QaidaRelatedLinks
            title="Related learning resources"
            links={[
              { href: `${QAIDA_BASE_PATH}/lessons/madd-alif`, label: "Madd lessons in Noorani Qaida", description: "The natural Madd patterns that come before Tajweed Madd rules." },
              { href: `${QAIDA_BASE_PATH}/guides/pronunciation`, label: "Pronunciation guide", description: "When audible modelling and teacher feedback matter." },
              { href: "/blog/tajweed-rules-complete-guide", label: "Tajweed rules: complete guide", description: "A longer read on the full set of Tajweed rules." },
              { href: "/learn-tajweed-online", label: "Live Tajweed classes", description: "One-to-one classes with corrective feedback." },
            ]}
          />

          <QaidaGamesWorksheetsGrid currentHref={PATH} limit={6} />

          <QaidaCourseCta
            title="Ready for teacher-guided Tajweed?"
            description="Explore live one-to-one Tajweed classes for learners ready to apply these foundations with corrective feedback."
          />
        </div>
      </div>
    </article>
  );
}
