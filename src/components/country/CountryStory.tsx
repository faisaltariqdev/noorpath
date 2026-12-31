import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, MessageCircle, type LucideIcon } from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";
import { whatsappHref } from "@/lib/whatsappHref";
import { Actions, BookForm, CoursesAndPolicies, Crumbs, FinalWords, Fold, GuideBody, kit, More, Questions, TimeDetails, Trust, type GuideCountryPageProps } from "@/components/country/CountryKit";
import type { CountryGuideContent, CountryGuideSection } from "@/data/countryGuideTypes";
import { COUNTRY_PHOTOS, type CountryPhoto } from "@/data/countryPhotos";
import type { TrustpilotReview } from "@/data/trustpilotReviews";
import { TRUSTPILOT } from "@/lib/academyFacts";
import b from "./CountryBlocks.module.css";
import css from "./CountryStory.module.css";

/**
 * Building blocks for the country pages. Each country picks a hero, its own visuals and its own order.
 * Guide text always stays on the page: what is not shown in the open sits in a closed panel.
 */
export type P = GuideCountryPageProps;

/** Take guide sections one by one; whatever is left goes under the questions. */
export function take(guide: CountryGuideContent) {
  const used = new Set<string>();
  const get = (id: string): CountryGuideSection => {
    const s = guide.sections.find((x) => x.id === id);
    if (!s) throw new Error(`Missing ${guide.country} guide section ${id}`);
    used.add(id);
    return s;
  };
  return Object.assign(get, { rest: () => guide.sections.filter((s) => !used.has(s.id)) });
}

export function Photo({ name, sizes, pos, eager, className }: { name: CountryPhoto; sizes: string; pos?: string; eager?: boolean; className?: string }) {
  const [alt, width, height] = COUNTRY_PHOTOS[name];
  return <Image src={`/marketing/${name}.jpg`} alt={alt} width={width} height={height} sizes={sizes} className={className} style={pos ? { objectPosition: pos } : undefined} {...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : { loading: "lazy" as const })} />;
}

export function Page({ children, warm }: { children: ReactNode; warm?: boolean }) {
  return <div className={`${kit.page} ${b.root} ${css.story} ${warm ? css.warm : ""}`}>{children}</div>;
}

type HeroProps = { p: P; zone: string; photos: { name: CountryPhoto; pos?: string }[]; flip?: boolean };
function Words({ p, trust }: { p: P; trust?: string }) {
  return (
    <div className={css.words}>
      <Crumbs label={p.countryLabel} />
      <h1 id="country-hero-title">{p.content.h1}</h1>
      <p>{p.content.hook}</p>
      <Actions ctaLabel={p.ctaLabel} whatsappUrl={p.whatsappUrl} />
      {trust && <Trust zone={trust} />}
    </div>
  );
}
const Bar = ({ p, zone }: { p: P; zone?: string }) => (
  <div className={`${kit.wrap} ${css.bar}`}><BookForm country={p.content.formCountry} />{zone && <Trust zone={zone} />}</div>
);

