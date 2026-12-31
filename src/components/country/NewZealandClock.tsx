"use client";

import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import AskPanel, { Choice } from "@/components/country/AskPanel";
import b from "./CountryBlocks.module.css";
import css from "./NewZealandCountryPage.module.css";

const SEASON = ["Summer (NZDT)", "Winter (NZST)"] as const;
const SLOTS = { "Before school, 7 am": 7, "After school, 4 pm": 16, "Evening, 7 pm": 19 } as const;
type Slot = keyof typeof SLOTS;
/** Hours behind New Zealand: London is UTC+0 in its winter and UTC+1 in its summer; Dubai is always UTC+4. */
const BEHIND = { "Summer (NZDT)": { London: 13, Dubai: 9 }, "Winter (NZST)": { London: 11, Dubai: 8 } } as const;

function at(hour: number, behind: number) {
  const h = hour - behind;
  const clock = (h + 24) % 24;
  return { clock, text: `${clock % 12 || 12} ${clock < 12 ? "am" : "pm"}`, day: h < 0 ? "the day before" : "same day" };
}

export default function NewZealandClock() {
  const [season, setSeason] = useState<(typeof SEASON)[number]>("Summer (NZDT)");
  const [slot, setSlot] = useState<Slot>("Before school, 7 am");
  const hour = SLOTS[slot];
  const zone = season.slice(8, 12);
  const rows = [
    { place: "Your home", city: "", ...at(hour, 0) },
    { place: "Tutor in Europe", city: "London time", ...at(hour, BEHIND[season].London) },
    { place: "Tutor in the Gulf", city: "Dubai time", ...at(hour, BEHIND[season].Dubai) },
  ];
  return (
    <div className={b.builder}>
      <div>
        <Choice label="Which lesson time?" options={Object.keys(SLOTS) as Slot[]} value={slot} onChange={setSlot} />
        <Choice label="Which season?" options={SEASON} value={season} onChange={setSeason} />
        <ul className={css.clocks} aria-live="polite">
          {rows.map((r) => {
            const light = r.clock >= 6 && r.clock < 19;
            const Icon = light ? Sun : Moon;
            return (
              <li key={r.place} data-light={light}>
                <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
                <h3>{r.place}</h3>
                <strong>{r.text}</strong>
                <span>{r.city ? `${r.city}, ${r.day}` : "New Zealand time"}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <AskPanel message={`Assalamu alaikum NoorPath. We live in New Zealand. Do you have a tutor for ${slot.split(", ")[0].toLowerCase()}, around ${slot.split(", ")[1]} ${zone}? Our second choice is: `} />
    </div>
  );
}
