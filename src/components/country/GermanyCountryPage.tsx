import Image from "next/image";
import Link from "next/link";
import GermanyWords from "@/components/country/GermanyWords";
import { Actions, BookForm, CoursesAndPolicies, Crumbs, FinalWords, Fold, GuideBody, guideParts, kit, More, Questions, TimeDetails, Trust, type GuideCountryPageProps } from "@/components/country/CountryKit";
import css from "./GermanyCountryPage.module.css";

const LANGUAGES = [
  { where: "At school", what: "German" },
  { where: "With family", what: "Your home language" },
  { where: "On the page", what: "Arabic" },
  { where: "In the lesson", what: "English" },
];
const AFTERNOON = ["School ends", "Lunch", "Homework", "Quran lesson", "Dinner"];
const FRAME = [
  { name: "Arabic letters", test: "Can they name and join letters?" },
  { name: "Quran reading", test: "Can they read a page they have not seen?" },
  { name: "Tajweed", test: "Which mistakes come back?" },
  { name: "Memorising", test: "What do they still remember?" },
];
const TRIAL = [
  { when: "Before", what: "Tell us the age, last book and last page. Test the sound." },
  { when: "During", what: "Let your child answer alone. Watch how the tutor corrects." },
  { when: "After", what: "Ask for the level, the tutor, the time and the fee in writing." },
];

