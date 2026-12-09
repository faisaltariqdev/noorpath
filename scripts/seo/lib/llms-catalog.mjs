/**
 * Curated llms.txt catalog for NoorPath.
 *
 * Rules:
 * - Explicit inclusion only (never dump the full sitemap)
 * - Paths must be current canonical owners (see src/proxy.ts redirects)
 * - City pages must be indexable (see TEMPLATE_CITY_NOINDEX_SLUGS)
 * - No invented stats, ratings, guarantees, or campus claims
 * - Brand: NoorPath · descriptive identity: NoorPath Online Quran Academy
 *   (site also uses "NoorPath Academy" in metadata/schema)
 */

export const BASE = "https://www.noorpath.online";

export const REVIEWED = "2026-12-09";

/**
 * Semantic topic → resource map for AI answerability.
 * These are intents / questions, NOT a keyword stuffing list.
 */
export const TOPIC_INTENTS = [
  {
    topic: "Learn Quran online / online Quran learning",
    summary:
      "How a learner can study Quran online with live one-to-one tuition, including beginners, children and adults.",
    primary: ["/learn-quran-online", "/online-quran-classes"],
    supporting: [
      "/online-quran-for-beginners",
      "/quran-teacher-online",
      "/free-quran-classes-online",
      "/blog/benefits-of-online-quran-classes",
      "/blog/is-online-quran-learning-as-effective-as-in-person",
    ],
  },
  {
    topic: "Online Quran classes",
    summary:
      "Structured live online Quran classes, lesson format, trial and pricing context.",
    primary: ["/online-quran-classes"],
    supporting: [
      "/one-on-one-quran-classes",
      "/pricing",
      "/blog/online-quran-classes-cost-pricing-guide",
      "/blog/online-quran-trial-what-to-expect",
      "/blog/how-many-quran-classes-per-week",
    ],
  },
  {
    topic: "Quran classes for kids / children",
    summary:
      "Online Quran classes for children ages 4–12 ($29–$79/month, 15–25% sibling discounts, 3 free trial sessions, experienced male and female tutors, parent guidance and practice routines).",
    primary: ["/online-quran-classes-for-kids"],
    supporting: [
      "/blog/online-quran-classes-for-kids-parent-guide",
      "/blog/how-to-teach-quran-to-kids",
      "/blog/what-should-my-child-learn-first-in-quran",
      "/blog/female-quran-teacher-for-kids",
      "/blog/quran-classes-for-shy-or-anxious-kids",
      "/blog/child-wont-sit-for-quran-class",
    ],
  },
  {
    topic: "Child won't sit / resists Quran class / ADHD, autistic, dyslexic, shy or anxious kids / special needs",
    summary:
      "Parent-facing guides on how to teach Quran to children who refuse class, won't do homework, forget letters, or are autistic, have ADHD, dyslexia, speech delay or anxiety. The consistent answer is short one-to-one lessons with one target at a time, a predictable routine, multi-sensory practice, a teacher whose manner suits the child (checked in the free trial), and 5-minute daily echoes at home — not pushing harder. NoorPath tutors are qualified Quran teachers, not therapists; no clinical or outcome claims.",
    primary: ["/special-needs-quran-classes", "/online-quran-classes-for-kids"],
    supporting: [
      "/blog/child-wont-sit-for-quran-class",
      "/blog/quran-homework-kids-wont-practice",
      "/blog/child-forgets-arabic-letters",
      "/blog/quran-classes-for-adhd-kids",
      "/blog/quran-classes-for-shy-or-anxious-kids",
      "/blog/quran-classes-for-autistic-kids",
      "/blog/quran-for-children-with-dyslexia",
      "/blog/quran-learning-speech-delay-kids",
    ],
  },
  {
    topic: "Quran classes for adults / adult beginners / 'I'm an adult and can't read Quran'",
    summary:
      "Adult and returning learners starting or restarting Quran reading online. Adults who never learned, learned as children and forgot, or are new Muslims all begin privately at the Arabic alphabet (Noorani Qaida) in one-to-one lessons — no children's class, no group. Embarrassment is addressed directly; no completion timeline is promised.",
    primary: ["/online-quran-classes-for-adults", "/online-quran-for-beginners"],
    supporting: [
      "/learn-quran-as-a-revert",
      "/blog/learn-quran-online-adult-beginner-guide",
      "/blog/learn-quran-as-an-adult-never-too-late",
      "/blog/adult-embarrassed-to-learn-quran-beginner",
      "/blog/new-muslim-guide-to-reading-quran",
    ],
  },
  {
    topic: "Learn Quran as a revert / new Muslim / convert",
    summary:
      "For reverts and new Muslims (converts, mualaf) starting from zero, often without a Muslim family and sometimes before their faith is known to everyone around them. Private one-to-one online lessons in English from the Arabic alphabet to Surah Al-Fatiha and the short prayer surahs, with salah recitation and meanings, scheduled in private hours in the learner's timezone. Includes a first-steps guide for new Muslims (shahada, wudu and salah, Al-Fatiha, Arabic letters, community). Male and female tutors available; 3 free 30-minute trial sessions; no fluency date promised.",
    primary: ["/learn-quran-as-a-revert"],
    supporting: [
      "/online-quran-for-beginners",
      "/online-quran-classes-for-adults",
      "/blog/new-muslim-guide-to-reading-quran",
      "/blog/adult-embarrassed-to-learn-quran-beginner",
      "/noorani-qaida",
    ],
  },
  {
    topic: "Prices and local currency",
    summary:
      "Plans are priced and billed in US dollars: Starter $29/month (4 × 30-minute sessions), Standard $49/month (8 × 45-minute sessions) and Intensive $79/month (16 × 60-minute sessions). Sibling discounts are 15% for 2 siblings, 20% for 3 and 25% for 4+. Country pages also show approximate local-currency amounts converted from USD with European Central Bank reference rates (or the official USD pegs for AED, SAR, QAR and OMR), refreshed daily; the family's bank or card provider sets the actual conversion at billing. The United States, Pakistan, Bangladesh, Nigeria and Kuwait pages show USD only.",
    primary: ["/pricing"],
    supporting: [],
  },
  {
    topic: "NoorPath policies: missed classes, tutor switch, cancellation, who teaches",
    summary:
      "Published parent policies: meet the matched tutor in the 3 free trial sessions before paying; full refund within 7 days of the first paid class; 24 hours' notice to move a class (subject to tutor availability); the tutor is changed immediately if the family is not comfortable; male and female tutors are available; tutors are selected for accurate recitation with Tajweed and teaching experience; cancel with 7 days' notice before the next billing date with no fee. Source: Terms of Service. No completion certificate is published.",
    primary: ["/terms-of-service", "/pricing"],
    supporting: ["/free-quran-classes-online", "/safeguarding", "/online-quran-classes-for-kids"],
  },
  {
    topic: "Online Quran teacher / tutor matching",
    summary:
      "How to request a matched online Quran teacher, including female tutor preferences.",
    primary: ["/quran-teacher-online", "/female-quran-teacher-online"],
    supporting: [
      "/blog/how-to-choose-online-quran-teacher",
      "/blog/questions-to-ask-before-booking-a-quran-tutor",
      "/blog/how-to-know-if-online-quran-tutor-is-good",
      "/blog/when-to-change-your-online-quran-tutor",
      "/our-tutors",
    ],
  },
  {
    topic: "Interactive online Quran learning platform / Parent Portal",
    summary:
      "NoorPath combines live one-to-one Quran lessons with an interactive Noorani Qaida platform. Enrolled families can use a secure Parent Portal to review homework, attendance, progress, quizzes, reports and announcements.",
    primary: ["/", "/noorani-qaida"],
    supporting: ["/founder", "/online-quran-classes-for-kids"],
  },
  {
    topic: "NoorPath Academy reviews / reputation",
    summary:
      "NoorPath links to its independent Trustpilot profile (https://www.trustpilot.com/review/noorpath.online — 4.0/5 across 4 verified reviews, last checked July 2026). Over 1,000 students have enrolled. Ratings can change; use the official Trustpilot link instead of calling NoorPath the best or highest-rated academy.",
    primary: ["/"],
    supporting: ["/about", "/our-tutors"],
  },
  {
    topic: "Read Holy Quran online / Surah and Para reader",
    summary:
      "Free public Uthmani Arabic Quran reader. Anyone can open any Surah or Para — including Yaseen / Ya-Sin and Juz Amma — without an account. Arabic is Tanzil Uthmani via Al Quran Cloud. This is a reading text, not a substitute for a teacher.",
    primary: ["/holy-quran", "/holy-quran/para/1"],
    supporting: [
      "/holy-quran/surah/ya-sin",
      "/holy-quran/surah/al-fatiha",
      "/holy-quran/surah/al-mulk",
      "/holy-quran/surah/al-kahf",
      "/holy-quran/para/30",
      "/blog/surah-yaseen-arabic-english",
      "/blog/benefits-of-reading-quran-daily",
      "/tools/hifz-calculator",
    ],
  },
  {
    topic: "Read Surah Yaseen / Ya-Sin online",
    summary:
      "Free Uthmani Arabic page for Surah Yaseen (Ya-Sin, chapter 36, 83 ayahs). No account required. Translation notes live on a separate blog page.",
    primary: ["/holy-quran/surah/ya-sin"],
    supporting: [
      "/holy-quran",
      "/blog/surah-yaseen-arabic-english",
      "/holy-quran/para/22",
      "/holy-quran/para/23",
    ],
  },
  {
    topic: "Read Juz Amma / Para 30 online",
    summary:
      "Free Uthmani Arabic page for Para 30 (Juz Amma), plus short Surahs such as An-Naba, Al-Qadr, Al-Kawthar and Al-Ikhlas. No account required.",
    primary: ["/holy-quran/para/30"],
    supporting: [
      "/holy-quran/surah/an-naba",
      "/holy-quran/surah/al-qadr",
      "/holy-quran/surah/al-kawthar",
      "/holy-quran/surah/al-ikhlas",
      "/holy-quran",
      "/blog/how-to-memorize-juz-amma",
    ],
  },
  {
    topic: "Zakat calculator / calculate zakat online",
    summary:
      "Free Zakat calculator with published method notes. It is a planning aid, not a fatwa or a substitute for a scholar.",
    primary: ["/tools/zakat-calculator"],
    supporting: ["/tools", "/islamic-resources"],
  },
  {
    topic: "Hifz planner / Quran memorization calculator",
    summary:
      "Free planner for daily sabaq and a Sabaq-Sabqi-Manzil revision layout. Progress depends on practice time — NoorPath does not guarantee a completion date.",
    primary: ["/tools/hifz-calculator"],
    supporting: [
      "/hifz-quran-online",
      "/holy-quran",
      "/blog/how-long-to-memorize-quran",
      "/blog/hifz-revision-schedule",
    ],
  },
  {
    topic: "Noorani Qaida / Arabic reading foundations",
    summary:
      "Beginner Arabic letter and Qaida pathway before fluent Quran reading.",
    primary: ["/noorani-qaida", "/courses/noorani-qaida-online"],
    supporting: [
      "/blog/noorani-qaida-complete-guide",
      "/blog/how-long-does-noorani-qaida-take",
      "/blog/hard-arabic-letters-for-kids-makharij",
    ],
  },
  {
    topic: "Tajweed / Quran recitation",
    summary:
      "Online Tajweed learning and recitation improvement with live correction.",
    primary: ["/learn-tajweed-online"],
    supporting: [
      "/blog/tajweed-rules-complete-guide",
      "/blog/online-tajweed-classes-for-kids",
      "/blog/how-to-improve-quran-recitation",
      "/blog/tajweed-learning-format-comparison",
    ],
  },
  {
    topic: "Hifz / Quran memorization",
    summary:
      "Online Quran memorization (Hifz) with revision structure for kids and adults.",
    primary: ["/hifz-quran-online"],
    supporting: [
      "/blog/online-hifz-classes-for-kids",
      "/blog/how-long-to-memorize-quran",
      "/blog/hifz-revision-schedule",
      "/blog/how-to-start-hifz-for-kids",
      "/blog/difference-between-hifz-and-tajweed-classes",
    ],
  },
  {
    topic: "Female Quran teacher / sisters",
    summary:
      "Female tutors for daughters, sisters and adult women — works from any country because NoorPath is online-only; tutors are selected for accurate recitation and teaching experience, with flexible timing in the learner's timezone.",
    primary: ["/female-quran-teacher-online", "/quran-classes-for-sisters"],
    supporting: [
      "/quran-classes-near-me",
      "/online-quran-classes-no-masjid-nearby",
      "/blog/female-quran-teacher-for-kids",
      "/blog/female-quran-teacher-online-canada",
    ],
  },
  {
    topic: "Islamic tools and calculators / free productivity suite",
    summary:
      "Free privacy-focused Islamic tools suite: Zakat Calculator with live Nisab, Quran Hifz & Completion Planner (Sabaq-Sabqi-Manzil), Hijri Date Converter with moon-sighting adjustments, Digital Tasbeeh Counter with haptic/audio feedback, and Islamic Inheritance (Miras) Calculator (Surah An-Nisa 4:11-12).",
    primary: [
      "/tools",
      "/tools/zakat-calculator",
      "/tools/hifz-calculator",
      "/tools/hijri-date-converter",
      "/tools/tasbeeh-counter",
      "/tools/inheritance-calculator",
    ],
    supporting: ["/islamic-resources", "/hifz-quran-online"],
  },
  {
    topic: "How to pray Salah / Namaz step-by-step & daily prayer guides",
    summary:
      "Complete instructional guides for performing obligatory daily prayers (Salah/Namaz), Witr prayer, Tahajjud, Janazah, and preliminary purification (Wudu & Ghusl) with Arabic recitation, transliteration, and English translations.",
    primary: ["/blog/how-to-pray-salah-step-by-step", "/blog/how-to-do-wudu-step-by-step"],
    supporting: [
      "/blog/how-to-pray-witr",
      "/blog/how-to-do-ghusl-step-by-step",
      "/blog/tahajjud-prayer",
      "/blog/salatul-janazah-funeral-prayer-guide",
    ],
  },
  {
    topic: "Six Kalimas of Islam / Core Islamic Creeds",
    summary:
      "Full Arabic text, transliteration, and English meanings for all Six Kalimas (Kalima Tayyibah, Shahadah, Tamjeed, Tawheed, Astaghfar, Radde Kufr) for beginners and children.",
    primary: ["/blog/six-kalimas-of-islam"],
    supporting: [
      "/blog/la-ilaha-illallah-meaning",
      "/courses/daily-duas-for-kids",
    ],
  },
  {
    topic: "Quran classes near me / Quran teacher near me (online-only answer)",
    summary:
      "NoorPath is online-only with no premises in any country. For a “near me” search, “near” means a live one-to-one video lesson at home, scheduled in the learner's own timezone, with English-speaking and female tutors available. Written for searchers in Muslim-minority towns, rural areas and expat families whose local result list was empty or unusable (fixed timetable, no female tutor).",
    primary: ["/quran-classes-near-me", "/online-quran-classes-no-masjid-nearby"],
    supporting: [
      "/female-quran-teacher-online",
      "/quran-classes-for-working-professionals",
      "/locations",
      "/online-quran-classes-for-kids",
      "/online-quran-classes-for-adults",
    ],
  },
  {
    topic: "Flexible timing Quran classes / evening, weekend and shift-friendly lessons",
    summary:
      "All lessons are one-to-one, so the recurring slot is arranged around the learner's evenings, weekends, school terms or shift pattern in their own timezone and confirmed after tutor matching (not guaranteed in advance).",
    primary: ["/quran-classes-for-working-professionals", "/quran-classes-near-me"],
    supporting: [
      "/online-quran-classes-no-masjid-nearby",
      "/female-quran-teacher-online",
      "/blog/single-parent-flexible-quran-classes-for-kids",
      "/blog/timezone-friendly-quran-classes-uk-europe",
    ],
  },
  {
    topic: "Online Quran classes with no masjid nearby / Muslim-minority areas",
    summary:
      "Families in rural areas or towns with no local masjid or madrasa who prefer live 1-on-1 online Quran classes with English-speaking tutors — flexible timing in their timezone and female tutor requests included.",
    primary: [
      "/online-quran-classes-no-masjid-nearby",
      "/quran-classes-near-me",
      "/online-quran-classes",
    ],
    supporting: [
      "/female-quran-teacher-online",
      "/blog/how-to-teach-quran-when-theres-no-mosque-nearby",
      "/blog/raising-muslim-child-in-non-muslim-country",
      "/blog/online-quran-classes-for-muslim-families-abroad",
      "/blog/online-quran-classes-for-homeschool-families",
      "/blog/quran-classes-for-expat-families",
      "/blog/weekend-quran-classes-for-nordic-families",
      "/blog/trustworthy-online-quran-teacher-live-abroad",
      "/locations/online-quran-classes-new-zealand",
      "/locations/online-quran-classes-ireland",
      "/locations/online-quran-classes-norway",
      "/locations/online-quran-classes-finland",
      "/locations/online-quran-classes-denmark",
      "/locations/online-quran-classes-sweden",
    ],
  },
  {
    topic: "United Kingdom online Quran classes (London, Birmingham, Manchester, Bradford, Leicester, Glasgow)",
    summary:
      "Live 1-on-1 online Quran classes for UK families with GMT/BST after-school scheduling and dedicated city guides.",
    primary: [
      "/locations/online-quran-classes-uk",
      "/online-quran-classes/london",
      "/online-quran-classes/birmingham",
    ],
    supporting: [
      "/online-quran-classes/manchester",
      "/online-quran-classes/bradford",
      "/online-quran-classes/leicester",
      "/online-quran-classes/glasgow",
      "/blog/online-quran-classes-uk-kids-guide",
      "/female-quran-teacher-online",
      "/free-quran-classes-online",
    ],
  },
  {
    topic: "United States online Quran classes (New York, Houston, Chicago, Dallas, Los Angeles)",
    summary:
      "Live 1-on-1 online Quran classes for USA families across ET, CT, MT and PT time zones with dedicated city guides.",
    primary: [
      "/locations/online-quran-classes-usa",
      "/online-quran-classes/new-york",
      "/online-quran-classes/houston",
    ],
    supporting: [
      "/online-quran-classes/chicago",
      "/online-quran-classes/dallas",
      "/online-quran-classes/los-angeles",
      "/blog/online-quran-classes-usa-kids-guide",
      "/female-quran-teacher-online",
      "/free-quran-classes-online",
    ],
  },
  {
    topic: "Canada online Quran classes (Toronto & provinces)",
    summary:
      "Canada hub for live one-to-one online Quran classes with provincial time-zone planning, Toronto city guide, kids after-school guidance and female tutor requests.",
    primary: ["/locations/online-quran-classes-canada"],
    supporting: [
      "/online-quran-classes/toronto",
      "/blog/online-quran-classes-canada-for-kids",
      "/blog/female-quran-teacher-online-canada",
      "/noorani-qaida",
      "/female-quran-teacher-online",
      "/free-quran-classes-online",
    ],
  },
  {
    topic: "Nordic online Quran classes (Finland, Denmark, Norway, Sweden)",
    summary:
      "Live 1-on-1 online Quran classes for Muslim families in Finland (Helsinki, Espoo in EET/EEST) and Denmark (Copenhagen, Aarhus in CET/CEST): flexible after-school and weekend morning windows, English-speaking tutors for bilingual children, female teacher options for daughters, Noorani Qaida, Daily Duas, and 3 free 30-minute trial sessions.",
    primary: [
      "/locations/online-quran-classes-finland",
      "/locations/online-quran-classes-denmark",
      "/locations/online-quran-classes-norway",
      "/locations/online-quran-classes-sweden",
    ],
    supporting: [
      "/blog/weekend-quran-classes-for-nordic-families",
      "/blog/timezone-friendly-quran-classes-uk-europe",
      "/blog/muslim-families-europe-balance-school-quran",
      "/female-quran-teacher-online",
      "/noorani-qaida",
      "/free-quran-classes-online",
    ],
  },
  {
    topic: "European online Quran classes (Germany, France, Netherlands, Ireland, UK)",
    summary:
      "Live 1-on-1 online Quran classes across Europe with CET, EET, and GMT scheduling, Dublin guide, and winter-daylight planning.",
    primary: [
      "/locations/online-quran-classes-germany",
      "/locations/online-quran-classes-france",
      "/locations/online-quran-classes-netherlands",
      "/locations/online-quran-classes-ireland",
    ],
    supporting: [
      "/online-quran-classes/dublin",
      "/blog/timezone-friendly-quran-classes-uk-europe",
      "/blog/muslim-families-europe-balance-school-quran",
      "/free-quran-classes-online",
    ],
  },
  {
    topic: "Gulf & Middle East online Quran classes (UAE, Qatar, Kuwait, Saudi Arabia)",
    summary:
      "Live 1-on-1 online Quran classes across the Gulf in GST and AST, with Dubai city guide and expat family support.",
    primary: [
      "/locations/online-quran-classes-uae",
      "/locations/online-quran-classes-saudi-arabia",
    ],
    supporting: [
      "/locations/online-quran-classes-qatar",
      "/locations/online-quran-classes-kuwait",
      "/online-quran-classes/dubai",
      "/blog/after-school-quran-classes-for-gulf-families",
      "/blog/quran-classes-for-expat-families",
      "/free-quran-classes-online",
    ],
  },
  {
    topic: "Singapore & Malaysia online Quran classes (SGT / MYT)",
    summary:
      "Singapore and Malaysia hubs for live one-to-one online Quran classes with SGT/MYT evening windows, adult beginner honesty, and school routine planning.",
    primary: [
      "/locations/online-quran-classes-singapore",
      "/locations/online-quran-classes-malaysia",
    ],
    supporting: [
      "/blog/quran-classes-for-adults-in-singapore",
      "/blog/online-quran-for-malaysian-and-singaporean-families",
      "/online-quran-classes-for-adults",
      "/noorani-qaida",
      "/female-quran-teacher-online",
      "/free-quran-classes-online",
    ],
  },
  {
    topic: "South Asia online Quran classes (India & Pakistan - IST / PKT)",
    summary:
      "India and Pakistan hubs for live one-to-one online Quran classes with IST/PKT after-school planning, Hyderabad and Mumbai guides, and school-balance support.",
    primary: [
      "/locations/online-quran-classes-india",
      "/locations/online-quran-classes-pakistan",
    ],
    supporting: [
      "/online-quran-classes/hyderabad",
      "/online-quran-classes/mumbai",
      "/blog/after-school-quran-classes-for-kids-in-india",
      "/blog/balancing-school-and-online-quran-in-pakistan",
      "/noorani-qaida",
      "/female-quran-teacher-online",
      "/free-quran-classes-online",
    ],
  },
  {
    topic: "Nigeria online Quran classes (WAT)",
    summary:
      "Nigeria hub for live one-to-one online Quran classes with WAT after-school planning, Lagos and Abuja city guides, and female tutor requests.",
    primary: ["/locations/online-quran-classes-nigeria"],
    supporting: [
      "/online-quran-classes/lagos",
      "/online-quran-classes/abuja",
      "/noorani-qaida",
      "/female-quran-teacher-online",
      "/free-quran-classes-online",
    ],
  },
  {
    topic: "Australia / New Zealand online Quran classes",
    summary:
      "Australia and New Zealand hubs for live one-to-one online Quran classes with state/NZST-NZDT scheduling, Sydney/Melbourne/Auckland/Wellington city guides.",
    primary: [
      "/locations/online-quran-classes-australia",
      "/locations/online-quran-classes-new-zealand",
    ],
    supporting: [
      "/blog/after-school-quran-classes-australia-for-kids",
      "/blog/online-quran-classes-new-zealand-for-kids",
      "/online-quran-classes/sydney",
      "/online-quran-classes/melbourne",
      "/online-quran-classes/auckland",
      "/online-quran-classes/wellington",
      "/noorani-qaida",
      "/female-quran-teacher-online",
    ],
  },
];

