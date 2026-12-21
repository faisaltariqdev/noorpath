import { locations } from "@/data/locations";
import { NOINDEX_LOCATION_SLUGS } from "@/data/noindex";
import { TRIAL } from "@/lib/academyFacts";

const SITE_URL = "https://www.noorpath.online";

/**
 * BCP 47 hreflang tags for English-language country hubs.
 * All location pages share one reciprocal cluster (self + every other hub + x-default).
 */
export const LOCATION_HREFLANG_BY_SLUG: Record<string, string> = {
  "online-quran-classes-usa": "en-US",
  "online-quran-classes-uk": "en-GB",
  "online-quran-classes-canada": "en-CA",
  "online-quran-classes-australia": "en-AU",
  "online-quran-classes-uae": "en-AE",
  "online-quran-classes-saudi-arabia": "en-SA",
  "online-quran-classes-germany": "en-DE",
  "online-quran-classes-malaysia": "en-MY",
  "online-quran-classes-pakistan": "en-PK",
  "online-quran-classes-bangladesh": "en-BD",
  "online-quran-classes-south-africa": "en-ZA",
  "online-quran-classes-indonesia": "en-ID",
  "online-quran-classes-india": "en-IN",
  "online-quran-classes-nigeria": "en-NG",
  "online-quran-classes-france": "en-FR",
  "online-quran-classes-netherlands": "en-NL",
  "online-quran-classes-sweden": "en-SE",
  "online-quran-classes-qatar": "en-QA",
  "online-quran-classes-kuwait": "en-KW",
  "online-quran-classes-singapore": "en-SG",
  "online-quran-classes-ireland": "en-IE",
  "online-quran-classes-new-zealand": "en-NZ",
  "online-quran-classes-norway": "en-NO",
  "online-quran-classes-finland": "en-FI",
  "online-quran-classes-denmark": "en-DK",
  "online-quran-classes-turkey": "en-TR",
  "online-quran-classes-spain": "en-ES",
  "online-quran-classes-hong-kong": "en-HK",
  "online-quran-classes-italy": "en-IT",
  "online-quran-classes-belgium": "en-BE",
  "online-quran-classes-switzerland": "en-CH",
  "online-quran-classes-oman": "en-OM",
  "online-quran-classes-japan": "en-JP",
  "online-quran-classes-russia": "en-RU",
  "online-quran-classes-china": "en-CN",
};

export type EnglishStyle = "British English" | "American English" | "Natural English";

export interface PriorityMarket {
  slug: string;
  country: string;
  flag: string;
  weight: number;
  locale: string;
  openGraphLocale: string;
  languageStyle: EnglishStyle;
  billingCurrency: {
    code: string;
    name: string;
  };
  timezone: string;
  schedulingGuidance: string;
  keywordClusters: string[];
  content: {
    metadataTitle: string;
    metadataDescription: string;
    heading: string;
    introduction: string;
    localPlanning: string;
  };
}

