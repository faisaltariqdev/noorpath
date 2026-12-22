import type { CountryGuideContent } from "@/data/countryGuideTypes";

/**
 * Additive country guides for Norway (Denmark and Finland live in countryGuidesDenmarkFinland.ts).
 * Online-only academy — no physical campus claims; no invented census statistics.
 */
export const countryGuidesNordic: Record<string, CountryGuideContent> = {
  "online-quran-classes-norway": {
    country: "Norway",
    title: "Quran lessons in Norway, from Oslo to the far north",
    description:
      "How families in Norway can keep a steady Quran lesson through dark winters, light summer nights, cabin weekends and long distances.",
    reviewedDate: "22 December 2026",
    sections: [
      {
        id: "norway-distance",
        heading: "What if there is no Quran class within reach?",
        directAnswer: "An online lesson can be the main lesson, as long as a parent keeps the time and listens to a little practice in between.",
        paragraphs: [
          "In Oslo you may be choosing between several mosque classes. In a smaller town or on the coast there may be none, or one that needs a long drive or a ferry. Winter roads can cancel it for weeks.",
          "If you do have a class nearby, keep it for friends and community. Use the online lesson for reading alone with a teacher, which a full room cannot offer.",
        ],
        table: {
          headers: ["Where you live", "How families often use online lessons"],
          rows: [
            ["Oslo area", "One midweek lesson beside the weekend class"],
            ["Bergen, Trondheim or Stavanger", "A fixed lesson when the local class is full or the hour is wrong"],
            ["Small town or island", "The main weekly lesson, with short daily practice"],
            ["Far north", "The main lesson, at the same clock time all year"],
          ],
        },
        relatedLinks: [
          { href: "/online-quran-classes-no-masjid-nearby", label: "Quran classes with no masjid nearby" },
        ],
      },
      {
        id: "norway-light",
        heading: "How do dark winters and light nights change the plan?",
        directAnswer: "Fix the lesson to the clock, not to a prayer. In Norway the time of Maghrib moves by many hours between winter and summer.",
        paragraphs: [
          "In winter, a child who has been in the dark since school can feel that 6 pm is bedtime. Turn on a bright lamp beside the screen and start with something easy.",
          "In June the opposite happens. Evenings stay light, children play outside, and lessons get forgotten. Move to a weekend morning for those weeks if you need to, and tell the tutor which month you want to change back.",
          "Further north, prayer times need guidance from your local mosque or a scholar you trust. The tutor can work around the times you follow.",
        ],
      },
      {
        id: "norway-letters",
        heading: "Which Arabic letters are new for a Norwegian speaker?",
        directAnswer: "The throat letters ع, ح and غ, and the heavy letters ص, ض, ط and ظ. None of them has a true match in Norwegian.",
        paragraphs: [
          "Norwegian does help in one place. Children already know that a long and a short vowel can change a word, as in \"tak\" and \"takk\". Use the same idea for madd: hold the long vowel, and do not rush it.",
          "Norwegian also has a sing-song pitch that children may carry into recitation. The tutor will ask for a flatter, slower reading first. Melody can come later.",
        ],
        relatedLinks: [
          { href: "/blog/hard-arabic-letters-for-kids-makharij", label: "Hard Arabic letters for kids" },
          { href: "/noorani-qaida/games", label: "Free Noorani Qaida games" },
        ],
      },
      {
        id: "norway-cabin",
        heading: "What about cabin weekends and holidays?",
        directAnswer: "Do not book Saturday morning if your family is often at the cabin. Pick a weekday, so travel does not break the routine.",
        paragraphs: [
          "For longer trips, agree a small task before you leave: one page of the Qaida, or one short surah, read aloud once a day. No internet is needed for that.",
          "When you are back, use the first lesson to repeat old pages. Children settle faster when the first day is easy.",
        ],
      },
      {
        id: "norway-english",
        heading: "Will my child understand a teacher who speaks English?",
        directAnswer: "Many older children in Norway will. For younger ones, use the trial to find out, and sit beside them.",
        paragraphs: [
          "Write a short list of lesson words in English and Norwegian and keep it by the screen: read, again, stop, longer, lips, tongue, throat. That covers most of what a beginner hears.",
          "If your child is tired of switching languages by the evening, choose a time earlier in the day before you decide the language is the problem.",
        ],
      },
      {
        id: "norway-first-month",
        heading: "A first month that works",
        directAnswer: "Week one is for finding the level. Weeks two and three are for the habit. In week four, decide whether the time and the teacher are right.",
        paragraphs: [
          "Write the lesson time on the family calendar as Norwegian time. At the end of the month, ask your child to read the first page again. If it is clearer and calmer than on day one, stay with the plan.",
        ],
        bullets: [
          "Tell us your town and two possible times",
          "Say if you want a female teacher",
          "Check what your bank charges to pay in US dollars",
          "Keep practice to five minutes on the other days",
        ],
        relatedLinks: [
          { href: "/pricing", label: "Current fees" },
          { href: "/female-quran-teacher-online", label: "Female Quran teacher online" },
        ],
      },
    ],
  },
};
