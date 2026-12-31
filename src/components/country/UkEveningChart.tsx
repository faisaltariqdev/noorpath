"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";
import { CONTACT } from "@/lib/academyFacts";
import kit from "./CountryKit.module.css";
import css from "./UkCountryPage.module.css";

/** The chart runs from 3 pm to 9 pm. Hours are 24-hour decimals and match the table in the guide. */
const AXIS = { from: 15, to: 21 };
const ROWS = [
  { who: "Ages 4 to 6", from: 16.25, to: 17, label: "4:15 to 5:00 pm", tip: "Try this before they become tired.", ask: "My child is 4 to 6 years old. Could we try a lesson between 4:15 pm and 5:00 pm UK time?" },
  { who: "Ages 7 to 10", from: 16.5, to: 18, label: "4:30 to 6:00 pm", tip: "This fits after a snack and before dinner.", ask: "My child is 7 to 10 years old. Could we try a lesson between 4:30 pm and 6:00 pm UK time?" },
  { who: "Secondary school", from: 18, to: 20, label: "6:00 to 8:00 pm", tip: "This leaves time for homework or clubs first.", ask: "My child is at secondary school. Could we try a lesson between 6:00 pm and 8:00 pm UK time?" },
  { who: "Adults", from: 20, to: 21, label: "After 8:00 pm", tip: "The house is quiet by then. Before work is good too.", ask: "I am an adult learner. Could I try a lesson after 8:00 pm UK time?", open: true },
  { who: "Mosque class days", from: 17, to: 19, label: "5:00 to 7:00 pm", tip: "Keep these days free. Choose a different day for the online lesson.", ask: "My child has a mosque class from 5:00 pm to 7:00 pm. Which other days could we use for an online lesson?", mosque: true },
];
const pct = (h: number) => `${((h - AXIS.from) / (AXIS.to - AXIS.from)) * 100}%`;

export default function UkEveningChart() {
  const [picked, setPicked] = useState(1);
  const row = ROWS[picked];
  return (
    <div className={css.chart}>
      <p className={css.pick} id="uk-chart-help">Tap an age to see a good time to try first. These are ideas, not fixed class times.</p>
      <div className={css.axis} aria-hidden="true">
        {[3, 4, 5, 6, 7, 8, 9].map((h) => <span key={h} style={{ left: pct(h + 12) }}>{h} pm</span>)}
      </div>
      <div role="group" aria-labelledby="uk-chart-help">
        {ROWS.map((r, i) => (
          <button key={r.who} type="button" className={css.row} aria-pressed={i === picked} onClick={() => setPicked(i)}>
            <span className={css.who}>{r.who}</span>
            <span className={css.track}>
              <span className={`${css.bar} ${r.open ? css.open : ""} ${r.mosque ? css.mosque : ""}`} style={{ left: pct(r.from), width: `calc(${pct(r.to)} - ${pct(r.from)})` }} />
            </span>
            <span className={css.when}>{r.label}</span>
          </button>
        ))}
      </div>
      <div className={css.answer}>
        <p aria-live="polite"><strong>{row.who}: {row.label}</strong>{row.tip}</p>
        <WhatsAppLink href={`${CONTACT.whatsappUrl}?text=${encodeURIComponent(`Assalamu alaikum NoorPath. ${row.ask}`)}`} target="_blank" rel="noopener noreferrer" className={kit.solid}>
          <MessageCircle size={18} aria-hidden="true" /> {row.mosque ? "Ask about other days" : "Ask for this time"}
        </WhatsAppLink>
      </div>
    </div>
  );
}
