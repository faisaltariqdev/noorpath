"use client";

import { MessageCircle } from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";
import { whatsappHref } from "@/lib/whatsappHref";
import b from "./CountryBlocks.module.css";

/** The message a parent is about to send, with the button that opens it in WhatsApp. */
export default function AskPanel({ message, title = "Your message" }: { message: string; title?: string }) {
  return (
    <div className={b.message}>
      <h3>{title}</h3>
      <p aria-live="polite">{message}</p>
      <WhatsAppLink href={whatsappHref(message)} target="_blank" rel="noopener noreferrer" className={b.send}>
        <MessageCircle size={18} aria-hidden="true" /> Send on WhatsApp
      </WhatsAppLink>
    </div>
  );
}

/** One question answered by tapping a single option. */
export function Choice<T extends string>({ label, options, value, onChange }: { label: string; options: readonly T[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className={b.choice}>
      <h3>{label}</h3>
      <div role="group" aria-label={label}>
        {options.map((o) => <button key={o} type="button" aria-pressed={o === value} onClick={() => onChange(o)}>{o}</button>)}
      </div>
    </div>
  );
}
