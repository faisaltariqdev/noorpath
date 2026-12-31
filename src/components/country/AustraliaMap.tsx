"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";
import { CONTACT } from "@/lib/academyFacts";
import kit from "./CountryKit.module.css";
import css from "./AustraliaCountryPage.module.css";

/** Hours behind Sydney in winter (standard time) and summer (daylight saving), from the state table in the guide. */
const STATES = [
  { id: "wa", short: "WA", name: "Western Australia", winter: 2, summer: 3, zone: "AWST" },
  { id: "nt", short: "NT", name: "Northern Territory", winter: 0.5, summer: 1.5, zone: "ACST" },
  { id: "sa", short: "SA", name: "South Australia", winter: 0.5, summer: 0.5, zone: "ACST / ACDT" },
  { id: "qld", short: "QLD", name: "Queensland", winter: 0, summer: 1, zone: "AEST" },
  { id: "nsw", short: "NSW", name: "New South Wales", winter: 0, summer: 0, zone: "AEST / AEDT" },
  { id: "act", short: "ACT", name: "the ACT", winter: 0, summer: 0, zone: "AEST / AEDT" },
  { id: "vic", short: "VIC", name: "Victoria", winter: 0, summer: 0, zone: "AEST / AEDT" },
  { id: "tas", short: "TAS", name: "Tasmania", winter: 0, summer: 0, zone: "AEST / AEDT" },
];
type Season = "winter" | "summer";
/** 6:00 pm in Sydney, read in another state. */
const at = (behind: number) => {
  const h = 6 - behind;
  return `${Math.floor(h)}:${h % 1 ? "30" : "00"} pm`;
};

export default function AustraliaMap() {
  const [season, setSeason] = useState<Season>("summer");
  const [picked, setPicked] = useState(4);
  const s = STATES[picked];
  const changes = s.zone.includes("/");
  return (
    <div className={css.mapGrid}>
      <div className={css.map} role="group" aria-label="Choose your state or territory">
        {STATES.map((x, i) => (
          <button key={x.id} type="button" className={css[x.id]} aria-pressed={i === picked} aria-label={`${x.name}, ${at(x[season])}`} onClick={() => setPicked(i)}>
            <b>{x.short}</b><span>{at(x[season])}</span>
          </button>
        ))}
      </div>
      <div className={css.reading}>
        <div className={css.season} role="group" aria-label="Time of year">
          {(["summer", "winter"] as const).map((v) => <button key={v} type="button" aria-pressed={v === season} onClick={() => setSeason(v)}>{v === "summer" ? "Summer" : "Winter"}</button>)}
        </div>
        <p>When it is 6:00 pm in Sydney, the map shows the time in every state. Tap yours.</p>
        <p aria-live="polite" className={css.big}><strong>{at(s[season])}</strong> in {s.name}</p>
        <p>{changes ? "The clock moves in April and October here." : "The clock never moves here."}</p>
        <WhatsAppLink href={`${CONTACT.whatsappUrl}?text=${encodeURIComponent(`Assalamu alaikum NoorPath. We live in ${s.name}, Australia. Which lesson times do you have in our local time?`)}`} target="_blank" rel="noopener noreferrer" className={kit.solid}>
          <MessageCircle size={18} aria-hidden="true" /> Ask for times in {s.short}
        </WhatsAppLink>
      </div>
    </div>
  );
}
