/**
 * Pages kept live for visitors but excluded from Google's index (owner decision,
 * 11 Dec 2026, phase 9 content audit). Sep–Nov 2026 these brought very few clicks
 * and read as thin or off-topic. They are also left out of the sitemap.
 * City pages are handled in cities.ts (INDEXABLE_CITY_SLUGS) and the Holy Quran
 * surah/para pages in holy-quran/slugs.ts.
 */
export const NOINDEX_LOCATION_SLUGS = new Set<string>([
  "online-quran-classes-china",
  "online-quran-classes-hong-kong",
  "online-quran-classes-japan",
  "online-quran-classes-russia",
]);

/** Off-topic Umrah/travel guest posts. */
export const NOINDEX_BLOG_SLUGS = new Set<string>([
  "connection-between-quranic-unity-and-pilgrimage-rituals",
  "quran-during-ramadan-umrah",
  "ramadan-umrah-checklist",
  "ramadan-in-makkah",
  "historical-islamic-sites-to-visit-in-makkah",
  // 15 Dec 2026 (recovery phase 2b): off the academy's teaching topic; no impressions in 3 months.
  "islamic-dream-interpretation",
]);

export const NOINDEX_ROBOTS = { index: false, follow: true } as const;
