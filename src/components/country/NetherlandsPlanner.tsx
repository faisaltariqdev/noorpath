"use client";

import { useState } from "react";
import AskPanel, { Choice } from "@/components/country/AskPanel";
import b from "./CountryBlocks.module.css";
import css from "./NetherlandsCountryPage.module.css";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const FULL = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const KIDS = ["1 child", "2 children", "3 children"] as const;
const STARTS = { "2 pm": 14, "4 pm": 16, "5 pm": 17, "6 pm": 18 } as const;
type Start = keyof typeof STARTS;
/** 30-minute lessons with ten minutes between them, so one device is enough. */
const clock = (start: number, minutes: number) => {
  const t = start * 60 + minutes;
  return `${Math.floor(t / 60) % 12 || 12}:${String(t % 60).padStart(2, "0")}`;
};

export default function NetherlandsPlanner() {
  const [day, setDay] = useState(2);
  const [kids, setKids] = useState<(typeof KIDS)[number]>("2 children");
  const [start, setStart] = useState<Start>("4 pm");
  const n = Number(kids[0]);
  const slots = Array.from({ length: n }, (_, i) => `${clock(STARTS[start], i * 40)} to ${clock(STARTS[start], i * 40 + 30)}`);
  const message = `Assalamu alaikum NoorPath. We live in the Netherlands. We would like ${n === 1 ? "a lesson" : `${n} lessons, one after the other,`} on ${FULL[day]} from ${start} Dutch time. ${n === 1 ? "My child is" : "My children are"} aged: `;
  return (
    <div className={b.builder}>
      <div>
        <div className={b.choice}>
          <h3>Which day?</h3>
          <div role="group" aria-label="Day" className={css.row}>
            {DAYS.map((d, i) => <button key={d} type="button" aria-label={FULL[i]} aria-pressed={i === day} onClick={() => setDay(i)}>{d}</button>)}
          </div>
          <p className={css.tip}>{day === 2 ? "Many primary schools finish early on Wednesday." : day > 4 ? "No school today, so a morning can work too." : "Leave 30 to 45 minutes after school for food and rest."}</p>
        </div>
        <Choice label="How many children?" options={KIDS} value={kids} onChange={setKids} />
        <Choice label="Start from" options={Object.keys(STARTS) as Start[]} value={start} onChange={setStart} />
        <ol className={css.slots} aria-live="polite">{slots.map((s, i) => <li key={i}><span>{n === 1 ? "Your child" : `Child ${i + 1}`}</span><strong>{s}</strong></li>)}</ol>
      </div>
      <AskPanel message={message} />
    </div>
  );
}
