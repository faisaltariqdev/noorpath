import { House, Laptop, Smartphone, Users } from "lucide-react";
import { Builder, Letters } from "@/components/country/CountryPickers";
import { Answer, Block, Checks, Close, GuideTitle, HeroMosaic, Icons, Page, Row, Times, take, type P } from "@/components/country/CountryStory";

export default function IndiaCountryPage(p: P) {
  const g = take(p.guide);
  return (
    <Page warm>
      <HeroMosaic p={p} zone="Lessons in IST" photos={[{ name: "india-charminar", pos: "50% 60%" }, { name: "india-mumbai", pos: "50% 70%" }, { name: "india-boy" }]} />
      <Answer p={p} kind="duo" />
      <GuideTitle p={p} />
      <Block s={g("india-courses")} layout="side" tone="dark" lead="In Urdu these letters sound the same. In the Quran they do not. That is why a good reader can still make mistakes." more="Fixing Urdu habits, in full">
        <Letters label="Letter groups" groups={[
          { name: "The s group", letters: ["ث", "س", "ص"], tip: "Usually one sound in Urdu, three different sounds in the Quran. Practise them in pairs." },
          { name: "The z group", letters: ["ذ", "ز", "ض", "ظ"], tip: "Usually one sound in Urdu, four different sounds in the Quran. It is a repair, not a restart." },
        ]} />
      </Block>
      <Block s={g("india-fit")} lead="Many families keep the maktab and add an online lesson. Compare how long your child reads aloud while someone listens." more="Compare all four, in full">
        <Icons items={[
          { icon: Users, title: "Local maktab", text: "Good if your child enjoys a group." },
          { icon: House, title: "Home tutor", text: "Good if a reliable one lives nearby." },
          { icon: Laptop, title: "Live online lesson", text: "One-to-one time with no travel." },
          { icon: Smartphone, title: "App or video", text: "Extra practice for good readers." },
        ]} />
      </Block>
      <Times p={p} tone="tint" lead="After school and tuition, or a weekend morning. India never changes its clocks, so the hour stays the same." extra={[{ s: g("india-schedule"), more: "School days and exam weeks, in full" }]}>
        <Builder say="We live in India. The learner is {0}. {1} would suit us, in IST. We would like lessons in {2}. Can we book the free trial?" questions={[
          { label: "Who is learning?", options: ["a younger child", "a teenager", "an adult"] },
          { label: "Best time", options: ["Early evening", "After Isha", "Sunday morning"], tips: { "Early evening": "Younger children focus better before they are tired.", "After Isha": "Useful when tuition ends late.", "Sunday morning": "The most reliable choice in exam season." } },
          { label: "Lesson language", options: ["English", "Urdu, if a tutor is free"] },
        ]} />
      </Times>
      <Block s={g("india-female-tutor")} layout="joined" flip photo="india-woman" lead="Yes. Sisters and daughters can ask for a female teacher. We confirm her and the IST time after matching." more="Female teachers, in full" ask={{ label: "Ask for a female teacher", say: "We live in India and would like a female teacher. Two times that suit us, in IST, are:" }} />
      <Block s={g("india-30-days")} lead="Do less in exam weeks, not nothing. One short lesson is easier to build on than a three-month gap." more="Board exam years, in full">
        <Row steps={[{ from: "Start of term", to: "Share the exam dates" }, { from: "Exam weeks", to: "Only revise known pages" }, { from: "After results", to: "Back to the normal plan" }]} />
      </Block>
      <Block s={g("india-safety")} layout="side" tight lead="In a joint family, make one adult the lesson person." more="The first month, in full">
        <Checks items={["The same teacher comes each week", "Your child reads more than they listen", "Corrections are kind"]} />
      </Block>
      <Close p={p} g={g} final="centre" />
    </Page>
  );
}
