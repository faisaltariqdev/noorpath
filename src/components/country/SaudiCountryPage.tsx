import Image from "next/image";
import Link from "next/link";
import SaudiDay from "@/components/country/SaudiDay";
import { Actions, BookForm, CoursesAndPolicies, Crumbs, FinalWords, Fold, GuideBody, guideParts, kit, More, Questions, TimeDetails, Trust, type GuideCountryPageProps } from "@/components/country/CountryKit";
import css from "./SaudiCountryPage.module.css";

const ROUTES = [
  { now: "Knows single letters, but not when they join", next: "Start with letters and joining" },
  { now: "Reads on, but repeats the same few mistakes", next: "Work on Tajweed" },
  { now: "Wants to memorise more", next: "Build a revision habit first" },
];
const ENGLISH = [
  { name: "The whole lesson", text: "Your child follows step-by-step teaching best in English" },
  { name: "Only the rules", text: "You read Arabic, but want to know why something is wrong" },
  { name: "Messages to you", text: "The child learns in Arabic; the parent reads English" },
];
const LOOP = ["Listen", "Pick one mistake", "Show it", "Try again", "Check it"];

/** Saudi Arabia: a day read by its prayers, three ways to use English, and one correction shown as a loop. */
export default function SaudiCountryPage({ content, countryLabel, guide, timezone, ctaLabel, whatsappUrl, courses, cityLinks, facts, faqs }: GuideCountryPageProps) {
  const part = guideParts(guide);
  const day = part("planning-around-saudi-routines");
  const course = part("course-routing-saudi");
  const english = part("english-request-saudi");
  const tutor = part("tutor-evidence-saudi");
  const trial = part("trial-saudi");
  const progress = part("progress-saudi");
  const folded = ["remote-only-saudi", "safeguarding-saudi", "technology-saudi", "sar-usd-cost", "compare-saudi-options"].map(part);

  return (
    <div className={`${kit.page} ${css.saudi}`}>
      <header className={css.hero}>
        <Image src="/marketing/saudi-riyadh-night.jpg" alt="Riyadh at night, with the lit Kingdom Centre tower above the city" width={1920} height={1281} sizes="(max-width: 1000px) 100vw, 68vw" loading="eager" fetchPriority="high" />
        <div className={kit.wrap}>
          <Crumbs label={countryLabel} />
          <h1 id="country-hero-title">{content.h1}</h1>
          <p>{content.hook}</p>
          <Actions ctaLabel={ctaLabel} whatsappUrl={whatsappUrl} />
        </div>
      </header>

      <section className={`${kit.wrap} ${css.answer}`}>
        <div className="np-quick-answer">
          <h2 id="country-quick-answer">{content.quickAnswer.q}</h2>
          <p>{content.quickAnswer.a}</p>
        </div>
        <Trust zone="Online only, in Saudi time" />
      </section>

      <section className={css.times} aria-labelledby="country-timezones-heading">
        <div className={kit.wrap}>
          <h2 id="country-timezones-heading">Class times in {content.countryName}</h2>
          <p>When is your child free and awake? Tap a gap between prayers.</p>
          <SaudiDay />
          <TimeDetails content={content} timezone={timezone} label="Time zone and weekend" />
        </div>
      </section>

      <section className={css.book}>
        <Image src="/marketing/saudi-boy-desk.jpg" alt="A boy in a white shirt writing at a wooden desk beside a stack of books" width={1600} height={1067} sizes="(max-width: 1000px) 100vw, 50vw" loading="lazy" />
        <div className={css.whyText}>
          <h2 id="country-why-heading">Why families in {content.countryName} choose online Quran learning</h2>
          <p>{content.whyIntro} See how <Link href="/online-quran-classes">online Quran classes</Link> work.</p>
        </div>
        <BookForm country={content.formCountry} />
      </section>

      <div id="country-guide">
        <section className={`${kit.wrap} ${css.guide}`}>
          <h2 id="country-guide-title">{guide.title}</h2>
          <p>{guide.description}</p>
        </section>

        <section id={english.id} className={`${kit.wrap} ${css.english}`}>
          <h2>{english.heading}</h2>
          <p>Yes. Tell us which part you need in English, and we look for a tutor who fits.</p>
          <ul>{ENGLISH.map((e) => <li key={e.name}><strong>{e.name}</strong><span>{e.text}</span></li>)}</ul>
          <More label="How matching works"><GuideBody section={english} /></More>
        </section>

        <section id={course.id} className={css.routes}>
          <Image src="/marketing/saudi-finger-quran.jpg" alt="A child’s finger following a line in an open Quran" width={1600} height={1067} sizes="(max-width: 1000px) 100vw, 46vw" loading="lazy" />
          <div>
            <h2>{course.heading}</h2>
            <dl>{ROUTES.map((r) => <div key={r.next}><dt>{r.now}</dt><dd>{r.next}</dd></div>)}</dl>
            <More label="What the first check should find"><GuideBody section={course} /></More>
          </div>
        </section>

        <section id={tutor.id} className={`${kit.wrap} ${css.tutor}`}>
          <h2>{tutor.heading}</h2>
          <p>Watch one correction in the trial. These five steps should all happen.</p>
          <ol>{LOOP.map((l) => <li key={l}>{l}</li>)}</ol>
          <More label="Questions about training and experience"><GuideBody section={tutor} /></More>
        </section>

        <section id={trial.id} className={css.trial}>
          <div>
            <h2>{trial.heading}</h2>
            <table>
              <thead><tr><th scope="col">What you see</th><th scope="col">What it tells you</th></tr></thead>
              <tbody>
                <tr><th scope="row">Your child reads</th><td>The right level</td></tr>
                <tr><th scope="row">The tutor corrects</th><td>Whether they get on</td></tr>
                <tr><th scope="row">Your normal room and device</th><td>Whether it works at home</td></tr>
                <tr><th scope="row">A written message after</th><td>Fee, days and next step</td></tr>
              </tbody>
            </table>
            <More label="How to prepare for the trial"><GuideBody section={trial} /></More>
          </div>
          <Image src="/marketing/saudi-man-reading.jpg" alt="A man in a patterned head wrap sitting on the floor and reading" width={1600} height={1067} sizes="(max-width: 1000px) 100vw, 52vw" loading="lazy" />
        </section>

        <section id={progress.id} className={`${kit.wrap} ${css.progress}`}>
          <h2>{progress.heading}</h2>
          <p>Many pages with the same mistake is not progress. One mistake fixed is.</p>
          <ul>
            <li><strong>Fewer</strong> repeated mistakes</li>
            <li><strong>Stronger</strong> memory of old lines</li>
            <li><strong>Less</strong> help on a new page</li>
          </ul>
          <More label="How to keep a fair record"><GuideBody section={progress} /></More>
        </section>
        <section id={day.id} className={`${kit.wrap} ${css.planning}`}>
          <h2>{day.heading}</h2>
          <ol>
            <li>Mark school, work, prayer and meals</li>
            <li>Send two or three times that are left</li>
            <li>Wait for the tutor to confirm</li>
          </ol>
          <More label="Why every family’s week is different"><GuideBody section={day} /></More>
        </section>
      </div>

      <CoursesAndPolicies courses={courses} />

      <Questions content={content} faqs={faqs} facts={facts} cityLinks={cityLinks} reviewedDate={guide.reviewedDate}
        photo={{ src: "/marketing/saudi-riyadh-towers.jpg", alt: "Glass towers in Riyadh under a cloudy sky, with a row of hire bikes in front", width: 1440, height: 960, position: "42% 50%" }}>
        {folded.map((s) => <Fold key={s.id} id={s.id} heading={s.heading}><GuideBody section={s} /></Fold>)}
      </Questions>

      <section className={css.final} aria-labelledby="country-final-cta-heading">
        <div className={kit.wrap}><FinalWords content={content} ctaLabel={ctaLabel} whatsappUrl={whatsappUrl} /></div>
      </section>
    </div>
  );
}
