import { Builder } from "@/components/country/CountryPickers";
import { Answer, Block, Checks, Close, GuideTitle, HeroStage, Ledger, Page, Times, Week, take, type P } from "@/components/country/CountryStory";

export default function FranceCountryPage(p: P) {
  const g = take(p.guide);
  return (
    <Page>
      <HeroStage p={p} zone="Lessons in French time" photos={[{ name: "france-lyon", pos: "50% 60%" }]} />
      <Answer p={p} kind="duo" />
      <Times p={p} tone="dark" lead="Many primary schools have no lessons on Wednesday afternoon. That makes it the calmest hour of the week." extra={[{ s: g("cet-evening-windows"), more: "Evening times in France, in full" }]}>
        <Week days={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]} on={{ Tue: ["Evening", "After homework"], Wed: ["Afternoon", "No school for many children"], Sat: ["Morning", "Rested and quiet"] }} />
      </Times>
      <GuideTitle p={p} />
      <Block s={g("france-fit")} layout="photo" flip photo="france-girl" lead="They suit families who want lessons in English, at home, at one fixed time each week." more="Who online lessons suit, in full">
        <Checks items={["Children, teenagers and adults", "Placed by level, not only by age", "Three free lessons before you decide"]} />
      </Block>
      <Block s={g("courses-france")} lead="Tell us what your child can read today. The message writes itself." tone="tint" more="Choosing a course, in full">
        <Builder say="We live in France. The learner is {0} and {1}. {2} would suit us, in French time. Can we book the free trial?" questions={[
          { label: "Who is learning?", options: ["a child", "a teenager", "an adult"] },
          { label: "Reading today", options: ["is new to Arabic letters", "reads slowly", "reads well"], tips: { "is new to Arabic letters": "Most beginners start with Noorani Qaida.", "reads slowly": "Guided Quran reading, with letters repaired on the way.", "reads well": "Tajweed, or Hifz with regular revision." } },
          { label: "Best time", options: ["Wednesday afternoon", "A weekday evening", "A weekend morning"] },
        ]} />
      </Block>
      <Block s={g("safety-legitimacy-france")} layout="joined" photo="france-paris" lead="You should know who teaches, see the lesson, and be able to stop." more="Safety, in full">
        <Checks items={["Keep the screen in a shared room", "Watch the first lessons", "Check who teaches after the trial", "Use our official contact, not private chats"]} />
      </Block>
      <Block s={g("pricing-usd-eur-france")} layout="side" lead="Plans are charged in US dollars. Your bank decides the final amount in euros." more="Paying from France, in full">
        <Ledger rows={[["Plan price", "US dollars, shown on our fees page"], ["Your euro amount", "Changes a little with the bank rate"], ["Bank fee", "Check your first card statement"], ["Brothers and sisters", "A family discount applies"]]} />
      </Block>
      <Close p={p} g={g} photo="france-evening" final="centre" />
    </Page>
  );
}