export const PRIORITY_MARKETS: readonly PriorityMarket[] = [
  {
    slug: "online-quran-classes-uk",
    country: "United Kingdom",
    flag: "🇬🇧",
    weight: 40,
    locale: "en-GB",
    openGraphLocale: "en_GB",
    languageStyle: "British English",
    billingCurrency: { code: "GBP", name: "British pounds" },
    timezone: "GMT / BST",
    schedulingGuidance:
      "Request an after-school, evening or weekend time in GMT or BST. Daylight-saving changes and tutor availability are confirmed during matching.",
    keywordClusters: [
      "online quran classes uk",
      "online quran classes for kids uk",
      "female quran teacher uk",
      "online tajweed classes uk",
      "online hifz classes uk",
      "noorani qaida online uk",
      "online quran classes for adults uk",
      "online quran tuition uk",
      "online qaida teaching uk",
    ],
    content: {
      metadataTitle: `Online Quran Classes UK — ${TRIAL.classes} Free Trials | NoorPath Academy`,
      metadataDescription:
        `Live 1-on-1 Quran classes for UK families. GMT/BST-friendly times, experienced tutors, from ≈£23/mo. ${TRIAL.classes} free ${TRIAL.durationMinutes}-min trial classes, no credit card.`,
      heading: "Online Quran Classes in the United Kingdom",
      introduction:
        "Families across the UK can request live one-to-one Quran tuition online, with lesson planning around the school week and local GMT or BST time.",
      localPlanning:
        "Share the learner’s school finish time, preferred weekdays and whether weekend tuition would be more practical. A recurring slot is confirmed only after tutor matching.",
    },
  },
  {
    slug: "online-quran-classes-usa",
    country: "United States",
    flag: "🇺🇸",
    weight: 30,
    locale: "en-US",
    openGraphLocale: "en_US",
    languageStyle: "American English",
    billingCurrency: { code: "USD", name: "U.S. dollars" },
    timezone: "ET / CT / MT / PT",
    schedulingGuidance:
      "Request a before-school, after-school, evening, or weekend window in your U.S. time zone. Tutor availability is confirmed during matching.",
    keywordClusters: [
      "online quran classes usa",
      "online quran classes for kids usa",
      "female quran teacher usa",
      "online tajweed classes usa",
      "online hifz classes usa",
      "quran tutor online usa",
      "affordable quran classes usa",
      "online quran classes in america",
      "noorani qaida near me",
    ],
    content: {
      metadataTitle: `Online Quran Classes USA — ${TRIAL.classes} Free Trials | NoorPath Academy`,
      metadataDescription:
        `One-on-one online Quran classes for American kids & adults. After-school & weekend slots, experienced tutors. ${TRIAL.classes} free trials, no credit card.`,
      heading: "Online Quran Classes in the United States",
      introduction:
        "Families in the United States can request live one-on-one Quran lessons online without adding another commute to the school week — before-school mornings, after-school evenings or weekend windows in the learner's own time zone, from Noorani Qaida through Tajweed and Hifz.",
      localPlanning:
        "Include your state or time zone, school-day constraints, and preferred weekend windows in the request. Many households pair a weekend Islamic-school routine with one or two weekday online lessons for individual recitation correction. Matching uses the learner’s local time rather than a single nationwide schedule, and daylight-saving changes are handled when the recurring slot is agreed.",
    },
  },
  {
    slug: "online-quran-classes-uae",
    country: "United Arab Emirates",
    flag: "🇦🇪",
    weight: 10,
    locale: "en-AE",
    openGraphLocale: "en_AE",
    languageStyle: "Natural English",
    billingCurrency: { code: "AED", name: "UAE dirhams" },
    timezone: "GST (UTC+4)",
    schedulingGuidance:
      "Request a GST lesson window around school, work, and prayer commitments. Evening and weekend preferences remain subject to tutor matching.",
    keywordClusters: [
      "online quran classes uae",
      "online quran classes dubai",
      "online quran classes abu dhabi",
      "female quran teacher uae",
      "online tajweed classes uae",
      "online hifz classes uae",
    ],
    content: {
      metadataTitle: "Online Quran Classes UAE — Live 1-on-1 | NoorPath Academy",
      metadataDescription:
        "NoorPath Academy live 1-on-1 online Quran classes for UAE families in GST — Noorani Qaida, Tajweed and Hifz for kids and adults, with 3 free 30-minute trial sessions.",
      heading: "Online Quran Classes in the UAE",
      introduction:
        "Families in the UAE can request English-language online Quran support for children or adults, delivered as live one-to-one lessons in Gulf Standard Time.",
      localPlanning:
        "Share school or work finish times and any preferred days when requesting a tutor. Availability for evening and weekend GST slots is confirmed after matching.",
    },
  },
  {
    slug: "online-quran-classes-canada",
    country: "Canada",
    flag: "🇨🇦",
    weight: 8,
    locale: "en-CA",
    openGraphLocale: "en_CA",
    languageStyle: "Natural English",
    billingCurrency: { code: "CAD", name: "Canadian dollars" },
    timezone: "ET / CT / MT / PT / AT / NT",
    schedulingGuidance:
      "Request a lesson in your provincial or territorial time zone. After-school, evening, and weekend preferences are confirmed during tutor matching.",
    keywordClusters: [
      "online quran classes canada",
      "online quran classes for kids canada",
      "female quran teacher canada",
      "online tajweed classes canada",
      "online hifz classes canada",
      "quran tutor online canada",
      "online quran classes for kids canada",
      "quran tutor canada",
    ],
    content: {
      metadataTitle: `Online Quran Classes Canada — ${TRIAL.classes} Free Trials | NoorPath`,
      metadataDescription:
        `Private online Quran lessons for Canadian families. Flexible evenings & weekends, male/female tutors. ${TRIAL.classes} free trial classes, no credit card.`,
      heading: "Online Quran Classes in Canada",
      introduction:
        "Canadian families — from Toronto and Ottawa to Calgary and Vancouver — can request live online Quran lessons planned around their own provincial or territorial time zone and school-week routine, with no winter commute to a weekend class.",
      localPlanning:
        "Include your city and time zone in the request, especially where the local clock differs from Eastern Time — Canada spans six time zones and a Vancouver evening is not a Toronto evening. Winter and summer clock changes are handled when a recurring slot is agreed, so the hour on your own clock stays the same.",
    },
  },
  {
    slug: "online-quran-classes-australia",
    country: "Australia",
    flag: "🇦🇺",
    weight: 6,
    locale: "en-AU",
    openGraphLocale: "en_AU",
    languageStyle: "Natural English",
    billingCurrency: { code: "AUD", name: "Australian dollars" },
    timezone: "AEST / AEDT / ACST / ACDT / AWST",
    schedulingGuidance:
      "Request an Australian local-time window and note daylight-saving rules in your state. Early-morning, after-school, and weekend times are subject to matching.",
    keywordClusters: [
      "online quran classes australia",
      "online quran classes for kids australia",
      "female quran teacher australia",
      "online quran classes sydney",
      "online quran classes melbourne",
      "noorani qaida online australia",
      "online tajweed classes australia",
      "online hifz classes australia",
      "quran tutor online australia",
    ],
    content: {
      metadataTitle: `Online Quran Classes Australia — ${TRIAL.classes} Free Trials | NoorPath`,
      metadataDescription:
        `1-on-1 live Quran classes for Australian kids & adults. AEST-friendly scheduling, experienced tutors. Start with ${TRIAL.classes} free trial classes.`,
      heading: "Online Quran Classes in Australia",
      introduction:
        "Families in Australia can request live online Quran tuition planned around their state’s time zone, school hours, and daylight-saving arrangements — from Noorani Qaida through Tajweed and Hifz.",
      localPlanning:
        "Provide your city or state when requesting a tutor because Australian time zones and daylight-saving rules vary. Exact lesson times are confirmed during matching.",
    },
  },
  {
    slug: "online-quran-classes-india",
    country: "India",
    flag: "🇮🇳",
    weight: 7,
    locale: "en-IN",
    openGraphLocale: "en_IN",
    languageStyle: "Natural English",
    billingCurrency: { code: "INR", name: "Indian rupees" },
    timezone: "IST (UTC+5:30)",
    schedulingGuidance:
      "Request an after-school, evening, or weekend window in IST. Exact recurring times are confirmed during tutor matching — not a fixed India-wide timetable.",
    keywordClusters: [
      "online quran classes india",
      "online quran classes for kids india",
      "female quran teacher india",
      "online quran classes hyderabad",
      "online quran classes mumbai",
      "online quran classes delhi",
      "noorani qaida online india",
      "online tajweed classes india",
      "online hifz classes india",
      "after school quran classes india",
    ],
    content: {
      metadataTitle: "Online Quran Classes India — Live 1-on-1 | NoorPath Academy",
      metadataDescription:
        "NoorPath Academy live 1-on-1 online Quran classes for Indian families in IST — Noorani Qaida through to Hifz, with 3 free 30-minute trial sessions and no card required.",
      heading: "Online Quran Classes in India",
      introduction:
        "Indian families can request live one-to-one online Quran lessons in IST — from Noorani Qaida through Tajweed and Hifz — planned around school hours and confirmed after tutor matching.",
      localPlanning:
        "Share your city (Hyderabad, Mumbai, Delhi, Bengaluru, Lucknow, or elsewhere), school finish times, language preference, and any female-tutor request. Exact IST slots are confirmed after matching.",
    },
  },
  {
    slug: "online-quran-classes-nigeria",
    country: "Nigeria",
    flag: "🇳🇬",
    weight: 6,
    locale: "en-NG",
    openGraphLocale: "en_NG",
    languageStyle: "Natural English",
    billingCurrency: { code: "NGN", name: "Nigerian naira" },
    timezone: "WAT (UTC+1)",
    schedulingGuidance:
      "Request an after-school, evening, or weekend window in WAT. Exact recurring times are confirmed during tutor matching — not a fixed Nigeria-wide timetable.",
    keywordClusters: [
      "online quran classes nigeria",
      "online quran classes for kids nigeria",
      "female quran teacher nigeria",
      "online quran classes lagos",
      "online quran classes abuja",
      "online quran classes port harcourt",
      "online quran classes kano",
      "noorani qaida online nigeria",
      "online tajweed classes nigeria",
      "online hifz classes nigeria",
      "after school quran classes nigeria",
    ],
    content: {
      metadataTitle: "Online Quran Classes Nigeria — Live 1-on-1 | NoorPath",
      metadataDescription:
        "NoorPath Academy live 1-on-1 online Quran classes for families in Lagos, Abuja, Port Harcourt and Kano, with WAT lesson windows and 3 free 30-minute trial sessions.",
      heading: "Online Quran Classes in Nigeria",
      introduction:
        "Nigerian families can request live one-to-one online Quran lessons in WAT — from Noorani Qaida through Tajweed and Hifz — planned around school hours and confirmed after tutor matching.",
      localPlanning:
        "Share your city (Lagos, Abuja, Port Harcourt, Kano, Ibadan, Kaduna, or elsewhere), school finish times, power/internet constraints, language preference, and any female-tutor request. Exact WAT slots are confirmed after matching.",
    },
  },
  {
    slug: "online-quran-classes-germany",
    country: "Germany",
    flag: "🇩🇪",
    weight: 3,
    locale: "en-DE",
    openGraphLocale: "en_DE",
    languageStyle: "Natural English",
    billingCurrency: { code: "EUR", name: "euros" },
    timezone: "CET / CEST",
    schedulingGuidance:
      "Request a CET or CEST time around school and work. English-language tutor and evening or weekend availability are confirmed during matching.",
    keywordClusters: [
      "online quran classes germany",
      "quran classes online germany",
      "english quran teacher germany",
      "online tajweed classes germany",
      "online hifz classes germany",
      "koranunterricht online englisch",
    ],
    content: {
      metadataTitle: "English Online Quran Classes Germany | NoorPath Academy",
      metadataDescription:
        "NoorPath Academy English-language online Quran classes in Germany, with CET or CEST lesson windows for kids and adults and 3 free 30-minute trial sessions, no card required.",
      heading: "Online Quran Classes in Germany",
      introduction:
        "Families in Germany can request English-language Quran teaching online for children or adults, with live one-to-one lessons planned in CET or CEST.",
      localPlanning:
        "Share the learner’s language needs and preferred times after school or work. NoorPath operates online and confirms English-language tutor availability during matching.",
    },
  },
  {
    slug: "online-quran-classes-qatar",
    country: "Qatar",
    flag: "🇶🇦",
    weight: 2,
    locale: "en-QA",
    openGraphLocale: "en_QA",
    languageStyle: "Natural English",
    billingCurrency: { code: "QAR", name: "Qatari riyals" },
    timezone: "AST (UTC+3)",
    schedulingGuidance:
      "Request an AST window after school or work, or at the weekend. English-language tutor and schedule availability are confirmed during matching.",
    keywordClusters: [
      "online quran classes qatar",
      "online quran classes doha",
      "female quran teacher qatar",
      "english quran tutor qatar",
      "online tajweed classes qatar",
      "online hifz classes qatar",
    ],
    content: {
      metadataTitle: "Online Quran Classes Qatar — Free Trial | NoorPath",
      metadataDescription:
        "Live 1-to-1 online Quran classes for Doha and Qatar families — AST evenings around school and work, English-language options. 3 free 30-minute trial classes, no credit card.",
      heading: "Online Quran Classes in Qatar",
      introduction:
        "Families in Qatar can request live one-to-one Quran lessons online, including English-language support for learners in international-school routines.",
      localPlanning:
        "Include school or work finish times and your preferred AST windows. Evening, weekend, and English-language tutor availability is confirmed after matching.",
    },
  },
  {
    slug: "online-quran-classes-kuwait",
    country: "Kuwait",
    flag: "🇰🇼",
    weight: 1,
    locale: "en-KW",
    openGraphLocale: "en_KW",
    languageStyle: "Natural English",
    billingCurrency: { code: "KWD", name: "Kuwaiti dinars" },
    timezone: "AST (UTC+3)",
    schedulingGuidance:
      "Request an AST lesson time around school, work, and prayer commitments. Evening and weekend availability is confirmed during tutor matching.",
    keywordClusters: [
      "online quran classes kuwait",
      "quran classes online kuwait",
      "female quran teacher kuwait",
      "english quran tutor kuwait",
      "online tajweed classes kuwait",
      "online hifz classes kuwait",
    ],
    content: {
      metadataTitle: "Online Quran Classes Kuwait — Free Trial | NoorPath",
      metadataDescription:
        "Live 1-to-1 online Quran classes for Kuwait families — AST evenings and Friday–Saturday weekend windows, English-language options. 3 free 30-minute trial classes, no card.",
      heading: "Online Quran Classes in Kuwait",
      introduction:
        "Families in Kuwait can request live online Quran tuition for children or adults, with one-to-one teaching planned in Arabia Standard Time.",
      localPlanning:
        "Share preferred school-day or weekend windows when requesting a tutor. NoorPath is an online service, and the recurring AST slot is confirmed only after matching.",
    },
  },
  {
    slug: "online-quran-classes-saudi-arabia",
    country: "Saudi Arabia",
    flag: "🇸🇦",
    weight: 1,
    locale: "en-SA",
    openGraphLocale: "en_SA",
    languageStyle: "Natural English",
    billingCurrency: { code: "SAR", name: "Saudi riyals" },
    timezone: "AST (UTC+3)",
    schedulingGuidance:
      "Request an AST window around school, work, and prayer commitments. Tutor availability for evening or weekend lessons is confirmed during matching.",
    keywordClusters: [
      "online quran classes saudi arabia",
      "online quran classes ksa",
      "female quran teacher saudi arabia",
      "english quran tutor saudi arabia",
      "online tajweed classes saudi arabia",
      "online hifz classes saudi arabia",
    ],
    content: {
      metadataTitle: "Online Quran Classes Saudi Arabia | NoorPath",
      metadataDescription:
        "Request live one-to-one online Quran classes in Saudi Arabia, with AST scheduling and English-language options for children and adults.",
      heading: "Online Quran Classes in Saudi Arabia",
      introduction:
        "Families in Saudi Arabia can request one-to-one Quran teaching online as focused support for Qaida, recitation, Tajweed, or Hifz.",
      localPlanning:
        "Share school, work, and preferred prayer-aware scheduling constraints in AST. English-language tutor and recurring-slot availability are confirmed after matching.",
    },
  },
  {
    slug: "online-quran-classes-france",
    country: "France",
    flag: "🇫🇷",
    weight: 3,
    // The page is written in English; keep language signals aligned with its content.
    locale: "en-FR",
    openGraphLocale: "en_FR",
    languageStyle: "Natural English",
    billingCurrency: { code: "EUR", name: "euros" },
    timezone: "CET / CEST",
    schedulingGuidance:
      "Classes can be requested from about 4 PM to 10 PM CET/CEST around the French school day, plus weekend windows. Exact tutor availability is confirmed during matching.",
    keywordClusters: [
      "online quran classes france",
      "cours de coran en ligne",
      "online quran classes paris",
      "quran teacher france",
      "noorani qaida online france",
      "female quran teacher france",
    ],
    content: {
      metadataTitle: "Online Quran Classes France | NoorPath Academy",
      metadataDescription:
        "Live 1-to-1 online Quran & Noorani Qaida for families in France. CET evenings 4–10 PM, USD pricing with € context. Free 30-min trial.",
      heading: "Online Quran Classes in France",
      introduction:
        "Muslim families across France — including Paris, Marseille, Lyon, Toulouse and Lille — can request live one-to-one Quran and Noorani Qaida lessons online, with English or Arabic instruction subject to tutor matching and evening CET/CEST slots that fit after school.",
      localPlanning:
        "Share school finish times, preferred weekdays between roughly 4 PM and 10 PM CET, and whether weekend lessons help. NoorPath is online-only (no French campus) and confirms the recurring slot after matching.",
    },
  },
  {
    slug: "online-quran-classes-netherlands",
    country: "Netherlands",
    flag: "🇳🇱",
    weight: 2,
    locale: "en-NL",
    openGraphLocale: "en_NL",
    languageStyle: "Natural English",
    billingCurrency: { code: "EUR", name: "euros" },
    timezone: "CET / CEST",
    schedulingGuidance:
      "Request after-school or evening lessons from about 4 PM to 10 PM CET/CEST for Amsterdam, Rotterdam, The Hague and beyond. Weekend preferences are confirmed during matching.",
    keywordClusters: [
      "online quran classes netherlands",
      "online quran amsterdam",
      "quran teacher netherlands",
      "islamic classes holland",
      "noorani qaida online netherlands",
      "female quran teacher netherlands",
    ],
    content: {
      metadataTitle: "Online Quran Classes Netherlands — Free Trial | NoorPath",
      metadataDescription:
        "Live 1-to-1 online Quran classes for Dutch Muslim families — CET evenings around school, Noorani Qaida to Hifz. 3 free 30-minute trial classes, no credit card required.",
      heading: "Online Quran Classes in the Netherlands",
      introduction:
        "Families in the Netherlands can request live one-to-one Quran tuition online for children and adults, planned around Dutch school hours in CET/CEST — including evening windows that keep evenings predictable for homework and family time.",
      localPlanning:
        "Note your city (Amsterdam, Rotterdam, The Hague, Utrecht or elsewhere), preferred 4–10 PM CET evenings, and any female-tutor preference. Availability is confirmed after matching; NoorPath does not operate a Dutch branch.",
    },
  },
  {
    slug: "online-quran-classes-sweden",
    country: "Sweden",
    flag: "🇸🇪",
    weight: 2,
    locale: "en-SE",
    openGraphLocale: "en_SE",
    languageStyle: "Natural English",
    billingCurrency: { code: "SEK", name: "Swedish kronor" },
    timezone: "CET / CEST",
    schedulingGuidance:
      "Request lessons from about 4 PM to 10 PM CET/CEST to align with Swedish school evenings, or ask for weekend mornings. Tutor and slot availability are confirmed during matching.",
    keywordClusters: [
      "quran classes in stockholm",
      "online quran classes sweden",
      "online quran stockholm",
      "quran teacher sweden",
      "learn quran online sweden",
      "noorani qaida online sweden",
      "islamic classes sweden",
    ],
    content: {
      metadataTitle: "Quran Classes in Stockholm & Sweden — Free Trial | NoorPath",
      metadataDescription:
        "Quran classes in Stockholm and across Sweden: live 1-to-1 online Qaida, Tajweed or Hifz with CET evenings. 3 free 30-minute trial classes, no credit card required.",
      heading: "Online Quran Classes in Sweden — Including Stockholm",
      introduction:
        "Muslim families in Sweden — including Stockholm, Gothenburg, Malmö and Uppsala — can request live online Quran and Noorani Qaida classes with tutors matched to the learner’s level, with evening CET/CEST times that respect Nordic school and daylight patterns.",
      localPlanning:
        "Share preferred after-school windows (often 4–10 PM CET), winter daylight constraints, and language preferences. Exact recurring times are confirmed only after tutor matching.",
    },
  },
  {
    slug: "online-quran-classes-ireland",
    country: "Ireland",
    flag: "🇮🇪",
    weight: 2,
    locale: "en-IE",
    openGraphLocale: "en_IE",
    languageStyle: "Natural English",
    billingCurrency: { code: "EUR", name: "euros" },
    timezone: "GMT / IST",
    schedulingGuidance:
      "Request an after-school, evening or weekend window in GMT or IST. Tutor availability is confirmed during matching.",
    keywordClusters: [
      "online quran classes ireland",
      "female quran teacher in ireland",
      "quran teacher ireland",
      "learn quran online ireland",
      "quran classes for kids ireland",
      "after school quran classes ireland",
    ],
    content: {
      metadataTitle: "Online Quran Classes in Dublin & Ireland | NoorPath",
      metadataDescription:
        "Online Quran classes in Dublin and across Ireland: live 1-to-1 Qaida, Tajweed or Hifz with GMT/IST matching. Female tutor requests welcome. Free trial.",
      heading: "Online Quran Classes in Dublin and Ireland",
      introduction:
        "Families in Dublin, Cork, Limerick, Galway and elsewhere in Ireland can request live one-to-one online Quran classes when local after-school options are limited. Request a female Quran teacher in Ireland when preferred. NoorPath teaches online only and does not operate an Irish campus.",
      localPlanning:
        "Share your city (for example Dublin), school finish time, and preferred GMT or IST evenings or weekend mornings. Exact tutor and recurring-time availability is confirmed after matching.",
    },
  },
  {
    slug: "online-quran-classes-new-zealand",
    country: "New Zealand",
    flag: "🇳🇿",
    weight: 4,
    locale: "en-NZ",
    openGraphLocale: "en_NZ",
    languageStyle: "Natural English",
    billingCurrency: { code: "NZD", name: "New Zealand dollars" },
    timezone: "NZST / NZDT",
    schedulingGuidance:
      "Request a before-school, after-school, evening, or weekend window in NZST or NZDT. Daylight-saving changes and tutor availability are confirmed during matching.",
    keywordClusters: [
      "online quran classes for kids in new zealand",
      "online quran classes new zealand",
      "quran teacher new zealand",
      "quran teacher for kids in auckland",
      "female quran teacher new zealand",
      "noorani qaida online new zealand",
      "online tajweed classes new zealand",
      "learn quran online nz",
    ],
    content: {
      metadataTitle: "NoorPath Academy | Online Quran Classes New Zealand — Free Trial",
      metadataDescription:
        "NoorPath Academy live one-to-one online Quran classes for NZ kids and families: NZST/NZDT matching, Noorani Qaida to Hifz, female tutors on request, free trial. Online only.",
      heading: "Online Quran Classes for Kids in New Zealand",
      introduction:
        "Muslim families across New Zealand — especially in Auckland, and also in Wellington, Christchurch, Hamilton and smaller towns — can request live one-to-one online Quran classes for kids when local mosque programmes or full-time Islamic schooling are limited. Lessons are online only; NoorPath does not operate a New Zealand campus.",
      localPlanning:
        "Share your city, school finish time, and preferred NZST or NZDT mornings, evenings or weekend windows. Exact tutor and recurring-time availability is confirmed after matching — helpful for dispersed communities without a nearby mosque class.",
    },
  },
  {
    slug: "online-quran-classes-norway",
    country: "Norway",
    flag: "🇳🇴",
    weight: 2,
    locale: "en-NO",
    openGraphLocale: "en_NO",
    languageStyle: "Natural English",
    billingCurrency: { code: "NOK", name: "Norwegian kroner" },
    timezone: "CET / CEST",
    schedulingGuidance:
      "Request an after-school, evening or weekend window in CET or CEST. Winter daylight and tutor availability are confirmed during matching.",
    keywordClusters: [
      "online quran classes norway",
      "quran teacher norway",
      "online quran oslo",
      "learn quran online norway",
      "noorani qaida online norway",
      "online tajweed classes norway",
    ],
    content: {
      metadataTitle: "Online Quran Classes in Norway | NoorPath",
      metadataDescription:
        "Online Quran classes in Norway: live 1-to-1 Qaida, Tajweed or Hifz with CET/CEST matching for Oslo and beyond. Free trial; availability confirmed after request.",
      heading: "Online Quran Classes in Norway",
      introduction:
        "Muslim families in Norway — including Oslo, Bergen and smaller towns — can request live one-to-one online Quran classes when local children’s programmes are limited. NoorPath teaches online only and does not operate a Norwegian campus.",
      localPlanning:
        "Share your city, school finish time, and preferred CET/CEST evenings. Exact tutor and recurring-time availability is confirmed after matching.",
    },
  },
  {
    slug: "online-quran-classes-finland",
    country: "Finland",
    flag: "🇫🇮",
    weight: 2,
    locale: "en-FI",
    openGraphLocale: "en_FI",
    languageStyle: "Natural English",
    billingCurrency: { code: "EUR", name: "euros" },
    timezone: "EET / EEST",
    schedulingGuidance:
      "Request an after-school, evening or weekend window in EET or EEST. Tutor availability is confirmed during matching.",
    keywordClusters: [
      "online quran classes finland",
      "kids quran classes finland",
      "quran teacher finland",
      "online quran helsinki",
      "quran classes espoo",
      "learn quran online finland",
      "noorani qaida online finland",
      "female quran teacher finland",
      "weekend quran classes finland",
    ],
    content: {
      metadataTitle: `Online Quran Classes Finland — ${TRIAL.classes} Free Trials | NoorPath`,
      metadataDescription:
        `Live 1-on-1 Quran classes for Finnish kids & adults. EET/EEST evenings & weekends, experienced tutors. ${TRIAL.classes} free trial classes, no credit card.`,
      heading: "Online Quran Classes in Finland",
      introduction:
        "Muslim families in Finland — including Helsinki, Espoo, Vantaa and other cities — can request live one-to-one online Quran classes for children and adults when local options are thin. NoorPath teaches online only and does not operate a Finnish campus.",
      localPlanning:
        "Share your city, school finish time, and preferred EET/EEST evenings or weekend windows. Exact tutor and recurring-time availability is confirmed after matching.",
    },
  },
  {
    slug: "online-quran-classes-denmark",
    country: "Denmark",
    flag: "🇩🇰",
    weight: 2,
    locale: "en-DK",
    openGraphLocale: "en_DK",
    languageStyle: "Natural English",
    billingCurrency: { code: "DKK", name: "Danish kroner" },
    timezone: "CET / CEST",
    schedulingGuidance:
      "Request an after-school, evening, weekend, or Saturday morning window in CET or CEST. Tutor availability is confirmed during matching.",
    keywordClusters: [
      "online quran classes denmark",
      "weekend quran classes denmark",
      "quran teacher denmark",
      "online quran copenhagen",
      "quran classes aarhus",
      "learn quran online denmark",
      "noorani qaida online denmark",
      "female quran teacher denmark",
      "kids quran classes denmark",
    ],
    content: {
      metadataTitle: `Online Quran Classes Denmark — ${TRIAL.classes} Free Trials | NoorPath`,
      metadataDescription:
        `Live 1-on-1 Quran classes for Danish kids & adults. CET/CEST evenings & weekends, experienced tutors. ${TRIAL.classes} free trial classes, no credit card.`,
      heading: "Online Quran Classes in Denmark",
      introduction:
        "Muslim families in Denmark — including Copenhagen, Aarhus, Odense and other cities — can request live one-to-one online Quran classes, including weekend windows when weekdays are full. NoorPath teaches online only and does not operate a Danish campus.",
      localPlanning:
        "Share your city, preferred weekday evenings or weekend mornings in CET/CEST, and any female-tutor preference. Exact availability is confirmed after matching.",
    },
  },
  {
    slug: "online-quran-classes-spain",
    country: "Spain",
    flag: "🇪🇸",
    weight: 2,
    locale: "en-ES",
    openGraphLocale: "en_ES",
    languageStyle: "Natural English",
    billingCurrency: { code: "EUR", name: "euros" },
    timezone: "CET / CEST",
    schedulingGuidance:
      "Request an after-school, evening or weekend window in CET or CEST. Clock changes and tutor availability are confirmed during matching.",
    keywordClusters: [
      "online quran classes spain",
      "quran classes madrid",
      "online quran barcelona",
      "quran teacher spain",
      "female quran teacher spain",
      "learn quran online spain",
      "noorani qaida online spain",
      "islamic classes spain",
    ],
    content: {
      metadataTitle: `Online Quran Classes Spain — ${TRIAL.classes} Free Trials | NoorPath`,
      metadataDescription:
        `Live 1-on-1 Quran classes for Spanish families. CET/CEST evenings & weekends, experienced tutors. ${TRIAL.classes} free trial classes, no credit card.`,
      heading: "Online Quran Classes in Spain",
      introduction:
        "Muslim families in Spain — including Madrid, Barcelona, Valencia, Seville and Málaga — can request live one-to-one online Quran classes when local after-school options are limited or travel is hard. Request a female Quran teacher when preferred. NoorPath teaches online only and does not operate a Spanish campus.",
      localPlanning:
        "Share your city, school finish time, and preferred CET/CEST evenings or weekend mornings. Exact tutor and recurring-time availability is confirmed after matching.",
    },
  },
  {
    slug: "online-quran-classes-hong-kong",
    country: "Hong Kong",
    flag: "🇭🇰",
    weight: 2,
    locale: "en-HK",
    openGraphLocale: "en_HK",
    languageStyle: "Natural English",
    billingCurrency: { code: "HKD", name: "Hong Kong dollars" },
    timezone: "HKT (UTC+8)",
    schedulingGuidance:
      "Request an after-school, evening or weekend window in HKT. Tutor availability is confirmed during matching. HKT does not observe daylight saving.",
    keywordClusters: [
      "online quran classes hong kong",
      "quran teacher hong kong",
      "quran classes for kids hong kong",
      "female quran teacher hong kong",
      "learn quran online hong kong",
      "noorani qaida online hong kong",
      "islamic classes hong kong",
      "online quran tutor hong kong",
    ],
    content: {
      metadataTitle: "Online Quran Classes in Hong Kong — Free Trial | NoorPath",
      metadataDescription:
        "Online Quran classes in Hong Kong: live 1-to-1 Qaida, Tajweed or Hifz with HKT matching for families and expats. Female tutors on request. Free 30-min trial, no card.",
      heading: "Online Quran Classes in Hong Kong",
      introduction:
        "Muslim families and expats across Hong Kong Island, Kowloon and the New Territories can request live one-to-one online Quran classes around school, activities and work. NoorPath teaches online only and does not operate a Hong Kong campus.",
      localPlanning:
        "Share your district, preferred HKT evenings or weekend mornings, and any female-tutor or English-instruction preference. Exact availability is confirmed after matching.",
    },
  },
  {
    slug: "online-quran-classes-south-africa",
    country: "South Africa",
    flag: "🇿🇦",
    weight: 6,
    locale: "en-ZA",
    openGraphLocale: "en_ZA",
    languageStyle: "Natural English",
    billingCurrency: { code: "ZAR", name: "South African rand" },
    timezone: "SAST (UTC+2)",
    schedulingGuidance:
      "Request an after-school, evening, or weekend window in SAST (UTC+2). Durban, Cape Town, Johannesburg and Pretoria families can request female or male tutors.",
    keywordClusters: [
      "online quran classes south africa",
      "quran teacher south africa",
      "online quran classes durban",
      "online quran classes cape town",
      "online quran classes johannesburg",
      "female quran teacher south africa",
      "noorani qaida online south africa",
      "online tajweed classes south africa",
      "learn quran online south africa",
    ],
    content: {
      metadataTitle: "Top 1-on-1 Online Quran Classes South Africa — Free Trial | NoorPath",
      metadataDescription:
        "Live 1-on-1 online Quran classes in South Africa for kids & adults. SAST evening & weekend slots for Durban, Cape Town & Johannesburg. Free 30-min trial.",
      heading: "Online Quran Classes in South Africa",
      introduction:
        "Muslim families across South Africa — from Durban and Cape Town to Johannesburg and Pretoria — can request live one-to-one Quran and Noorani Qaida lessons with SAST evening and weekend slots tailored around school hours.",
      localPlanning:
        "Share your city (Durban, Cape Town, Johannesburg, Pretoria or elsewhere), preferred SAST after-school slots, and any female tutor request. NoorPath teaches online only; recurring slots are confirmed after matching.",
    },
  },
  {
    slug: "online-quran-classes-singapore",
    country: "Singapore",
    flag: "🇸🇬",
    weight: 5,
    locale: "en-SG",
    openGraphLocale: "en_SG",
    languageStyle: "Natural English",
    billingCurrency: { code: "SGD", name: "Singapore dollars" },
    timezone: "SGT (UTC+8)",
    schedulingGuidance:
      "Request after-school, evening or weekend slots in SGT. NoorPath matches tutors for kids, adult beginners, and sisters in Singapore.",
    keywordClusters: [
      "online quran classes singapore",
      "quran tutor singapore",
      "female quran teacher singapore",
      "quran classes for adults singapore",
      "noorani qaida singapore",
      "online tajweed classes singapore",
      "learn quran online singapore",
      "quran home tuition singapore",
    ],
    content: {
      metadataTitle: "Online Quran Classes Singapore — Kids & Adults Free Trial | NoorPath",
      metadataDescription:
        "Live 1-to-1 online Quran classes in Singapore for children and adult beginners: Noorani Qaida, Tajweed & Hifz in SGT. Free 30-min trial, no card needed.",
      heading: "Online Quran Classes in Singapore",
      introduction:
        "Muslim families in Singapore can request live one-to-one online Quran tuition planned around busy school and madrasah schedules, with evening and weekend SGT slots.",
      localPlanning:
        "Share preferred SGT weekday evenings or weekend mornings, whether lessons are for kids or adult learners, and any female tutor preference. Slots are confirmed after matching.",
    },
  },
  {
    slug: "online-quran-classes-indonesia",
    country: "Indonesia",
    flag: "🇮🇩",
    weight: 4,
    locale: "en-ID",
    openGraphLocale: "en_ID",
    languageStyle: "Natural English",
    billingCurrency: { code: "IDR", name: "Indonesian rupiah" },
    timezone: "WIB (UTC+7) / WITA (UTC+8)",
    schedulingGuidance:
      "Request lessons in your Indonesian local time (WIB/WITA). English-instruction tutors available for international school students.",
    keywordClusters: [
      "online quran classes indonesia",
      "kursus quran online indonesia",
      "english quran teacher indonesia",
      "online quran jakarta",
      "belajar mengaji online indonesia",
      "tajweed online indonesia",
      "female quran teacher indonesia",
    ],
    content: {
      metadataTitle: "Online Quran Classes Indonesia — English Tutors & Free Trial | NoorPath",
      metadataDescription:
        "Live 1-to-1 online Quran classes for Indonesian families and international school students in Jakarta & beyond — WIB/WITA times. Free 30-minute trial.",
      heading: "Online Quran Classes in Indonesia",
      introduction:
        "Families and international school students across Indonesia — including Jakarta, Surabaya and Bandung — can request live 1-to-1 Quran lessons with English-speaking tutors.",
      localPlanning:
        "Share your timezone (WIB, WITA, or WIT), school hours, and whether English or Arabic instruction is preferred. Availability is confirmed after matching.",
    },
  },
  {
    slug: "online-quran-classes-turkey",
    country: "Turkey",
    flag: "🇹🇷",
    weight: 4,
    locale: "en-TR",
    openGraphLocale: "en_TR",
    languageStyle: "Natural English",
    billingCurrency: { code: "TRY", name: "Turkish liras" },
    timezone: "TRT (UTC+3)",
    schedulingGuidance:
      "Request an after-school, evening or weekend window in TRT (UTC+3). English and Arabic instruction available for expats and Turkish families.",
    keywordClusters: [
      "online quran classes turkey",
      "english quran teacher istanbul",
      "online kuran dersi turkiye",
      "female quran teacher turkey",
      "online quran istanbul",
      "learn quran online turkey",
      "tajweed lessons turkey",
    ],
    content: {
      metadataTitle: "Online Quran Classes in Turkey — Expat & Kids Free Trial | NoorPath",
      metadataDescription:
        "Live 1-on-1 online Quran & Tajweed classes in Turkey for expat and local families in Istanbul, Ankara & Izmir — TRT evening slots. Free 30-minute trial.",
      heading: "Online Quran Classes in Turkey",
      introduction:
        "Muslim families and expats in Turkey — including Istanbul, Ankara and Izmir — can request live one-to-one Quran and Tajweed classes in TRT timezone.",
      localPlanning:
        "Share your city, preferred TRT evening or weekend times, and whether English or Urdu/Arabic instruction is preferred. Tutors confirmed after matching.",
    },
  },
  {
    slug: "online-quran-classes-malaysia",
    country: "Malaysia",
    flag: "🇲🇾",
    weight: 5,
    locale: "en-MY",
    openGraphLocale: "en_MY",
    languageStyle: "Natural English",
    billingCurrency: { code: "MYR", name: "Malaysian ringgit" },
    timezone: "MYT (UTC+8)",
    schedulingGuidance:
      "Request an after-school or weekend window in MYT. English-speaking male and female tutors available for Malaysian families and expats.",
    keywordClusters: [
      "online quran classes malaysia",
      "quran tutor kuala lumpur",
      "online tajweed classes malaysia",
      "female quran teacher malaysia",
      "kelas quran online malaysia",
      "learn quran online malaysia",
      "noorani qaida online malaysia",
    ],
    content: {
      metadataTitle: "Online Quran Classes Malaysia — Live 1-on-1 Free Trial | NoorPath",
      metadataDescription:
        "Live 1-on-1 online Quran classes in Malaysia for kids & adults — Noorani Qaida, Tajweed & Hifz in MYT. English-speaking tutors. Free 30-min trial.",
      heading: "Online Quran Classes in Malaysia",
      introduction:
        "Families across Malaysia — including Kuala Lumpur, Penang and Johor Bahru — can request private 1-on-1 online Quran classes with English-speaking tutors in MYT.",
      localPlanning:
        "Share your preferred MYT evening or weekend slots, school finish times, and tutor preferences. Recurring slots confirmed after trial matching.",
    },
  },
  {
    slug: "online-quran-classes-pakistan",
    country: "Pakistan",
    flag: "🇵🇰",
    weight: 4,
    locale: "en-PK",
    openGraphLocale: "en_PK",
    languageStyle: "Natural English",
    billingCurrency: { code: "PKR", name: "Pakistani rupees" },
    timezone: "PKT (UTC+5)",
    schedulingGuidance:
      "Request evening or weekend lessons in PKT. Male and female teachers selected for accurate recitation and teaching experience.",
    keywordClusters: [
      "online quran classes pakistan",
      "quran tutor pakistan",
      "female quran teacher lahore karachi",
      "hifz quran online pakistan",
      "tajweed course online pakistan",
      "noorani qaida classes pakistan",
      "quran teacher islamabad",
    ],
    content: {
      metadataTitle: "Online Quran Classes Pakistan — Experienced Tutors & Free Trial | NoorPath",
      metadataDescription:
        "Live 1-on-1 online Quran classes in Pakistan: Noorani Qaida, Tajweed and Hifz with experienced Huffaz and female teachers in PKT. Free 30-minute trial.",
      heading: "Online Quran Classes in Pakistan",
      introduction:
        "Families in Lahore, Karachi, Islamabad, Rawalpindi and across Pakistan can request live 1-to-1 Quran tuition with qualified Huffaz and Tajweed teachers.",
      localPlanning:
        "Share school or college hours, preferred PKT evening slots, and female tutor preferences. Recurring schedule confirmed after matching.",
    },
  },
  {
    slug: "online-quran-classes-bangladesh",
    country: "Bangladesh",
    flag: "🇧🇩",
    weight: 4,
    locale: "en-BD",
    openGraphLocale: "en_BD",
    languageStyle: "Natural English",
    billingCurrency: { code: "BDT", name: "Bangladeshi taka" },
    timezone: "BST (UTC+6)",
    schedulingGuidance:
      "Request after-school, evening or weekend lesson times in BST (UTC+6). English and Bengali guidance available where matched.",
    keywordClusters: [
      "online quran classes bangladesh",
      "quran tutor dhaka",
      "online quran classes for kids bangladesh",
      "female quran teacher bangladesh",
      "tajweed course online bangladesh",
      "learn quran online bangladesh",
      "quran classes chittagong",
    ],
    content: {
      metadataTitle: "Online Quran Classes Bangladesh — Live 1-on-1 | NoorPath Academy",
      metadataDescription:
        "Live 1-on-1 online Quran classes for kids and adults in Bangladesh: Noorani Qaida, Tajweed and Hifz in BST (UTC+6). Free 30-minute trial, no card needed.",
      heading: "Online Quran Classes in Bangladesh",
      introduction:
        "Families in Dhaka, Chittagong, Sylhet and across Bangladesh can request private one-to-one online Quran classes in Bangladesh Standard Time.",
      localPlanning:
        "Share your city, preferred BST evening or weekend slots, and tutor preferences. Exact schedule confirmed after matching.",
    },
  },
  {
    slug: "online-quran-classes-italy",
    country: "Italy",
    flag: "🇮🇹",
    weight: 3,
    locale: "en-IT",
    openGraphLocale: "en_IT",
    languageStyle: "Natural English",
    billingCurrency: { code: "EUR", name: "euros" },
    timezone: "CET / CEST",
    schedulingGuidance:
      "Request an after-school or evening window from ~4 PM to 9 PM CET/CEST, or weekend mornings. Tutor matching supports English, Urdu, or Arabic instruction.",
    keywordClusters: [
      "online quran classes italy",
      "corsi di corano online italia",
      "quran teacher italy",
      "female quran teacher italy",
      "online quran milan",
      "online quran rome",
      "learn quran online italy",
      "noorani qaida online italy",
    ],
    content: {
      metadataTitle: `Online Quran Classes Italy — ${TRIAL.classes} Free Trials | NoorPath`,
      metadataDescription:
        `Live 1-on-1 Quran classes for Italian families. CET/CEST evenings & weekends, Rome & Milan slots. ${TRIAL.classes} free trial classes, no credit card.`,
      heading: "Online Quran Classes in Italy",
      introduction:
        "Muslim families across Italy — including Rome, Milan, Turin, Florence and Bologna — can request live one-to-one online Quran lessons with convenient CET/CEST after-school windows.",
      localPlanning:
        "Share your city (Rome, Milan, Turin, Florence or elsewhere), preferred CET evening slots, and any female tutor or language preference. Exact recurring times confirmed after matching.",
    },
  },
  {
    slug: "online-quran-classes-belgium",
    country: "Belgium",
    flag: "🇧🇪",
    weight: 3,
    locale: "en-BE",
    openGraphLocale: "en_BE",
    languageStyle: "Natural English",
    billingCurrency: { code: "EUR", name: "euros" },
    timezone: "CET / CEST",
    schedulingGuidance:
      "Request after-school or weekend lesson times in CET or CEST. English and French-compatible tutoring options available.",
    keywordClusters: [
      "online quran classes belgium",
      "cours de coran en ligne belgique",
      "quran teacher belgium",
      "female quran teacher belgium",
      "online quran brussels",
      "online quran antwerp",
      "learn quran online belgium",
      "noorani qaida online belgium",
    ],
    content: {
      metadataTitle: "Online Quran Classes Belgium (Brussels, Antwerp) — Free Trial | NoorPath",
      metadataDescription:
        "Live 1-on-1 online Quran classes in Belgium for kids & adults — Noorani Qaida, Tajweed & Hifz in CET. Brussels & Antwerp slots. Free 30-minute trial.",
      heading: "Online Quran Classes in Belgium",
      introduction:
        "Families across Belgium — including Brussels, Antwerp, Ghent and Liège — can request private one-to-one online Quran tuition planned around local school schedules in CET/CEST.",
      localPlanning:
        "Share preferred weekday evening slots (often 4–9 PM CET) or weekend mornings, and tutor preferences. Recurring slot confirmed after matching.",
    },
  },
  {
    slug: "online-quran-classes-switzerland",
    country: "Switzerland",
    flag: "🇨🇭",
    weight: 3,
    locale: "en-CH",
    openGraphLocale: "en_CH",
    languageStyle: "Natural English",
    billingCurrency: { code: "CHF", name: "Swiss francs" },
    timezone: "CET / CEST",
    schedulingGuidance:
      "Request after-school or weekend windows in CET/CEST. English-medium live 1-on-1 tuition for Swiss Muslim families and expats.",
    keywordClusters: [
      "online quran classes switzerland",
      "quran teacher switzerland",
      "online quran zurich",
      "online quran geneva",
      "female quran teacher switzerland",
      "learn quran online switzerland",
      "noorani qaida switzerland",
      "islamic classes switzerland",
    ],
    content: {
      metadataTitle: "Online Quran Classes Switzerland (Zurich, Geneva) — Free Trial | NoorPath",
      metadataDescription:
        "Live 1-to-1 online Quran classes in Switzerland for kids & adults: Noorani Qaida, Tajweed & Hifz in CET. Zurich & Geneva slots. Free 30-min trial, no card.",
      heading: "Online Quran Classes in Switzerland",
      introduction:
        "Muslim families and expats in Zurich, Geneva, Basel, Lausanne and Bern can request live private one-to-one online Quran classes with English-speaking experienced tutors in CET/CEST.",
      localPlanning:
        "Share preferred CET/CEST evening windows, school schedules, and tutor preferences. Exact recurring appointments confirmed after trial matching.",
    },
  },
  {
    slug: "online-quran-classes-oman",
    country: "Oman",
    flag: "🇴🇲",
    weight: 2,
    locale: "en-OM",
    openGraphLocale: "en_OM",
    languageStyle: "Natural English",
    billingCurrency: { code: "OMR", name: "Omani rials" },
    timezone: "GST (UTC+4)",
    schedulingGuidance:
      "Request evening or weekend slots in Gulf Standard Time (UTC+4). English-speaking tutors for international school pupils and female tutors on request.",
    keywordClusters: [
      "online quran classes oman",
      "quran teacher oman",
      "online quran muscat",
      "female quran teacher oman",
      "learn quran online oman",
      "noorani qaida online oman",
      "tajweed classes oman",
    ],
    content: {
      metadataTitle: "Online Quran Classes in Oman (Muscat) — Free Trial | NoorPath",
      metadataDescription:
        "Live 1-on-1 online Quran classes for families and expats in Oman — GST evening slots for Muscat & beyond. Noorani Qaida to Hifz. Free 30-min trial.",
      heading: "Online Quran Classes in Oman",
      introduction:
        "Families and international school expats across Oman — including Muscat, Salalah and Sohar — can request live one-to-one online Quran lessons in Gulf Standard Time (UTC+4).",
      localPlanning:
        "Share school finish times, prayer schedules, and preferred evening GST windows. Recurring slot confirmed after tutor matching.",
    },
  },
] as const;

