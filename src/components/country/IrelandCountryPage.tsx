import Image from "next/image";
import Link from "next/link";
import { BookOpen, CalendarCheck, Clock, Globe, GraduationCap, MessageCircle, Mic, School, Send, UserRound, Video } from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";
import IrelandTime from "@/components/country/IrelandTime";
import { Actions, BookForm, CoursesAndPolicies, Crumbs, FinalWords, Fold, GuideBody, guideParts, kit, More, PageNav, Questions, TimeDetails, Trust, type GuideCountryPageProps } from "@/components/country/CountryKit";
import { CONTACT } from "@/lib/academyFacts";
import css from "./IrelandCountryPage.module.css";

const HOW = [
  { icon: Send, title: "Send two times", text: "In Irish time, with your child’s age." },
  { icon: UserRound, title: "Get a tutor match", text: "Ask for a female or male tutor." },
  { icon: Video, title: "Try 3 free lessons", text: "30 minutes each, one child and one tutor." },
];
const MONTHS = ["Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun"];
/** Grid columns follow the months: 1 is September, 10 is June. */
const YEAR = [
  { who: "Most children", bars: [{ at: "1 / 11", text: "One steady weekly lesson", kind: "steady" }] },
  { who: "Third and Sixth Year", bars: [{ at: "1 / 6", text: "Weekly lesson", kind: "steady" }, { at: "6 / 11", text: "One short lesson a week", kind: "light" }] },
  { who: "Transition Year", bars: [{ at: "1 / 11", text: "Room for more: Tajweed or Hifz", kind: "more" }] },
];
const LEVELS = [
  { icon: School, who: "Senior Infants", now: "Cannot name the letters yet", next: "Noorani Qaida", href: "/noorani-qaida" },
  { icon: BookOpen, who: "Fourth Class", now: "Reads, but slowly", next: "Reading aloud, one Tajweed point at a time", href: "/learn-tajweed-online" },
  { icon: GraduationCap, who: "Transition Year", now: "Reads well", next: "A small Hifz load for one month", href: "/hifz-quran-online" },
];
const WEEK = [
  { icon: Clock, title: "Pick two times", text: "A first choice and a backup." },
  { icon: Globe, title: "Add UTC+0 or UTC+1", text: "So nobody mixes up IST." },
  { icon: Mic, title: "Hear one line", text: "Your child reads it alone." },
  { icon: CalendarCheck, title: "Use a school day", text: "See how your child copes when tired." },
];
const FEMALE = "Assalamu alaikum NoorPath. We live in Ireland and would like a female teacher. Two times that suit us are: ";

