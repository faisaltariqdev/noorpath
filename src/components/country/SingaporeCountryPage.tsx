import { CalendarClock, Target, UserRound } from "lucide-react";
import { Builder } from "@/components/country/CountryPickers";
import { Answer, Block, Close, Compare, GuideTitle, HeroFull, Icons, Ledger, Page, Times, take, type P } from "@/components/country/CountryStory";

export default function SingaporeCountryPage(p: P) {
  const g = take(p.guide);
  return (
    <Page>
      <HeroFull p={p} zone="Lessons in Singapore time" photos={[{ name: "singapore-flats", pos: "50% 50%" }]} />
      <Answer p={p} kind="photo" photo="singapore-sultan" />
      <Times p={p} tone="tint" lead="CCAs, tuition and work leave few free hours. Choose one you can keep every week." extra={[{ s: g("singapore-schedule"), more: "CCA, tuition and exam weeks, in full" }]}>
        <Builder say="We live in Singapore. The lesson is for {0}. CCA or late work is on {1}. {2} would suit us, in SGT. Can we book the free trial?" questions={[
          { label: "Who is learning?", options: ["a child", "a teenager", "an adult"] },
          { label: "Which nights are busy?", options: ["Monday and Wednesday", "Tuesday and Thursday", "most weeknights", "no fixed night"], start: 2, tips: { "Monday and Wednesday": "Try Tuesday, Thursday or a weekend morning.", "Tuesday and Thursday": "Try Monday, Wednesday or a weekend morning.", "most weeknights": "Saturday morning is often the most reliable.", "no fixed night": "Give us two times, so we can match you faster." } },
          { label: "Best time", options: ["A weekday evening", "Saturday morning", "Late evening"], start: 1 },
        ]} />
      </Times>
      <GuideTitle p={p} />
      <Block s={g("singapore-courses")} lead="They do different jobs, and many families use both." more="Madrasah, ustaz or online, in full">
        <Compare a={{ title: "Online, one to one", items: ["Your child reads for the whole lesson", "Work on this week’s madrasah page", "Finish the letters while on a waiting list"] }} z={{ title: "Mosque madrasah", items: ["A full Islamic curriculum", "Classmates and friends", "A place in the community"] }} />
      </Block>
      <Block s={g("singapore-school")} layout="side" tone="dark" lead="Knowing a surah by ear is not the same as reading a new line. Tell the teacher what your child can do alone." more="School learning and Quran lessons">
        <Ledger rows={[["Knows surahs by listening", "Tell us which ones"], ["Stops at new lines", "Reading starts there"], ["Two children", "Two plans, one for each"]]} />
      </Block>
      <Block s={g("singapore-female")} layout="joined" photo="singapore-library" lead="Yes, tell us when you book. A second possible time, such as a weekend morning, helps us match you faster." more="Female teachers, in full" ask={{ label: "Ask for a female teacher", say: "We live in Singapore and would like a female teacher. Two times that suit us, in SGT, are:" }} />
      <Block s={g("singapore-start")} lead="Write down three things, then ask for the free trial." more="Starting this week, in full">
        <Icons items={[
          { icon: CalendarClock, title: "Two times", text: "In SGT, that fit a busy week." },
          { icon: Target, title: "One goal", text: "Letters, reading, Tajweed or Hifz." },
          { icon: UserRound, title: "Your teacher", text: "Female or male, if it matters to you." },
        ]} />
      </Block>
      <Close p={p} g={g} photo="singapore-evening" final="row" />
    </Page>
  );
}
