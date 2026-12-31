import Image from "next/image";
import Link from "next/link";
import { BookOpen, Check, Clock, MapPin, MessageCircle, UserRound, X } from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";
import NewZealandClock from "@/components/country/NewZealandClock";
import { Actions, BookForm, CoursesAndPolicies, Crumbs, FinalWords, Fold, GuideBody, guideParts, kit, More, PageNav, Questions, TimeDetails, Trust, type GuideCountryPageProps } from "@/components/country/CountryKit";
import { CONTACT } from "@/lib/academyFacts";
import b from "./CountryBlocks.module.css";
import css from "./NewZealandCountryPage.module.css";

const YEAR = [
  { term: "Term 1", plan: "One fixed weekly lesson", load: 62 },
  { term: "Term 2", plan: "Same day, same time", load: 62 },
  { term: "Term 3", plan: "Clocks change as it ends", load: 62 },
  { term: "Term 4", plan: "NCEA exams: one short lesson", load: 36 },
  { term: "Summer", plan: "School is out. Add a lesson", load: 92 },
];
const STEPS = [
  { now: "Letters are still weak", next: "Noorani Qaida", href: "/noorani-qaida" },
  { now: "Reads whole lines", next: "Tajweed", href: "/learn-tajweed-online" },
  { now: "Reads well, can revise daily", next: "Hifz", href: "/hifz-quran-online" },
];
const NOTE = [
  { icon: MapPin, text: "Your town" },
  { icon: Clock, text: "Two times that work, in NZ time" },
  { icon: BookOpen, text: "How your child reads today" },
  { icon: UserRound, text: "Female or male tutor" },
];
const MONTH = ["Most weekly lessons happened", "You can say the goal in one sentence", "There is a few minutes of practice at home"];
const FEMALE = "Assalamu alaikum NoorPath. We live in New Zealand and would like a female teacher. Two times that suit us, in New Zealand time, are: ";