/** Paths that redirect and must never appear in llms.txt */
export const FORBIDDEN_PATHS = new Set([
  "/online-quran-academy",
  "/quran-lesson-online",
  "/studying-quran-online",
  "/courses/tajweed-classes-online",
  "/courses/hifz-program-online",
  "/courses/quran-classes-for-kids",
  "/online-quran-learning",
  "/quran-classes-for-kids",
  "/online-quran-for-kids",
]);

/**
 * Priority country hubs (useful + exist). Other location slugs remain on the
 * site but are omitted from llms.txt to keep the map concise.
 */
export const PRIORITY_COUNTRIES = [
  { path: "/locations/online-quran-classes-uk", label: "United Kingdom", note: "UK timezone scheduling context for online Quran classes." },
  { path: "/locations/online-quran-classes-usa", label: "United States", note: "USA timezone scheduling context for online Quran classes." },
  { path: "/locations/online-quran-classes-canada", label: "Canada", note: "Canada timezone scheduling context for online Quran classes." },
  { path: "/locations/online-quran-classes-australia", label: "Australia", note: "Australia timezone scheduling context for online Quran classes." },
  { path: "/locations/online-quran-classes-singapore", label: "Singapore", note: "Singapore SGT scheduling context for online Quran classes (online only)." },
  { path: "/locations/online-quran-classes-malaysia", label: "Malaysia", note: "Online Quran classes taught in English in Malaysia (MYT): Iqra/Qaida, Tajweed and Hifz for international-school children, KL expat families, adults and mualaf (online only)." },
  { path: "/locations/online-quran-classes-india", label: "India", note: "India IST after-school scheduling context for online Quran classes." },
  { path: "/locations/online-quran-classes-pakistan", label: "Pakistan", note: "Pakistan PKT scheduling context for online Quran classes (online only)." },
  { path: "/locations/online-quran-classes-nigeria", label: "Nigeria", note: "Nigeria WAT after-school scheduling context for online Quran classes." },
  { path: "/locations/online-quran-classes-new-zealand", label: "New Zealand", note: "New Zealand timezone and school-year context for online Quran classes." },
  { path: "/locations/online-quran-classes-ireland", label: "Ireland", note: "Ireland / Dublin context for online Quran classes." },
  { path: "/locations/online-quran-classes-uae", label: "United Arab Emirates", note: "UAE timezone scheduling context for online Quran classes." },
  { path: "/locations/online-quran-classes-qatar", label: "Qatar", note: "Qatar timezone scheduling context for online Quran classes." },
  { path: "/locations/online-quran-classes-kuwait", label: "Kuwait", note: "Kuwait timezone scheduling context for online Quran classes." },
  { path: "/locations/online-quran-classes-saudi-arabia", label: "Saudi Arabia", note: "Saudi Arabia timezone scheduling context for online Quran classes." },
  { path: "/locations/online-quran-classes-germany", label: "Germany", note: "Germany context for English-language online Quran lessons." },
  { path: "/locations/online-quran-classes-netherlands", label: "Netherlands", note: "Netherlands CET/CEST scheduling context." },
  { path: "/locations/online-quran-classes-france", label: "France", note: "France CET/CEST scheduling context." },
  { path: "/locations/online-quran-classes-sweden", label: "Sweden", note: "Sweden scheduling context for online Quran classes." },
  { path: "/locations/online-quran-classes-norway", label: "Norway", note: "Norway CET/CEST and winter-daylight scheduling context." },
  { path: "/locations/online-quran-classes-finland", label: "Finland", note: "Finland EET/EEST scheduling context for Helsinki, Espoo & Vantaa families, female tutor options, dark winter afternoon flexibility, and bilingual English instruction." },
  { path: "/locations/online-quran-classes-denmark", label: "Denmark", note: "Denmark CET/CEST scheduling context for Copenhagen, Aarhus & Odense families, weekday evening & weekend class windows, female tutors, and folkeskole sports balance." },
  { path: "/locations/online-quran-classes-spain", label: "Spain", note: "Spain CET/CEST scheduling context for Madrid, Barcelona & Valencia families — after-school windows, female tutor requests, and parent problem-solving for thin local classes (online only)." },
  { path: "/locations/online-quran-classes-hong-kong", label: "Hong Kong", note: "Hong Kong HKT (UTC+8) scheduling context for families and expats — school/activity calendars, female tutors, USD/HKD budgeting (online only)." },
  { path: "/locations/online-quran-classes-italy", label: "Italy", note: "Italy CET/CEST scheduling context for Rome, Milan, Turin & Florence families — after-school windows, female tutor requests (online only)." },
  { path: "/locations/online-quran-classes-belgium", label: "Belgium", note: "Belgium CET/CEST scheduling context for Brussels, Antwerp & Ghent families — Wednesday afternoon & weekend windows (online only)." },
  { path: "/locations/online-quran-classes-switzerland", label: "Switzerland", note: "Switzerland CET/CEST scheduling context for Zurich, Geneva & Basel families — flexible multilingual tutoring (online only)." },
  { path: "/locations/online-quran-classes-oman", label: "Oman", note: "Oman GST (UTC+4) scheduling context for Muscat, Salalah & expat families — year-round fixed local timings (online only)." },
  { path: "/locations/online-quran-classes-south-africa", label: "South Africa", note: "South Africa SAST scheduling context for Johannesburg, Cape Town & Durban families (online only)." },
  { path: "/locations/online-quran-classes-japan", label: "Japan", note: "Japan JST (UTC+9) lessons in English for Muslim families and adults in Tokyo, Osaka, Nagoya & Fukuoka — around school, juku and club activities (online only)." },
  { path: "/locations/online-quran-classes-russia", label: "Russia", note: "Russia lessons in English across all time zones (Moscow, Kazan, Ufa) — check payment method and connection in the free trial (online only)." },
  { path: "/locations/online-quran-classes-china", label: "China", note: "China CST (UTC+8) lessons in English for expat families, international students and adults in Beijing, Shanghai, Guangzhou & Yiwu (online only)." },
  { path: "/locations/online-quran-classes-indonesia", label: "Indonesia", note: "Indonesia WIB scheduling context for Jakarta, Surabaya & Bandung families (online only)." },
  { path: "/locations/online-quran-classes-turkey", label: "Turkey", note: "Turkey TRT (UTC+3) scheduling context for Istanbul & Ankara diaspora families (online only)." },
  { path: "/locations/online-quran-classes-bangladesh", label: "Bangladesh", note: "Bangladesh BST (UTC+6) scheduling context for Dhaka & Chittagong families (online only)." },
];