/** Green field with a photo to the screen edge and a second photo over its corner. */
export function HeroSplit({ p, zone, photos: [a, c], flip }: HeroProps) {
  return (
    <>
      <header className={`${css.hero} ${css.split} ${flip ? css.flip : ""}`}>
        <Words p={p} trust={zone} />
        <div className={css.pair}><Photo name={a.name} pos={a.pos} sizes="(max-width: 1000px) 100vw, 50vw" eager /><Photo name={c.name} pos={c.pos} sizes="(max-width: 1000px) 46vw, 24vw" /></div>
      </header>
      <Bar p={p} />
    </>
  );
}
/** The photo fills the screen; the form stands on it. */
export function HeroFull({ p, zone, photos: [a] }: HeroProps) {
  return (
    <header className={`${css.hero} ${css.full}`}>
      <Photo name={a.name} pos={a.pos} sizes="100vw" eager />
      <div className={kit.wrap}><Words p={p} trust={zone} /><BookForm country={p.content.formCountry} /></div>
    </header>
  );
}
/** A wide photo with the words and the form as two cards across its lower edge. */
export function HeroPanel({ p, zone, photos: [a], flip }: HeroProps) {
  return (
    <header className={`${css.hero} ${css.panel} ${flip ? css.flip : ""}`}>
      <Photo name={a.name} pos={a.pos} sizes="100vw" eager />
      <div className={kit.wrap}><Words p={p} trust={zone} /><BookForm country={p.content.formCountry} /></div>
    </header>
  );
}
/** Three photos set as one block beside the words. */
export function HeroMosaic({ p, zone, photos }: HeroProps) {
  return (
    <>
      <header className={`${css.hero} ${css.mosaic}`}>
        <div className={kit.wrap}>
          <Words p={p} />
          <div className={css.tiles}>{photos.slice(0, 3).map((x, i) => <Photo key={x.name} name={x.name} pos={x.pos} sizes={i ? "(max-width: 1000px) 50vw, 22vw" : "(max-width: 1000px) 100vw, 44vw"} eager={i === 0} />)}</div>
        </div>
      </header>
      <Bar p={p} zone={zone} />
    </>
  );
}
/** Centred words above a full-width photo. */
export function HeroStage({ p, zone, photos: [a] }: HeroProps) {
  return (
    <>
      <header className={`${css.hero} ${css.stage}`}>
        <div className={kit.wrap}><Words p={p} /></div>
        <Photo name={a.name} pos={a.pos} sizes="100vw" eager />
      </header>
      <Bar p={p} zone={zone} />
    </>
  );
}
/** A tall arched photo between the words and the form. */
export function HeroArch({ p, zone, photos: [a, c] }: HeroProps) {
  return (
    <>
      <header className={`${css.hero} ${css.arch}`}>
        <div className={kit.wrap}>
          <Words p={p} trust={zone} />
          <div className={css.arches}><Photo name={a.name} pos={a.pos} sizes="(max-width: 1000px) 60vw, 26vw" eager /><Photo name={c.name} pos={c.pos} sizes="(max-width: 1000px) 40vw, 18vw" /></div>
        </div>
      </header>
      <Bar p={p} />
    </>
  );
}

function Quick({ p }: { p: P }) {
  return <div className="np-quick-answer"><h2 id="country-quick-answer">{p.content.quickAnswer.q}</h2><p className={b.lead}>{p.content.quickAnswer.a}</p></div>;
}
function Why({ p }: { p: P }) {
  return (
    <div>
      <h2 id="country-why-heading" className={b.sub}>Why families in {p.content.countryName} choose online Quran learning</h2>
      <p>{p.content.whyIntro} See how <Link className={b.inline} href="/online-quran-classes">online Quran classes</Link> work.</p>
    </div>
  );
}
const STEPS = [["Send two times", "Day and hour, in your own time."], ["Meet a teacher", "We match one to your child."], ["Try 3 lessons free", "30 minutes each, no card."]];

/** The short answer: beside a photo, as two columns, or above the three steps. */
export function Answer({ p, kind, photo, pos, flip }: { p: P; kind: "photo" | "duo" | "steps"; photo?: CountryPhoto; pos?: string; flip?: boolean }) {
  return (
    <section className={`${b.sec} ${css.plain}`}>
      <div className={kit.wrap}>
        {kind === "photo" && photo ? (
          <div className={`${b.two} ${css.answerPhoto} ${flip ? css.swap : ""}`}><div><Quick p={p} /><Why p={p} /></div><Photo className={b.photo} name={photo} pos={pos} sizes="(max-width: 1000px) 100vw, 50vw" /></div>
        ) : (
          <>
            <div className={css.duo}><Quick p={p} /><Why p={p} /></div>
            {kind === "steps" && <ol className={css.steps}>{STEPS.map(([t, x]) => <li key={t}><h3>{t}</h3><p>{x}</p></li>)}</ol>}
          </>
        )}
      </div>
    </section>
  );
}

type Tone = "tint" | "dark";
const tones: Record<Tone, string> = { tint: `${b.tint} ${css.tint}`, dark: `${b.dark} ${css.dark}` };

