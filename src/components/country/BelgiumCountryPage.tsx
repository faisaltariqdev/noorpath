import { Coffee, Moon, Sun } from "lucide-react";
import { PageNav } from "@/components/country/CountryKit";
import { Builder } from "@/components/country/CountryPickers";
import { Answer, Block, Checks, Close, GuideTitle, HeroSplit, Icons, Page, Stairs, Times, Year, take, type P } from "@/components/country/CountryStory";

export default function BelgiumCountryPage(p: P) {
  const g = take(p.guide);
  return (
    <Page>
      <HeroSplit flip p={p} zone="Lessons in Belgian time" photos={[{ name: "belgium-bruges", pos: "40% 50%" }, { name: "france-girl", pos: "50% 40%" }]} />
      <PageNav items={[{ href: "#belgium-guide-languages", label: "Languages" }, { href: "#country-timezones-heading", label: "Times" }, { href: "#belgium-guide-start", label: "Where to start" }, { href: "#belgium-guide-exams", label: "Exams" }, { href: "#country-faq-heading", label: "Questions" }]} />
      <Answer p={p} kind="steps" />
      <GuideTitle p={p} />
      <Block s={g("belgium-guide-languages")} lead="School in French or Dutch is fine. Letters are taught by sound: the teacher says it, your child repeats it." more="School languages and Quran lessons">
        <Builder say="We live in Belgium. Our child goes to school in {0} and their English is {1}. Can we test the lesson in a free trial?" questions={[
          { label: "School language", options: ["French", "Dutch", "English"] },
          { label: "Your child’s English", options: ["good", "basic", "just starting"], start: 1, tips: { good: "They can follow the teacher from the first lesson.", basic: "The teacher keeps instructions short and shows each sound.", "just starting": "Tell the teacher in the trial, and sit beside your child." } },
        ]} />
      </Block>
      <Block s={g("belgium-guide-tutor")} layout="joined" photo="belgium-canal" lead="A beginner hears only a few phrases. Write them down once, with the French or Dutch beside them." more="Following lessons in English">
        <Checks items={["Read again", "Longer", "From the throat"]} />
      </Block>
      <Times p={p} lead="Many primary schools are free on Wednesday afternoon. Start there, then add a second short lesson if you want one." extra={[{ s: g("belgium-guide-wednesday"), more: "Why Wednesday works" }]}>
        <Icons items={[
          { icon: Sun, title: "Wednesday afternoon", text: "Longer focus, with no homework waiting." },
          { icon: Moon, title: "Weekday early evening", text: "A short second lesson keeps things moving." },
          { icon: Coffee, title: "Weekend morning", text: "Best when activities fill the week." },
        ]} />
      </Times>
      <Block s={g("belgium-guide-exams")} tone="tint" lead="Keep one short lesson in exam weeks. Move faster in summer." more="Planning around exams, in full">
        <Year first={8} bands={[{ from: 0, span: 3, label: "Settle into a weekly lesson" }, { from: 3, span: 1, label: "Exams", kind: "rest" }, { from: 4, span: 5, label: "Back to the full routine" }, { from: 9, span: 1, label: "Exams ", kind: "rest" }, { from: 10, span: 2, label: "Add a second lesson", kind: "light" }]} />
      </Block>
      <Block s={g("belgium-guide-start")} lead="The teacher listens in the trial and places your child on one of these steps." more="Starting points, in full">
        <Stairs steps={[{ from: "New to Arabic", to: "Noorani Qaida", href: "/noorani-qaida" }, { from: "Reads slowly", to: "Quran Reading", href: "/learn-quran-online" }, { from: "Reads smoothly", to: "Tajweed", href: "/learn-tajweed-online" }, { from: "Ready to memorise", to: "Hifz", href: "/hifz-quran-online" }]} />
      </Block>
      <Block s={g("belgium-guide-family")} tight layout="photo" photo="belgium-desk" lead="Each child has their own lesson, so each one reads for the whole time. Many families book them one after the other." more="Lessons for brothers and sisters" ask={{ label: "Ask about two children", say: "We live in Belgium and have more than one child. We would like lessons one after the other. Their ages are:" }} />
      <Close p={p} g={g} final="row" />
    </Page>
  );
}
