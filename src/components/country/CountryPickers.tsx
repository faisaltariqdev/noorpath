"use client";

import { useState, type CSSProperties } from "react";
import { MessageCircle } from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";
import AskPanel, { Choice } from "@/components/country/AskPanel";
import { whatsappHref } from "@/lib/whatsappHref";
import b from "./CountryBlocks.module.css";
import css from "./CountryStory.module.css";

const hello = "Assalamu alaikum NoorPath.";

/** Tap an answer to each question; the message writes itself. `say` uses {0}, {1}… for the answers. */
export function Builder({ questions, say, title }: {
  questions: { label: string; options: readonly string[]; start?: number; tips?: Record<string, string> }[];
  say: string;
  title?: string;
}) {
  const [picked, setPicked] = useState(() => questions.map((q) => q.options[q.start ?? 0]));
  const message = `${hello} ${say.replace(/\{(\d)\}/g, (_, i) => picked[Number(i)])}`;
  return (
    <div className={b.builder}>
      <div>
        {questions.map((q, i) => (
          <div key={q.label} className={css.question}>
            <Choice label={q.label} options={q.options} value={picked[i]} onChange={(v) => setPicked(picked.map((x, k) => (k === i ? v : x)))} />
            {q.tips && <p className={css.tip} aria-live="polite">{q.tips[picked[i]] ?? ""}</p>}
          </div>
        ))}
      </div>
      <AskPanel message={message} title={title} />
    </div>
  );
}

/** A child's day as one line. Free parts can be tapped to ask for that time. */
export function DayLine({ parts, place, zone, start }: {
  parts: { t: string; h: string; w?: number; note?: string; ask?: string }[];
  place: string;
  zone: string;
  start: number;
}) {
  const [on, setOn] = useState(start);
  const cur = parts[on];
  return (
    <div className={css.day}>
      <ol style={{ "--parts": parts.map((p) => `${p.w ?? 1}fr`).join(" ") } as CSSProperties}>
        {parts.map((p, i) => (
          <li key={p.t} data-free={p.ask ? true : undefined} data-on={i === on || undefined}>
            {p.ask
              ? <button type="button" aria-pressed={i === on} onClick={() => setOn(i)}><small>{p.h}</small><strong>{p.t}</strong></button>
              : <div><small>{p.h}</small><strong>{p.t}</strong></div>}
          </li>
        ))}
      </ol>
      <div className={css.dayAsk}>
        <p aria-live="polite"><strong>{cur.t}.</strong> {cur.note}</p>
        <WhatsAppLink href={whatsappHref(`${hello} We live in ${place}. A lesson ${cur.ask} would suit us, in ${zone}. My child's age is: `)} target="_blank" rel="noopener noreferrer" className={b.send}>
          <MessageCircle size={18} aria-hidden="true" /> Ask for this time
        </WhatsAppLink>
      </div>
    </div>
  );
}

const twelve = (h: number) => `${((h + 11) % 12) + 1} ${h % 24 >= 12 ? "pm" : "am"}`;

/** Countries with more than one clock: tap yours, pick an hour, see every zone at once. */
export function ZonePicker({ zones, hours, country }: { zones: { name: string; where: string; shift: number }[]; hours: number[]; country: string }) {
  const [zone, setZone] = useState(0);
  const [hour, setHour] = useState(hours[1]);
  const z = zones[zone];
  return (
    <div className={css.zones}>
      <h3>Where do you live?</h3>
      <div className={css.zoneRow} role="group" aria-label="Your part of the country">
        {zones.map((x, i) => (
          <button key={x.name} type="button" aria-pressed={i === zone} onClick={() => setZone(i)}>
            <strong aria-live="polite">{twelve(hour + x.shift - z.shift)}</strong><span>{x.name}</span><small>{x.where}</small>
          </button>
        ))}
      </div>
      <div className={css.zoneAsk}>
        <Choice label="Lesson starts, your time" options={hours.map(twelve)} value={twelve(hour)} onChange={(v) => setHour(hours.find((h) => twelve(h) === v) ?? hour)} />
        <WhatsAppLink href={whatsappHref(`${hello} We live in ${country} (${z.name}). We would like a lesson at ${twelve(hour)} our time. Do you have a teacher free? `)} target="_blank" rel="noopener noreferrer" className={b.send}>
          <MessageCircle size={18} aria-hidden="true" /> Ask for {twelve(hour)}, {z.name}
        </WhatsAppLink>
      </div>
    </div>
  );
}

/** Daylight on the longest and shortest days, with the lesson fixed to the clock. */
export function SeasonPicker({ city, winter, summer, place, zone }: { city: string; winter: [number, number]; summer: [number, number]; place: string; zone: string }) {
  const [season, setSeason] = useState<"Winter" | "Summer">("Winter");
  const [hour, setHour] = useState(17);
  const [from, to] = season === "Winter" ? winter : summer;
  const pc = (h: number) => `${((h - 6) / 18) * 100}%`;
  const light = to > hour;
  return (
    <div className={css.season}>
      <div className={css.seasonTop}>
        <Choice label="Season" options={["Winter", "Summer"] as const} value={season} onChange={setSeason} />
        <Choice label="Lesson time" options={["4 pm", "5 pm", "6 pm", "7 pm"] as const} value={`${hour - 12} pm` as "5 pm"} onChange={(v) => setHour(Number(v[0]) + 12)} />
      </div>
      <div className={css.sky} aria-hidden="true">
        <i style={{ left: pc(Math.max(6, from)), right: `calc(100% - ${pc(Math.min(24, to))})` }} />
        <b style={{ left: pc(hour) }}><span>Lesson</span></b>
      </div>
      <ol className={css.hours} aria-hidden="true">{["6 am", "9 am", "12 pm", "3 pm", "6 pm", "9 pm"].map((h) => <li key={h}>{h}</li>)}</ol>
      <div className={css.dayAsk}>
        <p aria-live="polite"><strong>{light ? "Still light outside." : "Already dark outside."}</strong> {light ? "Children want to play. Keep the lesson short and at the same time each week." : "Turn on a bright lamp beside the screen and start with something easy."} <small>Daylight shown for {city}, about 21 {season === "Winter" ? "December" : "June"}.</small></p>
        <WhatsAppLink href={whatsappHref(`${hello} We live in ${place}. We would like a lesson at ${hour - 12} pm ${zone} in ${season.toLowerCase()}. My child's age is: `)} target="_blank" rel="noopener noreferrer" className={b.send}>
          <MessageCircle size={18} aria-hidden="true" /> Ask for {hour - 12} pm
        </WhatsAppLink>
      </div>
    </div>
  );
}

/** Letters that need care, shown large. Tap a group to see what to do. */
export function Letters({ groups, label }: { groups: { name: string; letters: string[]; tip: string }[]; label: string }) {
  const [on, setOn] = useState(0);
  const g = groups[on];
  return (
    <div className={css.letters}>
      <div role="group" aria-label={label} className={css.letterTabs}>
        {groups.map((x, i) => <button key={x.name} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>{x.name}</button>)}
      </div>
      <div className={css.letterStage}>
        <ul lang="ar" dir="rtl">{g.letters.map((l) => <li key={l}>{l}</li>)}</ul>
        <p aria-live="polite">{g.tip}</p>
      </div>
    </div>
  );
}
