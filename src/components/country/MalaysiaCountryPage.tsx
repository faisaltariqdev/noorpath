import { Heart, Laptop, Users } from "lucide-react";
import { PageNav } from "@/components/country/CountryKit";
import { Builder } from "@/components/country/CountryPickers";
import { Answer, Block, Close, GuideTitle, HeroStage, Icons, Ledger, Page, Row, Times, take, type P } from "@/components/country/CountryStory";

export default function MalaysiaCountryPage(p: P) {
  const g = take(p.guide);
  return (
    <Page warm>
      <HeroStage p={p} zone="Lessons in Malaysian time" photos={[{ name: "malaysia-putra", pos: "50% 45%" }]} />
      <PageNav items={[{ href: "#country-timezones-heading", label: "Your weekend" }, { href: "#malaysia-guide-iqra", label: "Iqra and Qaida" }, { href: "#malaysia-guide-adults", label: "Adults" }, { href: "#malaysia-guide-east", label: "Sabah and Sarawak" }, { href: "#country-faq-heading", label: "Questions" }]} />
      <Answer p={p} kind="steps" />
      <Times p={p} tone="dark" lead="The weekend depends on your state. Tap yours and we plan around it." extra={[{ s: g("malaysia-guide-weekend"), more: "State weekends, in full" }]}>
        <Builder say="We live in Malaysia. Our weekend is {0}. {1} would suit us, in Malaysian time. Can we book the free trial?" questions={[
          { label: "Your weekend", options: ["Saturday and Sunday", "Friday and Saturday"], tips: { "Saturday and Sunday": "This is the weekend in most states.", "Friday and Saturday": "A few states, such as Kelantan and Terengganu." } },
          { label: "Best time", options: ["After school, before Maghrib", "After dinner", "A weekend morning"], tips: { "After school, before Maghrib": "Best for younger children.", "After dinner": "Best for older children and adults.", "A weekend morning": "On whichever days are your weekend." } },
        ]} />
      </Times>
      <GuideTitle p={p} />
      <Block s={g("malaysia-guide-iqra")} lead="Iqra and Noorani Qaida build the same foundation. Your child carries on from where they are." more="From Iqra to Quran reading, in full">
        <Row steps={[{ from: "Still in Iqra", to: "Carry on from the same page" }, { from: "Rushed through Iqra", to: "Repair a few letters first" }, { from: "Finished Iqra", to: "Quran reading with Tajweed" }]} />
      </Block>
      <Block s={g("malaysia-guide-alongside")} tight layout="photo" photo="malaysia-family" lead="No. Many families keep KAFA for community and add one short lesson for correction in English." more="KAFA and online lessons, in full" />
      <Block s={g("malaysia-guide-adults")} layout="joined" flip photo="malaysia-adult" pos="50% 40%" lead="Yes. Lessons are private and can be late in the evening. If you are mualaf, you can begin at the first letter." more="Lessons for working adults" ask={{ label: "Ask about adult lessons", say: "I live in Malaysia and would like private adult lessons in English. My level and best evening time are:" }} />
      <Block s={g("malaysia-guide-east")} layout="side" lead="Yes. Kota Kinabalu and Kuching share the same clock as Kuala Lumpur, and get the same lessons." more="Sabah and Sarawak, in full">
        <Ledger rows={[["Time", "One clock for all of Malaysia"], ["Teacher", "Explains in English, at your home"], ["Weak connection?", "Keep mobile data ready and use headphones"]]} />
      </Block>
      <Block s={g("malaysia-guide-family")} tone="tint" lead="Nobody needs to teach. Someone only needs to listen for a few minutes." more="Help from the wider family, in full">
        <Icons items={[
          { icon: Heart, title: "Grandparents", text: "Listen to the page practised that day." },
          { icon: Users, title: "Cousins", text: "Read a line each, together." },
          { icon: Laptop, title: "One device?", text: "Book lessons one after the other." },
        ]} />
      </Block>
      <Close p={p} g={g} photo="malaysia-kl" final="centre" />
    </Page>
  );
}
