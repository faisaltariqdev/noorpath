import type { Metadata } from "next";
import MoreTools from "@/components/tools/MoreTools";
import Link from "next/link";
import TajweedQuiz from "@/components/tools/TajweedQuiz";
import { serializeJsonLd } from "@/lib/jsonLd";
import { absolutePageTitle } from "@/lib/pageTitle";
import { BASE_URL } from "@/lib/academyFacts";
import { QUESTIONS_PER_ROUND, TAJWEED_LEVELS, TAJWEED_QUESTIONS } from "@/lib/tools/tajweedQuizData";
import { BookOpen, HelpCircle, ListChecks } from "lucide-react";

const URL = `${BASE_URL}/tools/tajweed-quiz`;
const TITLE = "Tajweed Quiz Online: Free Test for Kids & Adults";
const DESCRIPTION = `Free Tajweed quiz with ${TAJWEED_QUESTIONS.length} questions in three levels. Test Noon Sakinah, Meem Sakinah, Qalqalah, Madd and stopping signs, with the reason after each answer.`;

export const metadata: Metadata = {
  title: absolutePageTitle(`${TITLE} | NoorPath`),
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "NoorPath Academy",
    type: "website",
    locale: "en_GB",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Tajweed Quiz by NoorPath Academy" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og-image.png"] },
};

const RULES = [
  {
    rule: "Noon Sakinah and Tanween",
    covers: "Izhar, Idgham, Iqlab and Ikhfa",
    example: "مِنْ بَعْدِ",
    note: "Noon followed by Ba is Iqlab: read as a Meem with Ghunnah.",
  },
  {
    rule: "Meem Sakinah",
    covers: "Ikhfa Shafawi, Idgham Shafawi and Izhar Shafawi",
    example: "لَهُمْ مَا",
    note: "Meem followed by Meem merges with Ghunnah.",
  },
  {
    rule: "Qalqalah",
    covers: "The five letters ق ط ب ج د, minor and major",
    example: "الْفَلَقِ",
    note: "Stopping on Qaf gives the stronger, major Qalqalah.",
  },
  {
    rule: "Madd",
    covers: "Natural, Muttasil, Munfasil, Lazim, Arid, Leen and Badal",
    example: "الضَّالِّينَ",
    note: "Madd Lazim, always six counts.",
  },
  {
    rule: "Heavy and light letters",
    covers: "The seven heavy letters, Ra, and the Lam in the name of Allah",
    example: "بِسْمِ اللَّهِ",
    note: "The Lam is light after a Kasrah.",
  },
  {
    rule: "Stopping signs",
    covers: "Required stop, no stop, permitted stop and Sakt",
    example: "مـ",
    note: "The small Meem marks a required stop.",
  },
];

const SAMPLE_IDS = ["b8", "b11", "i7", "i11", "a2", "a14"];
const SAMPLES = SAMPLE_IDS.map((id) => TAJWEED_QUESTIONS.find((q) => q.id === id)).filter(
  (q): q is (typeof TAJWEED_QUESTIONS)[number] => Boolean(q),
);

