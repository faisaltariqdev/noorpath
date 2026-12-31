import Image from "next/image";
import Link from "next/link";
import { AirVent, Backpack, CalendarDays, Check, Clock, CreditCard, GraduationCap, Headphones, MessagesSquare, Plane, Trophy, Tv, UserRound } from "lucide-react";
import QatarEnquiry from "@/components/country/QatarEnquiry";
import { Actions, BookForm, CoursesAndPolicies, Crumbs, FinalWords, Fold, GuideBody, guideParts, kit, More, PageNav, Questions, TimeDetails, Trust, type GuideCountryPageProps } from "@/components/country/CountryKit";
import b from "./CountryBlocks.module.css";
import css from "./QatarCountryPage.module.css";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const PACK = [
  { icon: CalendarDays, title: "Term dates", text: "And exam weeks, if you have them." },
  { icon: Trophy, title: "Clubs and transport", text: "The days your child gets home late." },
  { icon: Plane, title: "Travel", text: "Weeks when you will be away." },
  { icon: Backpack, title: "A possible move", text: "Keep the notes. Study can go on." },
];
const ROUTES = [
  { name: "Foundations", sign: "Letters, short vowels and joining still need help" },
  { name: "Quran reading", sign: "Reads, but stops or guesses" },
  { name: "Tajweed", sign: "The same rule mistakes come back" },
  { name: "Memorisation", sign: "Reads well and still knows old lines" },
];
const WATCH = ["Your child does most of the reading", "Corrections are clear and kind", "The English is easy to follow", "You are told the next step"];
const NOISE = [
  { icon: AirVent, title: "Air conditioning", text: "Test the sound from your child’s seat." },
  { icon: MessagesSquare, title: "People talking", text: "Pick the quietest room." },
  { icon: Tv, title: "Television", text: "It hides soft letters." },
  { icon: Headphones, title: "Weak wireless sound", text: "Try a simple wired headset." },
];
const PAPER = [
  { icon: GraduationCap, title: "Level", text: "The starting course, and why" },
  { icon: UserRound, title: "Tutor", text: "Who teaches each week, and in which language" },
  { icon: Clock, title: "Time", text: "Day, start and length, in Qatar time" },
  { icon: CreditCard, title: "Fee", text: "Price in US dollars, renewal and cancellation" },
];