export function Times({ p, lead, tone, children, extra }: { p: P; lead: string; tone?: Tone; children: ReactNode; extra?: { s: CountryGuideSection; more: string }[] }) {
  return (
    <section className={`${b.sec} ${tone ? tones[tone] : css.plain}`} aria-labelledby="country-timezones-heading">
      <div className={kit.wrap}>
        <div className={b.head}><h2 id="country-timezones-heading">Class times in {p.content.countryName}</h2><p>{lead}</p></div>
        {children}
        <div className={css.mores}>
          <TimeDetails content={p.content} timezone={p.timezone} label="Time zone and trial times" />
          {extra?.map(({ s, more }) => <div key={s.id} id={s.id}><More label={more}><h2 className={b.sub}>{s.heading}</h2><GuideBody section={s} /></More></div>)}
        </div>
      </div>
    </section>
  );
}

/** The guide's title: on a wide photo, or as a quiet line of its own. */
export function GuideTitle({ p, photo, pos }: { p: P; photo?: CountryPhoto; pos?: string }) {
  const words = <><h2 id="country-guide-title">{p.guide.title}</h2><p>{p.guide.description}</p></>;
  if (!photo) return <section id="country-guide" className={css.titleOnly}><div className={kit.wrap}>{words}</div></section>;
  return <section id="country-guide" className={css.titlePhoto}><Photo name={photo} pos={pos} sizes="100vw" /><div className={kit.wrap}><div>{words}</div></div></section>;
}

interface BlockProps {
  s: CountryGuideSection;
  /** One plain line under the heading; the guide's own short answer when left out. */
  lead?: string;
  more: string;
  layout?: "stack" | "side" | "photo" | "joined";
  tone?: Tone;
  photo?: CountryPhoto;
  pos?: string;
  flip?: boolean;
  tight?: boolean;
  ask?: { label: string; say: string };
  children?: ReactNode;
}
/** One guide section: heading, one line, its visual, and the full text one tap away. */
export function Block({ s, lead, more, layout = "stack", tone, photo, pos, flip, tight, ask, children }: BlockProps) {
  const line = lead ?? s.directAnswer;
  const rest = lead ? s : { ...s, directAnswer: "" };
  const words = <><h2>{s.heading}</h2>{line && <p>{line}</p>}</>;
  const full = <More label={more}><GuideBody section={rest} /></More>;
  const button = ask && <WhatsAppLink href={whatsappHref(`Assalamu alaikum NoorPath. ${ask.say} `)} target="_blank" rel="noopener noreferrer" className={`${b.send} ${css.ask}`}><MessageCircle size={18} aria-hidden="true" /> {ask.label}</WhatsAppLink>;
  return (
    <section id={s.id} className={`${b.sec} ${tone ? tones[tone] : css.plain} ${tight ? css.tight : ""}`}>
      <div className={kit.wrap}>
        {layout === "stack" && <><div className={b.head}>{words}</div>{children}{button}{full}</>}
        {layout === "side" && <div className={css.side}><div>{words}{button}{full}</div><div>{children}</div></div>}
        {layout === "photo" && photo && <div className={`${b.two} ${css.withPhoto} ${flip ? css.swap : ""}`}><div>{words}{children}{button}{full}</div><Photo className={b.photo} name={photo} pos={pos} sizes="(max-width: 1000px) 100vw, 46vw" /></div>}
        {layout === "joined" && photo && <div className={`${b.joined} ${flip ? css.joinFlip : ""}`}><div>{words}{children}{button}{full}</div><Photo name={photo} pos={pos} sizes="(max-width: 1000px) 100vw, 50vw" /></div>}
      </div>
    </section>
  );
}

