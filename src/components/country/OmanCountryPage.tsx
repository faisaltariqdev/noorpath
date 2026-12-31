import { BookOpen, Eye, Headphones, Laptop } from "lucide-react";
import { Builder } from "@/components/country/CountryPickers";
import { Answer, Block, Close, GuideTitle, HeroArch, Icons, Page, Row, Times, Week, take, type P } from "@/components/country/CountryStory";

export default function OmanCountryPage(p: P) {
  const g = take(p.guide);
  return (
    <Page warm>
      <HeroArch p={p} zone="Lessons in Oman time" photos={[{ name: "oman-mosque", pos: "62% 50%" }, { name: "oman-caps" }]} />
      <Answer p={p} kind="steps" />
      <Times p={p} tone="dark" lead="School runs Sunday to Thursday. The weekend is Friday and Saturday." extra={[{ s: g("oman-guide-week"), more: "The Omani school week, in full" }]}>
        <Week days={["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]} on={{ Mon: ["After school", "Before dinner"], Wed: ["Early evening", "Short lesson"], Fri: ["Morning", "Weekend"], Sat: ["Morning", "Weekend"] }} />
      </Times>
      <GuideTitle p={p} />
      <Block s={g("oman-guide-start")} lead="School Arabic and Quran reading are different skills. Tap what sounds like your child." more="Starting points, in full">
        <Builder say="We live in Oman. Our child {0}. We would like {1}. Can we book the free trial?" questions={[
          { label: "Your child", options: ["reads the Quran but makes mistakes", "speaks some Arabic but cannot read", "has no Arabic yet", "stopped a few years ago"], tips: {
            "reads the Quran but makes mistakes": "First month: short passages, corrected line by line.",
            "speaks some Arabic but cannot read": "First month: the Qaida, moving quickly through known sounds.",
            "has no Arabic yet": "First month: the Qaida from the first letter, in short lessons.",
            "stopped a few years ago": "First month: read familiar surahs again before anything new.",
          } },
          { label: "Best time", options: ["a school-day afternoon", "an early evening", "a Friday or Saturday morning"] },
        ]} />
      </Block>
      <Block s={g("oman-guide-fit")} layout="photo" flip tight photo="oman-laptop" lead="For families who want one teacher, one child and clear English, in Muscat or a smaller town." more="Who online lessons suit, in full" />
      <Block s={g("oman-guide-tutor")} tone="tint" lead="Give the teacher a difficult page. Then watch what happens at the first mistake." more="Checking a teacher, in full">
        <Row steps={[{ from: "The teacher", to: "Says the word once" }, { from: "Your child", to: "Repeats it" }, { from: "Together", to: "Reading goes on" }]} />
      </Block>
      <Block s={g("oman-guide-space")} layout="side" lead="Small things at home make each letter easier to hear." more="Your learning space, in full">
        <Icons items={[
          { icon: Laptop, title: "On a table", text: "A laptop or tablet, not a phone in the hand." },
          { icon: Headphones, title: "Headphones", text: "So the teacher hears each letter." },
          { icon: BookOpen, title: "Book open", text: "Qaida or Mushaf beside the screen." },
          { icon: Eye, title: "Shared room", text: "So a parent can see and hear." },
        ]} />
      </Block>
      <Block s={g("oman-guide-ramadan")} tight lead="Tell us your Ramadan and summer times early. One short lesson a week is better than a long gap." more="Ramadan and summer, in full" ask={{ label: "Share your Ramadan times", say: "We live in Oman. In Ramadan these lesson times would suit us, in Oman time:" }} />
      <Close p={p} g={g} final="row" />
    </Page>
  );
}
