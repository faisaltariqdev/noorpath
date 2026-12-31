import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";
import { BookForm, CoursesAndPolicies, Fold, kit, MorePlain, Planner, Questions, Trust } from "@/components/country/CountryKit";
import UkEveningChart from "@/components/country/UkEveningChart";
import { PlainBlocks, richText } from "@/components/country/PlainCountryGuide";
import type { CityLocalFact } from "@/data/cityLocalFacts";
import type { CountryContent, CountryFaq } from "@/data/countryMarkets";
import type { PlainGuide } from "@/data/plainCountryGuides";
import { TRIAL_OFFER } from "@/lib/academyFacts";
import css from "./UkCountryPage.module.css";

interface Props {
  content: CountryContent;
  guide: PlainGuide;
  timezone: string;
  ctaLabel: string;
  whatsappUrl: string;
  courses: { title: string; href: string }[];
  cityLinks: { label: string; href: string }[];
  facts: CityLocalFact[];
  faqs: CountryFaq[];
}

/** Starting points from the first-lesson section, lowest level first. */
const LEVELS = [
  { who: "New to Arabic letters", next: "Noorani Qaida", href: "/noorani-qaida" },
  { who: "Started at a mosque", next: "Same page, same book" },
  { who: "Reads slowly", next: "Short lines" },
  { who: "Reads well", next: "Tajweed", href: "/learn-tajweed-online" },
];

/** Minutes per day, from the example week in the guide. Circle area follows the minutes. */
const WEEK = [
  { day: "Mon", minutes: 45, label: "30–45", what: "Online lesson", lesson: true },
  { day: "Tue", minutes: 5, label: "5", what: "Read to a parent" },
  { day: "Wed", minutes: 5, label: "5", what: "Game or rest" },
  { day: "Thu", minutes: 45, label: "30–45", what: "Online lesson", lesson: true },
  { day: "Fri", minutes: 5, label: "5", what: "Repeat a sound" },
  { day: "Weekend", minutes: 10, label: "5–10", what: "Short reading" },
];