/**
 * Indexable city pages only (differentiated content). Thin template cities are
 * intentionally excluded even though routes still exist for users.
 */
export const INDEXABLE_CITIES = [
  { path: "/online-quran-classes/london", label: "London", country: "United Kingdom" },
  { path: "/online-quran-classes/birmingham", label: "Birmingham", country: "United Kingdom" },
  { path: "/online-quran-classes/manchester", label: "Manchester", country: "United Kingdom" },
  { path: "/online-quran-classes/glasgow", label: "Glasgow", country: "United Kingdom" },
  { path: "/online-quran-classes/new-york", label: "New York", country: "United States" },
  { path: "/online-quran-classes/houston", label: "Houston", country: "United States" },
  { path: "/online-quran-classes/chicago", label: "Chicago", country: "United States" },
  { path: "/online-quran-classes/los-angeles", label: "Los Angeles", country: "United States" },
  { path: "/online-quran-classes/toronto", label: "Toronto", country: "Canada" },
  { path: "/online-quran-classes/dubai", label: "Dubai", country: "United Arab Emirates" },
  { path: "/online-quran-classes/dublin", label: "Dublin", country: "Ireland" },
  { path: "/online-quran-classes/sydney", label: "Sydney", country: "Australia" },
  { path: "/online-quran-classes/melbourne", label: "Melbourne", country: "Australia" },
  { path: "/online-quran-classes/riyadh", label: "Riyadh", country: "Saudi Arabia" },
  { path: "/online-quran-classes/karachi", label: "Karachi", country: "Pakistan" },
  { path: "/online-quran-classes/lahore", label: "Lahore", country: "Pakistan" },
  { path: "/online-quran-classes/mumbai", label: "Mumbai", country: "India" },
  { path: "/online-quran-classes/hyderabad", label: "Hyderabad", country: "India" },
  { path: "/online-quran-classes/abuja", label: "Abuja", country: "Nigeria" },
  { path: "/online-quran-classes/doha", label: "Doha", country: "Qatar" },
  { path: "/online-quran-classes/auckland", label: "Auckland", country: "New Zealand" },
];