/** New Zealand: three clocks side by side, the four-term year, and two different reasons to learn online. */
export default function NewZealandCountryPage({ content, countryLabel, guide, timezone, ctaLabel, whatsappUrl, courses, cityLinks, facts, faqs }: GuideCountryPageProps) {
  const part = guideParts(guide);
  const fit = part("nz-fit");
  const schedule = part("nz-schedule");
  const year = part("nz-school-year");
  const course = part("nz-courses");
  const near = part("nz-near-me");
  const female = part("nz-female-tutors");
  const places = part("nz-geography");
  const safety = part("nz-safety");
  const start = part("nz-start");
  const month = part("nz-30-days");

  return (
    <div className={`${kit.page} ${b.root} ${css.nz}`}>
      <header className={css.hero}>
        <div className={kit.wrap}>
          <div><Crumbs label={countryLabel} /><h1 id="country-hero-title">{content.h1}</h1></div>
          <div><p>{content.hook}</p><Actions ctaLabel={ctaLabel} whatsappUrl={whatsappUrl} /></div>
        </div>
        <Image src="/marketing/nz-auckland-dusk.jpg" alt="Auckland and the Sky Tower under a pink and blue evening sky" width={1920} height={1280} sizes="100vw" loading="eager" fetchPriority="high" />
      </header>
      <div className={`${kit.wrap} ${b.book} ${css.book}`}><BookForm country={content.formCountry} /><Trust zone="Online only, in both islands" /></div>

      <PageNav items={[
        { href: "#country-timezones-heading", label: "Lesson times" },
        { href: `#${places.id}`, label: "City or country" },
        { href: `#${year.id}`, label: "School year" },
        { href: `#${course.id}`, label: "Which course" },
        { href: `#${female.id}`, label: "Female teacher" },
        { href: `#${start.id}`, label: "How to start" },
        { href: "#country-faq-heading", label: "Questions" },
      ]} />

      <section className={`${b.sec} ${css.answer}`}>
        <div className={kit.wrap}>
          <div className="np-quick-answer">
            <h2 id="country-quick-answer">{content.quickAnswer.q}</h2>
            <p className={b.lead}>{content.quickAnswer.a}</p>
          </div>
          <div>
            <h2 id="country-why-heading">Why families in {content.countryName} choose online Quran learning</h2>
            <p className={b.lead}>{content.whyIntro} See how <Link className={b.inline} href="/online-quran-classes">online Quran classes</Link> work.</p>
          </div>
        </div>
      </section>

      <section className={`${b.sec} ${b.tint}`} aria-labelledby="country-timezones-heading">
        <div className={kit.wrap}>
          <div className={b.head}>
            <h2 id="country-timezones-heading">Class times in {content.countryName}</h2>
            <p>Your morning is evening for many tutors. That is why a lesson before school is often easier to match.</p>
          </div>
          <NewZealandClock />
          <p className={css.small}>For a few weeks around March, April, September and October the gap is different, because clocks change on different dates.</p>
          <TimeDetails content={content} timezone={timezone} label="Time zones and trial times" />
          <div id={schedule.id}><More label="What happens when clocks change"><h2 className={b.sub}>{schedule.heading}</h2><GuideBody section={schedule} /></More></div>
        </div>
      </section>

      <div id="country-guide">
        <section className={b.sec}>
          <div className={kit.wrap}>
            <div className={b.head}>
              <h2 id="country-guide-title">{guide.title}</h2>
              <p>{guide.description}</p>
            </div>
            <div id={places.id}>
              <h2 className={b.sub}>{places.heading}</h2>
              <div className={css.places}>
                <figure>
                  <Image src="/marketing/nz-hillside-houses.jpg" alt="Houses among trees on a green hillside above a quiet street" width={1920} height={1280} sizes="(max-width: 860px) 100vw, 62vw" loading="lazy" />
                  <figcaption><h3>In the city</h3><p>There are classes near you. The problem is time: traffic at 4 pm, sport, and big groups.</p></figcaption>
                </figure>
                <figure>
                  <Image src="/marketing/nz-hill-road.jpg" alt="An empty road winding through dry green hills in New Zealand" width={1200} height={1800} sizes="(max-width: 860px) 100vw, 36vw" loading="lazy" />
                  <figcaption><h3>Further out</h3><p>The problem is distance. The nearest children’s class may be in another city.</p></figcaption>
                </figure>
              </div>
              <More label="From Auckland to Southland"><GuideBody section={places} /></More>
            </div>
          </div>
        </section>

        <section id={year.id} className={`${b.sec} ${b.dark}`}>
          <div className={kit.wrap}>
            <div className={b.head}><h2>{year.heading}</h2><p>A taller bar means more room for Quran lessons.</p></div>
            <ol className={css.year}>{YEAR.map((y) => <li key={y.term}><div style={{ height: `${y.load}%` }} aria-hidden="true" /><h3>{y.term}</h3><p>{y.plan}</p></li>)}</ol>
            <More label="NCEA, holidays and after-school time"><GuideBody section={year} /></More>
          </div>
        </section>

        <section id={fit.id} className={b.sec}>
          <div className={kit.wrap}>
            <h2 className={css.wide}>{fit.heading}</h2>
            <div className={css.fit}>
              <div><h3>It works well when</h3><ul><li><Check size={20} aria-hidden="true" />Your child can listen for half an hour</li><li><Check size={20} aria-hidden="true" />You can keep one time each week</li><li><Check size={20} aria-hidden="true" />An adult is close by</li></ul></div>
              <div><h3>Wait, or look local, when</h3><ul><li><X size={20} aria-hidden="true" />Your child will not sit with a screen</li><li><X size={20} aria-hidden="true" />You want a teacher in the room</li></ul></div>
            </div>
            <More label="How to find out in three free lessons"><GuideBody section={fit} /></More>
            <div id={near.id} className={css.near}>
              <h2 className={b.sub}>{near.heading}</h2>
              <p>The lesson comes to your house by video call. We have no building in New Zealand. If you have a good class nearby, start there. You can still add one online lesson for correction.</p>
              <More label="What online gives, and what it costs"><GuideBody section={near} /></More>
            </div>
          </div>
        </section>

        <section id={course.id} className={css.course}>
          <div className={kit.wrap}>
            <h2>{course.heading}</h2>
            <ol>{STEPS.map((s) => <li key={s.next}><span>{s.now}</span><Link href={s.href}>{s.next}</Link></li>)}</ol>
            <More label="A fair word about Hifz"><GuideBody section={course} /></More>
          </div>
        </section>

        <section id={female.id} className={b.sec}>
          <div className={`${kit.wrap} ${b.two} ${css.female}`}>
            <Image className={b.photo} src="/marketing/nz-tutor-wave.jpg" alt="A smiling woman in a brown headscarf waving at a tablet on a sofa" width={1920} height={1280} sizes="(max-width: 1000px) 100vw, 52vw" loading="lazy" />
            <div>
              <h2>{female.heading}</h2>
              <p className={b.lead}>Yes. Ask in your first message and give two times.</p>
              <dl>
                <div><dt>Only 4.30 pm</dt><dd>Fewer tutors are free. It can take longer.</dd></div>
                <div><dt>4.30 pm, or a morning</dt><dd>Usually matched faster.</dd></div>
              </dl>
              <WhatsAppLink href={`${CONTACT.whatsappUrl}?text=${encodeURIComponent(FEMALE)}`} target="_blank" rel="noopener noreferrer" className={kit.solid}><MessageCircle size={18} aria-hidden="true" /> Ask for a female teacher</WhatsAppLink>
              <More label="Daughters, and women who are starting"><GuideBody section={female} /></More>
            </div>
          </div>
        </section>

        <section className={css.month}>
          <Image src="/marketing/nz-sheep-hills.jpg" alt="Sheep on bright green hills under a grey sky" width={1920} height={1087} sizes="100vw" loading="lazy" />
          <div className={kit.wrap}>
            <div id={start.id}>
              <h2>{start.heading}</h2>
              <p>Send us four things.</p>
              <ul>{NOTE.map(({ icon: Icon, text }) => <li key={text}><Icon size={22} strokeWidth={1.7} aria-hidden="true" />{text}</li>)}</ul>
              <More label="Why two times are better"><GuideBody section={start} /></More>
            </div>
            <div id={month.id}>
              <h2>{month.heading}</h2>
              <p>Three simple signs.</p>
              <ul>{MONTH.map((m) => <li key={m}><Check size={22} aria-hidden="true" />{m}</li>)}</ul>
              <More label="If the match is not right"><GuideBody section={month} /></More>
            </div>
          </div>
        </section>
      </div>

      <CoursesAndPolicies courses={courses} />

      <Questions content={content} faqs={faqs} facts={facts} cityLinks={cityLinks} reviewedDate={guide.reviewedDate}>
        <Fold id={safety.id} heading={safety.heading}><GuideBody section={safety} /></Fold>
      </Questions>

      <section className={css.final} aria-labelledby="country-final-cta-heading">
        <div className={kit.wrap}><div><FinalWords content={content} ctaLabel={ctaLabel} whatsappUrl={whatsappUrl} /></div></div>
      </section>
    </div>
  );
}
