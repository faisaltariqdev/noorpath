import { Gauge, House, Languages, UserRound } from "lucide-react";
import { Builder } from "@/components/country/CountryPickers";
import { Answer, Block, Checks, Close, GuideTitle, HeroFull, Icons, Page, Row, Times, Year, take, type P } from "@/components/country/CountryStory";

export default function TurkeyCountryPage(p: P) {
  const g = take(p.guide);
  return (
    <Page warm>
      <HeroFull p={p} zone="Lessons in Turkey time" photos={[{ name: "turkey-istanbul", pos: "60% 50%" }]} />
      <Answer p={p} kind="duo" />
      <GuideTitle p={p} />
      <Block s={g("turkey-guide-who")} layout="photo" photo="turkey-writing" lead="Turkey has a strong tradition of local courses. Online lessons fill a different need." more="Who these lessons suit, in full">
        <Checks items={["Children at international schools", "Families who use English at home", "Families who have just moved"]} />
      </Block>
      <Block s={g("turkey-guide-summer")} tone="tint" lead="A local course in summer, one online lesson a week the rest of the year. The next summer starts where the last one ended." more="Using both, in full">
        <Year first={8} bands={[{ from: 0, span: 9, label: "School year: one online lesson a week" }, { from: 9, span: 3, label: "Summer: local course with friends", kind: "rest" }]} />
      </Block>
      <Block s={g("turkey-guide-cities")} layout="joined" photo="turkey-ferry" lead="In Istanbul, Ankara or Izmir, skipping the journey can free an hour or more on a school day." more="Lessons and long commutes">
        <Checks items={["Starts on time, at home", "30 focused minutes", "Dinner and rest still fit"]} />
      </Block>
      <Times p={p} lead="Turkey does not change its clocks, so your lesson hour stays put. Pick a time." extra={[{ s: g("turkey-guide-time"), more: "Turkey time, in full" }]}>
        <Builder say="We live in Turkey. {0} would suit us, in Turkey time. The lesson is for {1}. Can we book the free trial?" questions={[
          { label: "Best time", options: ["A weekday afternoon", "An evening after work", "A weekend morning"], tips: { "A weekday afternoon": "Leave time for a snack and a short rest first.", "An evening after work": "The usual choice for adults.", "A weekend morning": "No traffic, no homework, no rush." } },
          { label: "Who is learning?", options: ["a child", "a teenager", "an adult"] },
        ]} />
      </Times>
      <Block s={g("turkey-guide-difference")} tone="dark" lead="The whole lesson is your child’s turn. Every line is heard and corrected." more="Lesson or course, in full">
        <Icons items={[
          { icon: UserRound, title: "One learner", text: "One teacher, live on video." },
          { icon: Gauge, title: "One pace", text: "Set for your child, not for a group." },
          { icon: Languages, title: "In English", text: "Clear explanations of each sound." },
          { icon: House, title: "At home", text: "No travel, and you can watch." },
        ]} />
      </Block>
      <Block s={g("turkey-guide-arrivals")} layout="side" lead="Start small. One short lesson at home is easier than finding a new class in your first weeks." more="New in Turkey, in full" ask={{ label: "Tell us when you arrived", say: "We have just moved to Turkey. Our child was learning in English before. We would like to restart with a short weekly lesson. Our city is:" }}>
        <Row steps={[{ from: "First", to: "Free trial and level check" }, { from: "Next", to: "One short weekly lesson" }, { from: "Later", to: "Add more when school settles" }]} />
      </Block>
      <Close p={p} g={g} final="centre" />
    </Page>
  );
}
