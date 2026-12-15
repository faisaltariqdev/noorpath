/**
 * The 28 Arabic letters taught as 5 shape families.
 *
 * Recovery phase 1 (Dec 2026): the 28 single-letter pages were near-duplicates of each other
 * (median text similarity 0.62). They are merged into one page per shape family, and every old
 * letter URL 301-redirects to its family page (see LETTER_PAGE_REDIRECTS).
 * The per-letter facts still live in letters.ts; this file only adds the family-level teaching
 * notes. Everything here is standard Arabic orthography and classroom practice; no claims about
 * NoorPath tutors, audio review or outcomes.
 */
import { QAIDA_LETTERS } from "./letters";
import type { QaidaLetter } from "./types";
import { RECOVERY_REDIRECTS } from "../recoveryRedirects";

// Same value as QAIDA_BASE_PATH in index.ts (kept local to avoid an import cycle).
const QAIDA_BASE_PATH = "/noorani-qaida";

export interface QaidaLetterGroup {
  slug: string;
  /** Short label used in navigation. */
  name: string;
  /** Visible H1. */
  heading: string;
  /** Title without the brand suffix (keep under ~50 characters). */
  metaTitle: string;
  metaDescription: string;
  letterSlugs: string[];
  /** Why these letters are learned together. */
  intro: string;
  /** What to compare inside the family. */
  shapeKey: string;
  teacherTips: string[];
  parentTips: string[];
  /** Ordered steps a learner completes before moving to the next family. */
  progressPath: string[];
  faqs: { question: string; answer: string }[];
}

