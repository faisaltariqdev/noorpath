import { Builder, DayLine, Letters } from "@/components/country/CountryPickers";
import { Answer, Block, Close, GuideTitle, HeroStage, Ledger, Page, Times, take, type P } from "@/components/country/CountryStory";

export default function SwitzerlandCountryPage(p: P) {
  const g = take(p.guide);
  return (
    <Page>
      <HeroStage p={p} zone="Lessons in Swiss time" photos={[{ name: "switzerland-alps", pos: "50% 62%" }]} />
      <Answer p={p} kind="photo" photo="switzerland-headset" pos="50% 30%" />
      <GuideTitle p={p} />
      <Block s={g("switzerland-guide-letters")} lead="Each Swiss language gives a different head start. Tap the one your child speaks." more="Swiss languages and Arabic letters" tone="dark">
        <Letters label="Your child’s language" groups={[
          { name: "Swiss German", letters: ["خ"], tip: "The strong Swiss “ch” is already close to this letter." },
          { name: "French", letters: ["غ", "ر"], tip: "The throaty French r is close to the first. The rolled one often needs work." },
          { name: "Italian", letters: ["ر"], tip: "The rolled r usually comes easily. Other sounds may need more time." },
        ]} />
      </Block>
      <Times p={p} lead="School days differ by canton. These three gaps suit most families." extra={[{ s: g("switzerland-guide-timing"), more: "Lessons and the Swiss school day" }]}>
        <DayLine place="Switzerland" zone="Swiss time" start={3} parts={[
          { t: "School", h: "Morning", w: 1.4 },
          { t: "Midday break", h: "Lunch", w: 1.4, ask: "in the midday break", note: "In many cantons the break is long enough for one short lesson." },
          { t: "School", h: "Afternoon", w: 1.2 },
          { t: "Wednesday afternoon", h: "Often free", w: 1.6, ask: "on Wednesday afternoon", note: "Often free for younger children. No homework is waiting." },
          { t: "Weekend morning", h: "Sat or Sun", w: 1.4, ask: "on a weekend morning", note: "Works well for teenagers with a full timetable." },
        ]} />
      </Times>
      <Block s={g("switzerland-guide-small-commune")} layout="joined" flip photo="switzerland-zurich" lead="Outside the big cities there may be no class at all. The same teacher can meet your child every week, with no journey." more="Lessons in small communes" />
      <Block s={g("switzerland-guide-holidays")} layout="side" lead="Sports week and holidays differ by canton. Tell us your dates early, and choose what to do." more="Holidays and sports weeks, in full">
        <Ledger rows={[["Going away", "Take the lesson with you"], ["Wrong day", "Move it with 24 hours’ notice"], ["Need a week off", "Tell us early, so we keep your time"]]} />
      </Block>
      <Block s={g("switzerland-guide-teens")} tone="tint" lead="Short, fixed and private. Build a message for your teenager." more="Lessons for teenagers, in full">
        <Builder say="We live in Switzerland. Our teenager would like to {0}. {1} would suit, in Swiss time. Can we book the free trial?" questions={[
          { label: "The goal", options: ["correct their Tajweed", "begin memorising", "start reading again"], tips: { "correct their Tajweed": "The teacher works on their own mistakes, with nobody listening.", "begin memorising": "Agree a small number of pages each month.", "start reading again": "Begin with familiar pages, then move on." } },
          { label: "Best time", options: ["An evening", "A weekend morning"] },
        ]} />
      </Block>
      <Close p={p} g={g} final="row" />
    </Page>
  );
}
