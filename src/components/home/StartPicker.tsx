"use client";
import { useState } from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";
import { STARTING_POINTS } from "@/data/startingPoints";
import { whatsappHref } from "@/lib/whatsappHref";
import css from "./Home.module.css";

/** Pick the sentence that fits; the matching activity opens beside it. Every answer stays in the page. */
export default function StartPicker() {
  const [at, setAt] = useState(0);
  return (
    <div className={css.picker}>
      <div role="group" aria-labelledby="starting-point-heading">
        {STARTING_POINTS.map((c, i) => <button key={c.href} type="button" aria-pressed={i === at} aria-controls={`start-${i}`} onClick={() => setAt(i)}>{c.question}</button>)}
      </div>
      <div className={css.answers} aria-live="polite">
        {STARTING_POINTS.map((c, i) => (
          <div key={c.href} id={`start-${i}`} data-on={i === at || undefined}>
            <h3>Try this at home</h3>
            <p>{c.action}</p>
            <Link href={c.href}>{c.lesson}</Link>
            <WhatsAppLink className={css.gold} href={whatsappHref("Assalamu alaikum NoorPath. " + c.request)}><MessageCircle size={18} aria-hidden="true" /> Ask about this on WhatsApp</WhatsAppLink>
            <small>You can edit the message before sending.</small>
          </div>
        ))}
      </div>
    </div>
  );
}
