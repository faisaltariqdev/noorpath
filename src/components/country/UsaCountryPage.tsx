import Image from "next/image";
import { Fragment } from "react";
import UsaTimeClocks from "@/components/country/UsaTimeClocks";
import { richText } from "@/components/country/PlainCountryGuide";
import { Actions, BookForm, CoursesAndPolicies, Crumbs, FinalWords, Fold, kit, MorePlain, Planner, Questions, Trust, type PlainCountryPageProps } from "@/components/country/CountryKit";
import type { PlainBlock } from "@/data/plainCountryGuides";
import css from "./UsaCountryPage.module.css";

const tableOf = (blocks: PlainBlock[]) => {
  const t = blocks.find((b) => b.type === "table");
  return t?.type === "table" ? t : { head: [], rows: [] as string[][] };
};
const listOf = (blocks: PlainBlock[]) => {
  const l = blocks.find((b) => b.type === "ul" || b.type === "ol");
  return l && "items" in l ? l.items : [];
};
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** USA: a school day as a bus route, and one lesson seen on four clocks. */
export default function UsaCountryPage({ content, countryLabel, guide, timezone, ctaLabel, whatsappUrl, courses, cityLinks, facts, faqs }: PlainCountryPageProps) {
  const [help, time, after, month, compare, check, adults] = guide.sections;
  const [young, middle, older, homeschool, weekend] = tableOf(after.blocks).rows;
  const weeks = tableOf(month.blocks).rows;
  const versus = tableOf(compare.blocks);

  return (
    <div className={`${kit.page} ${css.usa}`}>
      <header className={css.hero}>
        <div className={css.heroText}>
          <Crumbs label={countryLabel} />
          <h1 id="country-hero-title">{content.h1}</h1>
          <p>{content.hook}</p>
          <Actions ctaLabel={ctaLabel} whatsappUrl={whatsappUrl} />
        </div>
        <Image src="/marketing/usa-mother-daughter-lesson.jpg" alt="A smiling girl at a table with a tablet, looking at her mother beside her" width={1920} height={1280} sizes="(max-width: 1000px) 100vw, 56vw" loading="eager" fetchPriority="high" />
      </header>

      <section className={`${kit.wrap} ${css.start}`}>
        <div className="np-quick-answer">
          <h2 id="country-quick-answer">{content.quickAnswer.q}</h2>
          <p>{content.quickAnswer.a}</p>
          <Trust zone="Online only, in every state" />
        </div>
        <BookForm country={content.formCountry} />
      </section>

      <div id="country-guide">
        <section id={time.id} className={css.time}>
          <div className={kit.wrap}>
            <h2>{time.heading}</h2>
            <UsaTimeClocks />
            <MorePlain label="All times, states and clock changes" heading={time.heading} blocks={time.blocks} />
          </div>
        </section>

        <section id={help.id} className={css.help}>
          <Image src="/marketing/usa-family-houses.jpg" alt="Family houses with front porches on a sunny American street" width={1920} height={1494} sizes="(max-width: 1000px) 100vw, 50vw" loading="lazy" />
          <div>
            <h2>{help.heading}</h2>
            <p>Your child reads aloud for the whole lesson. This can help when:</p>
            <ul>{listOf(help.blocks).map((i) => <li key={i}>{capital(i)}</li>)}</ul>
            <MorePlain label="From what age?" heading={help.heading} blocks={help.blocks.filter((b) => b.type === "p" && !b.text.endsWith(":"))} />
          </div>
        </section>

        <section id={after.id} className={css.bus}>
          <div className={css.busTop}>
            <Image src="/marketing/usa-school-bus.jpg" alt="The back of a yellow American school bus under a blue sky" width={1920} height={1280} sizes="100vw" loading="lazy" />
            <div className={kit.wrap}>
              <h2>{after.heading}</h2>
              <p>Start with the hour your child is home, not the hour school ends.</p>
            </div>
          </div>
          <div className={kit.wrap}>
            <ol className={css.route}>
              {[homeschool, young, middle, older].map(([who, when, watch]) => (
                <li key={who}><strong>{when}</strong><h3>{who}</h3><p>{watch}</p></li>
              ))}
            </ol>
            <p className={css.weekend}><strong>{weekend[1]}</strong> works at {weekend[0].toLowerCase()}. Check for {weekend[2].charAt(0).toLowerCase() + weekend[2].slice(1)}.</p>
            <MorePlain label="School hours and homeschooling" heading={after.heading} blocks={after.blocks} />
          </div>
        </section>

        <section id={month.id} className={`${kit.wrap} ${css.month}`}>
          <h2>{month.heading}</h2>
          <p>An example, not a promise. Every child moves at a different speed.</p>
          <ol>
            {weeks.map(([n, lesson, home]) => (
              <li key={n}>
                <h3>Week {n}</h3>
                <p><b>In the lesson</b>{lesson}</p>
                <p><b>At home</b>{home}</p>
              </li>
            ))}
          </ol>
          <MorePlain label="Two questions to ask after four weeks" heading={month.heading} blocks={month.blocks.filter((b) => b.type === "p").slice(1)} />
        </section>

        <section id={compare.id} className={css.compare}>
          <div className={kit.wrap}>
            <div className={css.comparePhoto}>
              <Image src="/marketing/usa-mother-daughter-quran.jpg" alt="A woman and a girl in white headscarves reading a Quran on a wooden stand in a mosque" width={1600} height={1189} sizes="(max-width: 1000px) 100vw, 42vw" loading="lazy" />
            </div>
            <div>
              <h2>{compare.heading}</h2>
              <p>If you have a good weekend school nearby, keep it. The two do different jobs.</p>
              <dl>
                <div aria-hidden="true"><dt /><dd>{versus.head[1]}</dd><dd>{versus.head[2]}</dd></div>
                {versus.rows.map(([label, online, school]) => (
                  <Fragment key={label}>
                    <div><dt>{label}</dt><dd><span className={kit.srOnly}>{versus.head[1]}: </span>{online}</dd><dd><span className={kit.srOnly}>{versus.head[2]}: </span>{school}</dd></div>
                  </Fragment>
                ))}
              </dl>
              <MorePlain label="How families use both" heading={compare.heading} blocks={compare.blocks.filter((b) => b.type === "p")} />
            </div>
          </div>
        </section>

        <section id={check.id} className={`${kit.wrap} ${css.check}`}>
          <div>
            <h2>{check.heading}</h2>
            <p>Tick these off during the three free lessons.</p>
            <MorePlain label="Tutor training, fees and discounts" heading={check.heading} blocks={check.blocks.filter((b) => b.type === "p").slice(1)} />
          </div>
          <ul>
            {listOf(check.blocks).map((item, i) => (
              <li key={item}><input type="checkbox" id={`usa-check-${i}`} /><label htmlFor={`usa-check-${i}`}>{richText(item)}</label></li>
            ))}
          </ul>
        </section>

        <section id={adults.id} className={css.adults}>
          <div>
            <h2>{adults.heading}</h2>
            {adults.blocks.map((b, i) => (b.type === "p" ? <p key={i}>{richText(b.text)}</p> : null))}
          </div>
          <Image src="/marketing/usa-adult-lesson.jpg" alt="A woman in a red headscarf and headphones studying on a laptop at home" width={1600} height={1069} sizes="(max-width: 1000px) 100vw, 55vw" loading="lazy" />
        </section>
      </div>

      <CoursesAndPolicies courses={courses} />

      <Questions content={content} faqs={faqs} facts={facts} cityLinks={cityLinks} reviewedDate={guide.reviewedDate}
        photo={{ src: "/marketing/usa-open-quran.jpg", alt: "An open Quran standing on a pale surface", width: 1200, height: 1800, position: "50% 45%" }}>
        <Fold id="country-timezones-heading" heading={`Class times in ${content.countryName}`}><Planner content={content} timezone={timezone} /></Fold>
      </Questions>

      <section className={css.final} aria-labelledby="country-final-cta-heading">
        <div><FinalWords content={content} ctaLabel={ctaLabel} whatsappUrl={whatsappUrl} /></div>
        <Image src="/marketing/usa-learning-together.jpg" alt="" width={1920} height={1280} sizes="(max-width: 1000px) 100vw, 60vw" loading="lazy" />
      </section>
    </div>
  );
}
