"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";
import { CONTACT } from "@/lib/academyFacts";
import kit from "./CountryKit.module.css";
import css from "./CanadaCountryPage.module.css";

/** UTC offsets in winter and summer, west to east, matching the zone notes in countryMarkets. */
const ZONES = [
  { place: "British Columbia", note: "most of it", winter: -7, summer: -7 },
  { place: "Alberta", note: "and N.W.T.", winter: -6, summer: -6 },
  { place: "Manitoba", note: "all of it", winter: -5, summer: -5 },
  { place: "Ontario, Quebec", note: "most of both", winter: -5, summer: -4 },
  { place: "Nova Scotia, N.B.", note: "and P.E.I.", winter: -4, summer: -3 },
  { place: "Newfoundland", note: "half an hour later", winter: -3.5, summer: -2.5 },
];
const SEASONS = ["winter", "summer"] as const;
type Season = (typeof SEASONS)[number];
/** 6:00 pm in Toronto, read in another zone. */
const at = (i: number, s: Season) => {
  const h = 6 + ZONES[i][s] - ZONES[3][s];
  return `${Math.floor(h)}:${h % 1 ? "30" : "00"} pm`;
};

export default function CanadaClocks() {
  const [season, setSeason] = useState<Season>("winter");
  const [picked, setPicked] = useState(3);
  const place = ZONES[picked].place;
  return (
    <div>
      <div className={css.season} role="group" aria-label="Time of year">
        {SEASONS.map((s) => <button key={s} type="button" aria-pressed={s === season} onClick={() => setSeason(s)}>{s === "winter" ? "Winter" : "Summer"}</button>)}
      </div>
      <p id="canada-zone-help">When it is 6:00 pm in Toronto, it is this time across Canada. Tap your province.</p>
      <div className={css.line} role="group" aria-labelledby="canada-zone-help">
        {ZONES.map((z, i) => {
          const fixed = z.winter === z.summer;
          return (
            <button key={z.place} type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>
              <strong>{at(i, season)}</strong>
              <span>{z.place}</span>
              <small>{z.note}</small>
              <em className={fixed ? css.fixed : undefined}>{fixed ? "Clock stays the same" : "Clock changes"}</em>
            </button>
          );
        })}
      </div>
      <WhatsAppLink href={`${CONTACT.whatsappUrl}?text=${encodeURIComponent(`Assalamu alaikum NoorPath. We live in Canada (${place}). Which lesson times do you have in our local time?`)}`} target="_blank" rel="noopener noreferrer" className={kit.solid}>
        <MessageCircle size={18} aria-hidden="true" /> <span aria-live="polite">Ask for times in {place}</span>
      </WhatsAppLink>
    </div>
  );
}
