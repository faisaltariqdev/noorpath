import { BatteryCharging, Headphones, Signal } from "lucide-react";
import { Builder, Letters } from "@/components/country/CountryPickers";
import { Answer, Block, Close, GuideTitle, HeroPanel, Icons, Page, Row, Times, Week, take, type P } from "@/components/country/CountryStory";

export default function BangladeshCountryPage(p: P) {
  const g = take(p.guide);
  return (
    <Page>
      <HeroPanel p={p} zone="Lessons in Bangladesh time" photos={[{ name: "bangladesh-boat", pos: "50% 100%" }]} />
      <Answer p={p} kind="photo" photo="bangladesh-lesson" />
      <GuideTitle p={p} />
      <Block s={g("bangladesh-guide-letters")} tone="dark" lead="In Bangla these letters can drift into one sound. In the Quran each one is separate. Tap a pair to practise." more="Letters for Bangla speakers, in full">
        <Letters label="Pairs to practise" groups={[
          { name: "Pair 1", letters: ["ز", "ذ"], tip: "First a clear buzz behind the teeth. Then the tongue tip showing. Use a mirror." },
          { name: "Pair 2", letters: ["ظ", "ج"], tip: "Both can slide towards the same Bangla sound. Practise them side by side." },
          { name: "Pair 3", letters: ["ف", "ث"], tip: "These two also need care. Say them slowly, one after the other." },
          { name: "Long vowels", letters: ["ا", "و", "ي"], tip: "Ask your child to tap two beats on the table for each long vowel." },
        ]} />
      </Block>
      <Block s={g("bangladesh-guide-path")} lead="Each step has one job. The teacher finds yours in the trial." more="From Qaida to Hifz, in full">
        <Row steps={[{ from: "Sounds, vowel marks, joining", to: "Noorani Qaida", href: "/noorani-qaida" }, { from: "Smooth reading from the page", to: "Guided reading", href: "/learn-quran-online" }, { from: "Rules, used while reading", to: "Tajweed", href: "/learn-tajweed-online" }, { from: "New lines and revision", to: "Hifz", href: "/hifz-quran-online" }]} />
      </Block>
      <Times p={p} tone="tint" lead="Friday is the main day off, and many schools close on Saturday too. That gives you two quiet mornings." extra={[{ s: g("bangladesh-guide-week"), more: "The week in Bangladesh, in full" }]}>
        <Week days={["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]} on={{ Mon: ["Afternoon", "After coaching"], Wed: ["Evening", "After dinner"], Fri: ["Morning", "Day off"], Sat: ["Morning", "Often free"] }} />
      </Times>
      <Block s={g("bangladesh-guide-english")} layout="joined" flip photo="bangladesh-dhaka" lead="Then an English explanation helps. The teacher describes each sound in the language your child studies in." more="English-medium schools, in full" />
      <Block s={g("bangladesh-guide-setup")} layout="side" lead="Three habits keep a short power cut from ending the lesson." more="Power and connection, in full">
        <Icons items={[
          { icon: BatteryCharging, title: "Charged device", text: "Or an IPS backup at home." },
          { icon: Signal, title: "Mobile data", text: "Ready before the lesson starts." },
          { icon: Headphones, title: "Headphones", text: "Letters stay clear over house noise." },
        ]} />
      </Block>
      <Block s={g("bangladesh-guide-fit")} tight lead="When your child reads, but keeps making the same mistakes. Tell us which ones." more="When one-to-one helps most">
        <Builder say="We live in Bangladesh. Our child {0} and goes to {1} school. Can we book the free trial?" questions={[
          { label: "Your child today", options: ["reads but repeats the same mistakes", "is learning the letters", "wants to start Hifz"], tips: { "reads but repeats the same mistakes": "Bring one page they find hard to the trial.", "is learning the letters": "The Qaida comes first.", "wants to start Hifz": "The teacher checks reading before memorising starts." } },
          { label: "School", options: ["an English-medium", "a Bangla-medium"] },
        ]} />
      </Block>
      <Close p={p} g={g} photo="bangladesh-quran" final="centre" />
    </Page>
  );
}
