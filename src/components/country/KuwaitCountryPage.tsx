import Image from "next/image";
import Link from "next/link";
import { BatteryCharging, BellOff, Mic, MonitorSmartphone } from "lucide-react";
import KuwaitTrialCheck from "@/components/country/KuwaitTrialCheck";
import { Actions, BookForm, CoursesAndPolicies, Crumbs, FinalWords, Fold, GuideBody, guideParts, kit, More, Questions, TimeDetails, Trust, type GuideCountryPageProps } from "@/components/country/CountryKit";
import b from "./CountryBlocks.module.css";
import css from "./KuwaitCountryPage.module.css";

const DAY = [
  { t: "School", w: 5 }, { t: "Lunch and rest", w: 3 }, { t: "Lesson", w: 3, open: true }, { t: "Homework", w: 3 },
  { t: "Lesson", w: 3, open: true }, { t: "Dinner and family", w: 3 }, { t: "Bed", w: 2 },
];
const TREE = [
  { q: "Can your child read joined letters?", no: "Arabic reading foundation", href: "/noorani-qaida" },
  { q: "Do they read without the same mistakes coming back?", no: "Recitation with Tajweed", href: "/learn-tajweed-online" },
  { q: "Do they still remember what they memorised before?", no: "Revision and recitation checking", href: "/hifz-quran-online" },
];
const ENGLISH = [
  { title: "The whole lesson", text: "Your child follows best in English." },
  { title: "Updates to you", text: "Your child learns in Arabic. You read English." },
  { title: "The hard words only", text: "You know some Arabic, but want rules explained." },
];
const SETUP = [
  { icon: Mic, title: "Clear sound", text: "It matters more than a big screen." },
  { icon: MonitorSmartphone, title: "The usual device", text: "Test it at the real lesson time." },
  { icon: BellOff, title: "Alerts off", text: "No messages during the lesson." },
  { icon: BatteryCharging, title: "Charger close by", text: "So the call does not stop." },
];
const SIGNS = [
  { who: "Beginner", sign: "Knows and joins a small group of letters" },
  { who: "Reader", sign: "Uses one correction in new verses" },
  { who: "Hifz student", sign: "Still remembers the older verses" },
];

