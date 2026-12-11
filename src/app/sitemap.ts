import { NOINDEX_BLOG_SLUGS, NOINDEX_LOCATION_SLUGS } from "@/data/noindex";
import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog";
import { courses } from "@/data/courses";
import { locations } from "@/data/locations";
import { cities, isCityIndexable } from "@/data/cities";
import { backlinkAssets } from "@/data/backlinkAssets";
import {
  QAIDA_BASE_PATH,
  QAIDA_CONTENT_VERSION,
  QAIDA_INDEXABLE_PATHS,
} from "@/data/noorani-qaida";
import { holyQuranSitemapEntries } from "@/data/holy-quran";
import { toolsSitemapEntries } from "@/data/tools";

const BASE = "https://www.noorpath.online";

/** Stable stamp for rarely changed commercial/legal pages (do not set to “build now”). */
const CONTENT_UPDATE = new Date("2026-05-01");
/** Honest stamp for brand-entity pages updated in the brand visibility pass. */
const BRAND_ENTITY_UPDATE = new Date("2026-08-20");
/**
 * Honest content stamp for pages last materially updated in the enterprise overhaul.
 */
const SITE_CONTENT_STAMP = new Date("2026-08-20");
const TEACHING_RESOURCES_LAUNCH = new Date("2026-11-04");
/** Launch stamp for the free tools cluster (zakat calculator shipped 2026-09-02). */
const TOOLS_LAUNCH_STAMP = new Date("2026-09-02");
/**
 * Honest stamp for the "near me" / Muslim-minority AEO pass (2026-09-14):
 * new /quran-classes-near-me pillar, plus material FAQ/schema updates to the
 * no-masjid pillar, female tutor page and locations index.
 */
const NEAR_ME_CLUSTER_STAMP = new Date("2026-09-14");
/**
 * Honest stamp for country hubs materially updated in the GSC-driven location
 * refresh (titles, descriptions, country FAQs, local context) on 2026-09-02.
 */
const LOCATION_REFRESH_STAMP = new Date("2026-09-28");
const LOCATION_REFRESH_SLUGS = new Set([
  "online-quran-classes-uk",
  "online-quran-classes-usa",
  "online-quran-classes-canada",
  "online-quran-classes-australia",
  "online-quran-classes-netherlands",
  "online-quran-classes-kuwait",
  "online-quran-classes-qatar",
  "online-quran-classes-sweden",
  "online-quran-classes-denmark",
  "online-quran-classes-finland",
  "online-quran-classes-spain",
  "online-quran-classes-hong-kong",
  "online-quran-classes-italy",
  "online-quran-classes-belgium",
  "online-quran-classes-switzerland",
  "online-quran-classes-oman",
]);
/** Japan, Russia and China hubs added and the Australia hub rewritten from GSC query data. */
const COUNTRY_EXPANSION_STAMP = new Date("2026-11-06");
const COUNTRY_EXPANSION_SLUGS = new Set([
  "online-quran-classes-australia",
  "online-quran-classes-japan",
  "online-quran-classes-russia",
  "online-quran-classes-china",
]);
/** Malaysia hub (English-medium, mualaf, KL expats) and the revert page rewritten for new-Muslim searches. */
const NEW_MUSLIM_MALAYSIA_STAMP = new Date("2026-11-07");


