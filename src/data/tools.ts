import type { MetadataRoute } from "next";

export const TOOLS_CONTENT_VERSION = "2026-12-24";
export const TOOLS_SITEMAP_STAMP = new Date(TOOLS_CONTENT_VERSION);
export const TOOLS_SITEMAP_PATH = "/tools/sitemap.xml";

export const TOOLS_INDEXABLE_PATHS = [
  "/tools",
  "/tools/zakat-calculator",
  "/tools/hifz-calculator",
  "/tools/hijri-date-converter",
  "/tools/tasbeeh-counter",
  "/tools/inheritance-calculator",
  "/tools/tajweed-quiz",
] as const;

export const TOOLS_HUB_FAQS = [
  {
    question: "Are NoorPath Islamic tools free to use?",
    answer:
      "Yes. The tools hub and each calculator open without an account. They are public utilities, not a paid add-on to classes.",
  },
  {
    question: "Which Islamic tools are available on NoorPath?",
    answer:
      "The suite includes a Zakat calculator, a Quran Hifz and completion planner, a Hijri date converter, a digital Tasbeeh counter, an Islamic inheritance (Miras) calculator, and a Tajweed quiz.",
  },
  {
    question: "Do these calculators replace a scholar or a Quran teacher?",
    answer:
      "No. They are planning and reference aids. Zakat, inheritance, and Hifz timelines still depend on your situation and, where needed, a qualified teacher or scholar. Live classes remain a separate enrolment path.",
  },
  {
    question: "Can I read the Holy Quran here as well?",
    answer:
      "Yes. The free Holy Quran reader is a separate public section with all 114 Surahs and 30 Paras in Tanzil Uthmani Arabic, with no login required.",
  },
];

export function toolsSitemapEntries(base = "https://www.noorpath.online"): MetadataRoute.Sitemap {
  return TOOLS_INDEXABLE_PATHS.map((path) => ({
    url: `${base}${path}`,
    lastModified: TOOLS_SITEMAP_STAMP,
    priority: path === "/tools" || path === "/tools/zakat-calculator" || path === "/tools/hifz-calculator" ? 0.92 : 0.9,
    changeFrequency: "weekly" as const,
  }));
}

/** Short cards used to cross-link the tools from each tool page and from related blog posts. */
export const TOOL_LINKS = [
  { href: "/tools/zakat-calculator", label: "Zakat Calculator", note: "Work out Zakat on cash, gold, silver and investments." },
  { href: "/tools/hifz-calculator", label: "Quran Hifz Planner", note: "Plan daily memorisation and revision." },
  { href: "/tools/tajweed-quiz", label: "Tajweed Quiz", note: "Test your Tajweed rules in three levels." },
  { href: "/tools/hijri-date-converter", label: "Hijri Date Converter", note: "Convert a date to the Islamic calendar." },
  { href: "/tools/tasbeeh-counter", label: "Digital Tasbeeh", note: "Count your daily dhikr." },
  { href: "/tools/inheritance-calculator", label: "Inheritance Calculator", note: "See the shares set out in Surah An-Nisa." },
] as const;

/** Blog post slug → the free tool a reader of that post is likely to want. */
export const BLOG_TOOL_LINKS: Record<string, { href: string; title: string; text: string }> = {
  ...Object.fromEntries(
    [
      "how-long-to-memorize-quran",
      "how-to-memorize-quran-faster",
      "how-to-start-hifz-for-kids",
      "online-hifz-classes-for-kids",
      "how-to-memorize-juz-amma",
      "finish-quran-in-ramadan-30-day-plan",
    ].map((slug) => [
      slug,
      {
        href: "/tools/hifz-calculator",
        title: "Free Quran Hifz Planner",
        text: "Enter your pace and see a daily memorisation and revision plan.",
      },
    ]),
  ),
  ...Object.fromEntries(
    ["tajweed-rules-complete-guide", "online-tajweed-classes-for-kids", "difference-between-hifz-and-tajweed-classes"].map((slug) => [
      slug,
      {
        href: "/tools/tajweed-quiz",
        title: "Free Tajweed Quiz",
        text: "Ten questions a round, with the reason after each answer.",
      },
    ]),
  ),
  ...Object.fromEntries(
    [
      "subhanallah-meaning",
      "astaghfirullah-meaning",
      "morning-evening-adhkar-dhikr",
      "dua-for-forgiveness-istighfar",
      "sayyidul-istighfar-arabic-english",
      "darood-sharif",
    ].map((slug) => [
      slug,
      {
        href: "/tools/tasbeeh-counter",
        title: "Free Digital Tasbeeh",
        text: "Count your dhikr on your phone, with a target and a running total.",
      },
    ]),
  ),
  "islamic-months-names-in-order": {
    href: "/tools/hijri-date-converter",
    title: "Free Hijri Date Converter",
    text: "Find today's Islamic date or convert any date.",
  },
};
