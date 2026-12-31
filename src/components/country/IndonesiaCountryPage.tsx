import { ZonePicker } from "@/components/country/CountryPickers";
import { Answer, Block, Checks, Close, Compare, GuideTitle, HeroSplit, Page, Row, Times, take, type P } from "@/components/country/CountryStory";

export default function IndonesiaCountryPage(p: P) {
  const g = take(p.guide);
  return (
    <Page>
      <HeroSplit flip p={p} zone="WIB, WITA or WIT" photos={[{ name: "indonesia-istiqlal", pos: "60% 40%" }, { name: "indonesia-children", pos: "50% 40%" }]} />
      <Times p={p} tone="tint" lead="Indonesia has three time zones. Tap yours, then pick an hour. We always use your local time." extra={[{ s: g("indonesia-guide-zones"), more: "Which islands use which time" }, { s: g("indonesia-guide-schedule"), more: "When lessons usually happen" }]}>
        <ZonePicker country="Indonesia" hours={[15, 16, 19, 20]} zones={[{ name: "WIB", where: "Java, Sumatra, west and central Kalimantan", shift: 0 }, { name: "WITA", where: "Bali, Nusa Tenggara, Sulawesi, rest of Kalimantan", shift: 1 }, { name: "WIT", where: "Maluku and Papua", shift: 2 }]} />
      </Times>
      <Answer p={p} kind="duo" />
      <GuideTitle p={p} photo="indonesia-terraces" />
      <Block s={g("indonesia-guide-fit")} lead="Keep the TPQ. Add one lesson where your child reads alone and is corrected." more="Iqro, TPQ and online, in full">
        <Compare a={{ title: "Online, one to one", items: ["One teacher, one child", "Explained in English", "Continues from your Iqro book"] }} z={{ title: "Local TPQ", items: ["Friends and routine", "Reading aloud together", "A good place to start"] }} />
      </Block>
      <Block s={g("indonesia-guide-international")} layout="joined" photo="indonesia-jakarta" lead="Many children there read English better than Bahasa Indonesia. A teacher who explains in English fills that gap." more="International schools, in full" ask={{ label: "Tell us the school hours", say: "We live in Indonesia. Our child is at an international school. School ends at this time, and our time zone is:" }} />
      <Block s={g("indonesia-guide-ramadan")} lead="Keep one short lesson in Ramadan. Tell us your times early." more="Lessons in Ramadan, in full">
        <Row steps={[{ from: "Before Ramadan", to: "Send us your new times" }, { from: "During Ramadan", to: "Earlier in the day, or after Tarawih" }, { from: "After Eid", to: "Back to your usual hour" }]} />
      </Block>
      <Block s={g("indonesia-guide-home")} layout="side" tone="dark" lead="Five to ten minutes a day is enough." more="Practice at home, in full">
        <Checks items={["Read a few lines alone to a parent", "Use the pages the teacher set", "Check the Parent Portal for reports"]} />
      </Block>
      <Close p={p} g={g} final="row" />
    </Page>
  );
}