/** High-traffic Islamic reference blogs — priority indexing for organic search */
const HIGH_TRAFFIC_BLOG_SLUGS = new Set([
  "dua-for-success-exams",
  "dua-for-marriage",
  "rabbana-atina-fid-dunya",
  "dua-for-forgiveness-istighfar",
  "how-to-do-ghusl-step-by-step",
  "labbaik-allahumma-labbaik",
  "dua-entering-leaving-home",
  "how-to-pray-witr",
  "allahu-akbar-meaning-in-english",
  "la-ilaha-illallah-meaning",
  "dua-before-sleeping-islam",
  "evil-eye-dua-nazar-ruqyah",
  "morning-evening-adhkar-dhikr",
  "last-two-ayahs-surah-baqarah",
  "dua-for-parents-rabbirhamhuma",
  "surah-ikhlas-benefits",
  "ayatul-kursi-arabic-english-benefits",
  "alhamdulillah-meaning-in-english",
  "subhanallah-meaning",
  "mashallah-meaning",
  "inshallah-meaning-in-english",
  "bismillah-meaning-in-english",
  "surah-yaseen-arabic-english",
  "surah-mulk-benefits",
  "dua-e-istikhara",
  "4-quls",
  "attahiyat-full-arabic-english-tashahhud",
  "safar-ki-dua-travel-dua-arabic-english",
  "inna-lillahi-wa-inna-ilayhi-rajiun-meaning",
  "dua-before-and-after-eating",
  "islamic-months-names-in-order",
  "dua-for-rizq-arabic-english",
  "benefits-of-reading-quran-daily",
  "dua-for-children-arabic-english",
  "dua-for-sick-person-arabic-english",
  "what-breaks-wudu",
  "how-to-do-tayammum-step-by-step",
  "barakallah-meaning",
  "what-is-wazifa-in-islam",
  "adhkar-after-salah-arabic-english",
  "hasbunallahu-wa-nimal-wakeel-meaning",
  "la-hawla-wa-la-quwwata-illallah-meaning",
  "dua-for-hajat-arabic-english",
  "istikhara-for-marriage-step-by-step",
  "sayyidul-istighfar-arabic-english",
  "manzil-dua-protection-ruqyah",
  "ayat-al-shifa-quranic-verses-of-healing",
]);

/** Commercial blogs that drive student enrollment */
const COMMERCIAL_BLOG_SLUGS = new Set([
  "female-quran-teacher-for-kids",
  "online-hifz-classes-for-kids",
  "online-quran-classes-for-kids-parent-guide",
  "learn-quran-online-adult-beginner-guide",
  "best-online-quran-academy-guide",
  "benefits-of-online-quran-classes",
  "how-to-teach-quran-to-kids",
  "best-age-to-start-quran-learning",
  "how-long-to-memorize-quran",
  "online-quran-classes-uk-kids-guide",
  "online-quran-classes-cost-pricing-guide",
  "learn-quran-as-an-adult-never-too-late",
  "new-muslim-guide-to-reading-quran",
  "online-quran-classes-usa-kids-guide",
  "how-to-choose-online-quran-teacher",
  "what-is-ijazah-in-quran-teaching",
  "is-online-quran-learning-as-effective-as-in-person",
  "difference-between-hifz-and-tajweed-classes",
  "finish-quran-in-ramadan-30-day-plan",
  "how-long-does-noorani-qaida-take",
  "parents-dont-speak-arabic-child-learn-quran",
  "child-wont-sit-for-quran-class",
  "quran-practice-routine-at-home-kids",
  "hard-arabic-letters-for-kids-makharij",
  "how-to-memorize-juz-amma",
  "questions-to-ask-before-booking-a-quran-tutor",
  "live-online-quran-tutor-vs-prerecorded-courses",
  "online-quran-class-checklist-for-parents",
  "how-many-quran-classes-per-week",
  // "No local masjid / Muslim-minority area" cluster, supporting the pillar at
  // /online-quran-classes-no-masjid-nearby. These convert like commercial guides
  // rather than general reading, which is why the audit kept flagging them.
  "how-to-teach-quran-when-theres-no-mosque-nearby",
  "raising-muslim-child-in-non-muslim-country",
  "online-quran-classes-for-muslim-families-abroad",
  "online-quran-classes-for-homeschool-families",
  "quran-classes-for-expat-families",
  "weekend-quran-classes-for-nordic-families",
  "trustworthy-online-quran-teacher-live-abroad",
  "noorpath-academy-vision-online-quran-education",
  "how-long-should-online-quran-lessons-be",
  "what-should-my-child-learn-first-in-quran",
  "sibling-online-quran-classes-scheduling",
  "when-to-change-your-online-quran-tutor",
  "online-quran-classes-for-teenagers",
  "keeping-quran-classes-during-exams-and-holidays",
  "after-school-quran-classes-for-gulf-families",
  "how-to-start-hifz-for-kids",
  "online-tajweed-classes-for-kids",
  "child-forgets-quran-between-classes",
  "quran-homework-kids-wont-practice",
  "how-to-know-if-online-quran-tutor-is-good",
  "adult-embarrassed-to-learn-quran-beginner",
  "online-quran-trial-what-to-expect",
  "how-long-until-child-reads-quran",
  "online-quran-classes-canada-for-kids",
  "quran-classes-for-adults-in-singapore",
  "online-quran-classes-new-zealand-for-kids",
  "after-school-quran-classes-australia-for-kids",
  "female-quran-teacher-online-canada",
  "timezone-friendly-quran-classes-uk-europe",
  "muslim-families-europe-balance-school-quran",
  "after-school-quran-classes-for-kids-in-india",
  "balancing-school-and-online-quran-in-pakistan",
  "online-quran-for-malaysian-and-singaporean-families",
  "tajweed-rules-complete-guide",
  "quran-classes-for-autistic-kids",
  "quran-classes-for-adhd-kids",
  "online-summer-quran-camp-for-kids",
  "quran-classes-for-shy-or-anxious-kids",
  "single-parent-flexible-quran-classes-for-kids",
]);
const BACKLINK_ASSET_SLUGS = new Set(
  backlinkAssets.map((asset) => asset.slug)
);

