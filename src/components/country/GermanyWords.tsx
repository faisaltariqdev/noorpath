"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";
import { CONTACT } from "@/lib/academyFacts";
import kit from "./CountryKit.module.css";
import css from "./GermanyCountryPage.module.css";

/** Words a tutor uses in every lesson, from the bilingual section of the guide. */
const WORDS = ["Listen", "Repeat", "Join", "Stop", "Stretch", "Review", "Read"];

export default function GermanyWords() {
  const [known, setKnown] = useState<string[]>([]);
  const toggle = (w: string) => setKnown((now) => (now.includes(w) ? now.filter((x) => x !== w) : [...now, w]));
  const n = known.length;
  const result =
    n === 0 ? "Say each word to your child in English. Tap the ones they understand."
    : n >= 6 ? "Your child knows the words a tutor uses most. Try a lesson in English."
    : n >= 3 ? "A good start. Tell the tutor to speak slowly and show each sound."
    : "English may be hard for now. A free trial will show you, or a local class in German may suit better.";
  return (
    <div className={css.words}>
      <div role="group" aria-label="English words your child understands">
        {WORDS.map((w) => <button key={w} type="button" aria-pressed={known.includes(w)} onClick={() => toggle(w)}>{w}</button>)}
      </div>
      <div className={css.result}>
        <p aria-live="polite"><strong>{n} of {WORDS.length}</strong> {result}</p>
        <WhatsAppLink href={`${CONTACT.whatsappUrl}?text=${encodeURIComponent(`Assalamu alaikum NoorPath. We live in Germany. ${n ? `My child understands ${n} of these ${WORDS.length} English lesson words: ${WORDS.filter((w) => known.includes(w)).join(", ").toLowerCase()}. ` : ""}Could we try a lesson in English?`)}`} target="_blank" rel="noopener noreferrer" className={kit.solid}>
          <MessageCircle size={18} aria-hidden="true" /> Ask about an English lesson
        </WhatsAppLink>
      </div>
    </div>
  );
}
