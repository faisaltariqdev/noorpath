import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, PencilLine, Volume2 } from "lucide-react";
import {
  QAIDA_BASE_PATH,
  QAIDA_LETTER_BY_SLUG,
  QAIDA_LETTER_GROUP_BY_SLUG,
  QAIDA_LETTER_GROUPS,
  letterGroupPath,
  lettersOfGroup,
} from "@/data/noorani-qaida";
import type { QaidaLetter } from "@/data/noorani-qaida";
import LetterFindPractice from "@/components/noorani-qaida/LetterFindPractice";
import QaidaGamesWorksheetsGrid from "@/components/noorani-qaida/QaidaGamesWorksheetsGrid";
import {
  QAIDA_BASE_URL,
  QaidaBreadcrumbs,
  QaidaCallout,
  QaidaCourseCta,
  QaidaFaqs,
  QaidaRelatedLinks,
} from "@/components/noorani-qaida/QaidaSeoComponents";
import { serializeJsonLd } from "@/lib/jsonLd";

interface Props {
  params: Promise<{ group: string }>;
}

export const dynamicParams = false;
export const revalidate = false;

export function generateStaticParams() {
  return QAIDA_LETTER_GROUPS.map((group) => ({ group: group.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { group: slug } = await params;
  const group = QAIDA_LETTER_GROUP_BY_SLUG[slug];
  if (!group) return {};
  const url = `https://www.noorpath.online${letterGroupPath(group)}`;
  return {
    title: { absolute: `${group.metaTitle} | NoorPath` },
    description: group.metaDescription,
    keywords: lettersOfGroup(group).flatMap((letter) => letter.keywords.slice(0, 2)),
    alternates: { canonical: url },
    openGraph: {
      title: group.metaTitle,
      description: group.metaDescription,
      url,
      type: "article",
      images: [{
        url: "/marketing/noorani-qaida/alif-pronunciation-tracing-lesson.png",
        width: 1024,
        height: 488,
        alt: `NoorPath Arabic letter lesson: ${group.name}`,
      }],
    },
    twitter: {
      card: "summary_large_image",
      title: group.metaTitle,
      description: group.metaDescription,
      images: ["/marketing/noorani-qaida/alif-pronunciation-tracing-lesson.png"],
    },
  };
}

function LetterSection({ letter, family }: { letter: QaidaLetter; family: QaidaLetter[] }) {
  const contrast = letter.contrastSlug ? QAIDA_LETTER_BY_SLUG[letter.contrastSlug] : undefined;
  // Practise against letters of the same family first: they are the ones children actually confuse.
  const distractors = [
    ...family.filter((item) => item.slug !== letter.slug),
    ...(contrast && !family.some((item) => item.slug === contrast.slug) ? [contrast] : []),
  ]
    .slice(0, 3)
    .map((item) => ({ slug: item.slug, arabic: item.arabic, name: item.name }));
  const steps = letter.practiceSteps ?? [
    `Point to ${letter.name} among the other letters of this family.`,
    `Trace the main body of ${letter.name} before adding any dots.`,
    `Find ${letter.name} in its example word and in one joined form.`,
  ];

  return (
    <section id={letter.slug} className="qaida-section" aria-labelledby={`${letter.slug}-heading`} style={{ scrollMarginTop: "90px" }}>
      <span className="qaida-eyebrow">Letter {letter.id} of 28</span>
      <h2 id={`${letter.slug}-heading`}>
        {letter.name} <span lang="ar" dir="rtl">({letter.arabic})</span>
      </h2>
      <p>{letter.shapeGuide} {letter.childPrompt}</p>
      {letter.deepGuide && <p style={{ marginTop: "1rem" }}>{letter.deepGuide}</p>}

      <div className="qaida-forms" style={{ marginTop: "1.25rem" }} dir="rtl">
        {(["Isolated", "Initial", "Medial", "Final"] as const).map((label, formIndex) => (
          <div className="qaida-form" key={label}>
            <b lang="ar">{letter.forms[formIndex]}</b>
            <span dir="ltr">{label} form</span>
          </div>
        ))}
      </div>

      <h3 style={{ marginTop: "1.5rem" }}>Sound</h3>
      <p>
        Transliteration cue: <strong>“{letter.sound}”</strong>. Where it is pronounced:{" "}
        <strong>{letter.makhraj}</strong>.
      </p>

      <div className="qaida-example-grid" style={{ marginTop: "1rem" }}>
        <div className="qaida-example">
          <span className="arabic" lang="ar" dir="rtl">{letter.example}</span>
          <strong>{letter.exampleMeaning}</strong>
          <small>Example with {letter.name}</small>
        </div>
        {(letter.extraExamples ?? []).map((example) => (
          <div className="qaida-example" key={example.arabic}>
            <span className="arabic" lang="ar" dir="rtl">{example.arabic}</span>
            <strong>{example.meaning}</strong>
            <small>Extra {letter.name} word</small>
          </div>
        ))}
      </div>

      <div className="qaida-note-grid" style={{ marginTop: "1.25rem" }}>
        <QaidaCallout title="Common confusion" tone="gold">
          <p>{letter.commonConfusion}</p>
        </QaidaCallout>
        <QaidaCallout title="Writing">
          <p><PencilLine size={17} aria-hidden="true" style={{ display: "inline", marginRight: ".4rem" }} />{letter.writingCue}</p>
        </QaidaCallout>
        <QaidaCallout title="For parents">
          <p>{letter.parentTip}</p>
        </QaidaCallout>
        <QaidaCallout title="For teachers" tone="gold">
          <p>{letter.teacherTip}</p>
        </QaidaCallout>
      </div>

      <h3 style={{ marginTop: "1.5rem" }}>Practice</h3>
      <ol className="qaida-practice-steps" style={{ marginTop: ".75rem" }}>
        {steps.map((step, stepIndex) => (
          <li key={step}>
            <span aria-hidden="true">{stepIndex + 1}</span>
            <p>{step}</p>
          </li>
        ))}
      </ol>
      <div style={{ marginTop: "1rem" }}>
        <LetterFindPractice
          target={{ slug: letter.slug, arabic: letter.arabic, name: letter.name }}
          distractors={distractors}
        />
      </div>
    </section>
  );
}

export default async function ArabicLetterGroupPage({ params }: Props) {
  const { group: slug } = await params;
  const group = QAIDA_LETTER_GROUP_BY_SLUG[slug];
  if (!group) notFound();

  const letters = lettersOfGroup(group);
  const index = QAIDA_LETTER_GROUPS.findIndex((item) => item.slug === group.slug);
  const previous = index > 0 ? QAIDA_LETTER_GROUPS[index - 1] : null;
  const next = index < QAIDA_LETTER_GROUPS.length - 1 ? QAIDA_LETTER_GROUPS[index + 1] : null;
  const url = `https://www.noorpath.online${letterGroupPath(group)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LearningResource",
        "@id": `${url}#resource`,
        name: group.heading,
        description: group.metaDescription,
        url,
        learningResourceType: "Arabic letter reference",
        educationalLevel: "Beginner",
        typicalAgeRange: "3-12",
        teaches: letters.map((letter) => `${letter.name} (${letter.arabic}) recognition, joining forms and articulation`),
        inLanguage: ["en", "ar"],
        isPartOf: { "@id": `${QAIDA_BASE_URL}#learning-resource` },
      },
      {
        "@type": "FAQPage",
        mainEntity: group.faqs.map((faq) => ({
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
          { "@type": "ListItem", position: 3, name: group.name, item: url },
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
                { label: "Arabic Letters", href: `${QAIDA_BASE_PATH}#arabic-alphabet` },
                { label: group.name },
              ]}
            />
            <span className="qaida-eyebrow">Letter family {index + 1} of {QAIDA_LETTER_GROUPS.length}</span>
            <h1>{group.heading}</h1>
            <p>{group.intro}</p>
            <nav aria-label="Letters on this page" className="qaida-actions" style={{ flexWrap: "wrap" }}>
              {letters.map((letter) => (
                <a key={letter.slug} href={`#${letter.slug}`} className="btn-outline-np" style={{ color: "#fff", borderColor: "rgba(255,255,255,.55)" }}>
                  <span lang="ar">{letter.arabic}</span>&nbsp;{letter.name}
                </a>
              ))}
            </nav>
          </div>
          <div className="qaida-arabic-hero" aria-label={`Arabic letters: ${letters.map((l) => l.name).join(", ")}`}>
            <span lang="ar" dir="rtl" style={{ fontSize: "clamp(2.2rem, 7vw, 3.6rem)", letterSpacing: ".15em" }}>
              {letters.map((l) => l.arabic).join(" ")}
            </span>
          </div>
        </div>
      </header>

      <div className="qaida-main">
        <div className="qaida-container">
          <section className="qaida-section" aria-labelledby="family-key-heading">
            <span className="qaida-eyebrow">How to tell them apart</span>
            <h2 id="family-key-heading">The shape key for this family</h2>
            <p>{group.shapeKey}</p>
            <div className="qaida-note-grid" style={{ marginTop: "1.25rem" }}>
              <QaidaCallout title="Teacher tips" tone="gold">
                <ul>{group.teacherTips.map((tip) => <li key={tip}>{tip}</li>)}</ul>
              </QaidaCallout>
              <QaidaCallout title="Parent tips">
                <ul>{group.parentTips.map((tip) => <li key={tip}>{tip}</li>)}</ul>
              </QaidaCallout>
            </div>
          </section>

          {letters.map((letter) => (
            <LetterSection key={letter.slug} letter={letter} family={letters} />
          ))}

          <section className="qaida-section" aria-labelledby="progress-heading">
            <span className="qaida-eyebrow">Progress path</span>
            <h2 id="progress-heading">Ready for the next family?</h2>
            <p>Work through these steps in order. Move on when each step feels calm and quick, not when a set number of days has passed.</p>
            <ol className="qaida-practice-steps" style={{ marginTop: "1rem" }}>
              {group.progressPath.map((step, stepIndex) => (
                <li key={step}>
                  <span aria-hidden="true">{stepIndex + 1}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
            <div className="qaida-actions" style={{ marginTop: "1.25rem" }}>
              {previous && (
                <Link href={letterGroupPath(previous)} className="btn-outline-np">
                  <ArrowLeft size={16} aria-hidden="true" /> {previous.name}
                </Link>
              )}
              {next && (
                <Link href={letterGroupPath(next)} className="btn-primary-np">
                  Next: {next.name} <ArrowRight size={16} aria-hidden="true" />
                </Link>
              )}
            </div>
          </section>

          <QaidaCallout title="Audio and pronunciation note" tone="blue">
            <p><Volume2 size={17} aria-hidden="true" style={{ display: "inline", marginRight: ".4rem" }} />Written cues cannot reproduce every Arabic sound. NoorPath does not label public audio as Qari-reviewed until specific files complete formal review, so use a teacher or another approved listening model to check pronunciation.</p>
          </QaidaCallout>

          <QaidaFaqs faqs={group.faqs} />

          <QaidaRelatedLinks
            title="Continue learning"
            links={[
              { href: `${QAIDA_BASE_PATH}#arabic-alphabet`, label: "All letter families", description: "Return to the alphabet on the Noorani Qaida hub." },
              ...(next ? [{ href: letterGroupPath(next), label: `Next family: ${next.name}`, description: "Continue through the alphabet." }] : []),
              { href: `${QAIDA_BASE_PATH}/lessons/fatha`, label: "Add Fatha", description: "Read these letters with the first short vowel." },
              { href: `${QAIDA_BASE_PATH}/games`, label: "Noorani Qaida games", description: "Practise recognition with letter games." },
            ]}
          />

          <QaidaGamesWorksheetsGrid currentHref={letterGroupPath(group)} limit={6} />

          <QaidaCourseCta title="Want a teacher to check these sounds?" />
        </div>
      </div>
    </article>
  );
}
