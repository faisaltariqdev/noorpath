import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ChevronDown, MessageCircle, Star } from "lucide-react";
import CTAForm from "@/components/CTAForm";
import WhatsAppLink from "@/components/WhatsAppLink";
import HeroFilm from "@/components/home/HeroFilm";
import StartPicker from "@/components/home/StartPicker";
import kit from "@/components/country/CountryKit.module.css";
import { featuredTrustpilotReviews, getTrustpilotAggregateFromReviews, type TrustpilotReview } from "@/data/trustpilotReviews";
import { CANCELLATION_NOTICE_DAYS, CONTACT, ENROLLED_STUDENTS_DISPLAY, REFUND_WINDOW_DAYS, TRIAL, TRIAL_OFFER, TRUSTPILOT, TUTOR_FACTS } from "@/lib/academyFacts";
import { whatsappHref } from "@/lib/whatsappHref";
import css from "./Home.module.css";

/**
 * Home page sections. Same green, gold and cream base as the country pages, with real photos.
 * Cartoon pictures are kept for the children's Qaida material only.
 */
const TRIAL_PAGE = "/free-quran-classes-online";

const PHOTOS = {
  "home-film-poster": ["A girl in a grey hijab reading a large open Quran beside arched windows", 1280, 854],
  "home-parent-tablet": ["A mother in a light hijab smiling at a tablet at home", 1920, 1280],
  "home-child-screen": ["A young child at a desk watching a teacher on a laptop screen", 1920, 1280],
  "netherlands-siblings-tablet": ["A brother and sister sharing a tablet on the sofa", 1920, 1280],
  "uk-boy-reading-quran": ["A boy in white sitting with an open Quran on a red carpet", 1200, 1800],
  "saudi-finger-quran": ["A child's finger following a line in an open Quran", 1600, 1067],
  "home-boy-reading": ["A boy in a white cap reading from a large open Quran", 1920, 2560],
  "home-quran-stand": ["A Quran with a gold cover on a carved wooden stand over a green carpet", 1920, 1280],
  "uk-father-son-quran": ["A father and son sitting together with an open Quran", 1920, 1280],
  "home-ask-wave": ["A woman in a black hijab and glasses waving from her desk", 1920, 1137],
  "uk-big-ben-day": ["Big Ben against a clear blue sky in London", 1200, 1800],
  "usa-family-houses": ["Family houses on a street in the United States", 1920, 1494],
  "uae-dubai-evening": ["The Dubai skyline in the evening", 1920, 1280],
  "canada-snow-house": ["A house in the snow in Canada", 1920, 1280],
  "australia-sydney-harbour": ["Sydney Harbour in Australia", 1920, 1280],
  "india-charminar": ["The Charminar in Hyderabad, India", 1920, 1280],
} as const;
type PhotoName = keyof typeof PHOTOS;

function Photo({ name, sizes, pos, eager }: { name: PhotoName; sizes: string; pos?: string; eager?: boolean }) {
  const [alt, width, height] = PHOTOS[name];
  return <Image src={`/marketing/${name}.jpg`} alt={alt} width={width} height={height} sizes={sizes} style={pos ? { objectPosition: pos } : undefined} {...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : { loading: "lazy" as const })} />;
}

export function Home({ children }: { children: ReactNode }) {
  return <div className={`${kit.page} ${css.home}`}>{children}</div>;
}

export function Hero() {
  return (
    <section id="home" className={css.hero}>
      <div className={css.heroMain}>
        <div className={css.heroWords}>
          <h1><span>NoorPath Academy</span> Online Quran classes for kids and adults</h1>
          <p className="np-quick-answer">
            Your child or you, one tutor, live on screen. NoorPath Academy teaches online only, from first Arabic letters to Tajweed and Hifz.
            Try <strong>{TRIAL_OFFER}</strong> before choosing a plan.
          </p>
          <div className={css.heroActions}>
            <Link href={TRIAL_PAGE} className={css.gold}>Book Free Trial Now</Link>
            <Link href="#starting-point" className={css.outline}>Find my starting point</Link>
          </div>
          <Link href="/noorani-qaida/games" className={css.heroLink}>Free Qaida Games</Link>
        </div>
        <div className={css.stage}>
          <Photo name="home-film-poster" sizes="(max-width: 1000px) 100vw, 70vw" pos="62% 50%" eager />
          <HeroFilm />
        </div>
      </div>
      <ul className={css.proof}>
        <li><strong>{ENROLLED_STUDENTS_DISPLAY}</strong> students</li>
        <li><strong>{TRIAL.classes} free</strong> classes</li>
        <li><strong>No credit card</strong> required</li>
        <li><strong><Star size={20} aria-hidden="true" /> {TRUSTPILOT.score}/5</strong> <a href={TRUSTPILOT.url} target="_blank" rel="noopener noreferrer">on Trustpilot ({TRUSTPILOT.reviewCount} reviews)</a></li>
      </ul>
    </section>
  );
}