/** Kuwait: a tall tower at dusk, a check parents fill in after the free lesson, and a three-question course finder. */
export default function KuwaitCountryPage({ content, countryLabel, guide, timezone, ctaLabel, whatsappUrl, courses, cityLinks, facts, faqs }: GuideCountryPageProps) {
  const part = guideParts(guide);
  const fit = part("how-online-lessons-fit-kuwait");
  const route = part("which-course-route");
  const english = part("english-language-tutor-matching");
  const trial = part("trial-lesson");
  const setup = part("technical-setup");
  const progress = part("progress-and-home-support");
  const compare = part("compare-and-decide");
  const folded = ["tutor-evidence", "safeguarding-and-privacy", "pricing-kwd-usd"].map(part);

  return (
    <div className={`${kit.page} ${b.root} ${css.kuwait}`}>
      <header className={css.hero}>
        <div className={css.heroText}>
          <Crumbs label={countryLabel} />
          <h1 id="country-hero-title">{content.h1}</h1>
          <p>{content.hook}</p>
          <Actions ctaLabel={ctaLabel} whatsappUrl={whatsappUrl} />
        </div>
        <Image src="/marketing/kuwait-tower-dusk.jpg" alt="The Liberation Tower in Kuwait City against a pink evening sky" width={1200} height={2133} sizes="(max-width: 1000px) 100vw, 44vw" loading="eager" fetchPriority="high" />
      </header>
      <section className={b.book}>
        <div className={`${kit.wrap} ${b.book} ${css.book}`}><BookForm country={content.formCountry} /><Trust zone="Online only, in Kuwait time" /></div>
      </section>

      <section className={`${b.sec} ${css.answer}`}>
        <div className={kit.wrap}>
          <div className="np-quick-answer">
            <h2 id="country-quick-answer">{content.quickAnswer.q}</h2>
            <p className={b.lead}>{content.quickAnswer.a}</p>
          </div>
          <Image className={b.photo} src="/marketing/kuwait-ahmadi-mosque.jpg" alt="A sand-coloured mosque with a dome and minaret between green trees in Al Ahmadi, Kuwait" width={1200} height={1800} sizes="(max-width: 1000px) 100vw, 30vw" loading="lazy" />
          <div>
            <h2 id="country-why-heading" className={b.sub}>Why families in {content.countryName} choose online Quran learning</h2>
            <p>{content.whyIntro} See how <Link className={b.inline} href="/online-quran-classes">online Quran classes</Link> work.</p>
          </div>
        </div>
      </section>

      <div id="country-guide">
        <section id={trial.id} className={`${b.sec} ${b.tint}`}>
          <div className={kit.wrap}>
            <div className={b.head}><h2>{trial.heading}</h2><p>After the free lesson, answer four questions. We write the next message for you.</p></div>
            <KuwaitTrialCheck />
            <More label="How to prepare for the trial"><GuideBody section={trial} /></More>
          </div>
        </section>

        <section className={b.sec} aria-labelledby="country-timezones-heading">
          <div className={kit.wrap}>
            <div className={b.head}>
              <h2 id="country-timezones-heading">Class times in {content.countryName}</h2>
              <p>One clock, all year. Most school days have two good gaps for a lesson.</p>
            </div>
            <ol className={css.day} aria-label="An example school day">{DAY.map((d, i) => <li key={i} data-open={d.open || undefined} style={{ flexGrow: d.w }}>{d.t}</li>)}</ol>
            <TimeDetails content={content} timezone={timezone} label="Weekends and trial times" />
            <div id={fit.id} className={css.fit}>
              <h2 className={b.sub}>{fit.heading}</h2>
              <p>Mark school, prayer, meals and family visits first. Then send us two or three gaps that repeat every week.</p>
              <More label="Travel, holidays and missed lessons"><GuideBody section={fit} /></More>
            </div>
          </div>
        </section>

        <section className={`${b.sec} ${b.dark} ${css.tree}`}>
          <div className={kit.wrap}>
            <div className={b.head}>
              <h2 id="country-guide-title">{guide.title}</h2>
              <p>{guide.description}</p>
            </div>
            <div id={route.id}>
              <h2 className={b.sub}>{route.heading}</h2>
              <ol>
                {TREE.map((t) => <li key={t.q}><h3>{t.q}</h3><p><span>No</span><Link href={t.href}>{t.no}</Link></p></li>)}
                <li data-end><h3>Three times yes?</h3><p><span>Next</span><Link href="/hifz-quran-online">New Hifz with daily revision</Link></p></li>
              </ol>
              <More label="Why past classes do not decide the level"><GuideBody section={route} /></More>
            </div>
          </div>
        </section>

        <section id={english.id} className={b.sec}>
          <div className={`${kit.wrap} ${b.two} ${css.english}`}>
            <Image className={b.photo} src="/marketing/kuwait-woman-laptop.jpg" alt="A smiling woman in a dark headscarf with a laptop on a blue sofa" width={1920} height={1280} sizes="(max-width: 1000px) 100vw, 52vw" loading="lazy" />
            <div>
              <h2>{english.heading}</h2>
              <p className={b.lead}>Yes. Tell us which part you need in English.</p>
              <ul>{ENGLISH.map((e) => <li key={e.title}><h3>{e.title}</h3><p>{e.text}</p></li>)}</ul>
              <More label="How matching works"><GuideBody section={english} /></More>
            </div>
          </div>
        </section>

        <section id={setup.id} className={css.setup}>
          <Image src="/marketing/kuwait-boy-evening.jpg" alt="A boy at a desk in the evening, talking to a teacher on a laptop under a lamp" width={1920} height={1280} sizes="100vw" loading="lazy" />
          <div className={kit.wrap}>
            <div>
              <h2>{setup.heading}</h2>
              <ul>{SETUP.map(({ icon: Icon, title, text }) => <li key={title}><Icon size={24} strokeWidth={1.7} aria-hidden="true" /><div><h3>{title}</h3><p>{text}</p></div></li>)}</ul>
              <More label="Sound, light and dropped calls"><GuideBody section={setup} /></More>
            </div>
          </div>
        </section>

        <section id={compare.id} className={b.sec}>
          <div className={kit.wrap}>
            <h2 className={css.wide}>{compare.heading}</h2>
            <div className={css.compare}>
              <div><h3>Choose an online lesson for</h3><ul><li>No driving in the heat</li><li>More tutors to match from</li><li>One child, one tutor</li></ul></div>
              <div><h3>Choose a local class for</h3><ul><li>A teacher in the room</li><li>Friends and community</li><li>No need for good internet</li></ul></div>
            </div>
            <More label="Ask every provider the same questions"><GuideBody section={compare} /></More>
          </div>
        </section>

        <section id={progress.id} className={`${b.sec} ${b.tint}`}>
          <div className={`${kit.wrap} ${b.two} ${css.progress}`}>
            <div>
              <h2>{progress.heading}</h2>
              <p>Look for one small sign, not a number of pages.</p>
              <dl>{SIGNS.map((s) => <div key={s.who}><dt>{s.who}</dt><dd>{s.sign}</dd></div>)}</dl>
              <More label="How to keep a simple note"><GuideBody section={progress} /></More>
            </div>
            <Image className={b.photo} src="/marketing/kuwait-quran-beads.jpg" alt="An open Quran on a wooden stand with green prayer beads across the page" width={1920} height={1465} sizes="(max-width: 1000px) 100vw, 42vw" loading="lazy" />
          </div>
        </section>
      </div>

      <CoursesAndPolicies courses={courses} />

      <Questions content={content} faqs={faqs} facts={facts} cityLinks={cityLinks} reviewedDate={guide.reviewedDate}>
        {folded.map((s) => <Fold key={s.id} id={s.id} heading={s.heading}><GuideBody section={s} /></Fold>)}
      </Questions>

      <section className={css.final} aria-labelledby="country-final-cta-heading">
        <div className={kit.wrap}><div><FinalWords content={content} ctaLabel={ctaLabel} whatsappUrl={whatsappUrl} /></div></div>
      </section>
    </div>
  );
}