export function Reviews({ p, reviews }: { p: P; reviews: TrustpilotReview[] }) {
  if (!reviews.length) return null;
  return (
    <section className={`${b.sec} ${css.reviews}`} aria-labelledby="country-reviews-heading">
      <div className={kit.wrap}>
        <h2 id="country-reviews-heading" className={b.sub}>Reviews from families in {p.content.countryName}</h2>
        {reviews.map((r) => (
          <figure key={r.name}>
            <blockquote>“{r.text}”</blockquote>
            <figcaption>{r.name}, {p.content.countryName}, {r.date}. {r.stars} out of 5 on <a className={b.inline} href={TRUSTPILOT.url} target="_blank" rel="noopener noreferrer">Trustpilot</a></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* Visuals */
type Pair = readonly [string, string];

export const Compare = ({ a, z }: { a: { title: string; items: string[] }; z: { title: string; items: string[] } }) => (
  <div className={css.compare}>{[a, z].map((x) => <div key={x.title}><h3>{x.title}</h3><ul>{x.items.map((i) => <li key={i}><Check size={18} aria-hidden="true" />{i}</li>)}</ul></div>)}</div>
);
/** Name on the left, plain answer on the right. */
export const Ledger = ({ rows }: { rows: readonly Pair[] }) => <dl className={css.ledger}>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
/** Levels, each a little taller than the last. */
export const Stairs = ({ steps }: { steps: { from: string; to: string; href: string }[] }) => (
  <ol className={css.stairs}>{steps.map((x) => <li key={x.to}><span>{x.from}</span><Link href={x.href}>{x.to}</Link></li>)}</ol>
);
/** Levels as one joined row that darkens. */
export const Row = ({ steps }: { steps: { from: string; to: string; href?: string }[] }) => (
  <ol className={css.row} style={{ "--n": steps.length } as CSSProperties}>{steps.map((x) => <li key={x.to}><span>{x.from}</span>{x.href ? <Link href={x.href}>{x.to}</Link> : <strong>{x.to}</strong>}</li>)}</ol>
);
export const Icons = ({ items }: { items: { icon: LucideIcon; title: string; text: string }[] }) => (
  <ul className={css.icons} style={{ "--n": items.length } as CSSProperties}>{items.map(({ icon: I, title, text }) => <li key={title}><I size={26} strokeWidth={1.6} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></li>)}</ul>
);
export const Checks = ({ items }: { items: string[] }) => <ul className={css.checks}>{items.map((i) => <li key={i}><Check size={20} aria-hidden="true" />{i}</li>)}</ul>;
/** Seven days, with the good ones lit. */
export const Week = ({ days, on }: { days: string[]; on: Record<string, Pair> }) => (
  <ol className={css.week}>{days.map((d) => <li key={d} data-on={on[d] ? true : undefined}><span>{d}</span>{on[d] && <><strong>{on[d][0]}</strong><small>{on[d][1]}</small></>}</li>)}</ol>
);
/** The school year on one line. `from` and `span` count months from the first. */
export const Year = ({ first, bands }: { first: number; bands: { from: number; span: number; label: string; kind?: "rest" | "light" }[] }) => {
  const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return (
    <div className={css.year}>
      <ol aria-hidden="true">{M.map((_, i) => <li key={i}>{M[(first + i) % 12]}</li>)}</ol>
      <ul>{bands.map((x) => <li key={x.label} data-kind={x.kind} style={{ "--at": `${x.from + 1} / span ${x.span}` } as CSSProperties}><span className={css.months}>{M[(first + x.from) % 12]}{x.span > 1 && ` to ${M[(first + x.from + x.span - 1) % 12]}`}</span>{x.label}</li>)}</ul>
    </div>
  );
};

/** Everything after the guide: courses, questions with the remaining guide text, and the closing call. */
export function Close({ p, g, photo, pos, final }: { p: P; g: ReturnType<typeof take>; photo?: CountryPhoto; pos?: string; final: "centre" | "row" }) {
  const [alt, width, height] = photo ? COUNTRY_PHOTOS[photo] : ["", 0, 0];
  const words = <FinalWords content={p.content} ctaLabel={p.ctaLabel} whatsappUrl={p.whatsappUrl} />;
  return (
    <>
      <CoursesAndPolicies courses={p.courses} />
      <Questions content={p.content} faqs={p.faqs} facts={p.facts} cityLinks={p.cityLinks} reviewedDate={p.guide.reviewedDate} photo={photo && { src: `/marketing/${photo}.jpg`, alt, width, height, position: pos }}>
        {g.rest().map((s) => <Fold key={s.id} id={s.id} heading={s.heading}><GuideBody section={s} /></Fold>)}
      </Questions>
      <section className={`${css.final} ${css[`final_${final}`]}`} aria-labelledby="country-final-cta-heading">
        <div className={kit.wrap}><div>{words}</div></div>
      </section>
    </>
  );
}