export const QAIDA_LETTER_GROUPS: QaidaLetterGroup[] = [
  {
    slug: "alif-baa-family",
    name: "Alif and the Baa family",
    heading: "Alif and the Baa Family",
    metaTitle: "Alif, Baa, Taa, Thaa, Noon, Yaa: Letter Family",
    metaDescription:
      "Learn Alif, Baa, Taa, Thaa, Noon and Yaa together: one bowl shape, different dots. Forms, sound cues, examples and find-the-letter practice for kids.",
    letterSlugs: ["alif", "ba", "ta", "tha", "noon", "ya"],
    intro:
      "Alif opens the alphabet as a single upright stroke with no dots. Baa, Taa and Thaa share one shallow bowl and differ only in their dots: one below, two above, three above. Noon and Yaa belong here too, because at the start or in the middle of a word they shrink to the same small tooth as Baa. In joined text the dots are the only clue that separates these five letters.",
    shapeKey:
      "Count the dots and check whether they sit above or below: Baa one below, Taa two above, Thaa three above, Noon one above, Yaa two below. Alif has none and never joins the letter after it.",
    teacherTips: [
      "Teach the bowl once, then add the dots one letter at a time so the learner sees a single shape changing, not five new shapes.",
      "In a joined word, cover the dots with a finger and ask which letters share the same tooth; then uncover them and name each letter.",
      "Keep Alif apart from the bowl letters: it has no dots, stands upright and does not connect forward.",
    ],
    parentTips: [
      "Ask your child to point and say the dot count (“one below”) before saying the letter name.",
      "Short daily checks of two or three minutes work better than one long session at the weekend.",
    ],
    progressPath: [
      "Recognise Alif, Baa, Taa and Thaa in isolated form.",
      "Say the dot count and position for each bowl letter.",
      "Find Noon and Yaa teeth inside short joined words.",
      "Read each letter with Fatha.",
      "Play the letter matching game until answers are quick and calm.",
      "Move on to the Jeem and Ayn families.",
    ],
    faqs: [
      {
        question: "Why are Baa, Taa and Thaa taught together?",
        answer:
          "They are written with the same body and differ only in the number and position of dots. Learning them together trains the habit of checking dots, which prevents the most common reading slips later.",
      },
      {
        question: "How can a child tell Noon and Yaa from Baa inside a word?",
        answer:
          "In initial and middle position all three look like a small tooth. Noon has one dot above, Yaa has two dots below and Baa has one dot below.",
      },
    ],
  },
  {
    slug: "jeem-ayn-family",
    name: "Jeem and Ayn families",
    heading: "Jeem, Haa, Khaa, Ayn and Ghayn",
    metaTitle: "Jeem, Haa, Khaa, Ayn, Ghayn: Letter Family",
    metaDescription:
      "Learn Jeem, Haa, Khaa, Ayn and Ghayn together: two shapes, one dot rule, and the throat letters. Forms, sound cues, examples and practice for kids.",
    letterSlugs: ["jeem", "haa", "kha", "ain", "ghain"],
    intro:
      "Jeem, Haa and Khaa share one curved hook and differ by a single dot: below for Jeem, none for Haa, above for Khaa. Ayn and Ghayn share a second, open-mouthed shape, and Ghayn adds one dot above. Four of these five letters are pronounced in the throat (Haa, Khaa, Ayn and Ghayn), so this family trains the eye and the throat at the same time.",
    shapeKey:
      "Sort by shape first (hook or open mouth), then by dot: Jeem below, Haa none, Khaa above; Ayn none, Ghayn above.",
    teacherTips: [
      "Split the two jobs: first sort the shapes by their dot, and only later work on the throat sounds with a live model.",
      "Pair letters by sound position for listening practice: Haa with Ayn (middle of the throat) and Khaa with Ghayn (upper throat).",
      "Ayn usually needs many short, calm repetitions; avoid spelling it with English letters.",
    ],
    parentTips: [
      "If a throat sound is unclear, note it for the teacher rather than correcting it at home with an English sound.",
      "Praise correct pointing even before the sound is perfect.",
    ],
    progressPath: [
      "Sort the five letters into the hook shape and the open-mouth shape.",
      "Name the dot rule for each letter.",
      "Listen to and copy the throat letters in pairs with a teacher.",
      "Read each letter with Fatha.",
      "Practise the harakat quiz with these letters.",
      "Move on to the letters that do not join forward.",
    ],
    faqs: [
      {
        question: "Why do Ayn and Haa take children longer to learn?",
        answer:
          "Both come from the middle of the throat and have no English equivalent, so children cannot rely on a familiar sound. Short, frequent practice with a listening model works better than long drills.",
      },
      {
        question: "What is the difference between Jeem, Haa and Khaa in writing?",
        answer: "They share one shape. Jeem has a dot below, Haa has no dot and Khaa has a dot above.",
      },
    ],
  },
  {
    slug: "non-joining-letters",
    name: "Letters that do not join forward",
    heading: "Daal, Zaal, Raa, Zay and Waaw",
    metaTitle: "Daal, Zaal, Raa, Zay, Waaw: Non-Joining Letters",
    metaDescription:
      "Learn Daal, Zaal, Raa, Zay and Waaw: the letters that never join the next letter. Forms, sound cues, examples and find-the-letter practice for kids.",
    letterSlugs: ["dal", "dhal", "ra", "zain", "waw"],
    intro:
      "These five letters, together with Alif, never connect to the letter that follows them, so a word breaks into separate pieces after each one. Daal and Zaal sit on the line with a small angle; Raa and Zay curve down below the line; Waaw has a small round head and a falling tail. Once a learner knows this group, the gaps inside written words stop looking like mistakes.",
    shapeKey:
      "Daal and Zaal sit on the line (Zaal adds one dot); Raa and Zay drop below it (Zay adds one dot); Waaw has a round head.",
    teacherTips: [
      "Show a word with a gap and ask which letter caused the break; this turns the rule into a game.",
      "Contrast Daal with Raa by where the shape sits: on the line versus below it.",
      "Keep Waaw separate from the others when introducing long vowels, because it can be a consonant or a Madd letter.",
    ],
    parentTips: [
      "When reading together, pause at each gap in a word and ask your child which letter is before it.",
      "Use a finger to trace whether the shape stays on the line or dips under it.",
    ],
    progressPath: [
      "Recognise the five letters in isolated form.",
      "Explain why a word breaks after them.",
      "Separate on-the-line letters (Daal, Zaal) from below-the-line letters (Raa, Zay).",
      "Read each letter with Fatha.",
      "Find these letters in short joined words.",
      "Move on to the Seen, Saad and Taa families.",
    ],
    faqs: [
      {
        question: "Which Arabic letters do not join to the next letter?",
        answer: "Alif, Daal, Zaal, Raa, Zay and Waaw. They connect to the letter before them where possible, but never to the letter after them.",
      },
      {
        question: "How do children tell Daal from Raa?",
        answer: "Daal sits on the writing line with a small angle. Raa curves down below the line.",
      },
    ],
  },
  {
    slug: "seen-saad-taa-family",
    name: "Seen, Saad and Taa families",
    heading: "Seen, Sheen, Saad, Daad, Taa and Zaa",
    metaTitle: "Seen, Sheen, Saad, Daad, Taa, Zaa: Letter Family",
    metaDescription:
      "Learn Seen, Sheen, Saad, Daad, Taa and Zaa as three shape pairs, and meet the heavy letters. Forms, sound cues, examples and practice for kids.",
    letterSlugs: ["seen", "sheen", "saad", "daad", "taa", "dhaa"],
    intro:
      "This family is three pairs, and each pair shares one shape: Seen and Sheen (three small teeth; Sheen adds three dots), Saad and Daad (a long loop; Daad adds one dot), and Taa and Zaa (a loop with an upright stroke; Zaa adds one dot). Saad, Daad, Taa and Zaa are heavy letters, read with a full, deep sound, so this is also where learners first hear the difference between light and heavy letters.",
    shapeKey:
      "Learn the three pairs: teeth (Seen, Sheen), long loop (Saad, Daad), loop with an upright stroke (Taa, Zaa). In each pair, the second letter has the dots.",
    teacherTips: [
      "Teach the pairs one at a time; do not introduce all six letters in one session.",
      "Contrast light Seen with heavy Saad, and light Taa (ت) with heavy Taa (ط), so the learner hears the change in weight.",
      "Daad usually needs guided correction from a teacher; avoid replacing it with an English d.",
    ],
    parentTips: [
      "Ask your child to say which letter in each pair has the dots before reading.",
      "If heavy and light sounds blur, note the word for the teacher instead of drilling it at home.",
    ],
    progressPath: [
      "Recognise the three pairs in isolated form.",
      "Name the dot difference inside each pair.",
      "Hear and copy light versus heavy letters with a teacher.",
      "Read each letter with Fatha.",
      "Practise the makharij quiz.",
      "Move on to Faa, Qaaf, Kaaf, Laam, Meem and Haa.",
    ],
    faqs: [
      {
        question: "What are the heavy letters in this group?",
        answer: "Saad, Daad, Taa (ط) and Zaa (ظ) are read with a full, heavy sound. Seen and Sheen are light.",
      },
      {
        question: "How is Seen different from Saad?",
        answer: "Seen has three small teeth and a light sound; Saad has a long loop and a heavy sound.",
      },
    ],
  },
  {
    slug: "faa-qaaf-kaaf-laam-meem-haa",
    name: "Faa, Qaaf, Kaaf, Laam, Meem and Haa",
    heading: "Faa, Qaaf, Kaaf, Laam, Meem and Haa",
    metaTitle: "Faa, Qaaf, Kaaf, Laam, Meem, Haa: Letter Family",
    metaDescription:
      "Learn Faa, Qaaf, Kaaf, Laam, Meem and soft Haa: round heads, tall letters and Laam-Alif. Forms, sound cues, examples and practice for kids.",
    letterSlugs: ["fa", "qaf", "kaf", "lam", "meem", "ha"],
    intro:
      "Faa and Qaaf share a round head: Faa has one dot and Qaaf has two, and Qaaf's final tail dips deeper. Kaaf and Laam are the tall letters; Laam also forms the special Laam-Alif shape. Meem has a small closed head, and soft Haa changes its shape more than any other letter between its four forms. This family completes the alphabet.",
    shapeKey:
      "Round heads: Faa one dot, Qaaf two dots. Tall letters: Kaaf with its angled top, Laam with a curved base. Meem has a small closed head; soft Haa changes most between forms.",
    teacherTips: [
      "Contrast deep Qaaf with lighter Kaaf by sound as well as shape.",
      "Show Laam-Alif early so the learner does not read it as an unknown letter.",
      "Spend extra time on the four forms of soft Haa, because the joined forms look very different.",
    ],
    parentTips: [
      "Point to the dots on Faa and Qaaf and ask your child to count them.",
      "Look for Laam-Alif in familiar words and ask your child to name both letters.",
    ],
    progressPath: [
      "Recognise the six letters in isolated form.",
      "Separate Faa from Qaaf by dots, and Kaaf from Laam by shape.",
      "Read Laam-Alif correctly.",
      "Recognise all four forms of soft Haa.",
      "Read each letter with Fatha.",
      "Review all five families with the letter matching game.",
    ],
    faqs: [
      {
        question: "What is Laam-Alif?",
        answer: "When Laam is followed by Alif, the two letters are written as one combined shape (لا). It is two letters, not a new one.",
      },
      {
        question: "Why is soft Haa hard to recognise?",
        answer: "Its initial, middle and final forms look very different from the isolated form, so learners need to see all four side by side.",
      },
    ],
  },
];