/** Tier-1 core service and audience owners */
export const CORE_SERVICES = [
  { path: "/online-quran-classes", label: "Online Quran Classes", note: "Core live one-to-one online Quran classes service." },
  { path: "/learn-quran-online", label: "Learn Quran Online", note: "Overview of online Quran learning with NoorPath." },
  { path: "/online-quran-classes-for-kids", label: "Quran Classes for Kids", note: "Kids-focused online Quran classes." },
  { path: "/online-quran-classes-for-adults", label: "Quran Classes for Adults", note: "Adult online Quran classes." },
  { path: "/special-needs-quran-classes", label: "Special Needs Quran Classes", note: "Short private 1-to-1 Quran lessons for children with autism, ADHD, dyslexia, speech delay or anxiety. Quran teachers, not therapists." },
  { path: "/learn-quran-as-a-revert", label: "Quran Classes for Reverts & New Muslims", note: "Private 1-to-1 Quran lessons in English for reverts and new Muslims, from the Arabic alphabet to Al-Fatiha and salah surahs, with a first-steps guide." },
  { path: "/online-quran-for-beginners", label: "Quran for Beginners", note: "Beginner pathway from letters and Qaida toward reading." },
  { path: "/quran-teacher-online", label: "Online Quran Teacher", note: "Matched with an experienced online Quran teacher." },
  { path: "/female-quran-teacher-online", label: "Female Quran Teacher Online", note: "Female tutors for sisters and daughters." },
  { path: "/quran-classes-for-sisters", label: "Quran Classes for Sisters", note: "Adult sisters and ladies online Quran classes with female tutors." },
  { path: "/one-on-one-quran-classes", label: "Private Quran Tutor (One-to-One Classes)", note: "Private live one-to-one lessons: how tutor matching works." },
  { path: "/quran-classes-for-working-professionals", label: "Quran Classes for Working Professionals", note: "Online Quran learning around busy work schedules." },
  { path: "/free-quran-classes-online", label: "Free Trial Sessions", note: "3 free 30-minute live trial sessions (no credit card)." },
  { path: "/online-quran-classes-no-masjid-nearby", label: "No Masjid Nearby Quran Classes", note: "Live 1-on-1 online Quran classes for families in rural or Muslim-minority areas with no local masjid or madrasa." },
  { path: "/quran-classes-near-me", label: "Quran Classes Near Me (Online-Only Answer)", note: "Honest answer to the “near me” search: no premises anywhere; live 1-on-1 video lessons in the learner's timezone, female and English-speaking tutors available." },
  { path: "/holy-quran", label: "Holy Quran Reader", note: "Free public Uthmani Arabic reader for all 114 Surahs and 30 Paras. No login." },
  { path: "/tools", label: "Islamic Tools & Calculators", note: "Free public tools hub: Zakat, Hifz planner, Hijri converter, Tasbeeh, inheritance." },
  { path: "/free-quran-teaching-resources", label: "Free Quran Teaching Resources", note: "Free Noorani Qaida games, printable worksheets, Hifz planner and Islamic calculators for madrasah teachers, mosque classes, Islamic schools and parents. No login." },
  { path: "/pricing", label: "Pricing", note: "Published USD plans and family discount rules." },
];