const marketBySlug = new Map(PRIORITY_MARKETS.map((market) => [market.slug, market]));

export function getPriorityMarket(slug: string): PriorityMarket | undefined {
  return marketBySlug.get(slug);
}

export function getLocale(slug: string): string {
  return getPriorityMarket(slug)?.locale ?? "en";
}

export function getOpenGraphLocale(slug: string): string {
  return getPriorityMarket(slug)?.openGraphLocale ?? "en_US";
}

export function orderByMarketPriority<T extends { slug: string }>(items: readonly T[]): T[] {
  return [...items].sort((a, b) => {
    const weightDifference =
      (getPriorityMarket(b.slug)?.weight ?? 0) - (getPriorityMarket(a.slug)?.weight ?? 0);
    return weightDifference || a.slug.localeCompare(b.slug);
  });
}

/**
 * Full reciprocal hreflang cluster for every `/locations/{slug}` country hub.
 * Same map is returned for every page (includes self-reference for each hub).
 * x-default → main commercial hub `/online-quran-classes`.
 */
/** Hubs that take part in hreflang: noindex hubs are left out (an hreflang alternate must be indexable). */
function hreflangLocations() {
  return locations.filter((loc) => !NOINDEX_LOCATION_SLUGS.has(loc.slug));
}

export function getCountryHubHreflang(): Record<string, string> {
  const entries: [string, string][] = hreflangLocations().map((loc) => {
    const code = LOCATION_HREFLANG_BY_SLUG[loc.slug];
    if (!code) {
      throw new Error(`Missing LOCATION_HREFLANG_BY_SLUG for ${loc.slug}`);
    }
    return [code, `${SITE_URL}/locations/${loc.slug}`];
  });
  entries.push(["x-default", `${SITE_URL}/online-quran-classes`]);
  return Object.fromEntries(entries);
}