/** Root-level keyword landing pages (commercial URL variants; excludes 301-redirected legacy paths in src/proxy.ts) */
const KEYWORD_LANDING_PAGES: MetadataRoute.Sitemap = [
  { url: `${BASE}/learn-quran-online`,     priority: 0.97, changeFrequency: "weekly", lastModified: SITE_CONTENT_STAMP },
  { url: `${BASE}/learn-tajweed-online`,    priority: 0.94, changeFrequency: "weekly", lastModified: SITE_CONTENT_STAMP },
  { url: `${BASE}/hifz-quran-online`,       priority: 0.94, changeFrequency: "weekly", lastModified: SITE_CONTENT_STAMP },
  { url: `${BASE}/online-quran-classes-no-masjid-nearby`, priority: 0.9, changeFrequency: "weekly", lastModified: NEAR_ME_CLUSTER_STAMP },
  { url: `${BASE}/quran-classes-near-me`,   priority: 0.92, changeFrequency: "weekly", lastModified: NEAR_ME_CLUSTER_STAMP },
  { url: `${BASE}/learn-quran-as-a-revert`, priority: 0.9,  changeFrequency: "weekly", lastModified: NEW_MUSLIM_MALAYSIA_STAMP },
  { url: `${BASE}/special-needs-quran-classes`, priority: 0.9, changeFrequency: "weekly", lastModified: new Date("2026-11-06") },
  { url: `${BASE}/online-madrasah`, priority: 0.9, changeFrequency: "weekly", lastModified: new Date("2026-11-10") },
  { url: `${BASE}/nazra-quran-online`, priority: 0.9, changeFrequency: "weekly", lastModified: new Date("2026-11-10") },
  { url: `${BASE}/online-quran-classes-in-urdu`, priority: 0.9, changeFrequency: "weekly", lastModified: new Date("2026-11-10") },
  { url: `${BASE}/koraanin-opetus-verkossa`, priority: 0.8, changeFrequency: "monthly", lastModified: new Date("2026-12-08") },
  { url: `${BASE}/online-koranundervisning`, priority: 0.8, changeFrequency: "monthly", lastModified: new Date("2026-12-08") },
  { url: `${BASE}/clases-de-coran-online`, priority: 0.8, changeFrequency: "monthly", lastModified: new Date("2026-12-08") },
  { url: `${BASE}/corsi-di-corano-online`, priority: 0.8, changeFrequency: "monthly", lastModified: new Date("2026-12-08") },
  { url: `${BASE}/cours-de-coran-en-ligne`, priority: 0.8, changeFrequency: "monthly", lastModified: new Date("2026-12-08") },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    // ── Tier 1: highest priority commercial pages ───────────────────────────────
    { url: BASE,                                               priority: 1.0,  changeFrequency: "weekly",  lastModified: SITE_CONTENT_STAMP },
    { url: `${BASE}/online-quran-classes`,                    priority: 0.95, changeFrequency: "weekly",  lastModified: SITE_CONTENT_STAMP },
    { url: `${BASE}/online-quran-classes-for-kids`,          priority: 0.96, changeFrequency: "weekly",  lastModified: NEAR_ME_CLUSTER_STAMP },
    // ── Tier 2: main conversion + high-traffic pages ────────────────────────────
    { url: `${BASE}/courses`,                                  priority: 0.9,  changeFrequency: "monthly", lastModified: CONTENT_UPDATE },
    { url: `${BASE}/quran-teacher-online`,                     priority: 0.9,  changeFrequency: "monthly", lastModified: SITE_CONTENT_STAMP },
    { url: `${BASE}/free-quran-classes-online`,                priority: 0.9,  changeFrequency: "monthly", lastModified: NEAR_ME_CLUSTER_STAMP },
    { url: `${BASE}/online-quran-for-beginners`,               priority: 0.9,  changeFrequency: "monthly", lastModified: SITE_CONTENT_STAMP },
    { url: `${BASE}/blog`,                                     priority: 0.85, changeFrequency: "daily",   lastModified: SITE_CONTENT_STAMP },
    { url: `${BASE}/pricing`,                                  priority: 0.85, changeFrequency: "monthly", lastModified: NEAR_ME_CLUSTER_STAMP },
    { url: `${BASE}/online-quran-classes-uk-fees`,             priority: 0.8,  changeFrequency: "monthly", lastModified: NEAR_ME_CLUSTER_STAMP },
    { url: `${BASE}/online-quran-classes-australia-fees`,      priority: 0.8,  changeFrequency: "monthly", lastModified: NEAR_ME_CLUSTER_STAMP },
    { url: `${BASE}/online-quran-classes-for-4-year-olds`,     priority: 0.85, changeFrequency: "monthly", lastModified: NEAR_ME_CLUSTER_STAMP },
    // ── Tier 3: supporting pages ────────────────────────────────────────────────
    { url: `${BASE}/female-quran-teacher-online`,              priority: 0.9,  changeFrequency: "weekly",  lastModified: NEAR_ME_CLUSTER_STAMP },
    { url: `${BASE}/one-on-one-quran-classes`,                 priority: 0.94, changeFrequency: "weekly",  lastModified: SITE_CONTENT_STAMP },
    { url: `${BASE}/quran-classes-for-sisters`,                priority: 0.93, changeFrequency: "weekly",  lastModified: SITE_CONTENT_STAMP },
    { url: `${BASE}/quran-classes-for-working-professionals`,  priority: 0.93, changeFrequency: "weekly",  lastModified: SITE_CONTENT_STAMP },
    { url: `${BASE}/online-quran-classes-for-adults`,          priority: 0.9,  changeFrequency: "weekly",  lastModified: NEAR_ME_CLUSTER_STAMP },
    { url: `${BASE}/locations`,                                priority: 0.8,  changeFrequency: "monthly", lastModified: NEAR_ME_CLUSTER_STAMP },
    { url: `${BASE}/about`,                                    priority: 0.9,  changeFrequency: "monthly", lastModified: BRAND_ENTITY_UPDATE },
    { url: `${BASE}/contact`,                                  priority: 0.85, changeFrequency: "yearly",  lastModified: BRAND_ENTITY_UPDATE },
    { url: `${BASE}/founder`,                                  priority: 0.85, changeFrequency: "monthly", lastModified: BRAND_ENTITY_UPDATE },
    { url: `${BASE}/author/faisal-tariq`,                      priority: 0.85, changeFrequency: "monthly", lastModified: BRAND_ENTITY_UPDATE },
    { url: `${BASE}/our-tutors`,                               priority: 0.88, changeFrequency: "monthly", lastModified: SITE_CONTENT_STAMP },
    { url: `${BASE}/islamic-resources`,                        priority: 0.87, changeFrequency: "weekly",  lastModified: TOOLS_LAUNCH_STAMP },
    { url: `${BASE}/free-quran-teaching-resources`,            priority: 0.85, changeFrequency: "monthly", lastModified: TEACHING_RESOURCES_LAUNCH },
    ...toolsSitemapEntries(BASE),
    { url: `${BASE}/safeguarding`,                             priority: 0.65, changeFrequency: "monthly", lastModified: CONTENT_UPDATE },
    { url: `${BASE}/refund-policy`,                           priority: 0.6, changeFrequency: "monthly", lastModified: CONTENT_UPDATE },
    { url: `${BASE}/editorial-policy`,                         priority: 0.5,  changeFrequency: "yearly",  lastModified: CONTENT_UPDATE },
    { url: `${BASE}/accessibility-statement`,                  priority: 0.5,  changeFrequency: "yearly",  lastModified: CONTENT_UPDATE },
    { url: `${BASE}/privacy-policy`,                           priority: 0.4,  changeFrequency: "yearly",  lastModified: CONTENT_UPDATE },
    { url: `${BASE}/terms-of-service`,                         priority: 0.4,  changeFrequency: "yearly",  lastModified: CONTENT_UPDATE },
  ];

  // Auto-generate from shared data (courses + country locations + cities + blogs)
  const coursePages: MetadataRoute.Sitemap = courses.map((c) => ({
    url: `${BASE}/courses/${c.slug}`,
    lastModified: CONTENT_UPDATE,
    priority: 0.85,
    changeFrequency: "monthly" as const,
  }));

  const locationPages: MetadataRoute.Sitemap = locations
    .filter((l) => !NOINDEX_LOCATION_SLUGS.has(l.slug))
    .map((l) => ({
    url: `${BASE}/locations/${l.slug}`,
    lastModified: l.slug === "online-quran-classes-malaysia"
      ? NEW_MUSLIM_MALAYSIA_STAMP
      : COUNTRY_EXPANSION_SLUGS.has(l.slug)
      ? COUNTRY_EXPANSION_STAMP
      : LOCATION_REFRESH_SLUGS.has(l.slug)
        ? LOCATION_REFRESH_STAMP
        : SITE_CONTENT_STAMP,
    priority: 0.88,
    changeFrequency: "weekly" as const,
  }));

  const cityPages: MetadataRoute.Sitemap = cities
    .filter((c) => isCityIndexable(c.slug))
    .map((c) => ({
    url: `${BASE}/online-quran-classes/${c.slug}`,
    lastModified: SITE_CONTENT_STAMP,
    priority: 0.7,
    changeFrequency: "weekly" as const,
  }));

  const blogPages: MetadataRoute.Sitemap = blogPosts
    .filter((p) => !NOINDEX_BLOG_SLUGS.has(p.slug))
    .map((p) => {
    const raw = p.updatedAt ?? p.date;
    const lastModified = Number.isFinite(Date.parse(raw)) ? new Date(raw) : SITE_CONTENT_STAMP;
    const isCommercial = COMMERCIAL_BLOG_SLUGS.has(p.slug);
    const isHighTraffic = HIGH_TRAFFIC_BLOG_SLUGS.has(p.slug);
    const isBacklinkAsset = BACKLINK_ASSET_SLUGS.has(p.slug);
    return {
      url: `${BASE}/blog/${p.slug}`,
      lastModified,
      priority: isCommercial ? 0.88 : isBacklinkAsset ? 0.86 : isHighTraffic ? 0.84 : 0.75,
      changeFrequency: (isCommercial || isBacklinkAsset || isHighTraffic) ? ("weekly" as const) : ("monthly" as const),
    };
  });

  const qaidaPages: MetadataRoute.Sitemap = QAIDA_INDEXABLE_PATHS.map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(QAIDA_CONTENT_VERSION),
    priority: path === QAIDA_BASE_PATH ? 0.92 : path.includes("/arabic-letters/") ? 0.78 : 0.8,
    changeFrequency: "monthly" as const,
  }));

  return [
    ...staticPages,
    ...KEYWORD_LANDING_PAGES,
    ...coursePages,
    ...locationPages,
    ...cityPages,
    ...blogPages,
    ...qaidaPages,
    ...holyQuranSitemapEntries(BASE),
  ];
}
