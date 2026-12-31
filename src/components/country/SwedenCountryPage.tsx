import { DayLine } from "@/components/country/CountryPickers";
import { Answer, Block, Checks, Close, GuideTitle, HeroMosaic, Ledger, Page, Stairs, Times, take, type P } from "@/components/country/CountryStory";

export default function SwedenCountryPage(p: P) {
  const g = take(p.guide);
  return (
    <Page warm>
      <HeroMosaic p={p} zone="Lessons in Swedish time" photos={[{ name: "sweden-cottage" }, { name: "sweden-stockholm" }, { name: "sweden-reading", pos: "50% 25%" }]} />
      <Answer p={p} kind="photo" flip photo="sweden-tutor" pos="30% 50%" />
      <Times p={p} tone="tint" lead="Most families ask for a time between 4 pm and 10 pm, or a weekend morning. Tap a gold part to ask for it." extra={[{ s: g("sweden-cet-schedule"), more: "Evenings through the year, in full" }]}>
        <DayLine place="Sweden" zone="Swedish time" start={2} parts={[
          { t: "School and fritids", h: "Until late afternoon", w: 2 },
          { t: "Home, food, rest", h: "First", w: 1.2 },
          { t: "Early evening", h: "Winter pick", w: 1.4, ask: "in the early evening", note: "In winter, younger children tire early. An earlier lesson works better." },
          { t: "Later evening", h: "Up to 10 pm", w: 1.4, ask: "later in the evening", note: "Good for teenagers, adults and light summer evenings." },
          { t: "Weekend morning", h: "Sat or Sun", w: 1.4, ask: "on a weekend morning", note: "A calm choice when weekday evenings are full." },
        ]} />
      </Times>
      <GuideTitle p={p} />
      <Block s={g("courses-sweden")} lead="Match the course to what your child can read today, not to their age." more="Choosing a course, in full">
        <Stairs steps={[{ from: "Letters are not secure", to: "Noorani Qaida", href: "/noorani-qaida" }, { from: "Joins letters, reads slowly", to: "Quran Reading", href: "/learn-quran-online" }, { from: "Reads without stopping", to: "Tajweed", href: "/learn-tajweed-online" }, { from: "Reads well, can revise daily", to: "Hifz", href: "/hifz-quran-online" }]} />
      </Block>
      <Block s={g("sweden-trust")} layout="side" tone="dark" lead="A good online teacher has nothing to hide. Check these four things." more="Safety and trust, in full" ask={{ label: "Ask who would teach", say: "We live in Sweden. Before the trial, please tell us who would teach our child and if the same teacher continues." }}>
        <Checks items={["Sit in on the first lessons", "Ask if the trial teacher stays", "Read our safeguarding page", "Never pay far ahead without clear terms"]} />
      </Block>
      <Block s={g("pricing-sweden-usd-eur")} layout="side" lead="Plans are charged in US dollars. Your bank turns the amount into kronor." more="Paying from Sweden, in full">
        <Ledger rows={[["On our fees page", "The plan in US dollars"], ["On your card statement", "The amount in kronor"], ["Your own budget", "Add any fee your bank charges"]]} />
      </Block>
      <Close p={p} g={g} final="row" />
    </Page>
  );
}