/** Programmatic integrity check — reciprocal cluster, self URLs, x-default. */
export function verifyLocationHreflangCluster(): { ok: boolean; errors: string[] } {
  const errors: string[] = [];
  const cluster = getCountryHubHreflang();
  const expectedCodes = new Set<string>(["x-default"]);

  const clusterLocations = hreflangLocations();
  for (const loc of clusterLocations) {
    const code = LOCATION_HREFLANG_BY_SLUG[loc.slug];
    if (!code) {
      errors.push(`No hreflang code mapped for ${loc.slug}`);
      continue;
    }
    expectedCodes.add(code);
    const url = cluster[code];
    const expectedUrl = `${SITE_URL}/locations/${loc.slug}`;
    if (url !== expectedUrl) {
      errors.push(`Wrong URL for ${code}: got ${url}, expected ${expectedUrl}`);
    }
  }

  if (cluster["x-default"] !== `${SITE_URL}/online-quran-classes`) {
    errors.push(`x-default must point to ${SITE_URL}/online-quran-classes`);
  }

  for (const code of Object.keys(cluster)) {
    if (!expectedCodes.has(code)) {
      errors.push(`Unexpected hreflang code in cluster: ${code}`);
    }
  }
  for (const code of expectedCodes) {
    if (!(code in cluster)) {
      errors.push(`Missing hreflang code in cluster: ${code}`);
    }
  }

  // Reciprocity: every indexable hub's code must appear; cluster size = indexable hubs + x-default
  if (Object.keys(cluster).length !== clusterLocations.length + 1) {
    errors.push(
      `Cluster size ${Object.keys(cluster).length} !== indexable hubs (${clusterLocations.length}) + x-default`,
    );
  }
  for (const slug of NOINDEX_LOCATION_SLUGS) {
    if (Object.values(cluster).some((url) => url.endsWith(`/locations/${slug}`))) {
      errors.push(`Noindex hub ${slug} must not be in the hreflang cluster`);
    }
  }

  return { ok: errors.length === 0, errors };
}

