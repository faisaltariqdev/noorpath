import Link from "next/link";
import WhatsAppLink from "@/components/WhatsAppLink";
import { STARTING_POINTS } from "@/data/startingPoints";
import { CONTACT } from "@/lib/academyFacts";

export default function LessonFinder() {
  return (
    <section id="starting-point" aria-labelledby="starting-point-heading" style={{ padding: "clamp(30px,5vw,64px) 16px", background: "var(--ivory)", scrollMarginTop: 90 }}>
      <div className="max-w-[1040px] mx-auto grid md:grid-cols-5 gap-8">
        <div className="md:col-span-2">
          <span className="section-eyebrow">Choosing a lesson</span>
          <h2 id="starting-point-heading" className="section-title">Where should we start?</h2>
          <p style={{ lineHeight: 1.75, color: "var(--slate)" }}>Pick the sentence that sounds like you. Try the activity at home, or use the question to tell a NoorPath tutor what you need help with.</p>
        </div>
        <div className="md:col-span-3 space-y-3">
          {STARTING_POINTS.map(({question, action, lesson, href, request}) => (
            <details key={href} name="lesson-finder" className="rounded-2xl bg-white border border-emerald-900/15">
              <summary className="cursor-pointer p-5 font-bold text-emerald-950">{question}</summary>
              <div className="px-5 pb-5">
                <p className="leading-7 text-slate-700">{action}</p>
                <Link className="block py-3 font-semibold text-emerald-800 underline underline-offset-4" href={href}>{lesson}</Link>
                <WhatsAppLink className="inline-block rounded-xl px-4 py-3 bg-emerald-900 text-white font-bold text-sm" href={CONTACT.whatsappUrl + "?text=" + encodeURIComponent("Assalamu alaikum NoorPath. " + request)}>Ask about this on WhatsApp →</WhatsAppLink>
                <p className="mt-2 text-xs text-slate-600">You can edit the message before sending.</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
