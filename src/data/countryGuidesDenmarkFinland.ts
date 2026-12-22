import type { CountryGuideContent } from "@/data/countryGuideTypes";

/** School facts here come from the official pages listed in countryLocalFacts.ts. */
export const countryGuidesDenmarkFinland: Record<string, CountryGuideContent> = {
  "online-quran-classes-denmark": {
    country: "Denmark",
    title: "Fitting Quran lessons around school and SFO in Denmark",
    description:
      "How families in Denmark can plan Quran lessons around the Folkeskole, after-school care and holiday weeks, and what to check before choosing a tutor.",
    reviewedDate: "22 December 2026",
    sections: [
      {
        id: "denmark-sfo",
        heading: "When does a Quran lesson fit if your child goes to SFO?",
        directAnswer:
          "Work backwards from pick-up time. For a child in SFO, a short lesson after the evening meal or on a weekend morning is usually calmer than one squeezed in on the way home.",
        paragraphs: [
          "After-school care (SFO) is for children from about 6 to 10 years old, so the family timetable changes once a child leaves it. Plan to look at the lesson time again around grade 4, when your child may start coming home earlier.",
          "SFO also runs on school closing days and in holidays. If your child attends then, tell us the dates in advance so the lesson can stay at its usual evening time.",
        ],
        table: {
          headers: ["Your child's week", "A lesson time to try first"],
          rows: [
            ["In SFO most afternoons", "Early evening after food, or Saturday morning"],
            ["Too old for SFO, home alone after school", "Early evening, when a parent is home to listen"],
            ["Sport or music on weekdays", "Saturday or Sunday morning"],
            ["Parents working shifts", "Two possible windows, agreed with the tutor before the trial"],
          ],
        },
      },
      {
        id: "denmark-school-religion",
        heading: "What does school teach about religion, and what is left to you?",
        directAnswer:
          "Christian Studies is a compulsory Folkeskole subject in grades 1 to 9, apart from the confirmation year, and parents can ask for an exemption. Quran reading is not part of it.",
        paragraphs: [
          "Whether to ask for an exemption is a family decision, and your school can explain how it works. Either way, learning to read the Quran in Arabic needs its own regular time.",
          "A useful split is to let the tutor handle letters, pronunciation and reading, while parents talk about meaning, prayer and manners at home in the language the family uses.",
        ],
      },
      {
        id: "denmark-letters",
        heading: "Which Arabic sounds need extra time for Danish-speaking children?",
        directAnswer:
          "Expect to spend longer on throat letters such as ع and ح, and on heavy letters such as ص and ض, because Danish does not use them in the same way.",
        paragraphs: [
          "This is normal and does not mean a child is behind. Lessons are taught in English, so check in the trial that your child follows the explanations. If their English is still new, sit beside them and repeat the instruction in Danish or your home language.",
          "Danish swallows the ends of many words. In Quran recitation the last letter must be heard, so ask your child to finish each word fully before taking a breath. The soft d in \"mad\" is close to ذ, which gives you a good place to start.",
        ],
        relatedLinks: [
          { href: "/blog/hard-arabic-letters-for-kids-makharij", label: "Hard Arabic letters for kids" },
          { href: "/noorani-qaida/games", label: "Free Noorani Qaida games" },
        ],
      },
      {
        id: "denmark-check",
        heading: "What should Danish families check in the trial?",
        paragraphs: [
          "Use the free trial sessions to judge the lesson, not the sales talk. Sit in the room, and ask the questions below before you choose a plan.",
        ],
        bullets: [
          "Did the tutor listen to your child read, and correct each mistake calmly?",
          "Is the offered time given in Danish time, and what happens when the clocks change?",
          "Which tutor will teach every week, and what certificate do they hold?",
          "If you asked for a female tutor, is that confirmed for your time?",
          "What does the plan cost in US dollars, and what will your bank charge to convert from kroner?",
        ],
        relatedLinks: [
          { href: "/blog/weekend-quran-classes-for-nordic-families", label: "Weekend Quran classes for Nordic families" },
          { href: "/safeguarding", label: "Safeguarding guidance for parents" },
        ],
      },
    ],
  },
  "online-quran-classes-finland": {
    country: "Finland",
    title: "Quran lessons alongside school in Finland",
    description:
      "What Finnish schools offer in religious education, how a Quran reading lesson fits beside it, and how to plan around morning and afternoon activities.",
    reviewedDate: "22 December 2026",
    sections: [
      {
        id: "finland-own-religion",
        heading: "My child studies Islam at school. Do they still need Quran lessons?",
        directAnswer:
          "They do different jobs. School religious education is a classroom subject. Reading the Quran aloud in Arabic with Tajweed needs someone to listen and correct your child, one line at a time.",
        paragraphs: [
          "In Finland, pupils can study their own religion or ethics. A municipality must arrange teaching in a particular religion when it has at least three children of that religion. Ask your child's school whether Islam is taught there.",
          "If it is, tell the Quran tutor what your child is covering in class. The lesson can then stay with letters, reading and memorisation instead of repeating the same topics.",
        ],
        table: {
          headers: ["Where", "What it can cover"],
          rows: [
            ["Religious education at school", "Knowledge of the religion, as part of the school timetable"],
            ["One-to-one Quran lesson", "Arabic letters, reading aloud, Tajweed and memorisation"],
            ["Home", "Daily practice, prayer and family conversation"],
          ],
        },
      },
      {
        id: "finland-afternoons",
        heading: "How do lessons fit with morning and afternoon activities?",
        directAnswer:
          "For children in grades 1 and 2 who attend afternoon activities, choose a time after they are home and have eaten. Older children can often take an earlier slot.",
        paragraphs: [
          "Many municipalities run morning and afternoon activities for first and second graders. Places for the next school year are applied for in spring, which is a good moment to set the lesson time for autumn too.",
          "Children usually start school in the year they turn seven. If your child is learning to read in Finnish or Swedish that autumn, keep Qaida lessons short and let them settle first.",
        ],
        relatedLinks: [
          { href: "/online-quran-classes-for-4-year-olds", label: "Quran lessons for 4 and 5 year olds" },
          { href: "/blog/how-long-should-online-quran-lessons-be", label: "How long should lessons be?" },
        ],
      },
      {
        id: "finland-seasons",
        heading: "How should the plan change between winter and summer?",
        directAnswer:
          "Prayer times move a great deal across the Finnish year, so agree a lesson time by the clock and check it against prayer times each season.",
        paragraphs: [
          "In winter, Maghrib falls in the afternoon and can land in the middle of a lesson. In summer it is very late, so evening lessons end long before it. Tell the tutor which prayer you want to keep free.",
          "If your family travels in the long summer holiday, ask about moving lessons before you leave. Even five minutes of daily reading helps a child keep what they have learned.",
        ],
      },
      {
        id: "finland-check",
        heading: "What should families in Finland check in the trial?",
        paragraphs: ["Sit in on the trial sessions and use these questions before you choose a plan."],
        bullets: [
          "Does your child understand the tutor's English, or do they need you beside them at first?",
          "Did the tutor find your child's real level, instead of starting everyone on page one?",
          "Is the time given in Finnish time, including after the clocks change?",
          "Which tutor will teach every week, and what certificate do they hold?",
          "Is a female tutor confirmed for your time, if you asked for one?",
        ],
        relatedLinks: [
          { href: "/blog/online-quran-trial-what-to-expect", label: "What to expect in a trial lesson" },
          { href: "/blog/how-to-teach-quran-when-theres-no-mosque-nearby", label: "Teaching Quran with no mosque nearby" },
        ],
      },
    ],
  },
};