/** Ireland: a lesson planner that settles the IST mix-up, and the school year drawn as a chart. */
export default function IrelandCountryPage({ content, countryLabel, guide, timezone, ctaLabel, whatsappUrl, courses, cityLinks, facts, faqs }: GuideCountryPageProps) {
  const part = guideParts(guide);
  const fit = part("ireland-fit");
  const schedule = part("ireland-schedule");
  const year = part("ireland-school-year");
  const course = part("ireland-courses");
  const near = part("ireland-near-me");
  const female = part("ireland-female-tutors");
  const start = part("ireland-start");
  const folded = ["ireland-cities", "ireland-safety"].map(part);

  return (
    <div className={`${kit.page} ${css.ireland}`}>
      <header className={css.hero}>
        <div className={kit.wrap}>
          <div>
            <Crumbs label={countryLabel} />
            <h1 id="country-hero-title">{content.h1}</h1>
            <p>{content.hook}</p>
            <Actions ctaLabel={ctaLabel} whatsappUrl={whatsappUrl} />
            <Trust zone="Online only, in every county" />
          </div>
          <div className={css.heroPhoto}>
            <Image src="/marketing/ireland-kitchen-laptop.jpg" alt="A mother and her young daughter smiling at a laptop on a kitchen table" width={1600} height={1067} sizes="(max-width: 1000px) 100vw, 46vw" loading="eager" fetchPriority="high" />
            <p><Video size={22} aria-hidden="true" /><span><strong>Tuesday, 4 pm Irish time</strong>An example lesson: 30 minutes, one child, one tutor</span></p>
          </div>
        </div>
      </header>
      <div className={`${kit.wrap} ${css.book}`}><BookForm country={content.formCountry} /></div>

      <PageNav items={[
        { href: "#country-quick-answer", label: "How it works" },
        { href: "#country-timezones-heading", label: "Lesson times" },
        { href: `#${near.id}`, label: "Online or local" },
        { href: `#${year.id}`, label: "School year" },
        { href: `#${course.id}`, label: "Where to start" },
        { href: `#${female.id}`, label: "Female teacher" },
        { href: "#country-faq-heading", label: "Questions" },
      ]} />

      <section className={css.how}>
        <div className={kit.wrap}>
          <div className="np-quick-answer">
            <h2 id="country-quick-answer">{content.quickAnswer.q}</h2>
            <p>{content.quickAnswer.a}</p>
          </div>
          <ol>{HOW.map(({ icon: Icon, title, text }) => <li key={title}><Icon size={26} strokeWidth={1.7} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></li>)}</ol>
        </div>
        <div className={`${kit.wrap} ${css.why}`}>
          <Image src="/marketing/ireland-green-fields.jpg" alt="Green fields and hedges below dark blue mountains in Ireland" width={1920} height={1280} sizes="(max-width: 1240px) 100vw, 1144px" loading="lazy" />
          <div>
            <h2 id="country-why-heading">Why families in {content.countryName} choose online Quran learning</h2>
            <p>{content.whyIntro} See how <Link href="/online-quran-classes">online Quran classes</Link> work.</p>
          </div>
        </div>
      </section>

      <section className={css.times} aria-labelledby="country-timezones-heading">
        <div className={kit.wrap}>
          <div className={css.head}>
            <h2 id="country-timezones-heading">Class times in {content.countryName}</h2>
            <p>“IST” means Irish time here and Indian time in India. Pick a slot and we write the time clearly for you.</p>
          </div>
          <IrelandTime />
          <TimeDetails content={content} timezone={timezone} label="Clock changes and notes for families" />
        </div>
      </section>

      <div id="country-guide">
        <section className={css.guide}>
          <div className={`${kit.wrap} ${css.head}`}>
            <h2 id="country-guide-title">{guide.title}</h2>
            <p>{guide.description}</p>
          </div>
          <div className={`${kit.wrap} ${css.choose}`}>
            <Image src="/marketing/ireland-dublin-river.jpg" alt="The River Liffey in Dublin with red-brick buildings along the quay" width={1600} height={1065} sizes="(max-width: 1000px) 100vw, 1000px" loading="lazy" />
            <article id={fit.id}>
              <h2>{fit.heading}</h2>
              <p>{fit.directAnswer}</p>
              <More label="Outside Dublin, and outside school hours"><GuideBody section={fit} /></More>
            </article>
            <article id={near.id}>
              <h2>{near.heading}</h2>
              <p>Ask the local class two things:</p>
              <ul><li>How many children share one teacher?</li><li>How long will my child read aloud?</li></ul>
              <p>If the answer is a few minutes a week, one extra online lesson can fill the gap.</p>
              <More label="When a local class is better"><GuideBody section={near} /></More>
            </article>
          </div>
        </section>

        <section id={year.id} className={css.year}>
          <div className={kit.wrap}>
            <h2>{year.heading}</h2>
            <div className={css.chart}>
              <ol className={css.months} aria-label="School months">{MONTHS.map((m) => <li key={m}>{m}</li>)}</ol>
              {YEAR.map((r) => (
                <div key={r.who} className={css.row}>
                  <h3>{r.who}</h3>
                  <div>{r.bars.map((b) => <p key={b.text} data-kind={b.kind} style={{ gridColumn: b.at }}>{b.text}</p>)}</div>
                </div>
              ))}
              <div className={css.row}>
                <h3>Dates to plan for</h3>
                <div>
                  <p data-kind="exam" style={{ gridColumn: "5 / 7" }}>Mocks</p>
                  <p data-kind="exam" style={{ gridColumn: "9 / 11" }}>Exams</p>
                </div>
              </div>
            </div>
            <p className={css.breaks}>In mid-term, Christmas and Easter breaks, pause or keep a shorter lesson. Decide before the break starts.</p>
            <More label="Finish times and exam years"><GuideBody section={year} /></More>
          </div>
        </section>

        <section id={course.id} className={css.levels}>
          <div className={kit.wrap}>
            <Image src="/marketing/ireland-girl-window.jpg" alt="A girl in a grey headscarf reading the Quran by a tall window" width={1600} height={1067} sizes="(max-width: 1000px) 100vw, 40vw" loading="lazy" />
            <div>
              <h2>{course.heading}</h2>
              <p>Ask your child to read one line alone. Then find the closest match.</p>
              <ul>
                {LEVELS.map(({ icon: Icon, ...l }) => (
                  <li key={l.who}>
                    <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
                    <div><h3>{l.who}</h3><span>{l.now}</span></div>
                    <div><span>Start with</span><Link href={l.href}>{l.next}</Link></div>
                  </li>
                ))}
              </ul>
              <More label="Children who also learn Irish"><GuideBody section={course} /></More>
            </div>
          </div>
        </section>

        <section id={female.id} className={css.female}>
          <div className={kit.wrap}>
            <div>
              <h2>{female.heading}</h2>
              <p>{female.directAnswer}</p>
              <WhatsAppLink href={`${CONTACT.whatsappUrl}?text=${encodeURIComponent(FEMALE)}`} target="_blank" rel="noopener noreferrer" className={css.gold}>
                <MessageCircle size={18} aria-hidden="true" /> Ask for a female teacher
              </WhatsAppLink>
              <More label="Lessons for mothers"><GuideBody section={female} /></More>
            </div>
            <Image src="/marketing/ireland-teacher-wave.jpg" alt="A smiling woman in a cream headscarf waving at her laptop in a bright room" width={1600} height={1067} sizes="(max-width: 1000px) 100vw, 56vw" loading="lazy" />
          </div>
        </section>

        <section id={start.id} className={css.start}>
          <div className={kit.wrap}>
            <h2>{start.heading}</h2>
            <ol>{WEEK.map(({ icon: Icon, title, text }) => <li key={title}><span><Icon size={24} strokeWidth={1.7} aria-hidden="true" /></span><h3>{title}</h3><p>{text}</p></li>)}</ol>
            <More label="If the first lesson goes badly"><GuideBody section={start} /></More>
          </div>
        </section>
      </div>

      <CoursesAndPolicies courses={courses} />

      <Questions content={content} faqs={faqs} facts={facts} cityLinks={cityLinks} reviewedDate={guide.reviewedDate}
        aside={
          <div className={css.ask}>
            <p>Something else on your mind? Ask before you book.</p>
            <WhatsAppLink href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={kit.ghost}><MessageCircle size={18} aria-hidden="true" /> Ask on WhatsApp</WhatsAppLink>
          </div>
        }>
        <Fold id={schedule.id} heading={schedule.heading}><GuideBody section={schedule} /></Fold>
        {folded.map((s) => <Fold key={s.id} id={s.id} heading={s.heading}><GuideBody section={s} /></Fold>)}
      </Questions>

      <section className={css.final} aria-labelledby="country-final-cta-heading">
        <div className={kit.wrap}>
          <div><FinalWords content={content} ctaLabel={ctaLabel} whatsappUrl={whatsappUrl} /></div>
          <Image src="/marketing/ireland-cottage-sun.jpg" alt="" width={1440} height={1080} sizes="(max-width: 1000px) 100vw, 50vw" loading="lazy" />
        </div>
      </section>
    </div>
  );
}