export default function UkCountryPage({ content, guide, timezone, ctaLabel, whatsappUrl, courses, cityLinks, facts, faqs }: Props) {
  const [first, times, week, clocks, compare, tutor, pay] = guide.sections;
  const compareTable = compare.blocks.find((b) => b.type === "table");
  const signs = tutor.blocks.find((b) => b.type === "ul" || b.type === "ol");
  const whatsapp = (
    <WhatsAppLink href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={kit.ghost}>
      <MessageCircle size={18} aria-hidden="true" /> Contact Us on WhatsApp
    </WhatsAppLink>
  );

  return (
    <div className={`${kit.page} ${css.uk}`}>
      <header className={css.hero}>
        <Image src="/marketing/uk-home-lesson.jpg" alt="A father and his young son sitting on a sofa at home, looking at a laptop together" width={2000} height={1333} sizes="100vw" loading="eager" fetchPriority="high" />
        <div className={kit.wrap}>
          <nav aria-label="Breadcrumb" className={kit.crumbs}>
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/locations">Locations</Link><span aria-hidden="true">/</span>
            <span aria-current="page">United Kingdom</span>
          </nav>
          <h1 id="country-hero-title">{content.h1}</h1>
          <p>{content.hook}</p>
          <div className={kit.actions}>
            <a href="#trial" className={kit.solid}>{ctaLabel}</a>
            {whatsapp}
          </div>
        </div>
      </header>

      <section className={css.book}>
        <div className={kit.wrap}>
          <BookForm country={content.formCountry} />
          <Trust zone="Online only, in UK time" />
        </div>
      </section>

      <section className={`${kit.wrap} ${css.how} np-quick-answer`}>
        <div>
          <h2 id="country-quick-answer">{content.quickAnswer.q}</h2>
          <p>{content.quickAnswer.a}</p>
        </div>
        <ol>
          <li><h3>Choose a time</h3></li>
          <li><h3>Meet your tutor</h3></li>
          <li><h3>Try 3 free lessons</h3></li>
        </ol>
      </section>

      <div id="country-guide">
        <section id={first.id} className={css.first}>
          <div className={css.firstPhoto}>
            <Image src="/marketing/uk-boy-reading-quran.jpg" alt="A boy sitting on a red carpet with an open Quran in front of him" width={1200} height={1800} sizes="(max-width: 1000px) 100vw, 40vw" loading="lazy" />
          </div>
          <div className={css.firstText}>
            <h2>{first.heading}</h2>
            <p>Your child reads a little. The tutor finds the right step.</p>
            <ol className={css.stairs}>
              {LEVELS.map((l, i) => (
                <li key={l.who} style={{ "--step": i } as CSSProperties}>
                  <strong>{l.who}</strong>
                  <span>{l.href ? <Link href={l.href}>{l.next}</Link> : l.next}</span>
                </li>
              ))}
            </ol>
            <MorePlain label="More about the first lesson" heading={first.heading} blocks={first.blocks} />
          </div>
        </section>

        <section id={times.id} className={css.evening}>
          <div className={kit.wrap}>
            <h2>{times.heading}</h2>
            <UkEveningChart />
            <MorePlain label="See why each time works" heading={times.heading} blocks={times.blocks} />
          </div>
        </section>

        <section id={week.id} className={`${kit.wrap} ${css.week}`}>
          <h2>{week.heading}</h2>
          <p>An eight-year-old with two lessons a week. The circles show minutes.</p>
          <ol>
            {WEEK.map((d) => (
              <li key={d.day} className={d.lesson ? css.lesson : undefined}>
                <span className={css.dot}><i style={{ "--d": `${Math.round(Math.sqrt(d.minutes / 45) * 132)}px` } as CSSProperties}>{d.lesson ? d.label : null}</i></span>
                <strong>{d.day}</strong>
                <span>{d.what}{d.lesson ? null : `, ${d.label} min`}</span>
              </li>
            ))}
          </ol>
          <MorePlain label="See the full week" heading={week.heading} blocks={week.blocks} />
        </section>

        <section id={clocks.id} className={css.clocks}>
          <div className={css.clocksText}>
            <h2>{clocks.heading}</h2>
            <p>Ask for your lesson in UK time. Check the first one after each change.</p>
            <div className={css.year} role="img" aria-label="In 2027 the UK is on GMT until 28 March, on BST until 31 October, then on GMT again">
              <span style={{ flexGrow: 87 }}>GMT</span>
              <span style={{ flexGrow: 217 }}>BST</span>
              <span style={{ flexGrow: 61 }}>GMT</span>
            </div>
            <dl>
              <div><dt>28 March 2027</dt><dd>One hour forward</dd></div>
              <div><dt>31 October 2027</dt><dd>One hour back</dd></div>
            </dl>
            <MorePlain label="Winter and prayer times" heading={clocks.heading} blocks={clocks.blocks} />
          </div>
          <div className={css.clocksPhoto}>
            <Image src="/marketing/uk-big-ben-day.jpg" alt="Big Ben and a street lamp against a clear blue sky in London" width={1200} height={1800} sizes="(max-width: 1000px) 100vw, 42vw" loading="lazy" />
          </div>
        </section>

        <section id={compare.id} className={`${kit.wrap} ${css.compare}`}>
          <h2>{compare.heading}</h2>
          {compareTable?.type === "table" && (
            <table>
              <thead><tr>{compareTable.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
              <tbody>
                {compareTable.rows.map(([label, ...cells]) => (
                  <tr key={label}><th scope="row">{label}</th>{cells.map((c, i) => <td key={i}>{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          )}
          <MorePlain label="Many families use both. Which suits your child?" heading={compare.heading} blocks={compare.blocks.filter((b) => b.type === "p")} />
        </section>

        <section id={tutor.id} className={css.tutor}>
          <div className={css.tutorPhoto}>
            <Image src="/marketing/uk-tutor-laptop.jpg" alt="A smiling woman in a headscarf holding an open laptop" width={1600} height={1067} sizes="(max-width: 1000px) 100vw, 55vw" loading="lazy" />
          </div>
          <div className={css.tutorText}>
            <h2>{tutor.heading}</h2>
            <p>In the free lessons, look for three things.</p>
            {signs && "items" in signs && <ul>{signs.items.map((s) => <li key={s}>{richText(s)}</li>)}</ul>}
            <MorePlain label="Training, changing tutor and safeguarding" heading={tutor.heading} blocks={tutor.blocks.filter((b) => b.type === "p")} />
          </div>
        </section>

      </div>

      <CoursesAndPolicies courses={courses} />

      <Questions content={content} faqs={faqs} facts={facts} cityLinks={cityLinks} reviewedDate={guide.reviewedDate}
        photo={{ src: "/marketing/uk-quran-reading-hands.jpg", alt: "Two people reading an open Quran together on a red patterned carpet", width: 1600, height: 1067, position: "62% 50%" }}>
        <Fold id={pay.id} heading={pay.heading}><PlainBlocks heading={pay.heading} blocks={pay.blocks} /></Fold>
        <Fold heading={`Class times in ${content.countryName}`}><Planner content={content} timezone={timezone} /></Fold>
      </Questions>

      <section className={css.final} aria-labelledby="country-final-cta-heading">
        <Image src="/marketing/uk-father-son-quran.jpg" alt="" width={1920} height={1280} sizes="100vw" loading="lazy" />
        <div className={kit.wrap}>
          <h2 id="country-final-cta-heading">Book from {content.countryName}</h2>
          <p>{TRIAL_OFFER}, no card.</p>
          <div className={kit.actions}>
            <a href="#trial" className={kit.solid}>{ctaLabel}</a>
            {whatsapp}
          </div>
        </div>
      </section>
    </div>
  );
}
