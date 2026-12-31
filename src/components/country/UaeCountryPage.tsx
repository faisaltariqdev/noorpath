import Image from "next/image";
import Link from "next/link";
import UaeWeek from "@/components/country/UaeWeek";
import { Actions, BookForm, CoursesAndPolicies, Crumbs, FinalWords, Fold, GuideBody, guideParts, kit, More, Questions, TimeDetails, Trust, type GuideCountryPageProps } from "@/components/country/CountryKit";
import { TRUSTPILOT } from "@/lib/academyFacts";
import type { TrustpilotReview } from "@/data/trustpilotReviews";
import css from "./UaeCountryPage.module.css";

const EMIRATES = ["Abu Dhabi", "Dubai", "Sharjah", "Ajman", "Umm Al Quwain", "Ras Al Khaimah", "Fujairah"];
const DOORS = [
  { name: "Reading", text: "Letters, sounds and joining" },
  { name: "Tajweed", text: "Rules used while reading" },
  { name: "Memorising", text: "New lines and old ones" },
  { name: "Islamic learning", text: "Topics that fit the age" },
];
const EVENING = ["School bus", "Food and rest", "Quran lesson", "Dinner", "Bed"];
const RECORD = [
  ["Course", "What your child is studying"],
  ["Pages", "How far they have read"],
  ["Revision", "What they are going over now"],
  ["Mistakes", "Sounds that keep slipping"],
  ["Tutor’s note", "What to practise next"],
];
const CHOICES = [
  ["NoorPath, online", "One child and one tutor, at home"],
  ["Mosque circle", "Local community and a group"],
  ["Learning centre", "Face-to-face structure"],
  ["Home tutor", "Less screen time"],
  ["Self-paced app", "Families who travel a lot"],
];

