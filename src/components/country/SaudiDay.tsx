"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";
import { CONTACT } from "@/lib/academyFacts";
import kit from "./CountryKit.module.css";
import css from "./SaudiCountryPage.module.css";

const PRAYERS = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
/** The gaps a lesson can sit in. No clock times: they move with the city and the season. */
const GAPS = ["Between Fajr and Dhuhr", "Between Dhuhr and Asr", "Between Asr and Maghrib", "Between Maghrib and Isha", "After Isha"];
const DAYS = ["Sunday to Thursday", "Friday or Saturday"];

export default function SaudiDay() {
  const [gap, setGap] = useState(2);
  const [day, setDay] = useState(0);
  const text = `${GAPS[gap].toLowerCase().replace(/fajr|dhuhr|asr|maghrib|isha/g, (w) => w[0].toUpperCase() + w.slice(1))}, ${DAYS[day]}`;
  return (
    <div className={css.day}>
      <div className={css.days} role="group" aria-label="Which days">
        {DAYS.map((d, i) => <button key={d} type="button" aria-pressed={i === day} onClick={() => setDay(i)}>{d}</button>)}
      </div>
      <div className={css.line} role="group" aria-label="Which part of the day">
        {PRAYERS.map((p, i) => (
          <div key={p}>
            <b aria-hidden="true">{p}</b>
            <button type="button" aria-pressed={i === gap} aria-label={GAPS[i]} onClick={() => setGap(i)}><span>{i === gap ? "Lesson" : "Free?"}</span></button>
          </div>
        ))}
      </div>
      <div className={css.chosen}>
        <p aria-live="polite">Your choice: <strong>{text}</strong></p>
        <WhatsAppLink href={`${CONTACT.whatsappUrl}?text=${encodeURIComponent(`Assalamu alaikum NoorPath. We live in Saudi Arabia. A lesson ${text}, would suit us (Saudi time). Our city is: `)}`} target="_blank" rel="noopener noreferrer" className={kit.solid}>
          <MessageCircle size={18} aria-hidden="true" /> Ask for this time
        </WhatsAppLink>
      </div>
    </div>
  );
}
