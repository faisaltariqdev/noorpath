import { Letters, ZonePicker } from "@/components/country/CountryPickers";
import { Answer, Block, Checks, Close, GuideTitle, HeroArch, Ledger, Page, Times, Year, take, type P } from "@/components/country/CountryStory";

export default function SpainCountryPage(p: P) {
  const g = take(p.guide);
  return (
    <Page warm>
      <HeroArch p={p} zone="Mainland or Canary time" photos={[{ name: "spain-alhambra", pos: "50% 60%" }, { name: "spain-laspalmas", pos: "70% 50%" }]} />
      <Answer p={p} kind="photo" photo="spain-madrid" />
      <Times p={p} tone="tint" lead="Spain has two clocks. The Canary Islands are one hour behind all year. Tap yours and pick an hour." extra={[{ s: g("spain-schedule"), more: "Lesson times in Spain, in full" }, { s: g("spain-cities"), more: "Peninsula, Canaries, Ceuta and Melilla" }]}>
        <ZonePicker country="Spain" hours={[17, 18, 19, 20, 21]} zones={[{ name: "Mainland and Balearics", where: "Madrid, Barcelona, Valencia, Seville", shift: 0 }, { name: "Canary Islands", where: "Las Palmas, Tenerife", shift: -1 }]} />
      </Times>
      <GuideTitle p={p} />
      <Block s={g("spain-parent-problems")} lead="Find yours, and say it in your first message." more="Common problems and what to ask for">
        <Ledger rows={[["No children’s class nearby", "Ask for a live one-to-one time and a free trial"], ["A daughter needs a female teacher", "Say so in the first message"], ["Weeknights are full of clubs", "Ask for a weekend morning"], ["An adult is starting again", "Ask for a private beginner lesson"]]} />
      </Block>
      <Block s={g("spain-courses")} layout="side" tone="dark" lead="Spanish gives a head start with two sounds. Others are new." more="Arabic letters for Spanish speakers">
        <Letters label="Letter groups" groups={[
          { name: "A head start", letters: ["خ", "ر"], tip: "The j in “jamás” is close to the first. The rolled rr helps with the second." },
          { name: "New sounds", letters: ["ع", "ح"], tip: "These come from the throat. Give them the most repetition." },
          { name: "Easy to mix up", letters: ["س", "ص"], tip: "One is light and one is heavy. Practise them as a pair." },
        ]} />
      </Block>
      <Block s={g("spain-school-year")} lead="Set the time in September. Do less in exam weeks, not nothing." more="The Spanish school year, in full">
        <Year first={8} bands={[{ from: 0, span: 3, label: "Fix the weekly time" }, { from: 3, span: 1, label: "Break", kind: "rest" }, { from: 4, span: 3, label: "Steady lessons" }, { from: 7, span: 3, label: "Exam blocks: short revision", kind: "rest" }, { from: 10, span: 2, label: "Summer: one light lesson", kind: "light" }]} />
      </Block>
      <Block s={g("spain-female-tutors")} layout="joined" flip photo="spain-tutors" lead="Yes, you can ask for one. We confirm it with the match, before the trial." more="Female teachers, in full" ask={{ label: "Ask for a female teacher", say: "We live in Spain and would like a female teacher. Two times that suit us are:" }} />
      <Block s={g("spain-start")} layout="side" lead="Four short facts are enough for us to find a teacher." more="Your first message, in full">
        <Checks items={["Your city", "Your child’s age", "What they can read now", "Two times on a school day"]} />
      </Block>
      <Close p={p} g={g} final="centre" />
    </Page>
  );
}