/** Qatar: the booking form on the Doha skyline, an enquiry built by tapping, and the clock that never moves. */
export default function QatarCountryPage({ content, countryLabel, guide, timezone, ctaLabel, whatsappUrl, courses, cityLinks, facts, faqs }: GuideCountryPageProps) {
  const part = guideParts(guide);
  const scope = part("remote-service-scope");
  const clock = part("ast-scheduling");
  const school = part("international-school-families");
  const course = part("course-selection");
  const trial = part("trial-match");
  const sound = part("learning-environment");
  const check = part("enrolment-checklist");
  const folded = ["qar-usd-budget", "safeguarding-privacy", "progress-practice", "provider-comparison"].map(part);

  return (
    <div className={`${kit.page} ${b.root} ${css.qatar}`}>
      <header className={css.hero}>
        <Image src="/marketing/qatar-doha-dhow.jpg" alt="A wooden dhow on the water in front of the Doha skyline at dusk" width={1920} height={1280} sizes="100vw" loading="eager" fetchPriority="high" />
        <div className={kit.wrap}>
          <div>
            <Crumbs label={countryLabel} />
            <h1 id="country-hero-title">{content.h1}</h1>
            <p>{content.hook}</p>
            <Actions ctaLabel={ctaLabel} whatsappUrl={whatsappUrl} />
            <Trust zone="Online only, in Qatar time" />
          </div>
          <BookForm country={content.formCountry} />
        </div>
      </header>

      <PageNav items={[
        { href: `#${scope.id}`, label: "Ask for a tutor" },
        { href: "#country-timezones-heading", label: "Lesson times" },
        { href: `#${school.id}`, label: "School life" },
        { href: `#${course.id}`, label: "Which course" },
        { href: `#${trial.id}`, label: "Free trial" },
        { href: `#${check.id}`, label: "Before you pay" },
        { href: "#country-faq-heading", label: "Questions" },
      ]} />

      <section className={`${b.sec} ${css.answer}`}>
        <div className={`${kit.wrap} ${b.two}`}>
          <Image className={b.photo} src="/marketing/qatar-souq-waqif.jpg" alt="Sand-coloured walls and wooden beams of an old building in Souq Waqif, Doha" width={1200} height={1600} sizes="(max-width: 1000px) 100vw, 36vw" loading="lazy" />
          <div>
            <div className="np-quick-answer">
              <h2 id="country-quick-answer">{content.quickAnswer.q}</h2>
              <p className={b.lead}>{content.quickAnswer.a}</p>
            </div>
            <h2 id="country-why-heading" className={b.sub}>Why families in {content.countryName} choose online Quran learning</h2>
            <p>{content.whyIntro} See how <Link className={b.inline} href="/online-quran-classes">online Quran classes</Link> work.</p>
          </div>
        </div>
      </section>

      <div id="country-guide">
        <section className={`${b.sec} ${b.tint}`}>
          <div className={kit.wrap}>
            <div className={b.head}>
              <h2 id="country-guide-title">{guide.title}</h2>
              <p>{guide.description}</p>
            </div>
            <div id={scope.id}>
              <h2 className={b.sub}>{scope.heading}</h2>
              <p className={css.narrow}>Live lessons at home, with an English-speaking tutor if you ask for one. Tap four answers and we write your first message.</p>
              <QatarEnquiry />
              <More label="What we can and cannot promise"><GuideBody section={scope} /></More>
            </div>
          </div>
        </section>

        <section className={`${b.sec} ${b.dark}`} aria-labelledby="country-timezones-heading">
          <div className={kit.wrap}>
            <div className={b.head}>
              <h2 id="country-timezones-heading">Class times in {content.countryName}</h2>
              <p>Your clock stays the same all year. A tutor abroad may change theirs, so agree the time in Qatar time.</p>
            </div>
            <div className={css.clock}>
              <ol aria-label="Months">{MONTHS.map((m) => <li key={m}>{m}</li>)}</ol>
              <div><h3>You, in Qatar</h3><p>No clock change</p></div>
              <div data-moves><h3>A tutor in Europe</h3><p>Winter</p><p>Summer, one hour forward</p><p>Winter</p></div>
            </div>
            <TimeDetails content={content} timezone={timezone} label="Weekends and trial times" />
            <div id={clock.id}><More label="Ramadan, holidays and tutor clocks"><h2 className={b.sub}>{clock.heading}</h2><GuideBody section={clock} /></More></div>
          </div>
        </section>

        <section id={school.id} className={b.sec}>
          <div className={`${kit.wrap} ${b.two} ${css.school}`}>
            <div>
              <h2>{school.heading}</h2>
              <p>Tell us four things. Then the lesson fits your real week.</p>
              <ul className={css.pack}>{PACK.map(({ icon: Icon, title, text }) => <li key={title}><Icon size={24} strokeWidth={1.7} aria-hidden="true" /><div><h3>{title}</h3><p>{text}</p></div></li>)}</ul>
              <More label="School English and lesson English"><GuideBody section={school} /></More>
            </div>
            <Image className={b.photo} src="/marketing/qatar-doha-port.jpg" alt="Pastel buildings by the sea with the towers of Doha far behind" width={1920} height={1280} sizes="(max-width: 1000px) 100vw, 50vw" loading="lazy" />
          </div>
        </section>

        <section id={course.id} className={css.course}>
          <Image src="/marketing/qatar-quran-stand.jpg" alt="An open Quran on a carved wooden stand against a black background" width={1920} height={1280} sizes="100vw" loading="lazy" />
          <div className={kit.wrap}>
            <h2>{course.heading}</h2>
            <p>Open a page your child has not seen before. What happens?</p>
            <ol>{ROUTES.map((r) => <li key={r.name}><span>{r.sign}</span><h3>{r.name}</h3></li>)}</ol>
            <More label="Why a new page tells you more"><GuideBody section={course} /></More>
          </div>
        </section>

        <section id={trial.id} className={b.sec}>
          <div className={`${kit.wrap} ${b.joined} ${css.trial}`}>
            <div>
              <h2>{trial.heading}</h2>
              <ul>{WATCH.map((w) => <li key={w}><Check size={20} aria-hidden="true" />{w}</li>)}</ul>
              <More label="Before and after the trial"><GuideBody section={trial} /></More>
            </div>
            <Image src="/marketing/qatar-boy-desk.jpg" alt="A boy at a wooden desk looking at a screen in a sunny room" width={1920} height={1281} sizes="(max-width: 1000px) 100vw, 56vw" loading="lazy" />
          </div>
        </section>

        <section id={sound.id} className={css.sound}>
          <div className={kit.wrap}>
            <div className={b.head}><h2>{sound.heading}</h2><p>The tutor must hear small sounds. Four things often hide them.</p></div>
            <ul>{NOISE.map(({ icon: Icon, title, text }) => <li key={title}><Icon size={28} strokeWidth={1.6} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></li>)}</ul>
            <More label="Full setup, and a plan if the call drops"><GuideBody section={sound} /></More>
          </div>
        </section>

        <section id={check.id} className={`${b.sec} ${b.tint}`}>
          <div className={`${kit.wrap} ${b.two} ${css.check}`}>
            <div>
              <h2>{check.heading}</h2>
              <p className={b.lead}>Get these four in writing. Keep the message.</p>
              <More label="The full checklist"><GuideBody section={check} /></More>
            </div>
            <dl>{PAPER.map(({ icon: Icon, title, text }) => <div key={title}><Icon size={24} strokeWidth={1.7} aria-hidden="true" /><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
          </div>
        </section>
      </div>

      <CoursesAndPolicies courses={courses} />

      <Questions content={content} faqs={faqs} facts={facts} cityLinks={cityLinks} reviewedDate={guide.reviewedDate}>
        {folded.map((s) => <Fold key={s.id} id={s.id} heading={s.heading}><GuideBody section={s} /></Fold>)}
      </Questions>

      <section className={css.final} aria-labelledby="country-final-cta-heading">
        <div className={kit.wrap}><FinalWords content={content} ctaLabel={ctaLabel} whatsappUrl={whatsappUrl} /></div>
      </section>
    </div>
  );
}
