import { BookOpen, House, School } from "lucide-react";
import { Builder, SeasonPicker } from "@/components/country/CountryPickers";
import { Answer, Block, Checks, Close, GuideTitle, HeroFull, Icons, Ledger, Page, Times, take, type P } from "@/components/country/CountryStory";

export default function FinlandCountryPage(p: P) {
  const g = take(p.guide);
  return (
    <Page>
      <HeroFull p={p} zone="Lessons in Finnish time" photos={[{ name: "finland-cabin", pos: "60% 50%" }]} />
      <Answer p={p} kind="photo" photo="finland-helsinki" />
      <Times p={p} tone="tint" lead="Light and prayer times move a lot in Finland. Your lesson stays at the same hour. Switch the season to see." extra={[{ s: g("finland-seasons"), more: "Winter and summer plans, in full" }]}>
        <SeasonPicker city="Helsinki" winter={[9.4, 15.2]} summer={[3.9, 22.8]} place="Finland" zone="Finnish time" />
      </Times>
      <GuideTitle p={p} photo="finland-road" />
      <Block s={g("finland-own-religion")} lead="School, a Quran lesson and home each do a different job." more="School religion and Quran lessons, in full">
        <Icons items={[
          { icon: School, title: "At school", text: "Knowledge of the religion, as a classroom subject." },
          { icon: BookOpen, title: "In a Quran lesson", text: "Letters, reading aloud, Tajweed and memorising." },
          { icon: House, title: "At home", text: "Daily practice, prayer and family talk." },
        ]} />
      </Block>
      <Block s={g("finland-afternoons")} layout="joined" flip photo="finland-bedtime" lead="In grades 1 and 2, let your child get home and eat first. Older children can often start earlier." more="Fitting around school activities" ask={{ label: "Tell us your child’s grade", say: "We live in Finland. We would like help choosing a lesson time around school activities. Our child’s grade is:" }} />
      <Block s={g("finland-mosque-or-online")} layout="side" lead="If you can reach a class every week, keep it for friends. If not, an online lesson can be the main one." more="Compare them in full">
        <Ledger rows={[["Winter journeys", "None. The teacher is on the screen."], ["Small towns", "Works anywhere with a steady connection"], ["Reading time", "One child for the whole lesson"], ["Friends", "Better at a local class or family visits"]]} />
      </Block>
      <Block s={g("finland-language")} tone="tint" lead="Our students in Finland learn in English. Build a first message below." more="More about lesson language">
        <Builder say="We live in Finland. Our child’s English is {0}. We would like the teacher to explain in {1}. Can we book the free trial?" questions={[
          { label: "How is your child’s English?", options: ["good", "basic", "just starting"], tips: { good: "The lesson can start in English from day one.", basic: "Sit nearby and repeat short instructions.", "just starting": "Most Qaida work is listening and repeating. Sit beside your child at first." } },
          { label: "The teacher explains in", options: ["English", "Urdu", "Arabic"] },
        ]} />
      </Block>
      <Block s={g("finland-check")} lead="Look for these before you choose a plan." more="The full trial checklist" layout="side">
        <Checks items={["Your child follows the teacher’s English", "The teacher finds your child’s real level", "Times are in Finnish time, all year", "You know who teaches every week"]} />
      </Block>
      <Close p={p} g={g} final="centre" />
    </Page>
  );
}
