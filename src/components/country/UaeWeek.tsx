"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";
import { CONTACT } from "@/lib/academyFacts";
import kit from "./CountryKit.module.css";
import css from "./UaeCountryPage.module.css";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const PARTS = ["Morning", "Afternoon", "Evening"];
/** What a normal UAE week leaves open: weekday mornings are school, Friday often ends early. */
const isSchool = (day: number, part: number) => day < 5 && part === 0;

export default function UaeWeek() {
  const [picked, setPicked] = useState<string[]>(["4-1", "5-0"]);
  const toggle = (id: string) => setPicked((now) => (now.includes(id) ? now.filter((x) => x !== id) : [...now, id].slice(-3)));
  const words = [...picked].sort().map((id) => {
    const [d, p] = id.split("-").map(Number);
    return `${DAYS[d]} ${PARTS[p].toLowerCase()}`;
  });
  const list = words.join(", ");
  return (
    <div>
      <div className={css.week} role="group" aria-label="Choose up to three lesson times in UAE time">
        <span aria-hidden="true" />
        {DAYS.map((d, i) => <b key={d} aria-hidden="true" className={i > 4 ? css.weekend : undefined}><span>{d.slice(0, 3)}</span></b>)}
        {PARTS.map((part, p) => (
          <div key={part} className={css.row}>
            <i aria-hidden="true">{part}</i>
            {DAYS.map((d, i) =>
              isSchool(i, p)
                ? <span key={d} className={css.school}><span>School</span></span>
                : <button key={d} type="button" aria-pressed={picked.includes(`${i}-${p}`)} aria-label={`${d} ${part.toLowerCase()}`} onClick={() => toggle(`${i}-${p}`)} />,
            )}
          </div>
        ))}
      </div>
      <div className={css.chosen}>
        <p aria-live="polite">{list ? <>Your times: <strong>{list}</strong></> : "Tap a time that suits your child."}</p>
        <WhatsAppLink href={`${CONTACT.whatsappUrl}?text=${encodeURIComponent(`Assalamu alaikum NoorPath. We live in the UAE. ${list ? `These times suit us (UAE time): ${list}. ` : ""}Which lesson times do you have?`)}`} target="_blank" rel="noopener noreferrer" className={kit.solid}>
          <MessageCircle size={18} aria-hidden="true" /> Send these times
        </WhatsAppLink>
      </div>
    </div>
  );
}