const LETTER_BY_SLUG: Record<string, QaidaLetter> = Object.fromEntries(QAIDA_LETTERS.map((l) => [l.slug, l]));

export const QAIDA_LETTER_GROUP_BY_SLUG: Record<string, QaidaLetterGroup> = Object.fromEntries(
  QAIDA_LETTER_GROUPS.map((g) => [g.slug, g]),
);

const GROUP_BY_LETTER: Record<string, QaidaLetterGroup> = Object.fromEntries(
  QAIDA_LETTER_GROUPS.flatMap((g) => g.letterSlugs.map((s) => [s, g])),
);

export function lettersOfGroup(group: QaidaLetterGroup): QaidaLetter[] {
  return group.letterSlugs.map((s) => LETTER_BY_SLUG[s]);
}

export function groupOfLetter(letterSlug: string): QaidaLetterGroup | undefined {
  return GROUP_BY_LETTER[letterSlug];
}

export function letterGroupPath(group: QaidaLetterGroup): string {
  return `${QAIDA_BASE_PATH}/arabic-letters/${group.slug}`;
}

/** Link to one letter: its family page, scrolled to the letter's section. */
export function letterHref(letterSlug: string): string {
  const group = GROUP_BY_LETTER[letterSlug];
  if (!group) throw new Error(`No letter group for ${letterSlug}`);
  return `${letterGroupPath(group)}#${letterSlug}`;
}