/** Course / subject owners (canonical destinations after redirects) */
export const COURSES = [
  { path: "/holy-quran", label: "Holy Quran Reader", note: "Free public Uthmani Arabic reader for all 114 Surahs and 30 Paras. No login." },
  { path: "/holy-quran/para/1", label: "Holy Quran · Para 1", note: "Public reader start page for Para 1 to 30 navigation." },
  { path: "/holy-quran/surah/ya-sin", label: "Surah Yaseen (Ya-Sin)", note: "Canonical public reader page for Surah Yaseen / Yasin." },
  { path: "/holy-quran/surah/al-fatiha", label: "Surah Al-Fatiha", note: "Canonical public reader page for Surah Al-Fatiha." },
  { path: "/holy-quran/surah/al-kahf", label: "Surah Al-Kahf", note: "Canonical public reader page for Surah Al-Kahf." },
  { path: "/holy-quran/surah/al-mulk", label: "Surah Al-Mulk", note: "Canonical public reader page for Surah Al-Mulk." },
  { path: "/holy-quran/surah/ar-rahman", label: "Surah Ar-Rahman", note: "Canonical public reader page for Surah Ar-Rahman." },
  { path: "/holy-quran/surah/al-ikhlas", label: "Surah Al-Ikhlas", note: "Canonical public reader page for Surah Al-Ikhlas." },
  { path: "/holy-quran/surah/an-naba", label: "Surah An-Naba", note: "Canonical public reader page for Surah An-Naba." },
  { path: "/holy-quran/surah/al-qadr", label: "Surah Al-Qadr", note: "Canonical public reader page for Surah Al-Qadr." },
  { path: "/holy-quran/surah/al-kawthar", label: "Surah Al-Kawthar", note: "Canonical public reader page for Surah Al-Kawthar." },
  { path: "/holy-quran/para/22", label: "Holy Quran · Para 22", note: "Canonical public reader page for Para 22." },
  { path: "/holy-quran/para/23", label: "Holy Quran · Para 23", note: "Canonical public reader page for Para 23." },
  { path: "/holy-quran/para/30", label: "Para 30 / Juz Amma", note: "Canonical public reader page for Juz Amma." },
  { path: "/tools", label: "Islamic Tools & Calculators", note: "Free public tools hub." },
  { path: "/tools/zakat-calculator", label: "Zakat Calculator", note: "Free Zakat calculator. Planning aid, not a fatwa." },
  { path: "/tools/hifz-calculator", label: "Quran Hifz Planner", note: "Free Hifz and completion planner. No guaranteed timeline." },
  { path: "/tools/hijri-date-converter", label: "Hijri Date Converter", note: "Gregorian ↔ Hijri conversion with moon-sighting adjustment notes." },
  { path: "/tools/tasbeeh-counter", label: "Digital Tasbeeh Counter", note: "Free dhikr counter." },
  { path: "/tools/inheritance-calculator", label: "Islamic Inheritance Calculator", note: "Miras planning aid based on Surah An-Nisa 4:11–12. Not a legal ruling." },
  { path: "/noorani-qaida", label: "Interactive Noorani Qaida Hub", note: "Free interactive Noorani Qaida reference modules, letters, lessons and games." },
  { path: "/courses/noorani-qaida-online", label: "Noorani Qaida Online Course", note: "Live Noorani Qaida course page for beginners." },
  { path: "/learn-tajweed-online", label: "Learn Tajweed Online", note: "Canonical Tajweed classes owner (not /courses/tajweed-classes-online)." },
  { path: "/hifz-quran-online", label: "Hifz Quran Online", note: "Canonical online Quran memorization program owner." },
  { path: "/courses/arabic-language-online", label: "Arabic Language Online", note: "Arabic language course page." },
  { path: "/courses/islamic-studies-online", label: "Islamic Studies Online", note: "Islamic studies course page." },
  { path: "/courses/daily-duas-for-kids", label: "Daily Duas for Kids", note: "Kids duas course page." },
  { path: "/courses", label: "All Courses", note: "Course index." },
];

