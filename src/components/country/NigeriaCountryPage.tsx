import { DayLine, Letters } from "@/components/country/CountryPickers";
import { Answer, Block, Checks, Close, Compare, GuideTitle, HeroArch, Page, Stairs, Times, take, type P } from "@/components/country/CountryStory";

export default function NigeriaCountryPage(p: P) {
  const g = take(p.guide);
  return (
    <Page warm>
      <HeroArch p={p} zone="Lessons in Nigerian time" photos={[{ name: "nigeria-girl", pos: "50% 40%" }, { name: "nigeria-mosque", pos: "45% 50%" }]} />
      <Answer p={p} kind="duo" />
      <Times p={p} tone="tint" lead="Choose the time by traffic, not by the school bell. Tap a gold part to ask for it." extra={[{ s: g("nigeria-guide-schedule"), more: "Lesson times in Nigeria, in full" }]}>
        <DayLine place="Nigeria" zone="Nigerian time" start={3} parts={[
          { t: "School", h: "Day", w: 1.5 },
          { t: "School run", h: "Traffic", w: 1.1 },
          { t: "Home and food", h: "5 pm", w: 1.2 },
          { t: "Lesson", h: "6 pm", w: 1.5, ask: "at about 6 pm on a weekday", note: "Home at 5, eat first, then read. A fed child learns better." },
          { t: "Later evening", h: "Long traffic", w: 1.3, ask: "later in the evening", note: "Better than rushing a tired child straight into class." },
          { t: "Saturday morning", h: "Weekend", w: 1.4, ask: "on Saturday morning", note: "No school run at all." },
        ]} />
      </Times>
      <GuideTitle p={p} photo="nigeria-lagos" />
      <Block s={g("nigeria-guide-tutor")} lead="No. Many children do both. Tell the teacher which page the Islamiyya class is on." more="Islamiyya and online, in full">
        <Compare a={{ title: "Online, one to one", items: ["Time to read alone", "Every mistake is heard", "No journey after school"] }} z={{ title: "Islamiyya", items: ["Friends", "Duas", "Islamic manners"] }} />
      </Block>
      <Block s={g("nigeria-guide-progress")} layout="side" tone="dark" lead="These five letters are easily swapped for a nearer sound from English, Hausa or Yoruba." more="Listening for progress, in full">
        <Letters label="Letters to listen for" groups={[
          { name: "Tongue", letters: ["ث", "ذ"], tip: "Listen for these in the same short surah every Sunday." },
          { name: "Throat", letters: ["ح", "ع"], tip: "When one becomes clear, say so. Praise works better than a list of mistakes." },
          { name: "Back of the tongue", letters: ["ق"], tip: "Check that it does not turn into an easier k or g sound." },
        ]} />
      </Block>
      <Block s={g("nigeria-guide-connection")} layout="photo" flip photo="nigeria-laptop" lead="A steady connection and headphones matter more than an expensive device." more="Making the connection work, in full">
        <Checks items={["Test in the room you will use", "Keep a backup data bundle", "Charge the device fully", "Planned outage? Give 24 hours’ notice"]} />
      </Block>
      <Block s={g("nigeria-guide-path")} tone="tint" lead="From the first letter to fluent reading. Hifz is there if you want it." more="The path, in full">
        <Stairs steps={[{ from: "Letters and joining", to: "Noorani Qaida", href: "/noorani-qaida" }, { from: "From the Mushaf", to: "Quran Reading", href: "/learn-quran-online" }, { from: "Rules while reading", to: "Tajweed", href: "/learn-tajweed-online" }, { from: "By heart", to: "Hifz", href: "/hifz-quran-online" }]} />
      </Block>
      <Block s={g("nigeria-guide-fees")} layout="side" lead="Plans are charged in US dollars. Check your card before you enrol." more="Paying from Nigeria, in full" ask={{ label: "Ask about payment", say: "We live in Nigeria. Before we enrol, we would like to ask how to pay from our card." }}>
        <Checks items={["Can the card pay in dollars?", "What is its monthly limit?", "Is there a bank fee?"]} />
      </Block>
      <Close p={p} g={g} final="centre" />
    </Page>
  );
}
