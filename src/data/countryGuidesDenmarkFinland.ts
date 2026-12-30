import type { CountryGuideContent } from "@/data/countryGuideTypes";

/** Owner confirmed on 30 Dec 2026: NoorPath already has students in Denmark and Finland, taught in English. */
/** School facts here come from the official pages listed in countryLocalFacts.ts. */
export const countryGuidesDenmarkFinland: Record<string, CountryGuideContent> = {
  "online-quran-classes-denmark": {
    country: "Denmark",
    title: "Fitting Quran lessons around school and SFO in Denmark",
    description:
      "How families in Denmark can plan Quran lessons around the Folkeskole, after-school care and holiday weeks, and what to check before choosing a tutor.",
    reviewedDate: "30 December 2026",
    sections: [
      {
        id: "denmark-language",
        heading: "What language are the lessons in?",
        directAnswer:
          "NoorPath already teaches students in Denmark, and their lessons are in English. You can also ask for a tutor who explains in Urdu or Arabic.",
        paragraphs: [
          "The Quran itself is always read in Arabic. English is used to explain a letter, a rule or a mistake. We do not have lessons in Danish.",
          "If your child is new to English, sit beside them in the first lessons. You can repeat a short instruction in Danish. Most Qaida work is listening and repeating, so a young child does not need long explanations.",
        ],
        relatedLinks: [
          { href: "/online-quran-classes-in-urdu", label: "Quran classes in Urdu" },
          { href: "/our-tutors", label: "How we match tutors" },
        ],
      },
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
        id: "denmark-mosque-or-online",
        heading: "Online lesson or mosque class in Denmark?",
        directAnswer:
          "A mosque class gives your child friends and a link with the community. An online lesson gives your child a teacher who listens to one reader for the whole lesson. You can use both.",
        paragraphs: [
          "If your child goes to the mosque on Saturday, choose a weekday for the online lesson. Two different days give more practice than two classes on one day. Tell the tutor which book and page the mosque uses.",
        ],
        table: {
          headers: ["What matters", "Online one-to-one", "Local mosque class"],
          rows: [
            ["Reading time", "The whole lesson", "Shared with the class"],
            ["After SFO", "No extra journey", "One more trip on a full day"],
            ["Friends", "Limited", "A real strength"],
            ["Outside the big cities", "Works with a steady connection", "May be far away"],
            ["Lesson language", "English, Urdu or Arabic", "Ask the mosque"],
          ],
        },
      },
      {
        id: "denmark-payment",
        heading: "How do you pay from Denmark?",
        directAnswer:
          "Plans are charged in US dollars. Your bank changes the amount into kroner and may add a fee.",
        paragraphs: [
          "You see the plans before you decide, and brothers and sisters get a discount. You can cancel with 7 days' notice. The free trial lessons do not need a card.",
        ],
        relatedLinks: [
          { href: "/pricing", label: "Current plans" },
          { href: "/refund-policy", label: "Refund policy" },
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
    reviewedDate: "30 December 2026",
    sections: [
      {
        id: "finland-language",
        heading: "What language are the lessons in?",
        directAnswer:
          "NoorPath already teaches students in Finland, and their lessons are in English. You can also ask for a tutor who explains in Urdu or Arabic.",
        paragraphs: [
          "The Quran itself is always read in Arabic. English is used to explain a letter, a rule or a mistake. We do not have lessons in Finnish or Swedish.",
          "If your child is new to English, sit beside them in the first lessons. You can repeat a short instruction in Finnish or Swedish. Most Qaida work is listening and repeating, so a young child does not need long explanations.",
        ],
        relatedLinks: [
          { href: "/online-quran-classes-in-urdu", label: "Quran classes in Urdu" },
          { href: "/our-tutors", label: "How we match tutors" },
        ],
      },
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
        id: "finland-mosque-or-online",
        heading: "Online lesson or mosque class in Finland?",
        directAnswer:
          "If there is a class you can reach every week, your child will meet other Muslim children there. If there is no class nearby, an online lesson can be the main routine.",
        paragraphs: [
          "Children need friends as well as lessons. If you live far from a mosque, plan visits to other Muslim families during the year.",
          "Families who have both can use the online lesson for extra reading aloud. Tell the tutor which book the mosque uses.",
        ],
        table: {
          headers: ["What matters", "Online one-to-one", "Local mosque class"],
          rows: [
            ["Reading time", "One learner for the whole lesson", "Shared with the class"],
            ["Winter journeys", "None", "Depends on distance and weather"],
            ["Friends and community", "Limited", "A real strength"],
            ["Small towns", "Works with a steady connection", "There may be no class"],
            ["Lesson time", "You choose, and we confirm the tutor", "Set by the class"],
          ],
        },
      },
      {
        id: "finland-payment",
        heading: "How do you pay from Finland?",
        directAnswer:
          "Plans are charged in US dollars. Your bank changes the amount into euros and may add a fee.",
        paragraphs: [
          "You see the plans before you decide, and brothers and sisters get a discount. You can cancel with 7 days' notice. The free trial lessons do not need a card.",
        ],
        relatedLinks: [
          { href: "/pricing", label: "Current plans" },
          { href: "/refund-policy", label: "Refund policy" },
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