export function getCurrencyNote(slug: string): string {
  const market = getPriorityMarket(slug);
  if (!market) {
    return "NoorPath publishes and charges its current lesson prices in USD. Any conversion shown by a bank or payment provider is outside NoorPath’s control.";
  }
  if (market.billingCurrency.code === "USD") {
    return "NoorPath publishes and charges its current lesson prices in U.S. dollars (USD).";
  }
  return `NoorPath publishes and charges its current lesson prices in U.S. dollars (USD), not ${market.billingCurrency.name} (${market.billingCurrency.code}). Your bank or payment provider may convert the charge and apply its own rate or fees; NoorPath does not publish an exchange rate.`;
}

/**
 * Indicative local-currency plan captions for priority country hubs.
 * These are displayed as a muted caption alongside USD prices; actual
 * billing remains in USD and the local figure is approximate.
 */
const LOCAL_PRICING_CAPTIONS: Record<string, string> = {
  "online-quran-classes-uk": "approx. £23/month — approx. £39/month — approx. £63/month",
  "online-quran-classes-canada": "approx. CA$40/month — approx. CA$67/month — approx. CA$109/month",
  "online-quran-classes-australia": "approx. AU$44/month — approx. AU$75/month — approx. AU$120/month",
  "online-quran-classes-uae": "approx. AED 107/month — approx. AED 180/month — approx. AED 290/month",
  "online-quran-classes-saudi-arabia": "approx. SAR 109/month — approx. SAR 184/month — approx. SAR 296/month",
  "online-quran-classes-qatar": "approx. QAR 106/month — approx. QAR 178/month — approx. QAR 288/month",
  "online-quran-classes-kuwait": "approx. KWD 8.9/month — approx. KWD 15/month — approx. KWD 24/month",
  "online-quran-classes-pakistan": "approx. PKR 8,100/month — approx. PKR 13,700/month — approx. PKR 22,000/month",
  "online-quran-classes-malaysia": "approx. RM 128/month — approx. RM 216/month — approx. RM 348/month",
  "online-quran-classes-indonesia": "approx. IDR 460,000/month — approx. IDR 777,000/month — approx. IDR 1,250,000/month",
  "online-quran-classes-nigeria": "approx. ₦44,000/month — approx. ₦75,000/month — approx. ₦120,000/month",
  "online-quran-classes-germany": "approx. €27/month — approx. €45/month — approx. €73/month",
  "online-quran-classes-france": "approx. €27/month — approx. €45/month — approx. €73/month",
  "online-quran-classes-india": "approx. ₹2,450/month — approx. ₹4,140/month — approx. ₹6,680/month",
};

export function getLocalPricingCaption(slug: string): string | null {
  return LOCAL_PRICING_CAPTIONS[slug] ?? null;
}

export function getRelatedPriorityCountries(slug: string, limit = 4): PriorityMarket[] {
  return PRIORITY_MARKETS.filter((market) => market.slug !== slug).slice(0, limit);
}

export function getPriorityContent(slug: string): PriorityMarket["content"] | undefined {
  return getPriorityMarket(slug)?.content;
}
