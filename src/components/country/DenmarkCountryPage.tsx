import { DayLine, Letters } from "@/components/country/CountryPickers";
import { Answer, Block, Checks, Close, Compare, GuideTitle, HeroSplit, Ledger, Page, Times, take, type P } from "@/components/country/CountryStory";

export default function DenmarkCountryPage(p: P) {
  const g = take(p.guide);
  return (
    <Page>
      <HeroSplit p={p} zone="Lessons in Danish time" photos={[{ name: "denmark-nyhavn", pos: "50% 60%" }, { name: "denmark-homework", pos: "60% 40%" }]} />
      <Answer p={p} kind="steps" />
      <Times p={p} tone="tint" lead="After-school club fills the afternoon. Tap a gold part of the day to ask for it." extra={[{ s: g("denmark-sfo"), more: "Lessons and SFO, in full" }]}>
        <DayLine place="Denmark" zone="Danish time" start={3} parts={[
          { t: "School", h: "Morning", w: 1.6 },
          { t: "SFO", h: "Afternoon", w: 1.5 },
          { t: "Home and food", h: "Evening", w: 1.1 },
          { t: "Lesson", h: "After food", w: 1.3, ask: "in the early evening, after food", note: "Calmer than squeezing a lesson in on the way home." },
          { t: "Saturday morning", h: "Weekend", w: 1.4, ask: "on Saturday morning", note: "Children are rested and no homework is waiting." },
          { t: "Sunday morning", h: "Weekend", w: 1.4, ask: "on Sunday morning", note: "Good when sport or music fills the weekdays." },
        ]} />
      </Times>
      <GuideTitle p={p} />
      <Block s={g("denmark-language")} layout="photo" photo="denmark-writing" lead="Our students in Denmark learn in English. You can also ask for Urdu or Arabic." more="More about lesson language">
        <Ledger rows={[["The Quran", "Always read in Arabic"], ["The teacher explains in", "English, Urdu or Arabic"], ["Child new to English?", "Sit beside them for the first lessons"]]} />
      </Block>
      <Block s={g("denmark-letters")} layout="side" tone="dark" lead="Some Arabic sounds are new for a Danish speaker. Taking longer on them is normal." more="All the letter tips">
        <Letters label="Letter groups" groups={[
          { name: "From the throat", letters: ["ع", "ح"], tip: "Danish has no match for these two. They need the most time and the most repeating." },
          { name: "Heavy letters", letters: ["ص", "ض"], tip: "Danish does not use heavy letters in the same way. Practise them slowly, one at a time." },
          { name: "A head start", letters: ["ذ"], tip: "The soft d at the end of the Danish word “mad” is close to this one." },
        ]} />
      </Block>
      <Block s={g("denmark-mosque-or-online")} lead="You can use both. Pick two different days, so your child practises twice." more="Compare them in full">
        <Compare a={{ title: "Online, one to one", items: ["The whole lesson is your child’s turn", "No extra trip after SFO", "English, Urdu or Arabic"] }} z={{ title: "Local mosque class", items: ["Friends to learn with", "A link with the community", "Time is shared with the class"] }} />
      </Block>
      <Block s={g("denmark-check")} layout="joined" photo="denmark-aarhus" lead="Sit in the room and look for four things." more="The full trial checklist" ask={{ label: "Ask us these questions", say: "We live in Denmark. Before the trial, please tell us who would teach our child, what certificate they hold, and the lesson time in Danish time." }}>
        <Checks items={["Mistakes are corrected calmly", "The time is given in Danish time", "The same teacher comes every week", "A female tutor is confirmed, if you asked"]} />
      </Block>
      <Close p={p} g={g} final="row" />
    </Page>
  );
}