const STEPS: { photo: PhotoName; pos?: string; title: string; text: string }[] = [
  { photo: "home-parent-tablet", pos: "50% 30%", title: "Pick a time", text: `Book ${TRIAL.classes} free ${TRIAL.durationMinutes}-minute lessons. Tell us the age, level and times that suit you.` },
  { photo: "home-child-screen", pos: "50% 60%", title: "Meet your tutor live", text: "One tutor, one learner, on Zoom or Google Meet. The tutor listens and corrects each sound." },
  { photo: "netherlands-siblings-tablet", pos: "50% 30%", title: "Practise between lessons", text: "Children can play free letter games at home. Adults get one clear thing to repeat." },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className={css.sec} aria-labelledby="how-it-works-heading">
      <div className={kit.wrap}>
        <h2 id="how-it-works-heading">Your first online Quran class in 3 steps</h2>
        <ol className={css.steps}>
          {STEPS.map((s) => (
            <li key={s.title}>
              <Photo name={s.photo} pos={s.pos} sizes="(max-width: 760px) 100vw, 33vw" />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function StartingPoint() {
  return (
    <section id="starting-point" className={`${css.sec} ${css.cream}`} aria-labelledby="starting-point-heading">
      <div className={kit.wrap}>
        <div className={css.head}>
          <h2 id="starting-point-heading">Where should we start?</h2>
          <p>Pick the sentence that sounds like you. Try the activity at home, or use the question to tell a NoorPath tutor what you need help with.</p>
        </div>
        <StartPicker />
      </div>
    </section>
  );
}

export interface Course { title: string; desc: string; level: string; href: string }
const COURSE_PHOTOS: { name: PhotoName; pos?: string }[] = [{ name: "uk-boy-reading-quran", pos: "50% 40%" }, { name: "saudi-finger-quran" }, { name: "home-boy-reading", pos: "50% 35%" }];

/** The Quran path as three photo panels, everything else as a plain list below. */
export function Courses({ courses }: { courses: Course[] }) {
  return (
    <section id="courses" className={css.sec} aria-labelledby="courses-heading">
      <div className={kit.wrap}>
        <div className={css.headRow}>
          <h2 id="courses-heading">Which course fits your learning goal?</h2>
          <p>Choose Qaida for reading the script, Tajweed for recitation, or Hifz for memorisation and revision. You can ask a tutor to help you decide.</p>
        </div>
        <ul className={css.path}>
          {COURSE_PHOTOS.map((x, i) => {
            const c = courses[i];
            return (
              <li key={c.title}>
                <Photo name={x.name} pos={x.pos} sizes="(max-width: 760px) 100vw, 33vw" />
                <div><span>{c.level}</span><h3><Link href={c.href}>{c.title}</Link></h3><p>{c.desc}</p></div>
              </li>
            );
          })}
        </ul>
        <ul className={css.more3}>
          {courses.slice(3).map((c) => <li key={c.title}><h3><Link href={c.href}>{c.title}</Link></h3><p>{c.desc}</p><span>{c.level}</span></li>)}
        </ul>
        <Link href="/courses" className={kit.ghost}>View All Courses &amp; Pricing</Link>
      </div>
    </section>
  );
}

export function HolyQuran() {
  return (
    <section id="holy-quran" className={css.quran} aria-labelledby="holy-quran-heading">
      <Photo name="home-quran-stand" sizes="100vw" pos="60% 50%" />
      <div className={kit.wrap}>
        <div>
          <p className={css.verse}><span lang="ar" dir="rtl">اقْرَأْ بِاسْمِ رَبِّكَ</span> &quot;Read in the name of your Lord&quot;</p>
          <h2 id="holy-quran-heading">Read the Holy Quran online</h2>
          <p>
            Open any Surah or Para in verified Uthmani Arabic, including Yaseen, Al-Mulk, Al-Kahf and Juz Amma, without creating an account.
            Live classes remain a separate path if you want a teacher.
          </p>
          <div className={css.heroActions}>
            <Link href="/holy-quran" className={css.gold}>Open Holy Quran reader</Link>
            <Link href="/holy-quran#surahs-heading" className={css.outline}>All 114 Surahs</Link>
            <Link href="/holy-quran#paras-heading" className={css.outline}>All 30 Paras</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const PORTAL_URL = "https://admin.noorpath.online/";
const PORTAL = [["Daily progress", "See which lessons are done."], ["Homework & quizzes", "Check what is due before the next class."], ["Reports & attendance", "See class history and tutor updates."], ["Works on mobile", "Open it on your phone or tablet."]];

export function ParentPortal() {
  return (
    <section id="parent-portal" className={css.sec} aria-labelledby="parent-portal-heading">
      <div className={`${kit.wrap} ${css.portal}`}>
        <figure>
          <Image src="/marketing/parent-portal-promo.jpg" alt="NoorPath Parent Portal — Family Hub on laptop and secure login on mobile for homework, progress, and attendance" width={1600} height={1066} sizes="(max-width: 1000px) 100vw, 52vw" loading="lazy" />
          <figcaption>Family Hub on web and mobile</figcaption>
        </figure>
        <div>
          <h2 id="parent-portal-heading">Stay Close to Your Child&apos;s Quran Journey</h2>
          <p>Every enrolled family gets a secure <strong>Parent Portal</strong> for all their children, on phone or computer.</p>
          <dl className={css.list}>{PORTAL.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
          <div className={kit.actions}>
            <a href={PORTAL_URL} target="_blank" rel="noopener noreferrer" className={kit.solid}>Open Parent Portal</a>
            <Link href={TRIAL_PAGE} className={kit.ghost}>Start Free Trial</Link>
          </div>
          <p className={css.small}>Portal login: <a href={PORTAL_URL} target="_blank" rel="noopener noreferrer">admin.noorpath.online</a>. Credentials are shared privately after enrolment.</p>
        </div>
      </div>
    </section>
  );
}

const COMPARE = [["Attention", "Shared with the class", "One tutor, one learner"], ["Travel", "To class and back", "None, learn at home"], ["Lesson times", "Set for the whole group", "Set around your family"], ["Female tutor", "Depends on the class", "On request"], ["Meeting friends", "Yes, in person", "No, lessons are private"]];

export function Why({ points }: { points: { title: string; desc: string }[] }) {
  return (
    <section id="why" className={`${css.sec} ${css.sage}`} aria-labelledby="why-heading">
      <div className={kit.wrap}>
        <div className={css.why}>
          <div>
            <h2 id="why-heading">Why Families Choose NoorPath for Online Quran Learning</h2>
            <p>One tutor and one learner in every lesson, from Noorani Qaida to Hifz, at a time that suits your family.</p>
            <ul className={css.points}>{points.map((w) => <li key={w.title}><Check size={20} aria-hidden="true" /><div><h3>{w.title}</h3><p>{w.desc}</p></div></li>)}</ul>
          </div>
          <Photo name="uk-father-son-quran" sizes="(max-width: 1000px) 100vw, 46vw" pos="55% 50%" />
        </div>
        <div className={css.compare}>
          <h2 id="comparison-heading">Local Mosque Madrasah vs. NoorPath 1-on-1 Online</h2>
          <table aria-labelledby="comparison-heading">
            <thead><tr><td /><th scope="col">Mosque or madrasah</th><th scope="col">NoorPath online</th></tr></thead>
            <tbody>{COMPARE.map(([k, a, z]) => <tr key={k}><th scope="row">{k}</th><td>{a}</td><td>{z}</td></tr>)}</tbody>
          </table>
          <p><Link href="/online-quran-classes">See the full comparison</Link></p>
        </div>
      </div>
    </section>
  );
}

function Quote({ t }: { t: TrustpilotReview }) {
  return (
    <figure>
      <p className={css.stars} role="img" aria-label={`${t.stars} out of 5 stars`}>{Array.from({ length: t.stars }, (_, i) => <Star key={i} size={18} fill="currentColor" aria-hidden="true" />)}</p>
      <h3>{t.title}</h3>
      <blockquote>&quot;{t.text}&quot;</blockquote>
      <figcaption><strong>{t.name}</strong>, {t.country.replace(/^\S+\s/, "")}, {t.date}</figcaption>
    </figure>
  );
}

export function Reviews() {
  const total = getTrustpilotAggregateFromReviews();
  const [first, ...others] = featuredTrustpilotReviews;
  return (
    <section id="testimonials" className={`${css.sec} ${css.dark}`} aria-labelledby="reviews-heading">
      <div className={kit.wrap}>
        <div className={css.headRow}>
          <h2 id="reviews-heading">What families say about NoorPath</h2>
          <p>
            <a href={TRUSTPILOT.url} target="_blank" rel="noopener noreferrer" className={css.score}>
              <strong>{total.ratingValue}<small>/5</small></strong>
              <span>According to Trustpilot: {total.reviewCount} reviews, last checked {TRUSTPILOT.lastChecked}</span>
            </a>
          </p>
        </div>
        <div className={css.quotes}>
          <div>
            <Quote t={first} />
            <a href={TRUSTPILOT.url} target="_blank" rel="noopener noreferrer" className={css.outline}>Read all reviews on Trustpilot</a>
          </div>
          <div role="region" aria-label="More reviews" tabIndex={0}>{others.map((t) => <Quote key={t.name} t={t} />)}</div>
        </div>
      </div>
    </section>
  );
}

export interface Plan { name: string; sessionsPerWeek: number; sessionMinutes: number; description: string; features: string[]; highlight: boolean }
const PROMISES = [
  [`${TRIAL.classes} Free Trial Sessions`, `Take ${TRIAL_OFFER} before paying. No credit card required.`],
  ["Tutor Re-Match Guarantee", "If you or your child do not feel 100% comfortable with the assigned tutor, we replace the tutor immediately."],
  [`${REFUND_WINDOW_DAYS}-Day Full Refund`, `Full refund if you ask within ${REFUND_WINDOW_DAYS} days of your first paid class. Month-to-month, cancel with ${CANCELLATION_NOTICE_DAYS} days' notice.`],
  ["Experienced Tutors", TUTOR_FACTS.credentials],
];

/** Each plan is drawn as a week with its lesson days filled in. */
export function Pricing({ plans }: { plans: Plan[] }) {
  return (
    <section id="pricing" className={`${css.sec} ${css.cream}`} aria-labelledby="pricing-heading">
      <div className={kit.wrap}>
        <div className={css.headRow}>
          <h2 id="pricing-heading">Compare monthly plans</h2>
          <p>Plans are monthly and depend on how many lessons you take each week. Siblings get a discount, and you can cancel with {CANCELLATION_NOTICE_DAYS} days&apos; notice. See current fees on the <Link href="/pricing">pricing page</Link>.</p>
        </div>
        <ul className={css.plans} aria-label="Plans" tabIndex={0}>
          {plans.map((p) => (
            <li key={p.name} data-main={p.highlight || undefined}>
              <h3>{p.name}</h3>
              <p className={css.count}><strong>{p.sessionsPerWeek}</strong> {p.sessionsPerWeek === 1 ? "lesson a week" : "lessons a week"}</p>
              <div className={css.week} aria-hidden="true">{Array.from({ length: 7 }, (_, i) => <i key={i} data-on={i % 2 === 0 && i / 2 < p.sessionsPerWeek ? true : undefined} />)}</div>
              <p>{p.description}</p>
              <ul>{p.features.map((f) => <li key={f}><Check size={18} aria-hidden="true" />{f}</li>)}</ul>
              <Link href={TRIAL_PAGE} className={p.highlight ? css.gold : kit.solid}>Start Free Trial</Link>
            </li>
          ))}
        </ul>
        <div className={css.promise}>
          <h3>What you can count on</h3>
          <dl>{PROMISES.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
        </div>
        <p className={css.small}><Link href="/pricing">View full pricing details</Link></p>
      </div>
    </section>
  );
}

const SHEET = ["Arabic letters and short vowels", "Madd and Tanween practice", "A writing line beside every example", "Free, with no sign-up"];

export function Worksheets() {
  return (
    <section className={css.sec} aria-labelledby="lead-magnet-heading">
      <div className={`${kit.wrap} ${css.sheets}`}>
        <div className={css.paper} aria-hidden="true">
          {["بَ", "بِ", "بُ"].map((l) => <p key={l} lang="ar" dir="rtl"><b>{l}</b><i>{l}</i><i>{l}</i></p>)}
        </div>
        <div>
          <h2 id="lead-magnet-heading">Free Noorani Qaida Worksheets to Print at Home</h2>
          <p>Practise Arabic letters, short vowels, Madd and Tanween with free sheets. Print them, or save them as a PDF from your browser.</p>
          <ul className={css.ticks}>{SHEET.map((x) => <li key={x}><Check size={18} aria-hidden="true" />{x}</li>)}</ul>
          <div className={kit.actions}><Link href="/noorani-qaida/worksheets/harakat-worksheet" className={kit.solid}>See the free worksheets</Link></div>
        </div>
      </div>
    </section>
  );
}

export function Faq({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <section id="faq" className={`${css.sec} ${css.sage}`} aria-labelledby="faq-heading">
      <div className={`${kit.wrap} ${css.faq}`}>
        <div>
          <h2 id="faq-heading">Frequently Asked Questions About NoorPath Academy</h2>
          <div className={css.ask}>
            <Photo name="home-ask-wave" sizes="(max-width: 1000px) 100vw, 36vw" pos="50% 30%" />
            <div>
              <p>Cannot find your answer? Send us a message.</p>
              <WhatsAppLink className={css.gold} href={whatsappHref("Assalamu alaikum NoorPath. I have a question about your classes.")}><MessageCircle size={18} aria-hidden="true" /> Ask on WhatsApp</WhatsAppLink>
              <Link href={TRIAL_PAGE} className={css.outline}>Book Free Trial</Link>
            </div>
          </div>
        </div>
        <div className={css.questions}>
          {faqs.map((f, i) => (
            <details key={f.q} name="home-faq" open={i === 0}>
              <summary><h3>{f.q}</h3><ChevronDown size={20} aria-hidden="true" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Book() {
  return (
    <section id="cta" className={`${css.sec} ${css.dark}`} aria-labelledby="cta-heading">
      <div className={`${kit.wrap} ${css.book}`}>
        <div>
          <h2 id="cta-heading">Start Your Quran Journey With a Free Trial</h2>
          <p>Tutor availability is confirmed after your request. We reply within 24 hours.</p>
          <ul className={css.ticks}>
            {[`${TRIAL_OFFER}, no credit card needed`, "Live 1-on-1 online lessons", `${REFUND_WINDOW_DAYS}-day full refund after your first paid class`, "Tutor matching based on learner needs and availability"].map((x) => <li key={x}><Check size={20} aria-hidden="true" />{x}</li>)}
          </ul>
          <WhatsAppLink className={css.outline} href={CONTACT.whatsappUrl}><MessageCircle size={18} aria-hidden="true" /> Contact us on WhatsApp</WhatsAppLink>
        </div>
        <div className={kit.form}>
          <div><h3>Start Your Quran Journey Today</h3><p>{TRIAL.classes} free classes, no card</p></div>
          <CTAForm labelled />
        </div>
      </div>
    </section>
  );
}

export type LinkPair = readonly [href: string, label: string];
const COUNTRY_PHOTO: Record<string, { name: PhotoName; pos?: string }> = {
  "United Kingdom": { name: "uk-big-ben-day", pos: "50% 20%" }, "United States": { name: "usa-family-houses" }, "United Arab Emirates": { name: "uae-dubai-evening" },
  Canada: { name: "canada-snow-house" }, Australia: { name: "australia-sydney-harbour" }, India: { name: "india-charminar" },
};

export function Places({ countries, groups, children }: { countries: { country: string; href: string }[]; groups: { title: string; links: readonly LinkPair[] }[]; children: ReactNode }) {
  return (
    <section className={css.sec} aria-labelledby="places-heading">
      <div className={kit.wrap}>
        <div className={css.headRow}>
          <h2 id="places-heading">Locations We Serve</h2>
          <p>Lessons are online only, so times follow your own clock. <Link href="/locations">View all locations</Link></p>
        </div>
        <ul className={css.places} aria-label="Countries" tabIndex={0}>
          {countries.map(({ country, href }) => {
            const photo = COUNTRY_PHOTO[country];
            if (!photo) throw new Error(`No home page photo for ${country}`);
            return <li key={href}><Photo name={photo.name} pos={photo.pos} sizes="(max-width: 760px) 50vw, 17vw" /><Link href={href}><span>Online Quran Classes</span> {country}</Link></li>;
          })}
        </ul>
        <div className={css.hub}>
          {groups.map((g) => (
            <details key={g.title}>
              <summary><h3>{g.title}</h3><ChevronDown size={20} aria-hidden="true" /></summary>
              <ul>{g.links.map(([href, label]) => <li key={label}><Link href={href}>{label}</Link></li>)}</ul>
            </details>
          ))}
        </div>
        {children}
      </div>
    </section>
  );
}
