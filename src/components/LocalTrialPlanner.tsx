import Link from "next/link";
import WhatsAppLink from "@/components/WhatsAppLink";
import { CONTACT, TRIAL } from "@/lib/academyFacts";

export default function LocalTrialPlanner({ country, timezone }: { country: string; timezone: string }) {
  const slots = [
    ["Weekday after school", "a weekday after school, between 4 pm and 6 pm"],
    ["Evening", "an evening between 6 pm and 8 pm"],
    ["Weekend morning", "a weekend morning between 9 am and 11 am"],
  ];
  return (
    <div className="content-card my-6" lang="en">
      <h3 className="font-bold text-xl mb-3">Which time could you keep each week?</h3>
      <p className="text-sm leading-6 mb-3">
        Choose a starting point for a {TRIAL.durationMinutes}-minute trial in {country}. These are examples in local time ({timezone}).
        Add your city and a backup day in WhatsApp. A tutor needs to confirm the slot before you make plans.
      </p>
      <div className="flex flex-wrap gap-2">
        {slots.map(([label, window]) => (
          <WhatsAppLink key={label} className="inline-flex min-h-11 items-center rounded-xl bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-900 border border-emerald-800/20"
            href={CONTACT.whatsappUrl + "?text=" + encodeURIComponent("Assalamu alaikum NoorPath. I am in " + country + " and would like to try " + window + " local time. Which times could we keep for regular lessons?")}>
            {label} ↗
          </WhatsAppLink>
        ))}
      </div>
      <p className="mt-3 text-sm leading-6">Each option opens a draft. Prefer a form? <Link className="underline text-emerald-800" href="/free-quran-classes-online">Request a trial online</Link>.</p>
    </div>
  );
}
