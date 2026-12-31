"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";
import { CONTACT } from "@/lib/academyFacts";
import kit from "./CountryKit.module.css";
import css from "./IrelandCountryPage.module.css";

const HOURS = [3, 4, 5, 6, 7];
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
/** India is UTC+5:30 all year; Ireland is UTC+1 in summer and UTC+0 in winter. */
const SEASONS = [
  { name: "Winter", offset: "UTC+0", ahead: 5.5 },
  { name: "Summer", offset: "UTC+1", ahead: 4.5 },
];
const india = (pm: number) => {
  const h = pm >= 12 ? pm - 12 : pm;
  return `${Math.floor(h) || 12}:30 ${pm >= 12 ? "am" : "pm"}`;
};

export default function IrelandTime() {
  const [season, setSeason] = useState(0);
  const [day, setDay] = useState(1);
  const [hour, setHour] = useState(4);
  const s = SEASONS[season];
  const message = `Assalamu alaikum NoorPath. We live in Ireland. Could we have a lesson on ${DAYS[day]} at ${hour} pm Irish time (${s.offset})?`;
  return (
    <div className={css.planner}>
      <div className={css.board}>
        <div className={css.controls}>
          <div role="group" aria-label="Time of year" className={css.segment}>
            {SEASONS.map((x, i) => <button key={x.name} type="button" aria-pressed={i === season} onClick={() => setSeason(i)}>{x.name}</button>)}
          </div>
          <div role="group" aria-label="Day" className={css.days}>
            {DAYS.map((d, i) => <button key={d} type="button" aria-label={d} aria-pressed={i === day} onClick={() => setDay(i)}>{d.slice(0, 3)}</button>)}
          </div>
        </div>
        <div className={css.clocks} role="group" aria-label="Lesson time in Ireland">
          <p><strong>Ireland</strong><span>{s.offset}</span></p>
          <p><strong>India</strong><span>UTC+5:30</span></p>
          {HOURS.map((h) => (
            <button key={h} type="button" aria-pressed={h === hour} aria-label={`${h} pm in Ireland, ${india(h + s.ahead)} in India`} onClick={() => setHour(h)}>
              <strong>{h} pm</strong><span>{india(h + s.ahead)}</span>
            </button>
          ))}
        </div>
      </div>
      <div className={css.message}>
        <h3>Your message</h3>
        <p aria-live="polite">{message}</p>
        <WhatsAppLink href={`${CONTACT.whatsappUrl}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className={kit.solid}>
          <MessageCircle size={18} aria-hidden="true" /> Send on WhatsApp
        </WhatsAppLink>
      </div>
    </div>
  );
}
