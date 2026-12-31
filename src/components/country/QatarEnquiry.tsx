"use client";

import { useState } from "react";
import AskPanel, { Choice } from "@/components/country/AskPanel";
import b from "./CountryBlocks.module.css";

const WHO = ["Child 4 to 7", "Child 8 to 12", "Teenager", "Adult"] as const;
const LEVEL = ["New to the letters", "Reads slowly", "Reads well"] as const;
const GOAL = ["Read the Quran", "Improve Tajweed", "Memorise"] as const;
const WHEN = ["Weekday afternoon", "Weekday evening", "Friday", "Saturday"] as const;

export default function QatarEnquiry() {
  const [who, setWho] = useState<(typeof WHO)[number]>("Child 8 to 12");
  const [level, setLevel] = useState<(typeof LEVEL)[number]>("Reads slowly");
  const [goal, setGoal] = useState<(typeof GOAL)[number]>("Read the Quran");
  const [when, setWhen] = useState<(typeof WHEN)[number]>("Weekday afternoon");
  const message = `Assalamu alaikum NoorPath. We live in Qatar. Learner: ${who.toLowerCase()}. Now: ${level.toLowerCase()}. Goal: ${goal === "Read the Quran" ? "read the Quran" : goal === "Memorise" ? "memorise" : "improve Tajweed"}. Best time: ${when.replace("Weekday", "weekday")}, Qatar time. Which tutor and times do you have?`;
  return (
    <div className={b.builder}>
      <div>
        <Choice label="Who is learning?" options={WHO} value={who} onChange={setWho} />
        <Choice label="How do they read now?" options={LEVEL} value={level} onChange={setLevel} />
        <Choice label="What is the goal?" options={GOAL} value={goal} onChange={setGoal} />
        <Choice label="Which time suits you?" options={WHEN} value={when} onChange={setWhen} />
      </div>
      <AskPanel message={message} />
    </div>
  );
}
