import type { QaidaGuide } from "./types";
import { QAIDA_CONCEPT_GUIDES, QAIDA_EXPANDED_GUIDES } from "./conceptGuides";
import { NEW_QAIDA_GUIDES } from "./newGuides";

const QAIDA_BASE_GUIDES: QaidaGuide[] = [
  {
    slug: "for-teachers",
    title: "Noorani Qaida Teacher Guide",
    description: "A lesson-planning framework for recognition, modelling, guided practice, games, and review.",
    audience: "Quran teachers and tutors",
    introduction: "The platform supports teaching; it does not replace professional judgement. A teacher can use its sequence to reduce cognitive load, make practice visible, and record which component—recognition, articulation, blending, or confidence—needs support.",
    sections: [
      { heading: "Teach one observable outcome", body: "Define the lesson in a sentence: identify Ba among two distractors, keep Fatha short, or blend a sakin consonant. A narrow outcome makes feedback useful and games purposeful." },
      { heading: "Use model, guide, release", body: "Model once without demanding imitation, guide one or two attempts, then reduce prompts. Repeated teacher modelling can hide whether the learner recognises the written clue independently.", points: ["Model accurately", "Ask the learner to notice the clue", "Guide a short response", "Remove one prompt", "Record the next step"] },
      { heading: "Separate error types", body: "A child may recognise the correct letter but miss the articulation, or pronounce accurately while confusing the written form. Record these separately so the next activity targets the real need." },
    ],
    checklist: ["Verify source text and audio", "State one lesson outcome", "Use a visually similar contrast", "Include retrieval after modelling", "Send only reviewed home practice"],
    keywords: ["Noorani Qaida teacher guide", "how to teach Noorani Qaida", "Qaida lesson plan"],
    faqs: [
      { question: "How should games fit into a Qaida lesson?", answer: "Use a game after modelling to retrieve a specific skill. The game should not introduce an unmodelled pronunciation rule." },
      { question: "Does a platform score prove mastery?", answer: "No. Scores show interaction performance. A teacher still verifies articulation, blending, consistency, and transfer to new examples." },
    ],
    image: "lesson",
  },
  {
    slug: "games",
    title: "Noorani Qaida Games and Learning Activities",
    description: "How NoorPath’s letter games turn recognition, listening, sequencing, and recall into focused practice — plus free playable browser games.",
    audience: "Children ages 3–12, parents, and teachers",
    introduction: "A learning game is useful when its goal is clear. NoorPath’s platform preview shows short activities for finding a target letter, matching sound and shape, remembering pairs, ordering letters, and answering quick recognition prompts. Families can also open free browser games on this site for letter matching, harakat recognition, and a parent progress checklist.",
    sections: [
      { heading: "Single-letter focus games", body: "Bubble Pop, Find the Letter, and Sound Match keep one target visible while distractors test whether the learner can recognise or hear it. This is different from simply tapping every colourful object. Try the free letter matching game when you only need a quick recognition check on a phone." },
      { heading: "Group and sequence games", body: "Memory Match, Letter Train, Puzzle, and Quick Quiz mix familiar letters to practise retrieval, visual comparison, and order. Teachers can choose the activity that matches the lesson outcome.", points: ["Bubble Pop: selective attention", "Find Letter: visual discrimination", "Sound Match: sound-symbol mapping", "Memory: paired retrieval", "Train and Puzzle: sequence awareness", "Quick Quiz: fluent recall"] },
      { heading: "Rewards without locking learning", body: "Stars, badges, and lesson rewards can acknowledge effort and consistency. Curriculum access remains open; rewards do not block a child from revisiting or exploring another lesson. The free progress checklist helps parents track coverage without creating an account." },
    ],
    checklist: ["Model before playing", "Name the game’s target skill", "Use a small distractor set", "Pause after repeated guessing", "Review the same skill away from the game"],
    keywords: ["Noorani Qaida games", "Arabic alphabet games for kids", "interactive Quran learning games"],
    faqs: [
      { question: "Can games teach pronunciation by themselves?", answer: "Games can reinforce sound-symbol matching, but a teacher or approved model should establish the sound first and correct uncertain articulation." },
      { question: "Are NoorPath’s Qaida lessons locked behind game progress?", answer: "No. Learners can open modules and lessons freely; rewards track progress without gating curriculum access." },
    ],
    image: "bubble",
  },
];

/** Base guides + expanded replacements + new concept pages (no slug overlap). */
export const QAIDA_GUIDES: QaidaGuide[] = [
  ...QAIDA_BASE_GUIDES,
  ...QAIDA_EXPANDED_GUIDES,
  ...QAIDA_CONCEPT_GUIDES,
  ...NEW_QAIDA_GUIDES,
];

export const QAIDA_GUIDE_BY_SLUG = Object.fromEntries(
  QAIDA_GUIDES.map((guide) => [guide.slug, guide]),
) as Record<string, QaidaGuide>;