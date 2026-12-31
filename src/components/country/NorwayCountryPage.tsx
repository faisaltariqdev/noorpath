import { Builder, Letters } from "@/components/country/CountryPickers";
import { Answer, Block, Checks, Close, GuideTitle, HeroPanel, Page, Row, Times, Week, take, type P } from "@/components/country/CountryStory";

export default function NorwayCountryPage(p: P) {
  const g = take(p.guide);
  return (
    <Page>
      <HeroPanel p={p} zone="Lessons in Norwegian time" photos={[{ name: "norway-bergen", pos: "50% 60%" }]} />
      <Answer p={p} kind="duo" />
      <GuideTitle p={p} />
      <Block s={g("norway-distance")} lead="Tap where you live. The advice changes with the distance." more="Lessons by region, in full">
        <Builder title="Your message" say="We live in Norway ({0}). We would like {1}. Can we book the free trial?" questions={[
          { label: "Where do you live?", options: ["Oslo area", "Bergen, Trondheim or Stavanger", "small town or island", "far north"], start: 2, tips: {
            "Oslo area": "Many families add one midweek lesson beside the weekend class.",
            "Bergen, Trondheim or Stavanger": "A fixed online lesson helps when the local class is full.",
            "small town or island": "The online lesson is the main one, with short daily practice.",
            "far north": "The online lesson is the main one, at the same clock time all year.",
          } },
          { label: "What do you need?", options: ["one main weekly lesson", "extra help beside a local class"] },
        ]} />
      </Block>
      <Block s={g("norway-light")} layout="joined" photo="norway-lofoten" pos="40% 50%" lead="Fix the lesson to the clock, not to a prayer. In Norway, Maghrib moves by many hours between winter and summer." more="Dark winters and light nights, in full">
        <Checks items={["Winter: a bright lamp beside the screen", "June: try a weekend morning", "Far north: follow your local prayer guidance"]} />
      </Block>
      <Times p={p} lead="Afternoons, early evenings and weekend mornings are the usual choices. If you go to the cabin on Saturdays, pick a weekday." extra={[{ s: g("norway-cabin"), more: "Cabin weekends and holidays" }]}>
        <Week days={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]} on={{ Tue: ["Early evening", "After school"], Wed: ["Early evening", "Safe from cabin trips"], Sun: ["Morning", "If you stay in town"] }} />
      </Times>
      <Block s={g("norway-letters")} layout="side" tone="dark" lead="Seven letters have no true match in Norwegian. One Norwegian habit helps." more="All the letter tips">
        <Letters label="Letter groups" groups={[
          { name: "From the throat", letters: ["ع", "ح", "غ"], tip: "None of these has a true match in Norwegian. Your teacher starts with one at a time." },
          { name: "Heavy letters", letters: ["ص", "ض", "ط", "ظ"], tip: "Say each one slowly beside its light partner, so your child hears the difference." },
          { name: "Long vowels", letters: ["ا", "و", "ي"], tip: "Children already hear “tak” and “takk”. Use the same idea to hold a long vowel." },
        ]} />
      </Block>
      <Block s={g("norway-first-month")} lead="Find the level, build the habit, then decide." more="The first month, in full">
        <Row steps={[{ from: "Week 1", to: "Find the level" }, { from: "Weeks 2 and 3", to: "Build the habit" }, { from: "Week 4", to: "Decide if time and teacher are right" }]} />
      </Block>
      <Block s={g("norway-english")} layout="photo" flip tight photo="norway-father" lead="Many older children will. For younger ones, sit beside them and keep these words by the screen." more="Learning with an English-speaking teacher">
        <Checks items={["Read, again, stop", "Longer", "Lips, tongue, throat"]} />
      </Block>
      <Close p={p} g={g} photo="norway-fjord" final="row" />
    </Page>
  );
}
