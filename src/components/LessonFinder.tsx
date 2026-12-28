import Link from "next/link";
import WhatsAppLink from "@/components/WhatsAppLink";
import { CONTACT } from "@/lib/academyFacts";

const choices = [
  {
    question: "My child knows the alphabet but guesses words",
    action: "Write بَ تَ بَ on a card. Point to the last letter first, then the middle one. If your child needs to sing the alphabet before answering, practise recognition in a different order.",
    lesson: "Arabic letter matching", href: "/noorani-qaida/games/letter-matching",
    request: "My child knows the alphabet but guesses when the order changes. Could the tutor check letter recognition and short vowels?",
  },
  {
    question: "We can recite from memory but struggle with a new line",
    action: "Choose a word from a familiar surah and find it elsewhere on the page. Can the reader recognise it without starting the surah again? If the letters are clear but the sounds change, check the small marks above and below each letter.",
    lesson: "Practise reading a new word", href: "/noorani-qaida/lessons/word-reading",
    request: "We can recite familiar passages from memory. Could the tutor listen to a new line and check how we join letters?",
  },
  {
    question: "I can read, but I keep getting the same correction",
    action: "Take one example of the sound that trips you up. Ask the tutor to read it slowly, then listen as you try the same sound in a different word. Make a note of what changed so you can repeat it tomorrow.",
    lesson: "Find a pronunciation exercise", href: "/blog/quran-pronunciation-troubleshooting",
    request: "I can read Arabic but keep getting the same correction. Could a tutor listen and suggest one exercise I can repeat at home?",
  },
  {
    question: "New memorisation is pushing out older surahs",
    action: "Before learning another line, try a passage you last revised a week ago. Mark where you needed a prompt. If you usually lose the next verse, practise the last few words of one verse with the opening of the next.",
    lesson: "Build a revision schedule", href: "/blog/hifz-revision-schedule",
    request: "I need help balancing older surahs with new memorisation. Could we work out a revision schedule in a trial?",
  },
  {
    question: "I’m an adult starting from the beginning",
    action: "You can ask to start privately with a single letter. Try reading بَ, بِ and بُ. If the three marks are unfamiliar, that already tells a tutor where to start. You do not need to prepare a surah for the trial.",
    lesson: "See adult beginner lessons", href: "/online-quran-classes-for-adults",
    request: "I am an adult beginner and would like a private lesson starting with letters and vowel sounds. What times are available?",
  },
];

export default function LessonFinder() {
  return (
    <section id="starting-point" aria-labelledby="starting-point-heading" style={{ padding: "clamp(30px,5vw,64px) 16px", background: "var(--ivory)", scrollMarginTop: 90 }}>
      <div className="max-w-[1040px] mx-auto grid md:grid-cols-5 gap-8">
        <div className="md:col-span-2">
          <span className="section-eyebrow">Choosing a lesson</span>
          <h2 id="starting-point-heading" className="section-title">Where should we start?</h2>
          <p style={{ lineHeight: 1.75, color: "var(--slate)" }}>Pick the sentence that sounds like you. Try the activity at home, or use the question to tell a NoorPath tutor what you need help with.</p>
        </div>
        <div className="md:col-span-3 space-y-3">
          {choices.map(({question, action, lesson, href, request}) => (
            <details key={href} name="lesson-finder" className="rounded-2xl bg-white border border-emerald-900/15">
              <summary className="cursor-pointer p-5 font-bold text-emerald-950">{question}</summary>
              <div className="px-5 pb-5">
                <p className="leading-7 text-slate-700">{action}</p>
                <Link className="block py-3 font-semibold text-emerald-800 underline underline-offset-4" href={href}>{lesson}</Link>
                <WhatsAppLink className="inline-block rounded-xl px-4 py-3 bg-emerald-900 text-white font-bold text-sm" href={CONTACT.whatsappUrl + "?text=" + encodeURIComponent("Assalamu alaikum NoorPath. " + request)}>Ask about this on WhatsApp →</WhatsAppLink>
                <p className="mt-2 text-xs text-slate-600">You can edit the message before sending.</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