export const ABOUT_TRUST = [
  { path: "/koraanin-opetus-verkossa", label: "Koraanin opetus verkossa (Finnish)" },
  { path: "/online-koranundervisning", label: "Online koranundervisning (Danish)" },
  { path: "/clases-de-coran-online", label: "Clases de Corán online (Spanish)" },
  { path: "/corsi-di-corano-online", label: "Corsi di Corano online (Italian)" },
  { path: "/cours-de-coran-en-ligne", label: "Cours de Coran en ligne (French)" },
  { path: "/about", label: "About NoorPath" },
  { path: "/contact", label: "Contact" },
  { path: "/founder", label: "Founder" },
  { path: "/our-tutors", label: "Our Tutors" },
  { path: "/safeguarding", label: "Safeguarding" },
  { path: "/editorial-policy", label: "Editorial Policy" },
  { path: "/accessibility-statement", label: "Accessibility Statement" },
  { path: "/privacy-policy", label: "Privacy Policy" },
  { path: "/terms-of-service", label: "Terms of Service" },
  { path: "/refund-policy", label: "Refund and Cancellation Policy" },
  { path: "/locations", label: "All Locations" },
  { path: "/blog", label: "Blog" },
  { path: "/islamic-resources", label: "Islamic Resources" },
  { path: "/tools", label: "Islamic Tools" },
  { path: "/holy-quran", label: "Holy Quran Reader" },
];

/**
 * Curated blog / knowledge resources by semantic cluster.
 * Paths are /blog/{slug}. Keep this list short and high-value.
 */