const FAQS = [
  {
    q: "Is this Tajweed quiz free?",
    a: "Yes. The quiz opens in your browser with no account and no payment. Your best score is saved only on your own device.",
  },
  {
    q: "Who is the quiz for?",
    a: "Children and adults who are learning to recite the Quran with Tajweed. Beginner level suits learners who have just met the rule names. Intermediate and Advanced suit learners who are already reading from the Mushaf.",
  },
  {
    q: "Which Tajweed rules does the quiz cover?",
    a: "Noon Sakinah and Tanween, Meem Sakinah, Qalqalah, the main types of Madd, heavy and light letters, and the common stopping signs.",
  },
  {
    q: "Which recitation do the answers follow?",
    a: "The answers follow the recitation of Hafs from Asim, which is the reading most learners use. Where reciters differ on the length of a Madd, the question asks for the name of the rule instead of a count.",
  },
  {
    q: "Can I learn Tajweed from a quiz alone?",
    a: "No. A quiz tests whether you can recognise a rule. Reciting it correctly needs a teacher who listens to you and corrects your pronunciation.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
        { "@type": "ListItem", position: 2, name: "Tools", item: `${BASE_URL}/tools` },
        { "@type": "ListItem", position: 3, name: "Tajweed Quiz", item: URL },
      ],
    },
    {
      "@type": "WebApplication",
      "@id": URL,
      name: "NoorPath Tajweed Quiz",
      url: URL,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any (web browser)",
      isAccessibleForFree: true,
      inLanguage: "en",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      description: DESCRIPTION,
      publisher: { "@type": "Organization", "@id": `${BASE_URL}/#organization`, name: "NoorPath Academy", url: BASE_URL },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

const panel = "bg-white border border-[var(--border)] rounded-3xl p-6 sm:p-8 shadow-sm";
const heading = "font-serif text-2xl font-bold text-[var(--charcoal)] mb-4 flex items-center gap-2.5";

export default function TajweedQuizPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
        <header
          className="relative overflow-hidden text-white pt-28 sm:pt-32 pb-16 px-4 sm:px-6"
          style={{ background: "linear-gradient(135deg, #021a11 0%, #063824 60%, #0b5336 100%)" }}
        >
          <div className="relative max-w-4xl mx-auto text-center space-y-4">
            <nav aria-label="Breadcrumb" className="inline-flex items-center gap-1.5 text-xs text-white/70 mb-2">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/tools" className="hover:text-white transition-colors">
                Tools
              </Link>
              <span>/</span>
              <span className="text-[var(--gold-lt)]">Tajweed Quiz</span>
            </nav>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Tajweed Quiz
            </h1>
            <p className="max-w-2xl mx-auto text-sm sm:text-base text-white/80" style={{ lineHeight: 1.75 }}>
              Test your Tajweed rules with {TAJWEED_QUESTIONS.length} questions in {TAJWEED_LEVELS.length} levels. Each
              round has {QUESTIONS_PER_ROUND} questions, and you see the correct answer and the reason straight away.
              Free, with no sign-up.
            </p>
          </div>
        </header>

        <section className="max-w-4xl mx-auto px-4 sm:px-6 -mt-8 relative z-10 pb-16">
          <TajweedQuiz />

          <div className="mt-14 space-y-10">
            <div className={panel}>
              <h2 className={heading}>
                <ListChecks size={24} className="text-[var(--emerald)]" />
                <span>What the Tajweed quiz covers</span>
              </h2>
              <p className="text-sm text-[var(--slate)] leading-relaxed mb-5">
                The questions follow the order most teachers use: rule names and letters first, then finding the rule in
                real Quran words, then the longer Madd types and stopping signs.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="border-b border-[var(--border)] text-[var(--charcoal)]">
                      <th className="py-2 pr-3 font-bold">Rule</th>
                      <th className="py-2 pr-3 font-bold">What is tested</th>
                      <th className="py-2 pr-3 font-bold">Example</th>
                    </tr>
                  </thead>
                  <tbody>
                    {RULES.map((row) => (
                      <tr key={row.rule} className="border-b border-[var(--border)] align-top">
                        <td className="py-3 pr-3 font-semibold text-[var(--charcoal)]">{row.rule}</td>
                        <td className="py-3 pr-3 text-[var(--slate)]">{row.covers}</td>
                        <td className="py-3 pr-3 text-[var(--slate)]">
                          <span className="arabic block text-2xl text-[var(--emerald)]" lang="ar">
                            {row.example}
                          </span>
                          <span className="block text-xs mt-1">{row.note}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className={panel}>
              <h2 className={heading}>
                <BookOpen size={24} className="text-[var(--emerald)]" />
                <span>Sample Tajweed questions and answers</span>
              </h2>
              <p className="text-sm text-[var(--slate)] leading-relaxed mb-5">
                Six questions from the quiz, two from each level. Open a question to see the answer.
              </p>
              <div className="space-y-3">
                {SAMPLES.map((q) => (
                  <details key={q.id} className="group border border-[var(--border)] rounded-2xl px-4 py-3.5 bg-[var(--ivory)] open:bg-white">
                    <summary className="font-semibold text-sm text-[var(--charcoal)] cursor-pointer list-none flex justify-between items-center gap-3">
                      <span>
                        {q.question}
                        {q.arabic && (
                          <span className="arabic text-xl text-[var(--emerald)] mx-2" lang="ar">
                            {q.arabic}
                          </span>
                        )}
                      </span>
                      <span className="text-[var(--emerald)] group-open:rotate-180 transition-transform font-bold shrink-0">↓</span>
                    </summary>
                    <p className="text-sm text-[var(--slate)] mt-3 pt-3 border-t border-[rgba(0,0,0,0.06)] leading-relaxed">
                      <strong className="text-[var(--charcoal)]">
                        Answer: <span lang="ar">{q.options[q.answer]}</span>.
                      </strong>{" "}
                      {q.explanation}
                    </p>
                  </details>
                ))}
              </div>
            </div>

            <div className={panel}>
              <h2 className={heading}>
                <span>How to use your score</span>
              </h2>
              <ul className="text-sm text-[var(--slate)] leading-relaxed space-y-2 list-disc pl-5">
                <li>
                  After each round the quiz lists the questions you missed, with the rule behind each one. Read those
                  before you try again.
                </li>
                <li>
                  Questions are picked at random, so a second round at the same level shows different questions.
                </li>
                <li>
                  If one rule keeps catching you out, read it on our{" "}
                  <Link href="/noorani-qaida/tajweed" className="text-[var(--emerald)] font-semibold">
                    Tajweed basics page
                  </Link>{" "}
                  or practise letter sounds in the{" "}
                  <Link href="/noorani-qaida/games" className="text-[var(--emerald)] font-semibold">
                    Noorani Qaida games
                  </Link>
                  .
                </li>
                <li>
                  Knowing a rule is the first half. To hear whether you apply it when you recite, book a lesson with a{" "}
                  <Link href="/learn-tajweed-online" className="text-[var(--emerald)] font-semibold">
                    Tajweed teacher online
                  </Link>
                  .
                </li>
              </ul>
            </div>

            <div className={panel}>
              <h2 className={heading}>
                <HelpCircle size={24} className="text-[var(--emerald)]" />
                <span>Questions about the quiz</span>
              </h2>
              <div className="space-y-3">
                {FAQS.map((faq) => (
                  <details key={faq.q} className="group border border-[var(--border)] rounded-2xl px-4 py-3.5 bg-[var(--ivory)] open:bg-white">
                    <summary className="font-serif font-bold text-sm text-[var(--charcoal)] cursor-pointer list-none flex justify-between items-center gap-3">
                      <span className="leading-snug">{faq.q}</span>
                      <span className="text-[var(--emerald)] group-open:rotate-180 transition-transform font-bold shrink-0">↓</span>
                    </summary>
                    <p className="text-sm text-[var(--slate)] mt-3 pt-3 border-t border-[rgba(0,0,0,0.06)] leading-relaxed">{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
          <MoreTools current="/tools/tajweed-quiz" />
        </section>
      </main>
    </>
  );
}
