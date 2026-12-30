import Image from "next/image";
import Link from "next/link";
import { Gamepad2, Headphones, Mic, PenLine } from "lucide-react";
import { NOORANI_QAIDA_LIVE_PREVIEW_URL } from "@/lib/nooraniQaidaPlatform";
import { serializeJsonLd } from "@/lib/jsonLd";
import LazyPreviewVideo from "./LazyPreviewVideo";

const BASE = "https://www.noorpath.online";
const SECTION_ID = "interactive-noorani-qaida";

const skills = [
  { icon: Headphones, label: "Hear it" },
  { icon: PenLine, label: "Trace it" },
  { icon: Mic, label: "Say it" },
  { icon: Gamepad2, label: "Play it" },
] as const;

const screens = [
  {
    src: "/marketing/home-qaida-letters.png",
    alt: "Arabic letter cards from the NoorPath interactive Noorani Qaida",
    caption: "Tap any of the 28 letters",
  },
  {
    src: "/marketing/home-qaida-games.png",
    alt: "Noorani Qaida practice games for the letter Alif, including Pop Alif, Find Alif and Alif Train",
    caption: "Pick a game for each letter",
  },
  {
    src: "/marketing/home-qaida-bubble-pop.png",
    alt: "Bubble Pop game where a child pops the bubble with the letter Alif",
    caption: "Pop the right bubble",
  },
] as const;

const guides = [
  ["/noorani-qaida/games/harakat-quiz", "Harakat quiz"],
  ["/noorani-qaida/games/progress-checklist", "Parent progress checklist"],
  ["/noorani-qaida/guides/how-to-teach-noorani-qaida", "How to teach Noorani Qaida"],
  ["/noorani-qaida/guides/arabic-alphabet-practice", "Arabic alphabet practice"],
  ["/noorani-qaida/guides/games", "Practice games guide"],
  ["/noorani-qaida/guides/gamified-learning", "Learning with games"],
  ["/noorani-qaida/guides/with-animation", "Qaida with animation"],
  ["/noorani-qaida/guides/digital-quran-learning-platform", "Digital Quran learning platform"],
  ["/islamic-resources", "Islamic resources"],
  ["/online-quran-classes", "Live online Quran lessons"],
] as const;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE },
        {
          "@type": "ListItem",
          position: 2,
          name: "Interactive Noorani Qaida",
          item: `${BASE}/#${SECTION_ID}`,
        },
      ],
    },
    {
      "@type": "EducationalApplication",
      "@id": `${BASE}/#noorani-qaida-platform`,
      name: "NoorPath Interactive Noorani Qaida",
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "Interactive curriculum reference; live classes booked separately.",
      },
      educationalUse: "Noorani Qaida, Arabic alphabet, Arabic phonics, Quran reading preparation",
      typicalAgeRange: "3-12",
      inLanguage: ["en", "ar"],
      url: `${BASE}/noorani-qaida`,
      isPartOf: { "@id": `${BASE}/#organization` },
    },
    {
      "@type": "Course",
      name: "Noorani Qaida Online",
      description:
        "Live and self-paced pathways for learning the Arabic alphabet, Harakaat, and Quran reading foundations.",
      provider: { "@id": `${BASE}/#organization` },
      url: `${BASE}/courses/noorani-qaida-online`,
      educationalLevel: "Beginner",
      teaches: [
        "Arabic alphabet",
        "Arabic phonics",
        "Noorani Qaida",
        "Quran reading for beginners",
      ],
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "online",
      },
    },
  ],
};

export default function InteractiveNooraniQaidaSection() {
  return (
    <article
      id={SECTION_ID}
      className="home-qaida-section"
      aria-labelledby="interactive-qaida-heading"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <section
        className="home-qaida-panel"
        aria-label="Interactive Noorani Qaida overview"
      >
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="home-qaida-hero">
            <div>
              <span className="section-eyebrow">Ages 3–12</span>
              <h2 id="interactive-qaida-heading" className="section-title">
                Interactive <em className="accent">Noorani Qaida</em> for Kids
              </h2>
              <p className="home-qaida-lead">
                Learn the Arabic alphabet with sound, tracing and games.
              </p>

              <ul className="home-qaida-skills" aria-label="How children practise each letter">
                {skills.map(({ icon: Icon, label }) => (
                  <li key={label}>
                    <Icon size={24} aria-hidden="true" />
                    {label}
                  </li>
                ))}
              </ul>

              <div className="home-qaida-cta-row">
                <Link href="/noorani-qaida/games" className="btn-primary-np">
                  <Gamepad2 size={16} aria-hidden="true" /> Play Free Qaida Games
                </Link>
                <Link href="/noorani-qaida" className="btn-outline-np">
                  Explore Interactive Noorani Qaida
                </Link>
              </div>
              <p className="home-qaida-disclaimer">Free, no account needed. Live lessons start from age 4.</p>
            </div>

            <figure className="qaida-screenshot qaida-screenshot--video">
              <a
                href={NOORANI_QAIDA_LIVE_PREVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="qaida-video-link"
                aria-label="Try the interactive Alif lesson (opens in a new tab)"
              >
                <LazyPreviewVideo
                  src="/marketing/noorani-qaida/noorani-qaida-platform-preview.mp4"
                  poster="/marketing/noorani-qaida/alif-pronunciation-tracing-lesson.png"
                  className="qaida-preview-video"
                />
                <span className="qaida-video-play-hint" aria-hidden="true">
                  <span className="qaida-video-play-icon">▶</span>
                  Try the live lesson
                </span>
              </a>
            </figure>
          </div>

          <ul className="home-qaida-screens" aria-label="Screens from the interactive Noorani Qaida" tabIndex={0}>
            {screens.map((screen) => (
              <li key={screen.src}>
                <figure className="qaida-screenshot">
                  <Image
                    src={screen.src}
                    alt={screen.alt}
                    width={960}
                    height={480}
                    sizes="(max-width: 768px) 82vw, 380px"
                    loading="lazy"
                  />
                  <figcaption>{screen.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>

          <details className="home-qaida-more home-qaida-guides">
            <summary>More practice and guides for parents</summary>
            <ul>
              {guides.map(([href, label]) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </section>
    </article>
  );
}
