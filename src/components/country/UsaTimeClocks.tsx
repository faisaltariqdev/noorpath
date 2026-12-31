"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";
import { CONTACT } from "@/lib/academyFacts";
import kit from "./CountryKit.module.css";
import css from "./UsaCountryPage.module.css";

const ZONES = [
  { name: "Pacific", short: "PT", behind: 3, places: "California, Washington" },
  { name: "Mountain", short: "MT", behind: 2, places: "Colorado, Utah" },
  { name: "Central", short: "CT", behind: 1, places: "Texas, Illinois (mostly)" },
  { name: "Eastern", short: "ET", behind: 0, places: "New York, Georgia" },
];
/** Eastern times from the guide table, as hours after noon. */
const MOMENTS = [4.5, 6, 7.5, 9];
const text = (h: number) => `${Math.floor(h)}:${h % 1 ? "30" : "00"} pm`;

function Face({ hour }: { hour: number }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="47" />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1="50" y1="8" x2="50" y2={i % 3 ? 12 : 16} transform={`rotate(${i * 30} 50 50)`} />)}
      <line className={css.hourHand} x1="50" y1="54" x2="50" y2="28" style={{ transform: `rotate(${hour * 30}deg)` }} />
      <line className={css.minuteHand} x1="50" y1="56" x2="50" y2="17" style={{ transform: `rotate(${hour * 360}deg)` }} />
    </svg>
  );
}

export default function UsaTimeClocks() {
  const [zone, setZone] = useState(3);
  const [moment, setMoment] = useState(1);
  const mine = ZONES[zone];
  const time = text(MOMENTS[moment] - mine.behind);
  return (
    <div>
      <p id="usa-clock-help">Tap your time zone. Then pick a time.</p>
      <div className={css.faces} role="group" aria-labelledby="usa-clock-help">
        {ZONES.map((z, i) => (
          <button key={z.short} type="button" aria-pressed={i === zone} onClick={() => setZone(i)}>
            <Face hour={MOMENTS[moment] - z.behind} />
            <strong>{text(MOMENTS[moment] - z.behind)}</strong>
            <span>{z.name} ({z.short})</span>
            <small>{z.places}</small>
          </button>
        ))}
      </div>
      <div className={css.pickTime}>
        <div role="group" aria-label={`Lesson time in ${mine.name} time`}>
          {MOMENTS.map((m, i) => <button key={m} type="button" aria-pressed={i === moment} onClick={() => setMoment(i)}>{text(m - mine.behind)}</button>)}
        </div>
        <WhatsAppLink href={`${CONTACT.whatsappUrl}?text=${encodeURIComponent(`Assalamu alaikum NoorPath. I am in the USA, ${mine.name} time (${mine.short}). Could we try a lesson at ${time} ${mine.short}?`)}`} target="_blank" rel="noopener noreferrer" className={kit.solid}>
          <MessageCircle size={18} aria-hidden="true" /> <span aria-live="polite">Ask for {time} {mine.short}</span>
        </WhatsAppLink>
      </div>
    </div>
  );
}
