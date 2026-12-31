import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Gamepad2, Headphones, Mic, PenLine, Play } from "lucide-react";
import { NOORANI_QAIDA_LIVE_PREVIEW_URL } from "@/lib/nooraniQaidaPlatform";
import { serializeJsonLd } from "@/lib/jsonLd";
import kit from "@/components/country/CountryKit.module.css";
import css from "./Home.module.css";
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
    <article id={SECTION_ID} className={`${css.sec} ${css.dark} ${css.qaida}`} aria-labelledby="interactive-qaida-heading">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <div className={kit.wrap}>
        <div className={css.qaidaTop}>
          <div>
            <h2 id="interactive-qaida-heading">Interactive Noorani Qaida for Kids</h2>
            <p>Learn the Arabic alphabet with sound, tracing and games. Ages 3–12.</p>
            <ol className={css.skills} aria-label="How children practise each letter">
              {skills.map(({ icon: Icon, label }) => <li key={label}><Icon size={26} strokeWidth={1.7} aria-hidden="true" />{label}</li>)}
            </ol>
            <div className={css.heroActions}>
              <Link href="/noorani-qaida/games" className={css.gold}>Play Free Qaida Games</Link>
              <Link href="/noorani-qaida" className={css.outline}>Explore Interactive Noorani Qaida</Link>
            </div>
            <p className={css.small}>Free, no account needed. Live lessons start from age 4.</p>
          </div>
          <a href={NOORANI_QAIDA_LIVE_PREVIEW_URL} target="_blank" rel="noopener noreferrer" className={css.film} aria-label="Try the interactive Alif lesson (opens in a new tab)">
            <LazyPreviewVideo src="/marketing/noorani-qaida/noorani-qaida-platform-preview.mp4" poster="/marketing/noorani-qaida/alif-pronunciation-tracing-lesson.png" />
            <span aria-hidden="true"><Play size={16} fill="currentColor" /> Try the live lesson</span>
          </a>
        </div>
        <ul className={css.screens} aria-label="Screens from the interactive Noorani Qaida" tabIndex={0}>
          {screens.map((x) => (
            <li key={x.src}><figure><Image src={x.src} alt={x.alt} width={960} height={480} sizes="(max-width: 760px) 82vw, 33vw" loading="lazy" /><figcaption>{x.caption}</figcaption></figure></li>
          ))}
        </ul>
        <details className={kit.more}>
          <summary>More practice and guides for parents<ChevronDown size={18} aria-hidden="true" /></summary>
          <ul className={css.guides}>{guides.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
        </details>
      </div>
    </article>
  );
}
