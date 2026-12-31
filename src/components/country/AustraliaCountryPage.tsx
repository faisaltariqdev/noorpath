import Image from "next/image";
import Link from "next/link";
import AustraliaMap from "@/components/country/AustraliaMap";
import { Actions, BookForm, CoursesAndPolicies, Crumbs, FinalWords, Fold, GuideBody, kit, More, Planner, Questions, Trust, type GuideCountryPageProps } from "@/components/country/CountryKit";
import css from "./AustraliaCountryPage.module.css";

/** Australia: a map of state times, a school year, and a before-and-after page each term. */
export default function AustraliaCountryPage({ content, countryLabel, guide, timezone, ctaLabel, whatsappUrl, courses, cityLinks, facts, faqs }: GuideCountryPageProps) {
  const part = (id: string) => {
    const s = guide.sections.find((x) => x.id === `au-guide-${id}`);
    if (!s) throw new Error(`Missing Australia guide section ${id}`);
    return s;
  };
  const why = part("why");
  const best = part("best-for-kids");
  const madrasa = part("madrasa");
  const tajweed = part("tajweed");
  const start = part("start");
  const progress = part("progress");
  const folded = ["times", "tutor", "fees"].map(part);

  return (
    <div className={`${kit.page} ${css.australia}`}>
      <header className={css.hero}>
        <Image src="/marketing/australia-sydney-harbour.jpg" alt="Sydney Opera House and the Harbour Bridge on a bright day, with boats on the water" width={1920} height={1280} sizes="100vw" loading="eager" fetchPriority="high" />
        <div className={kit.wrap}>
          <div className={css.heroText}>
            <Crumbs label={countryLabel} />
            <h1 id="country-hero-title">{content.h1}</h1>
            <p>{content.hook}</p>
            <Actions ctaLabel={ctaLabel} whatsappUrl={whatsappUrl} />
            <Trust zone="Online only, in every state" />
          </div>
          <BookForm country={content.formCountry} />
        </div>
      </header>

      <section className={css.intro}>
        <Image src="/marketing/australia-father-son-reading.jpg" alt="A father and his son sitting on a red carpet, reading the Quran together" width={1200} height={1800} sizes="(max-width: 1000px) 100vw, 38vw" loading="lazy" />
        <div>
          <div className="np-quick-answer">
            <h2 id="country-quick-answer">{content.quickAnswer.q}</h2>
            <p>{content.quickAnswer.a}</p>
          </div>
          <h2 id="country-why-heading">Why families in {content.countryName} choose online Quran learning</h2>
          <p>{content.whyIntro} See how <Link href="/online-quran-classes">online Quran classes</Link> work.</p>
        </div>
      </section>

      <section className={css.times} aria-labelledby="country-timezones-heading">
        <div className={kit.wrap}>
          <h2 id="country-timezones-heading">Class times in {content.countryName}</h2>
          <AustraliaMap />
          <div className={css.year} role="img" aria-label="In 2027 daylight saving ends on 4 April and starts again on 3 October in Sydney and Melbourne">
            <span style={{ flexGrow: 94 }}>Summer time</span><span style={{ flexGrow: 182 }}>Standard time</span><span style={{ flexGrow: 89 }}>Summer time</span>
          </div>
          <p className={css.yearNote}><span>4 April 2027: one hour back</span><span>3 October 2027: one hour forward</span></p>
          <More label="See every time zone and local notes">
            <p>{content.timeZonesIntro}</p>
            {content.timeZones.map((z) => <div key={z.zone}><h3>{z.zone}</h3><p>{z.detail}</p></div>)}
            <p>{content.clockNote}</p>
            <p>{content.schoolWeek}</p>
            {content.localNotes && (
              <>
                <h3>Notes for families in {content.countryName}</h3>
                {content.localNotes.map((n) => (
                  <div key={n.title}><h4>{n.title}</h4><p>{n.body} {n.link && <Link href={n.link.href}>{n.link.label}</Link>}</p></div>
                ))}
              </>
            )}
            <Planner content={content} timezone={timezone} />
          </More>
        </div>
      </section>

      <div id="country-guide">
        <section className={`${kit.wrap} ${css.guide}`}>
          <h2 id="country-guide-title">{guide.title}</h2>
          <p>{guide.description}</p>
        </section>

        <section id={why.id} className={css.why}>
          <Image src="/marketing/australia-suburb-aerial.jpg" alt="Streets and red and grey roofs of an Australian suburb seen from above" width={1280} height={960} sizes="(max-width: 1000px) 100vw, 60vw" loading="lazy" />
          <div>
            <h2>{why.heading}</h2>
            <p>A local class may be:</p>
            <ul><li>Far away</li><li>Full</li><li>At the same time as sport</li></ul>
            <p>A one-to-one lesson at home fixes all three.</p>
            <More label="Read more"><GuideBody section={why} /></More>
          </div>
        </section>

        <section id={start.id} className={`${kit.wrap} ${css.begin}`}>
          <h2>{start.heading}</h2>
          <p>{start.directAnswer}</p>
          <table>
            <thead><tr>{start.table?.headers.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>{start.table?.rows.map(([a, b]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td></tr>)}</tbody>
          </table>
          {start.paragraphs.length > 0 && <More label="Read more"><GuideBody section={start} table={false} /></More>}
        </section>

        <section id={madrasa.id} className={css.madrasa}>
          <Image src="/marketing/australia-beach.jpg" alt="Waves on a wide, empty sandy beach under a blue sky" width={1600} height={1067} sizes="100vw" loading="lazy" />
          <div className={kit.wrap}>
            <div>
              <h2>{madrasa.heading}</h2>
              <p>{madrasa.directAnswer}</p>
              <dl>
                <div><dt>Madrasa</dt><dd>Community</dd></div>
                <div><dt>Online</dt><dd>Letters and rules</dd></div>
                <div><dt>Holidays</dt><dd>Reading carries on</dd></div>
              </dl>
              <More label="Big groups and school holidays"><GuideBody section={madrasa} /></More>
            </div>
          </div>
        </section>

        <section id={best.id} className={`${kit.wrap} ${css.best}`}>
          <div>
            <h2>{best.heading}</h2>
            <p>There is no single best class. Use the free trial to check these with your own child.</p>
            <More label="Read more"><GuideBody section={best} bullets={false} /></More>
          </div>
          <ul>{best.bullets?.map((b) => <li key={b}>{b}</li>)}</ul>
        </section>

        <section id={tajweed.id} className={css.tajweed}>
          <div>
            <h2>{tajweed.heading}</h2>
            <p>{tajweed.directAnswer}</p>
            <More label="Fitting lessons around uni or work"><GuideBody section={tajweed} /></More>
          </div>
          <Image src="/marketing/australia-adult-reading.jpg" alt="A woman in a headscarf writing notes on a sofa, with a tablet beside her" width={1920} height={1280} sizes="(max-width: 1000px) 100vw, 60vw" loading="lazy" />
        </section>

        <section id={progress.id} className={`${kit.wrap} ${css.progress}`}>
          <h2>{progress.heading}</h2>
          <p>{progress.directAnswer}</p>
          <ol>
            <li><strong>Week one</strong><span>Your child reads one page</span></li>
            <li><strong>During the term</strong><span>Lessons and short practice</span></li>
            <li><strong>Last week</strong><span>The same page again. Compare the two</span></li>
          </ol>
          <More label="Read more"><GuideBody section={progress} /></More>
        </section>
      </div>

      <CoursesAndPolicies courses={courses} />

      <Questions content={content} faqs={faqs} facts={facts} cityLinks={cityLinks} reviewedDate={guide.reviewedDate}
        photo={{ src: "/marketing/australia-open-quran.jpg", alt: "An open Quran resting on a rock in the shade of leaves", width: 1600, height: 1067, position: "55% 50%" }}>
        {folded.map((s) => <Fold key={s.id} id={s.id} heading={s.heading}><GuideBody section={s} /></Fold>)}
      </Questions>

      <section className={css.final} aria-labelledby="country-final-cta-heading">
        <div className={kit.wrap}><FinalWords content={content} ctaLabel={ctaLabel} whatsappUrl={whatsappUrl} /></div>
        <Image src="/marketing/australia-melbourne.jpg" alt="" width={1440} height={809} sizes="100vw" loading="lazy" />
      </section>
    </div>
  );
}
