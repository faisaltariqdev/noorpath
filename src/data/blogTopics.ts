/**
 * Main subject of a blog post, used for the Article `about` property in JSON-LD.
 * `sameAs` points to the matching Wikipedia article so search engines can tie the
 * post to a known entity. `alternateName` lists common spellings of the same term;
 * add a spelling only if readers really use it.
 */
export interface BlogTopic {
  name: string;
  alternateName?: string[];
  sameAs?: string;
}

const WIKI = "https://en.wikipedia.org/wiki/";

export const BLOG_TOPICS: Record<string, BlogTopic> = {
  "attahiyat-full-arabic-english-tashahhud": { name: "Tashahhud", alternateName: ["Attahiyat", "At-Tahiyyat"], sameAs: `${WIKI}Tashahhud` },
  "dua-e-qunoot-arabic-english": { name: "Qunut", alternateName: ["Dua e Qunoot", "Dua Qunut", "Qunoot al-Witr"], sameAs: `${WIKI}Qunut` },
  "how-to-pray-witr": { name: "Witr", alternateName: ["Witr prayer", "Salat al-Witr"], sameAs: `${WIKI}Witr` },
  "bismillah-meaning-in-english": { name: "Basmala", alternateName: ["Bismillah", "Bismillah ir-Rahman ir-Rahim"], sameAs: `${WIKI}Basmala` },
  "how-to-teach-surah-al-fatiha-to-kids": { name: "Al-Fatiha", alternateName: ["Surah Al-Fatiha", "Surah Fatiha", "Umm al-Kitab"], sameAs: `${WIKI}Al-Fatiha` },
  "surah-al-fatiha-arabic-english": { name: "Al-Fatiha", alternateName: ["Surah Al-Fatiha", "Surah Fatiha"], sameAs: `${WIKI}Al-Fatiha` },
  "arabic-alphabet-for-kids": { name: "Arabic alphabet", alternateName: ["Huroof-e-Tahaji", "Arabic letters"], sameAs: `${WIKI}Arabic_alphabet` },
  "morning-evening-adhkar-dhikr": { name: "Dhikr", alternateName: ["Adhkar", "Morning and evening adhkar", "Zikr"], sameAs: `${WIKI}Dhikr` },
  "adhkar-after-salah-arabic-english": { name: "Dhikr", alternateName: ["Adhkar after Salah", "Tasbih after prayer"], sameAs: `${WIKI}Dhikr` },
  "darood-sharif": { name: "Salawat", alternateName: ["Darood Sharif", "Durood Ibrahim", "Darood Ibrahim"], sameAs: `${WIKI}Salawat` },
  "la-ilaha-illallah-meaning": { name: "Shahada", alternateName: ["La ilaha illallah", "Kalima Tayyiba"], sameAs: `${WIKI}Shahada` },
  "ayatul-kursi-arabic-english-benefits": { name: "Throne Verse", alternateName: ["Ayatul Kursi", "Ayat al-Kursi"], sameAs: `${WIKI}Throne_Verse` },
  "signs-of-qiyamah": { name: "Islamic eschatology", alternateName: ["Signs of Qiyamah", "Signs of the Day of Judgment", "Qayamat ki nishaniyan"], sameAs: `${WIKI}Islamic_eschatology` },
  "surah-waqiah-benefits": { name: "Al-Waqi'a", alternateName: ["Surah Waqiah", "Surah Al-Waqiah"], sameAs: `${WIKI}Al-Waqi%27a` },
  "surah-yaseen-arabic-english": { name: "Ya-Sin", alternateName: ["Surah Yaseen", "Surah Yasin"], sameAs: `${WIKI}Ya-Sin` },
  "surah-mulk-benefits": { name: "Al-Mulk", alternateName: ["Surah Mulk", "Surah Al-Mulk"], sameAs: `${WIKI}Al-Mulk` },
  "surah-ikhlas-benefits": { name: "Al-Ikhlas", alternateName: ["Surah Ikhlas", "Qul Huwallahu Ahad"], sameAs: `${WIKI}Al-Ikhlas` },
  "4-quls": { name: "The four Quls", alternateName: ["4 Quls", "Char Qul"] },
  "dua-for-forgiveness-istighfar": { name: "Istighfar", alternateName: ["Astaghfirullah", "Dua for forgiveness"], sameAs: `${WIKI}Istighfar` },
  "astaghfirullah-meaning": { name: "Istighfar", alternateName: ["Astaghfirullah"], sameAs: `${WIKI}Istighfar` },
  "alhamdulillah-meaning-in-english": { name: "Alhamdulillah", alternateName: ["Al-hamdu lillah"], sameAs: `${WIKI}Alhamdulillah` },
  "inshallah-meaning-in-english": { name: "Inshallah", alternateName: ["In sha Allah"], sameAs: `${WIKI}Inshallah` },
  "mashallah-meaning": { name: "Mashallah", alternateName: ["Ma sha Allah"], sameAs: `${WIKI}Mashallah` },
  "subhanallah-meaning": { name: "Subhan Allah", alternateName: ["Subhanallah", "Tasbih"], sameAs: `${WIKI}Subhan_Allah` },
  "allahu-akbar-meaning-in-english": { name: "Takbir", alternateName: ["Allahu Akbar"], sameAs: `${WIKI}Takbir` },
  "how-to-do-ghusl-step-by-step": { name: "Ghusl", sameAs: `${WIKI}Ghusl` },
  "what-breaks-wudu": { name: "Wudu", alternateName: ["Wuzu", "Ablution"], sameAs: `${WIKI}Wudu` },
  "how-to-do-tayammum-step-by-step": { name: "Tayammum", sameAs: `${WIKI}Tayammum` },
  "islamic-months-names-in-order": { name: "Islamic calendar", alternateName: ["Hijri calendar", "Islamic months"], sameAs: `${WIKI}Islamic_calendar` },
  "six-kalimas-of-islam": { name: "Six Kalimas", alternateName: ["6 Kalimas", "Six Kalmas"], sameAs: `${WIKI}Six_Kalimas` },
  "99-names-of-allah-asmaul-husna": { name: "Names of God in Islam", alternateName: ["Asmaul Husna", "99 Names of Allah"], sameAs: `${WIKI}Names_of_God_in_Islam` },
  "evil-eye-dua-nazar-ruqyah": { name: "Ruqyah", alternateName: ["Ruqya", "Dua for nazar"], sameAs: `${WIKI}Ruqyah` },
  "ayat-al-shifa-quranic-verses-of-healing": { name: "Ayat al-Shifa", alternateName: ["Ayat e Shifa", "Verses of healing"] },
  "jazakallah-khair-meaning": { name: "Jazakallah Khair", alternateName: ["Jazakallahu Khairan", "Jazakallah"] },
  "barakallah-meaning": { name: "Barakallahu Feek", alternateName: ["Barakallah", "Barakallahu Feekum"] },
  "dua-e-masura-arabic-english": { name: "Dua e Masura", alternateName: ["Dua Masura", "Dua Mathura", "Allahumma inni zalamtu nafsi"] },
  "safar-ki-dua-travel-dua-arabic-english": { name: "Travel dua", alternateName: ["Safar ki dua", "Dua for travelling"] },
  "what-is-wazifa-in-islam": { name: "Wazifa", alternateName: ["Wazaif", "Wird"] },
};

export function blogTopicJsonLd(slug: string) {
  const topic = BLOG_TOPICS[slug];
  if (!topic) return null;
  return {
    "@type": "Thing",
    name: topic.name,
    ...(topic.alternateName?.length ? { alternateName: topic.alternateName } : {}),
    ...(topic.sameAs ? { sameAs: topic.sameAs } : {}),
  };
}
