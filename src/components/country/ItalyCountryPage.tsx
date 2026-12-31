import { DayLine, Letters } from "@/components/country/CountryPickers";
import { Answer, Block, Close, GuideTitle, HeroPanel, Ledger, Page, Row, Times, take, type P } from "@/components/country/CountryStory";

export default function ItalyCountryPage(p: P) {
  const g = take(p.guide);
  return (
    <Page warm>
      <HeroPanel flip p={p} zone="Lessons in Italian time" photos={[{ name: "italy-cefalu", pos: "50% 55%" }]} />
      <Answer p={p} kind="photo" flip photo="italy-father" pos="60% 40%" />
      <GuideTitle p={p} />
      <Block s={g("italy-guide-letters")} layout="side" tone="dark" lead="“Pala” and “palla”. Your child already hears the difference, and that is what a shaddah asks for." more="Arabic letters for Italian speakers">
        <Letters label="Letter groups" groups={[
          { name: "Already easy", letters: ["لّ"], tip: "Hold the consonant, then let go. Italian double letters do the same." },
          { name: "A soft breath", letters: ["ه"], tip: "The letter h is silent in Italian, so this one can disappear. Practise it first." },
          { name: "A stronger breath", letters: ["ح"], tip: "From the middle of the throat. Try it after the soft one is clear." },
        ]} />
      </Block>
      <Times p={p} lead="Some schools teach on Saturday morning. Weekday afternoons and Sundays are the usual choices. Tap a gold part to ask for it." extra={[{ s: g("italy-guide-week"), more: "The Italian school week, in full" }]}>
        <DayLine place="Italy" zone="Italian time" start={2} parts={[
          { t: "School", h: "Until early afternoon", w: 1.8 },
          { t: "Lunch and rest", h: "First", w: 1.2 },
          { t: "Afternoon lesson", h: "After lunch", w: 1.5, ask: "on a weekday afternoon, after lunch and rest", note: "Many school days finish early, so the afternoon is free." },
          { t: "Early evening", h: "Longer school day", w: 1.4, ask: "in the early evening", note: "Better when your child’s school has a longer day." },
          { t: "Sunday", h: "Weekend", w: 1.2, ask: "on Sunday", note: "Safe if Saturday is a school morning." },
        ]} />
      </Times>
      <Block s={g("italy-guide-start")} tone="tint" lead="Find the learner on the left. The teacher checks it in the trial." more="Starting points, in full">
        <Ledger rows={[["Child new to Arabic", "Noorani Qaida"], ["Child who reads slowly", "Qaida revision, then Quran reading"], ["Fluent reader", "Tajweed or Hifz"], ["Adult beginner", "Private lessons from the alphabet"]]} />
      </Block>
      <Block s={g("italy-guide-summer")} layout="joined" photo="italy-harbour" lead="Italian summers are long. One short lesson a week saves your child from relearning letters in September." more="Lessons over the summer" ask={{ label: "Plan our summer lessons", say: "We live in Italy. We would like one short lesson a week over the summer. We will be away on these dates:" }} />
      <Block s={g("italy-guide-hifz")} layout="side" lead="When they read clearly and without stopping. Age alone does not decide it." more="Getting ready for Hifz">
        <Row steps={[{ from: "First", to: "Finish the Qaida", href: "/noorani-qaida" }, { from: "Then", to: "Read with confidence", href: "/learn-quran-online" }, { from: "Then", to: "Begin with short surahs", href: "/hifz-quran-online" }]} />
      </Block>
      <Close p={p} g={g} final="centre" />
    </Page>
  );
}