/** Germany: four languages in one home, an English word check, and courses set in a timber frame. */
export default function GermanyCountryPage({ content, countryLabel, guide, timezone, ctaLabel, whatsappUrl, courses, cityLinks, facts, faqs }: GuideCountryPageProps) {
  const part = guideParts(guide);
  const fit = part("service-fit");
  const languages = part("bilingual-family-learning");
  const course = part("course-routing");
  const trial = part("trial-and-enrolment");
  const setup = part("home-setup-progress");
  const folded = ["time-zone-scheduling", "tutor-evidence", "pricing-eur-usd", "safeguarding", "comparison-decision"].map(part);

  return (
    <div className={`${kit.page} ${css.germany}`}>
      <header className={css.hero}>
        <div className={kit.wrap}>
          <div>
            <Crumbs label={countryLabel} />
            <h1 id="country-hero-title">{content.h1}</h1>
            <p>{content.hook}</p>
            <Actions ctaLabel={ctaLabel} whatsappUrl={whatsappUrl} />
            <Trust zone="Online only, taught in English" />
          </div>
          <BookForm country={content.formCountry} />
        </div>
        <Image src="/marketing/germany-old-street.jpg" alt="A row of tall half-timbered houses on an old street in Germany" width={1920} height={1280} sizes="100vw" loading="eager" fetchPriority="high" />
      </header>

      <section className={`${kit.wrap} ${css.answer}`}>
        <div className="np-quick-answer">
          <h2 id="country-quick-answer">{content.quickAnswer.q}</h2>
          <p>{content.quickAnswer.a}</p>
        </div>
        <div>
          <h2 id="country-why-heading">Why families in {content.countryName} choose online Quran learning</h2>
          <p>{content.whyIntro} See how <Link href="/online-quran-classes">online Quran classes</Link> work.</p>
        </div>
      </section>

      <section id={languages.id} className={css.languages}>
        <div className={kit.wrap}>
          <h2>{languages.heading}</h2>
          <ul>{LANGUAGES.map((l) => <li key={l.where}><span>{l.where}</span><strong>{l.what}</strong></li>)}</ul>
          <h3>Is your child ready for a lesson in English?</h3>
          <GermanyWords />
          <More label="Helping a child with more than one language"><GuideBody section={languages} /></More>
        </div>
      </section>

      <section className={css.times} aria-labelledby="country-timezones-heading">
        <div className={kit.wrap}>
          <h2 id="country-timezones-heading">Class times in {content.countryName}</h2>
          <p>Many schools finish by early or mid-afternoon. That leaves room for a lesson before dinner.</p>
          <ol>{AFTERNOON.map((a) => <li key={a}>{a}</li>)}</ol>
          <TimeDetails content={content} timezone={timezone} label="Summer time and weekend slots" />
        </div>
      </section>

      <div id="country-guide">
        <section className={css.guide}>
          <Image src="/marketing/germany-berlin-river.jpg" alt="Berlin Cathedral and a stone bridge reflected in the river Spree on a pale winter day" width={1920} height={1284} sizes="100vw" loading="lazy" />
          <div className={kit.wrap}>
            <h2 id="country-guide-title">{guide.title}</h2>
            <p>{guide.description}</p>
          </div>
        </section>

        <section id={fit.id} className={`${kit.wrap} ${css.fit}`}>
          <h2>{fit.heading}</h2>
          <div>
            <div>
              <h3>NoorPath suits you if</h3>
              <ul><li>Your child follows a lesson in English</li><li>You want to learn from home</li><li>You want one tutor for one learner</li></ul>
            </div>
            <div>
              <h3>A local class suits you if</h3>
              <ul><li>Your child needs German explanations</li><li>You want a teacher in the room</li><li>You want a group of friends</li></ul>
            </div>
          </div>
          <More label="More about who the lessons are for"><GuideBody section={fit} /></More>
        </section>

        <section id={course.id} className={css.frame}>
          <Image src="/marketing/germany-half-timber.jpg" alt="An old white house with dark timber beams and blue window frames" width={1600} height={1067} sizes="(max-width: 1000px) 100vw, 46vw" loading="lazy" />
          <div>
            <h2>{course.heading}</h2>
            <dl>{FRAME.map((f) => <div key={f.name}><dt>{f.name}</dt><dd>{f.test}</dd></div>)}</dl>
            <More label="How to choose by level, not age"><GuideBody section={course} /></More>
          </div>
        </section>

        <section id={trial.id} className={`${kit.wrap} ${css.trial}`}>
          <h2>{trial.heading}</h2>
          <div>
            <Image src="/marketing/germany-boy-lesson.jpg" alt="A young boy at a desk with an open book, watching a woman teach on a laptop screen" width={1600} height={1067} sizes="(max-width: 1000px) 100vw, 55vw" loading="lazy" />
            <dl>{TRIAL.map((t) => <div key={t.when}><dt>{t.when}</dt><dd>{t.what}</dd></div>)}</dl>
          </div>
          <More label="What a trial can and cannot show"><GuideBody section={trial} /></More>
        </section>

        <section id={setup.id} className={css.setup}>
          <div>
            <h2>{setup.heading}</h2>
            <p>Good sound matters most. The tutor has to hear every letter.</p>
            <ul><li>A clear microphone</li><li>A screen that stands by itself</li><li>A quiet room</li><li>A few minutes of practice between lessons</li></ul>
            <More label="How to see progress"><GuideBody section={setup} /></More>
          </div>
          <Image src="/marketing/germany-woman-call.jpg" alt="A smiling woman in a pink headscarf on a sofa with a laptop on her knees" width={1600} height={875} sizes="(max-width: 1000px) 100vw, 58vw" loading="lazy" />
        </section>
      </div>

      <CoursesAndPolicies courses={courses} />

      <Questions content={content} faqs={faqs} facts={facts} cityLinks={cityLinks} reviewedDate={guide.reviewedDate}
        photo={{ src: "/marketing/australia-open-quran.jpg", alt: "An open Quran resting on a rock in the shade of leaves", width: 1600, height: 1067, position: "55% 50%" }}>
        {folded.map((s) => <Fold key={s.id} id={s.id} heading={s.heading}><GuideBody section={s} /></Fold>)}
      </Questions>

      <section className={css.final} aria-labelledby="country-final-cta-heading">
        <div className={kit.wrap}><div><FinalWords content={content} ctaLabel={ctaLabel} whatsappUrl={whatsappUrl} /></div></div>
      </section>
    </div>
  );
}