/** The UAE: a week with a short Friday, courses as old-town doorways, and a record that moves with the family. */
export default function UaeCountryPage({ content, countryLabel, guide, timezone, ctaLabel, whatsappUrl, courses, cityLinks, facts, faqs, reviews }: GuideCountryPageProps & { reviews: TrustpilotReview[] }) {
  const part = guideParts(guide);
  const routines = part("uae-school-expat-routines");
  const course = part("uae-course-routing");
  const trial = part("uae-trial");
  const progress = part("uae-progress");
  const compare = part("uae-comparison");
  const folded = ["uae-remote-service", "uae-gst-scheduling", "uae-tutor-language", "uae-aed-usd-pricing", "uae-safeguarding"].map(part);

  return (
    <div className={`${kit.page} ${css.uae}`}>
      <header className={css.hero}>
        <Image src="/marketing/uae-dubai-evening.jpg" alt="The Dubai skyline and the Burj Al Arab at sunset, under a clear pink sky" width={1920} height={1280} sizes="100vw" loading="eager" fetchPriority="high" />
        <div className={kit.wrap}>
          <Crumbs label={countryLabel} />
          <h1 id="country-hero-title">{content.h1}</h1>
          <p>{content.hook}</p>
          <Actions ctaLabel={ctaLabel} whatsappUrl={whatsappUrl} />
        </div>
      </header>

      <section className={css.intro}>
        <div className={kit.wrap}>
          <BookForm country={content.formCountry} />
          <div>
            <div className="np-quick-answer">
              <h2 id="country-quick-answer">{content.quickAnswer.q}</h2>
              <p>{content.quickAnswer.a}</p>
            </div>
            <ul className={css.emirates} aria-label="The seven emirates">{EMIRATES.map((e) => <li key={e}>{e}</li>)}</ul>
            <Trust zone="Online only, in UAE time" />
          </div>
        </div>
      </section>

      <section className={css.times} aria-labelledby="country-timezones-heading">
        <div className={kit.wrap}>
          <h2 id="country-timezones-heading">Class times in {content.countryName}</h2>
          <p>Tap up to three times that suit your child. One clock for all seven emirates, all year.</p>
          <UaeWeek />
          <TimeDetails content={content} timezone={timezone} label="Time zone and school week" />
        </div>
      </section>

      <section className={css.why}>
        <Image src="/marketing/uae-mosque-courtyard.jpg" alt="The white domes and marble courtyard of the Sheikh Zayed Grand Mosque in Abu Dhabi" width={1600} height={1067} sizes="100vw" loading="lazy" />
        <div className={kit.wrap}>
          <h2 id="country-why-heading">Why families in {content.countryName} choose online Quran learning</h2>
          <p>{content.whyIntro} See how <Link href="/online-quran-classes">online Quran classes</Link> work.</p>
        </div>
      </section>

      <div id="country-guide">
        <section className={`${kit.wrap} ${css.guide}`}>
          <h2 id="country-guide-title">{guide.title}</h2>
          <p>{guide.description}</p>
        </section>

        <section id={routines.id} className={`${kit.wrap} ${css.evening}`}>
          <h2>{routines.heading}</h2>
          <p>Plan from the time your child gets home, not the time school ends.</p>
          <ol>{EVENING.map((e) => <li key={e}>{e}</li>)}</ol>
          <More label="School calendars, travel and shift work"><GuideBody section={routines} /></More>
        </section>

        <section id={course.id} className={css.doors}>
          <div className={kit.wrap}>
            <h2>{course.heading}</h2>
            <p>Speaking Arabic and reading the Quran are two different skills. The tutor listens first.</p>
            <ul>{DOORS.map((d) => <li key={d.name}><strong>{d.name}</strong><span>{d.text}</span></li>)}</ul>
            <More label="How to describe your child’s level"><GuideBody section={course} /></More>
          </div>
        </section>

        <section id={trial.id} className={css.trial}>
          <Image src="/marketing/uae-boy-laptop.jpg" alt="A boy in a white cap and kurta sitting on a bed with a laptop open in front of him" width={1600} height={987} sizes="(max-width: 1000px) 100vw, 52vw" loading="lazy" />
          <div>
            <h2>{trial.heading}</h2>
            <p>In a good trial, the tutor will:</p>
            <ol>
              <li>Listen to your child read</li>
              <li>Correct one thing clearly</li>
              <li>Ask your child to try again</li>
              <li>Tell you the next step</li>
            </ol>
            <More label="What to tell the tutor first"><GuideBody section={trial} /></More>
          </div>
        </section>

        <section id={progress.id} className={`${kit.wrap} ${css.record}`}>
          <div>
            <h2>{progress.heading}</h2>
            <p>New school, new home or new country: a simple note keeps your child’s place.</p>
            <More label="Signs of progress to look for"><GuideBody section={progress} /></More>
          </div>
          <dl aria-label="What to write in a learning record">{RECORD.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
        </section>

        <section id={compare.id} className={css.compare}>
          <div className={kit.wrap}>
            <h2>{compare.heading}</h2>
            <dl>{CHOICES.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
            <More label="What to check before you choose"><GuideBody section={compare} /></More>
          </div>
        </section>
      </div>

      {reviews.length > 0 && (
        <section className={`${kit.wrap} ${css.reviews}`} aria-labelledby="country-reviews-heading">
          <h3 id="country-reviews-heading">Reviews from families in {content.countryName}</h3>
          <div>
            {reviews.map((r) => (
              <figure key={r.name}>
                <blockquote>“{r.text}”</blockquote>
                <figcaption>{r.name}, UAE, {r.date}. {r.stars} out of 5 on <a href={TRUSTPILOT.url} target="_blank" rel="noopener noreferrer">Trustpilot</a></figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <CoursesAndPolicies courses={courses} />

      <Questions content={content} faqs={faqs} facts={facts} cityLinks={cityLinks} reviewedDate={guide.reviewedDate}
        photo={{ src: "/marketing/uae-old-dubai.jpg", alt: "Sand-coloured walls and arched doorways in the old Al Fahidi district of Dubai", width: 1440, height: 960, position: "30% 50%" }}>
        {folded.map((s) => <Fold key={s.id} id={s.id} heading={s.heading}><GuideBody section={s} /></Fold>)}
      </Questions>

      <section className={css.final} aria-labelledby="country-final-cta-heading">
        <Image src="/marketing/uae-sharjah-dhow.jpg" alt="" width={1440} height={1080} sizes="100vw" loading="lazy" />
        <div className={kit.wrap}><div><FinalWords content={content} ctaLabel={ctaLabel} whatsappUrl={whatsappUrl} /></div></div>
      </section>
    </div>
  );
}