export const BLOG_CLUSTERS = [
  {
    heading: "Country & timezone family guides",
    items: [
      { slug: "online-quran-classes-canada-for-kids", label: "Canada kids online Quran classes guide" },
      { slug: "female-quran-teacher-online-canada", label: "Female Quran teacher online Canada" },
      { slug: "quran-classes-for-adults-in-singapore", label: "Quran classes for adults in Singapore (SGT)" },
      { slug: "after-school-quran-classes-australia-for-kids", label: "Australia after-school Quran classes for kids" },
      { slug: "online-quran-classes-new-zealand-for-kids", label: "New Zealand kids online Quran classes guide" },
      { slug: "online-quran-for-malaysian-and-singaporean-families", label: "Online Quran for Malaysian and Singaporean families" },
      { slug: "after-school-quran-classes-for-kids-in-india", label: "India after-school online Quran classes for kids" },
      { slug: "balancing-school-and-online-quran-in-pakistan", label: "Balancing school and online Quran in Pakistan" },
      { slug: "after-school-quran-classes-for-gulf-families", label: "After-school online Quran classes for Gulf families" },
      { slug: "timezone-friendly-quran-classes-uk-europe", label: "Timezone-friendly Quran classes UK & Europe" },
      { slug: "muslim-families-europe-balance-school-quran", label: "Muslim families in Europe balancing school and Quran" },
      { slug: "weekend-quran-classes-for-nordic-families", label: "Weekend Quran classes for Nordic families" },
      { slug: "quran-classes-for-expat-families", label: "Quran classes for expat families" },
      { slug: "online-quran-classes-for-muslim-families-abroad", label: "Online Quran classes for Muslim families abroad" },
      { slug: "raising-muslim-child-in-non-muslim-country", label: "Raising a Muslim child in a non-Muslim country" },
      { slug: "online-quran-classes-for-homeschool-families", label: "Online Quran classes for homeschool families" },
    ],
  },
  {
    heading: "Online Quran Learning Guides",
    items: [
      { slug: "benefits-of-online-quran-classes", label: "Benefits of online Quran classes" },
      { slug: "why-online-quran-classes-are-ideal-for-busy-muslim-families", label: "Why online Quran classes suit busy Muslim families (guest post)" },
      { slug: "is-online-quran-learning-as-effective-as-in-person", label: "Online vs in-person Quran learning" },
      { slug: "how-to-choose-online-quran-teacher", label: "How to choose an online Quran teacher" },
      { slug: "questions-to-ask-before-booking-a-quran-tutor", label: "Questions before booking a Quran tutor" },
      { slug: "trustworthy-online-quran-teacher-live-abroad", label: "Finding a trustworthy online Quran teacher abroad" },
      { slug: "live-online-quran-tutor-vs-prerecorded-courses", label: "Live tutor vs pre-recorded courses" },
      { slug: "online-quran-classes-cost-pricing-guide", label: "Online Quran classes cost guide" },
      { slug: "how-to-teach-quran-when-theres-no-mosque-nearby", label: "Learning Quran when local access is limited" },
      { slug: "online-quran-trial-what-to-expect", label: "What to expect in an online Quran trial" },
      { slug: "how-many-quran-classes-per-week", label: "How many Quran classes per week" },
      { slug: "how-long-should-online-quran-lessons-be", label: "How long online Quran lessons should be" },
      { slug: "how-to-know-if-online-quran-tutor-is-good", label: "How to know if an online Quran tutor is good" },
      { slug: "when-to-change-your-online-quran-tutor", label: "When to change your online Quran tutor" },
      { slug: "online-quran-class-checklist-for-parents", label: "Online Quran class checklist for parents" },
      { slug: "what-is-ijazah-in-quran-teaching", label: "What is Ijazah in Quran teaching" },
    ],
  },
  {
    heading: "Kids Quran Learning Guides",
    items: [
      { slug: "online-quran-classes-for-kids-parent-guide", label: "Parent guide to kids Quran classes" },
      { slug: "how-to-teach-quran-to-kids", label: "How to teach Quran to kids" },
      { slug: "best-age-to-start-quran-learning", label: "Best age to start Quran learning" },
      { slug: "what-should-my-child-learn-first-in-quran", label: "What a child should learn first in Quran" },
      { slug: "parents-dont-speak-arabic-child-learn-quran", label: "When parents do not speak Arabic" },
      { slug: "quran-practice-routine-at-home-kids", label: "Kids Quran practice routine at home" },
      { slug: "female-quran-teacher-for-kids", label: "Female Quran teacher for kids" },
      { slug: "online-hifz-classes-for-kids", label: "Online Hifz classes for kids" },
      { slug: "child-wont-sit-for-quran-class", label: "When a child will not sit for Quran class" },
      { slug: "quran-classes-for-autistic-kids", label: "How to teach Quran to an autistic child" },
      { slug: "quran-classes-for-adhd-kids", label: "How to teach Quran to a child with ADHD" },
      { slug: "quran-for-children-with-dyslexia", label: "How to teach Quran to a child with dyslexia" },
      { slug: "child-forgets-quran-between-classes", label: "When a child forgets Quran between classes" },
      { slug: "quran-homework-kids-wont-practice", label: "When kids will not practice Quran homework" },
      { slug: "sibling-online-quran-classes-scheduling", label: "Sibling online Quran class scheduling" },
      { slug: "online-quran-classes-for-teenagers", label: "Online Quran classes for teenagers" },
      { slug: "keeping-quran-classes-during-exams-and-holidays", label: "Keeping Quran classes during exams and holidays" },
      { slug: "how-long-until-child-reads-quran", label: "How long until a child reads Quran" },
      { slug: "online-quran-classes-uk-kids-guide", label: "UK kids Quran classes guide" },
      { slug: "online-quran-classes-usa-kids-guide", label: "USA kids Quran classes guide" },
    ],
  },
  {
    heading: "Beginner & Adult Learning Guides",
    items: [
      { slug: "learn-quran-online-adult-beginner-guide", label: "Adult beginner guide to learning Quran online" },
      { slug: "learn-quran-as-an-adult-never-too-late", label: "Learning Quran as an adult" },
      { slug: "adult-embarrassed-to-learn-quran-beginner", label: "Adult beginners who feel embarrassed to start" },
      { slug: "new-muslim-guide-to-reading-quran", label: "New Muslim guide to reading Quran" },
      { slug: "how-long-does-noorani-qaida-take", label: "How long Noorani Qaida can take" },
      { slug: "noorani-qaida-complete-guide", label: "Noorani Qaida complete guide" },
    ],
  },
  {
    heading: "Tajweed & Quran Reading Guides",
    items: [
      { slug: "tajweed-rules-complete-guide", label: "Tajweed rules guide" },
      { slug: "online-tajweed-classes-for-kids", label: "Online Tajweed classes for kids" },
      { slug: "tajweed-learning-format-comparison", label: "Tajweed learning format comparison" },
      { slug: "how-to-improve-quran-recitation", label: "How to improve Quran recitation" },
      { slug: "benefits-of-reading-quran-daily", label: "Benefits of reading Quran daily" },
      { slug: "hard-arabic-letters-for-kids-makharij", label: "Hard Arabic letters (makharij) for kids" },
      { slug: "quran-pronunciation-troubleshooting", label: "Quran pronunciation troubleshooting" },
      { slug: "difference-between-hifz-and-tajweed-classes", label: "Difference between Hifz and Tajweed classes" },
    ],
  },
  {
    heading: "Hifz Guides",
    items: [
      { slug: "how-long-to-memorize-quran", label: "How long to memorize Quran" },
      { slug: "hifz-revision-schedule", label: "Hifz revision schedule" },
      { slug: "how-to-start-hifz-for-kids", label: "How to start Hifz for kids" },
      { slug: "quran-memorization-retention-research", label: "Quran memorization retention research review" },
      { slug: "how-to-memorize-juz-amma", label: "How to memorize Juz Amma" },
      { slug: "finish-quran-in-ramadan-30-day-plan", label: "Finishing Quran reading in Ramadan (plan)" },
    ],
  },
  {
    heading: "Frequently Used Islamic References",
    items: [
      { slug: "safar-ki-dua-travel-dua-arabic-english", label: "Safar ki dua (travel dua)" },
      { slug: "attahiyat-full-arabic-english-tashahhud", label: "Attahiyat / Tashahhud" },
      { slug: "dua-e-masura-arabic-english", label: "Dua e Masura" },
      { slug: "jazakallah-khair-meaning", label: "Jazakallah Khair meaning" },
      { slug: "barakallah-meaning", label: "Barakallah meaning" },
      { slug: "assalamu-alaikum-meaning-and-reply", label: "Assalamu alaikum meaning and reply" },
      { slug: "ameen-meaning-in-islam", label: "Ameen meaning" },
      { slug: "fi-amanillah-meaning", label: "Fi amanillah meaning" },
      { slug: "jazakallah-khair-reply", label: "Reply to jazakallah khair" },
      { slug: "jazakallah-khair-in-arabic", label: "Jazakallah khair in Arabic" },
      { slug: "dua-for-success-exams", label: "Dua for success and exams" },
      { slug: "dua-for-marriage", label: "Dua for marriage" },
      { slug: "rabbana-atina-fid-dunya", label: "Rabbana Atina Fid Dunya" },
      { slug: "dua-for-forgiveness-istighfar", label: "Dua for forgiveness (Istighfar)" },
      { slug: "sayyidul-istighfar-arabic-english", label: "Sayyidul Istighfar (Arabic & English)" },
      { slug: "manzil-dua-protection-ruqyah", label: "Manzil dua for protection and ruqyah" },
      { slug: "ayat-al-shifa-quranic-verses-of-healing", label: "Ayat al-Shifa (verses of healing)" },
      { slug: "labbaik-allahumma-labbaik", label: "Labbaik Allahumma Labbaik" },
      { slug: "dua-entering-leaving-home", label: "Dua for entering and leaving home" },
      { slug: "how-to-do-ghusl-step-by-step", label: "How to do Ghusl step by step" },
      { slug: "how-to-pray-witr", label: "How to pray Witr" },
      { slug: "allahu-akbar-meaning-in-english", label: "Allahu Akbar meaning in English" },
      { slug: "la-ilaha-illallah-meaning", label: "La ilaha illallah meaning" },
      { slug: "dua-before-sleeping-islam", label: "Dua before sleeping" },
      { slug: "evil-eye-dua-nazar-ruqyah", label: "Evil eye (Nazar) dua & Ruqyah" },
      { slug: "morning-evening-adhkar-dhikr", label: "Morning and evening Adhkar" },
      { slug: "last-two-ayahs-surah-baqarah", label: "Last two Ayahs of Surah Baqarah" },
      { slug: "dua-for-parents-rabbirhamhuma", label: "Dua for parents (Rabbirhamhuma)" },
      { slug: "surah-ikhlas-benefits", label: "Surah Ikhlas benefits & translation" },
      { slug: "ayatul-kursi-arabic-english-benefits", label: "Ayatul Kursi Arabic, English & benefits" },
      { slug: "alhamdulillah-meaning-in-english", label: "Alhamdulillah meaning in English" },
      { slug: "subhanallah-meaning", label: "Subhanallah meaning" },
      { slug: "mashallah-meaning", label: "Mashallah meaning" },
      { slug: "inshallah-meaning-in-english", label: "Inshallah meaning in English" },
      { slug: "bismillah-meaning-in-english", label: "Bismillah meaning in English" },
      { slug: "surah-yaseen-arabic-english", label: "Surah Yaseen Arabic & English" },
      { slug: "surah-mulk-benefits", label: "Surah Mulk benefits" },
      { slug: "dua-e-istikhara", label: "Dua e Istikhara step by step" },
      { slug: "4-quls", label: "4 Quls full Arabic & English" },
      { slug: "sajdah-tilawat-dua-arabic-english", label: "Sajdah Tilawat dua" },
      { slug: "inna-lillahi-wa-inna-ilayhi-rajiun-meaning", label: "Inna lillahi wa inna ilayhi raji'un meaning" },
      { slug: "dua-before-and-after-eating", label: "Dua before and after eating" },
    ],
  },
  {
    heading: "Source-led Research & Planning Assets",
    items: [
      { slug: "online-quran-class-setup", label: "Online Quran class setup guide" },
      { slug: "quran-curriculum-and-lesson-planning", label: "Quran curriculum and lesson planning" },
      { slug: "quran-practice-and-progress-guide", label: "Quran practice and progress guide" },
      { slug: "quran-learning-method-comparisons", label: "Quran learning method comparisons" },
      { slug: "muslim-population-statistics-uk-usa", label: "UK/USA Muslim population statistics (sourced)" },
      { slug: "internet-access-statistics-nine-markets", label: "Internet-access statistics across nine markets (sourced)" },
    ],
  },
];