/** Old single-letter URLs -> family page (301). */
export function letterPageRedirects(): Record<string, string> {
  return Object.fromEntries(
    QAIDA_LETTERS.map((l) => [`${QAIDA_BASE_PATH}/arabic-letters/${l.slug}`, letterGroupPath(GROUP_BY_LETTER[l.slug])]),
  );
}

// Every letter in exactly one family, and the 301 map in recoveryRedirects.ts agrees.
{
  for (const group of QAIDA_LETTER_GROUPS) {
    for (const slug of group.letterSlugs) {
      const target = RECOVERY_REDIRECTS[`${QAIDA_BASE_PATH}/arabic-letters/${slug}`];
      if (target !== `${QAIDA_BASE_PATH}/arabic-letters/${group.slug}`) {
        throw new Error(`recoveryRedirects.ts sends ${slug} to ${target}, expected family ${group.slug}`);
      }
    }
  }
  const seen = QAIDA_LETTER_GROUPS.flatMap((g) => g.letterSlugs);
  const missing = QAIDA_LETTERS.filter((l) => !seen.includes(l.slug)).map((l) => l.slug);
  if (missing.length || seen.length !== QAIDA_LETTERS.length || new Set(seen).size !== seen.length) {
    throw new Error(`Letter groups must cover all 28 letters exactly once (missing: ${missing.join(", ")})`);
  }
}
