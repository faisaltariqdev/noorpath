import Image from "next/image";
import Link from "next/link";
import CanadaClocks from "@/components/country/CanadaClocks";
import { Actions, BookForm, CoursesAndPolicies, Crumbs, FinalWords, Fold, GuideBody, kit, More, Planner, Questions, Trust, type GuideCountryPageProps } from "@/components/country/CountryKit";
import css from "./CanadaCountryPage.module.css";

const ROUTE_LINKS: Record<string, string> = {
  Foundations: "/noorani-qaida",
  "Quran reading": "/learn-quran-online",
  "Tajweed development": "/learn-tajweed-online",
  Hifz: "/hifz-quran-online",
};
/** Points on the photograph, in percent. */
const SETUP = [
  { x: 27, y: 66, name: "Laptop at face height", note: "Charged, with a steady connection" },
  { x: 59, y: 81, name: "Quran or course book", note: "Within reach before the lesson starts" },
  { x: 9, y: 26, name: "Good light", note: "In a quiet, tidy spot" },
];

/** Canada: snow outside, a lesson inside, and six time zones on one line. */
export default function CanadaCountryPage({ content, countryLabel, guide, timezone, ctaLabel, whatsappUrl, courses, cityLinks, facts, faqs }: GuideCountryPageProps) {
  const part = (id: string) => {
    const s = guide.sections.find((x) => x.id === `canada-${id}`);
    if (!s) throw new Error(`Missing Canada guide section ${id}`);
    return s;
  };
  const route = part("course-routing");
  const setup = part("home-setup");
  const fees = part("trial-fees");
  const progress = part("progress");
  const folded = ["fit", "time-zones", "tutor-evidence", "safeguarding", "comparison", "enrolment", "next-steps"].map(part);

  return (
    <div className={`${kit.page} ${css.canada}`}>
      <header className={css.hero}>
        <div className={`${kit.wrap} ${css.heroText}`}>
          <Crumbs label={countryLabel} />
          <h1 id="country-hero-title">{content.h1}</h1>
          <p>{content.hook}</p>
          <Actions ctaLabel={ctaLabel} whatsappUrl={whatsappUrl} />
        </div>
        <div className={css.pair}>
          <Image src="/marketing/canada-snow-house.jpg" alt="A brick house in Toronto with deep snow on the roof and garden" width={1920} height={1280} sizes="(max-width: 1000px) 100vw, 58vw" loading="eager" fetchPriority="high" />
          <Image src="/marketing/canada-girl-headset.jpg" alt="A laughing girl with a headset in front of a laptop at home" width={1600} height={1067} sizes="(max-width: 1000px) 70vw, 42vw" loading="eager" />
        </div>
      </header>

      <section className={`${kit.wrap} ${css.start}`}>
        <BookForm country={content.formCountry} />
        <Trust zone="Online only, in every province" />
      </section>

      <section className={`${kit.wrap} ${css.intro}`}>
        <div className="np-quick-answer">
          <h2 id="country-quick-answer">{content.quickAnswer.q}</h2>
          <p>{content.quickAnswer.a}</p>
        </div>
        <div>
          <h2 id="country-why-heading">Why families in {content.countryName} choose online Quran learning</h2>
          <p>{content.whyIntro} See how <Link href="/online-quran-classes">online Quran classes</Link> work.</p>
        </div>
      </section>

      <section className={css.times} aria-labelledby="country-timezones-heading">
        <div className={kit.wrap}>
          <h2 id="country-timezones-heading">Class times in {content.countryName}</h2>
          <CanadaClocks />
          <More label="See every province and clock change">
            <p>{content.timeZonesIntro}</p>
            {content.timeZones.map((z) => <div key={z.zone}><h3>{z.zone}</h3><p>{z.detail}</p></div>)}
            <p>{content.clockNote}</p>
            <p>{content.schoolWeek}</p>
            <Planner content={content} timezone={timezone} />
          </More>
        </div>
      </section>

      <div id="country-guide">
        <section className={`${kit.wrap} ${css.guide}`}>
          <h2 id="country-guide-title">{guide.title}</h2>
          <p>{guide.description}</p>
        </section>

        <section id={route.id} className={css.route}>
          <div>
            <h2>{route.heading}</h2>
            <p>The tutor listens first, then helps you choose. Age does not decide it.</p>
            <ul>
              {route.bullets?.map((b) => {
                const [name, what] = b.split(": ");
                return <li key={b}><h3><Link href={ROUTE_LINKS[name] ?? "/courses"}>{name}</Link></h3><p>{what.charAt(0).toUpperCase() + what.slice(1)}</p></li>;
              })}
            </ul>
            <More label="How to tell which one fits"><GuideBody section={route} bullets={false} /></More>
          </div>
          <Image src="/marketing/canada-quran-stand.jpg" alt="Hands turning the page of a Quran on a carved wooden stand" width={1600} height={1067} sizes="(max-width: 1000px) 100vw, 46vw" loading="lazy" />
        </section>

        <section id={setup.id} className={`${kit.wrap} ${css.setup}`}>
          <h2>{setup.heading}</h2>
          <div>
            <div className={css.pins}>
              <Image src="/marketing/canada-window-study.jpg" alt="A woman in a pink headscarf at a desk by a window, with a laptop and an open book" width={1600} height={1067} sizes="(max-width: 1000px) 100vw, 60vw" loading="lazy" />
              {SETUP.map((s, i) => <span key={s.name} aria-hidden="true" style={{ left: `${s.x}%`, top: `${s.y}%` }}>{i + 1}</span>)}
            </div>
            <div>
              <ol>{SETUP.map((s) => <li key={s.name}><strong>{s.name}</strong>{s.note}</li>)}</ol>
              <p>In winter, leave time for coats, boots and a snack before the lesson.</p>
              <More label="Sound, headphones and summer changes"><GuideBody section={setup} /></More>
            </div>
          </div>
        </section>

        <section id={fees.id} className={css.fees}>
          <div className={kit.wrap}>
            <h2>{fees.heading}</h2>
            <ol>
              <li><strong>3 free lessons</strong><span>Check the tutor, pace and time</span></li>
              <li><strong>Price in US dollars</strong><span><Link href="/pricing">See the plans</Link></span></li>
              <li><strong>Your bank converts it</strong><span>Its own rate, and maybe a fee</span></li>
              <li><strong>Canadian dollars</strong><span>The amount on your statement</span></li>
            </ol>
            <More label="What to confirm before you pay"><GuideBody section={fees} /></More>
          </div>
        </section>

        <section id={progress.id} className={`${kit.wrap} ${css.progress}`}>
          <div>
            <h2>{progress.heading}</h2>
            <p>Ask these four questions every few weeks.</p>
            <More label="How to keep a simple record"><GuideBody section={progress} table={false} /></More>
          </div>
          <dl>{progress.table?.rows.map(([name, q]) => <div key={name}><dt>{name}</dt><dd>{q}</dd></div>)}</dl>
        </section>
      </div>

      <CoursesAndPolicies courses={courses} />

      <Questions content={content} faqs={faqs} facts={facts} cityLinks={cityLinks} reviewedDate={guide.reviewedDate}
        photo={{ src: "/marketing/canada-evening-reading.jpg", alt: "A woman in a pink headscarf reading a book on a sofa beside a lamp", width: 1920, height: 1080, position: "66% 50%" }}>
        {folded.map((s) => <Fold key={s.id} id={s.id} heading={s.heading}><GuideBody section={s} /></Fold>)}
      </Questions>

      <section className={css.final} aria-labelledby="country-final-cta-heading">
        <Image src="/marketing/canada-snowy-street.jpg" alt="" width={1920} height={1280} sizes="100vw" loading="lazy" />
        <div><FinalWords content={content} ctaLabel={ctaLabel} whatsappUrl={whatsappUrl} /></div>
      </section>
    </div>
  );
}
