import { BatteryCharging, CalendarClock, Repeat, Signal } from "lucide-react";
import { Builder, DayLine } from "@/components/country/CountryPickers";
import { Answer, Block, Close, GuideTitle, HeroMosaic, Icons, Ledger, Page, Times, Year, take, type P } from "@/components/country/CountryStory";

export default function SouthAfricaCountryPage(p: P) {
  const g = take(p.guide);
  return (
    <Page>
      <HeroMosaic p={p} zone="Lessons in South African time" photos={[{ name: "south-africa-bokaap", pos: "50% 60%" }, { name: "south-africa-mountain" }, { name: "south-africa-girl", pos: "50% 30%" }]} />
      <Answer p={p} kind="duo" />
      <GuideTitle p={p} />
      <Block s={g("south-africa-guide-madrassah")} lead="Keep madrassah. Use one lesson a week for the page your child finds hardest." more="Madrassah and online, in full" tone="tint">
        <Builder say="We live in South Africa. At madrassah our child finds {0} hardest. {1} would suit us, in South African time. Can we book the free trial?" questions={[
          { label: "What is hardest?", options: ["certain letters", "a Tajweed rule", "Hifz revision"], tips: { "certain letters": "Tell us which ones, and send the page number.", "a Tajweed rule": "The teacher uses it in real reading, not only as a rule.", "Hifz revision": "Old lessons are checked before new lines are added." } },
          { label: "Best time", options: ["After madrassah", "An evening", "A weekend morning"] },
        ]} />
      </Block>
      <Block s={g("south-africa-guide-power")} tone="dark" lead="A cut does not have to cost you a lesson." more="Load-shedding plans, in full">
        <Icons items={[
          { icon: CalendarClock, title: "Check", text: "Look at your area’s schedule first." },
          { icon: BatteryCharging, title: "Charge", text: "Device full, power for the router." },
          { icon: Signal, title: "Backup", text: "Mobile data ready to use." },
          { icon: Repeat, title: "Move", text: "Give 24 hours’ notice." },
        ]} />
      </Block>
      <Times p={p} lead="After madrassah, in the evening or on a weekend morning. The clocks never change here." extra={[{ s: g("south-africa-guide-time"), more: "Lesson times, in full" }]}>
        <DayLine place="South Africa" zone="South African time" start={3} parts={[
          { t: "School", h: "Morning", w: 1.6 },
          { t: "Madrassah", h: "Afternoon", w: 1.4 },
          { t: "Home and rest", h: "First", w: 1.1 },
          { t: "Lesson", h: "After madrassah", w: 1.5, ask: "on a weekday, after madrassah", note: "The hard page is still fresh in your child’s mind." },
          { t: "Evening", h: "After work", w: 1.3, ask: "in the evening", note: "The usual choice for teenagers and adults." },
          { t: "Weekend morning", h: "Sat or Sun", w: 1.4, ask: "on a weekend morning", note: "Quiet, with no school the same day." },
        ]} />
      </Times>
      <Block s={g("south-africa-guide-terms")} lead="Four terms, one steady lesson. Over the December break, keep one short revision lesson." more="Lessons through the school year">
        <Year first={0} bands={[{ from: 0, span: 3, label: "Term 1: set the weekly time" }, { from: 3, span: 3, label: "Term 2: keep it steady" }, { from: 6, span: 3, label: "Term 3: keep it steady" }, { from: 9, span: 2, label: "Term 4: lighter near exams" }, { from: 11, span: 1, label: "Break", kind: "rest" }]} />
      </Block>
      <Block s={g("south-africa-guide-hifz")} layout="side" tight lead="Yes. Use the lesson for what madrassah has no time for." more="Help with Hifz, in full">
        <Ledger rows={[["New lines", "Heard and corrected before they stick"], ["Old lessons", "Checked again, page by page"], ["Tajweed", "Repaired in what is already memorised"]]} />
      </Block>
      <Block s={g("south-africa-guide-adults")} layout="joined" photo="south-africa-adult" pos="70% 40%" lead="Yes. Start from the alphabet, come back after years away, or fix old habits in private." more="Lessons for adults, in full" ask={{ label: "Ask about adult lessons", say: "I live in South Africa and would like private adult lessons. My level and best evening time are:" }} />
      <Close p={p} g={g} final="row" />
    </Page>
  );
}