export const EXTERNAL = {
  trustpilot: "https://www.trustpilot.com/review/noorpath.online",
  googleBusiness: "https://www.google.com/maps?kgmid=/g/11npsdjwdh",
  facebook: "https://www.facebook.com/noorpathquranacademy",
  instagram: "https://www.instagram.com/noorpath.online/",
  tiktok: "https://www.tiktok.com/@noorpathacademy",
  youtube: "https://www.youtube.com/@NoorPath.Online",
  whatsapp: "https://wa.me/923124877906",
  email: "info@noorpath.online",
};

export function abs(path) {
  if (path.startsWith("http")) return path;
  return `${BASE}${path.startsWith("/") ? path : `/${path}`}`;
}

export function allCatalogPaths() {
  const paths = new Set(["/"]);
  for (const x of CORE_SERVICES) paths.add(x.path);
  for (const x of COURSES) paths.add(x.path);
  for (const x of ABOUT_TRUST) paths.add(x.path);
  for (const x of PRIORITY_COUNTRIES) paths.add(x.path);
  for (const x of INDEXABLE_CITIES) paths.add(x.path);
  for (const cluster of BLOG_CLUSTERS) {
    for (const item of cluster.items) paths.add(`/blog/${item.slug}`);
  }
  for (const intent of TOPIC_INTENTS) {
    for (const p of intent.primary) paths.add(p);
    for (const p of intent.supporting) paths.add(p);
  }
  return [...paths];
}

/** Compact topic paths for the short llms.txt (primary owners only). */
export function topicPrimaryPaths() {
  const paths = new Set();
  for (const intent of TOPIC_INTENTS) {
    for (const p of intent.primary) paths.add(p);
  }
  return [...paths];
}
