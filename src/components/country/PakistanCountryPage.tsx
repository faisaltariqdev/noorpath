import type { TrustpilotReview } from "@/data/trustpilotReviews";
import { BatteryCharging, CalendarClock, Headphones, Signal } from "lucide-react";
import { PageNav } from "@/components/country/CountryKit";
import { DayLine } from "@/components/country/CountryPickers";
import { Answer, Block, Close, Compare, GuideTitle, HeroSplit, Icons, Ledger, Page, Reviews, Stairs, Times, take, type P } from "@/components/country/CountryStory";

export default function PakistanCountryPage({ reviews, ...p }: P & { reviews: TrustpilotReview[] }) {
  const g = take(p.guide);
  return (
    <Page warm>
      <HeroSplit p={p} zone="Lessons in Pakistan time" photos={[{ name: "pakistan-gate", pos: "50% 70%" }, { name: "pakistan-laptop", pos: "60% 100%" }]} />
      <PageNav items={[{ href: "#pakistan-guide-start", label: "Where to start" }, { href: "#country-timezones-heading", label: "Times" }, { href: "#pakistan-guide-setup", label: "Power cuts" }, { href: "#pakistan-guide-progress", label: "Progress" }, { href: "#country-faq-heading", label: "Questions" }]} />
      <Answer p={p} kind="photo" flip photo="pakistan-hands" />
      <GuideTitle p={p} photo="pakistan-badshahi" pos="50% 70%" />
      <Block s={g("pakistan-guide-start")} lead="Do not rush from Qaida to the Mushaf. Find your child’s step." more="Nazra, Tajweed and Hifz, in full">
        <Stairs steps={[{ from: "Does not know the letters", to: "Noorani Qaida", href: "/noorani-qaida" }, { from: "Joins slowly or guesses", to: "Early Nazra", href: "/learn-quran-online" }, { from: "Reads, but with mistakes", to: "Nazra with Tajweed", href: "/learn-tajweed-online" }, { from: "Reads fluently", to: "Hifz", href: "/hifz-quran-online" }]} />
      </Block>
      <Block s={g("pakistan-guide-tutor")} tone="tint" lead="A Qari who comes home can be excellent. An online lesson suits you if these points matter." more="Qari sahib or online, in full">
        <Compare a={{ title: "Online, one to one", items: ["You choose the teacher", "You can watch every class", "Changing teacher is easy"] }} z={{ title: "Ask any teacher", items: ["What certificate do you hold?", "Who taught you?", "How will you correct my child?"] }} />
      </Block>
      <Times p={p} lead="Short lessons a few times a week work better than one long one. Tap a gold part to ask for it." extra={[{ s: g("pakistan-guide-schedule"), more: "Lessons around school and tuition" }]}>
        <DayLine place="Pakistan" zone="Pakistan time" start={2} parts={[
          { t: "School", h: "Morning", w: 1.6 },
          { t: "Lunch and rest", h: "Afternoon", w: 1.1 },
          { t: "Afternoon lesson", h: "After lunch", w: 1.4, ask: "in the afternoon, after school and lunch", note: "Before tuition starts, while your child is fresh." },
          { t: "Tuition", h: "Late afternoon", w: 1.1 },
          { t: "Early evening", h: "After tuition", w: 1.3, ask: "in the early evening", note: "A short lesson is enough after a long day." },
          { t: "Weekend morning", h: "Sat or Sun", w: 1.4, ask: "on a weekend morning", note: "The calmest hour in many homes." },
        ]} />
      </Times>
      <Block s={g("pakistan-guide-setup")} tone="dark" lead="Load-shedding happens. Plan for it, and the lesson still goes on." more="Setup and power cuts, in full">
        <Icons items={[
          { icon: BatteryCharging, title: "Charge first", text: "Keep a UPS or power bank ready if you can." },
          { icon: Signal, title: "Mobile data", text: "A backup when home internet drops." },
          { icon: Headphones, title: "Headphones", text: "Less noise, clearer letters." },
          { icon: CalendarClock, title: "Planned cut?", text: "Move the class with 24 hours’ notice." },
        ]} />
      </Block>
      <Block s={g("pakistan-guide-progress")} layout="side" lead="Record one hard page today. Record the same page after a month, then compare." more="Checking progress, in full">
        <Ledger rows={[["Fewer stops", "Reading flows from line to line"], ["Clear ح and ع", "Each letter from its own place"], ["Long vowels", "Held for the right length"]]} />
      </Block>
      <Reviews p={p} reviews={reviews} />
      <Close p={p} g={g} final="row" />
    </Page>
  );
}
