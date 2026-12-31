import Image from "next/image";
import Link from "next/link";
import { Eye, Home, MessageCircle, NotebookPen, UserCheck } from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";
import NetherlandsPlanner from "@/components/country/NetherlandsPlanner";
import { Actions, BookForm, CoursesAndPolicies, Crumbs, FinalWords, Fold, GuideBody, guideParts, kit, More, Questions, TimeDetails, Trust, type GuideCountryPageProps } from "@/components/country/CountryKit";
import { CONTACT } from "@/lib/academyFacts";
import b from "./CountryBlocks.module.css";
import css from "./NetherlandsCountryPage.module.css";

const HOUSES = [
  { skill: "Knows single letters", course: "Noorani Qaida", href: "/noorani-qaida" },
  { skill: "Joins letters into words", course: "Quran reading for kids", href: "/online-quran-classes-for-kids" },
  { skill: "Reads new lines well", course: "Tajweed", href: "/learn-tajweed-online" },
  { skill: "Remembers and revises", course: "Hifz", href: "/hifz-quran-online" },
];
const WEEK = [
  { d: "Mon" }, { d: "Tue" }, { d: "Wed", what: "Online", text: "Fix one sound" }, { d: "Thu" }, { d: "Fri" }, { d: "Sat", what: "Mosque", text: "Friends and group" }, { d: "Sun" },
];
const TRUST = [
  { icon: Home, title: "A family room", text: "Young children learn where you can see them." },
  { icon: Eye, title: "Sit in", text: "Watch the lesson when you wish." },
  { icon: UserCheck, title: "Know the tutor", text: "Ask who teaches after the free lessons." },
  { icon: NotebookPen, title: "Ask about progress", text: "Agree how you will hear about it." },
];
const FEMALE = "Assalamu alaikum NoorPath. We live in the Netherlands and would like a female teacher. Two times that suit us are: ";

