"use client";

import { useState } from "react";
import AskPanel from "@/components/country/AskPanel";
import b from "./CountryBlocks.module.css";
import css from "./KuwaitCountryPage.module.css";

const ASKS = [
  { topic: "Teaching", q: "Were the corrections clear, and could your child use them?", ask: "how the tutor corrects mistakes" },
  { topic: "Fit", q: "Did the pace suit your child?", ask: "a slower or faster pace, or another tutor" },
  { topic: "Routine", q: "Can you repeat this time and room each week?", ask: "a different lesson time" },
  { topic: "Decision", q: "Do you know the course, the price and the terms?", ask: "the course, the price and the terms" },
];

export default function KuwaitTrialCheck() {
  const [yes, setYes] = useState([true, true, false, false]);
  const left = ASKS.filter((_, i) => !yes[i]);
  const message = left.length
    ? `Assalamu alaikum NoorPath. We live in Kuwait and had a free lesson. Before we decide, we would like to talk about: ${left.map((x) => x.ask).join("; ")}.`
    : "Assalamu alaikum NoorPath. We live in Kuwait and our free lesson went well. We would like to fix a weekly time in Kuwait time.";
  return (
    <div className={b.builder}>
      <div>
        <ul className={css.asks}>
          {ASKS.map((x, i) => (
            <li key={x.topic}>
              <div><h3>{x.topic}</h3><p>{x.q}</p></div>
              <div role="group" aria-label={x.topic}>
                {[true, false].map((v) => (
                  <button key={String(v)} type="button" aria-pressed={yes[i] === v} onClick={() => setYes(yes.map((o, n) => (n === i ? v : o)))}>{v ? "Yes" : "Not yet"}</button>
                ))}
              </div>
            </li>
          ))}
        </ul>
        <p className={css.score} aria-live="polite"><strong>{4 - left.length} of 4</strong>{left.length ? "Ask about the rest before you pay." : "You have what you need to choose a plan."}</p>
      </div>
      <AskPanel message={message} title="Your next message" />
    </div>
  );
}