/** The Netherlands: a canal photo, and lessons planned one after another for siblings. */
export default function NetherlandsCountryPage({ content, countryLabel, guide, timezone, ctaLabel, whatsappUrl, courses, cityLinks, facts, faqs }: GuideCountryPageProps) {
  const part = guideParts(guide);
  const fit = part("netherlands-fit");
  const week = part("dutch-school-week");
  const near = part("netherlands-near-me");
  const course = part("courses-netherlands");
  const female = part("netherlands-female-tutors");
  const trust = part("trust-netherlands");
  const folded = ["pricing-usd-eur-nl", "netherlands-faq-block"].map(part);

  return (
    <div className={`${kit.page} ${b.root} ${css.nl}`}>
      <header className={css.hero}>
        <div className={css.heroText}>
          <Crumbs label={countryLabel} />
          <h1 id="country-hero-title">{content.h1}</h1>
          <p>{content.hook}</p>
          <Actions ctaLabel={ctaLabel} whatsappUrl={whatsappUrl} />
          <Trust zone="Online only, in Dutch time" />
        </div>
        <div className={css.photos}>
          <Image src="/marketing/netherlands-canal-autumn.jpg" alt="Brick canal houses with stepped roofs and autumn trees beside the water in the Netherlands" width={1920} height={1282} sizes="(max-width: 1000px) 100vw, 50vw" loading="eager" fetchPriority="high" />
          <Image src="/marketing/netherlands-siblings-tablet.jpg" alt="A brother and sister looking at a tablet together on a sofa" width={1920} height={1280} sizes="(max-width: 1000px) 46vw, 24vw" loading="eager" />
        </div>
      </header>
      <div className={`${kit.wrap} ${css.bar}`}><BookForm country={content.formCountry} /></div>

      <section className={b.sec}>
        <div className={`${kit.wrap} ${b.two} ${css.answer}`}>
          <div>
            <div className="np-quick-answer">
              <h2 id="country-quick-answer">{content.quickAnswer.q}</h2>
              <p className={b.lead}>{content.quickAnswer.a}</p>
            </div>
            <h2 id="country-why-heading" className={b.sub}>Why families in {content.countryName} choose online Quran learning</h2>
            <p>{content.whyIntro} See how <Link className={b.inline} href="/online-quran-classes">online Quran classes</Link> work.</p>
          </div>
          <Image className={b.photo} src="/marketing/netherlands-family-room.jpg" alt="A family at home, one parent with a laptop and one reading with a child on the floor" width={1920} height={1280} sizes="(max-width: 1000px) 100vw, 50vw" loading="lazy" />
        </div>
      </section>

      <section className={`${b.sec} ${b.tint}`} aria-labelledby="country-timezones-heading">
        <div className={kit.wrap}>
          <div className={b.head}>
            <h2 id="country-timezones-heading">Class times in {content.countryName}</h2>
            <p>More than one child? Each has their own lesson, one after the other, on the same tablet.</p>
          </div>
          <NetherlandsPlanner />
          <TimeDetails content={content} timezone={timezone} label="Clock changes and trial times" />
          <div id={week.id}><More label="Homework, holidays and study weeks"><h2 className={b.sub}>{week.heading}</h2><GuideBody section={week} /></More></div>
        </div>
      </section>

      <div id="country-guide">
        <section className={css.guide}>
          <Image src="/marketing/netherlands-canal-houses.jpg" alt="A long row of tall, narrow canal houses standing in the water in Amsterdam" width={1920} height={1280} sizes="100vw" loading="lazy" />
          <div className={kit.wrap}>
            <div>
              <h2 id="country-guide-title">{guide.title}</h2>
              <p>{guide.description}</p>
            </div>
          </div>
        </section>

        <section id={course.id} className={css.course}>
          <div className={kit.wrap}>
            <div className={b.head}><h2>{course.heading}</h2><p>Find what your child can do today. Start there.</p></div>
            <ol>{HOUSES.map((h) => <li key={h.skill}><div><span>{h.skill}</span><Link href={h.href}>{h.course}</Link></div></li>)}</ol>
            <More label="Practice at home, in Dutch or your own language"><GuideBody section={course} /></More>
          </div>
        </section>

        <section id={near.id} className={b.sec}>
          <div className={`${kit.wrap} ${b.two} ${css.near}`}>
            <Image className={b.photo} src="/marketing/netherlands-bike-square.jpg" alt="A bicycle leaning on a signpost in a sunny square in Amsterdam" width={1200} height={1800} sizes="(max-width: 1000px) 100vw, 36vw" loading="lazy" />
            <div>
              <h2>{near.heading}</h2>
              <p className={b.lead}>The lesson comes to your home by video. Many families keep the mosque class and add one lesson in the week.</p>
              <ol className={css.week} aria-label="An example week">{WEEK.map((w) => <li key={w.d} data-on={w.what}><span>{w.d}</span>{w.what && <><strong>{w.what}</strong><small>{w.text}</small></>}</li>)}</ol>
              <More label="When a local class is the right choice"><GuideBody section={near} /></More>
              <div id={fit.id} className={css.fit}>
                <h2 className={b.sub}>{fit.heading}</h2>
                <p>It often fits a shy child, a beginner, or a family far from a big mosque class.</p>
                <More label="Who it suits, and how to check"><GuideBody section={fit} /></More>
              </div>
            </div>
          </div>
        </section>

        <section id={female.id}>
          <div className={`${kit.wrap} ${b.joined} ${css.female}`}>
            <div>
              <h2>{female.heading}</h2>
              <p>{female.directAnswer}</p>
              <WhatsAppLink href={`${CONTACT.whatsappUrl}?text=${encodeURIComponent(FEMALE)}`} target="_blank" rel="noopener noreferrer" className={b.send}><MessageCircle size={18} aria-hidden="true" /> Ask for a female teacher</WhatsAppLink>
              <More label="How to be matched faster"><GuideBody section={female} /></More>
            </div>
            <Image src="/marketing/netherlands-tutor-wave.jpg" alt="A smiling woman in a cream headscarf waving at a laptop on a desk" width={1920} height={1280} sizes="(max-width: 1000px) 100vw, 56vw" loading="lazy" />
          </div>
        </section>

        <section id={trust.id} className={b.sec}>
          <div className={`${kit.wrap} ${css.trust}`}>
            <h2>{trust.heading}</h2>
            <div>
              <ul>{TRUST.map(({ icon: Icon, title, text }) => <li key={title}><Icon size={26} strokeWidth={1.6} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></li>)}</ul>
              <More label="Safety questions to ask us"><GuideBody section={trust} /></More>
            </div>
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
