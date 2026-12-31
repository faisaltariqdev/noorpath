import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, BookOpenCheck, Check, ChevronDown, Languages, MessageCircle, Repeat, Star, type LucideIcon } from "lucide-react";
import CTAForm from "@/components/CTAForm";
import LocalTrialPlanner from "@/components/LocalTrialPlanner";
import WhatsAppLink from "@/components/WhatsAppLink";
import { PlainBlocks, richText } from "@/components/country/PlainCountryGuide";
import type { CityLocalFact } from "@/data/cityLocalFacts";
import type { CountryGuideContent, CountryGuideSection } from "@/data/countryGuideTypes";
import type { CountryContent, CountryFaq } from "@/data/countryMarkets";
import type { PlainBlock, PlainGuide } from "@/data/plainCountryGuides";
import { ACADEMY_FACTS, TRIAL_OFFER, TRUSTPILOT } from "@/lib/academyFacts";
import css from "./CountryKit.module.css";

/** Shared pieces of the photo-led country pages. Each country arranges them in its own layout. */
export interface CountryPageProps {
  content: CountryContent;
  countryLabel: string;
  timezone: string;
  ctaLabel: string;
  whatsappUrl: string;
  courses: { title: string; href: string }[];
  cityLinks: { label: string; href: string }[];
  facts: CityLocalFact[];
  faqs: CountryFaq[];
}
export type PlainCountryPageProps = CountryPageProps & { guide: PlainGuide };
export type GuideCountryPageProps = CountryPageProps & { guide: CountryGuideContent };

export function Crumbs({ label }: { label: string }) {
  return (
    <nav aria-label="Breadcrumb" className={css.crumbs}>
      <Link href="/">Home</Link><span aria-hidden="true">/</span>
      <Link href="/locations">Locations</Link><span aria-hidden="true">/</span>
      <span aria-current="page">{label}</span>
    </nav>
  );
}

export function Actions({ ctaLabel, whatsappUrl }: { ctaLabel: string; whatsappUrl: string }) {
  return (
    <div className={css.actions}>
      <a href="#trial" className={css.solid}>{ctaLabel}</a>
      <WhatsAppLink href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={css.ghost}>
        <MessageCircle size={18} aria-hidden="true" /> Contact Us on WhatsApp
      </WhatsAppLink>
    </div>
  );
}

export function BookForm({ country }: { country: string }) {
  return (
    <div id="trial" className={css.form}>
      <div><h2>Book Your Free Trial</h2><p>{TRIAL_OFFER}, no card</p></div>
      <CTAForm labelled defaultCountry={country} idPrefix="country-hero-trial" formVariant="country-hero" />
    </div>
  );
}

export function Trust({ zone }: { zone: string }) {
  return (
    <ul className={css.trust}>
      <li><Check size={18} aria-hidden="true" />{ACADEMY_FACTS.enrolledStudentsDisplay} students</li>
      <li><Check size={18} aria-hidden="true" />Female and male tutors</li>
      <li><Check size={18} aria-hidden="true" />{zone}</li>
      <li><Star size={18} aria-hidden="true" /><a href={TRUSTPILOT.url} target="_blank" rel="noopener noreferrer">Trustpilot {TRUSTPILOT.score}/5 ({TRUSTPILOT.reviewCount} reviews)</a></li>
    </ul>
  );
}

export function More({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className={css.more}>
      <summary>{label}<ChevronDown size={18} aria-hidden="true" /></summary>
      <div>{children}</div>
    </details>
  );
}

export function MorePlain({ label, heading, blocks }: { label: string; heading: string; blocks: PlainBlock[] }) {
  return <More label={label}><PlainBlocks heading={heading} blocks={blocks} /></More>;
}

/** Everything in one long-guide section except its heading. */
export function GuideBody({ section, table = true, bullets = true }: { section: CountryGuideSection; table?: boolean; bullets?: boolean }) {
  return (
    <>
      {section.directAnswer && <p><strong>{section.directAnswer}</strong></p>}
      {section.paragraphs.map((p) => <p key={p.slice(0, 72)}>{p}</p>)}
      {bullets && section.bullets && <ul className={css.bullets}>{section.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
      {table && section.table && (
        <div className={css.scroll} role="region" aria-label={`${section.heading} table`} tabIndex={0}>
          <table>
            <thead><tr>{section.table.headers.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>
              {section.table.rows.map(([label, ...cells]) => (
                <tr key={label}><th scope="row">{label}</th>{cells.map((c, i) => <td key={i}>{c}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {section.relatedLinks && <p className={css.links}>{section.relatedLinks.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}</p>}
    </>
  );
}

/** Jump links that stay under the site header while the page scrolls. */
export function PageNav({ items }: { items: { href: string; label: string }[] }) {
  return (
    <nav className={css.pageNav} aria-label="On this page">
      <div className={css.wrap}>{items.map((i) => <a key={i.href} href={i.href}>{i.label}</a>)}</div>
    </nav>
  );
}

export function Fold({ id, heading, level = 2, children }: { id?: string; heading: string; level?: 2 | 3; children: ReactNode }) {
  const H = level === 2 ? "h2" : "h3";
  return (
    <details id={id}>
      <summary><H>{heading}</H><ChevronDown size={20} aria-hidden="true" /></summary>
      <div>{children}</div>
    </details>
  );
}

const COURSE_NOTES: Record<string, { note: string; icon: LucideIcon }> = {
  "Noorani Qaida": { note: "Arabic letters and joining", icon: Languages },
  "Quran Reading": { note: "From the page, line by line", icon: BookOpen },
  Tajweed: { note: "The rules, used while reading", icon: BookOpenCheck },
  "Hifz Quran": { note: "New lines and revision, by heart", icon: Repeat },
};

export function CoursesAndPolicies({ courses }: { courses: CountryPageProps["courses"] }) {
  return (
    <section className={css.courses} aria-labelledby="country-policy-heading">
      <div className={css.wrap}>
        <div>
          <h2 id="country-policy-heading">Courses and policies</h2>
          <p className={css.links}>
            <Link href="/online-quran-classes-for-kids">Kids</Link>
            <Link href="/online-quran-classes-for-adults">Adults</Link>
            <Link href="/female-quran-teacher-online">Female teacher</Link>
            <Link href="/our-tutors">Our tutors</Link>
            <Link href="/pricing">Fees</Link>
            <Link href="/refund-policy">Refunds</Link>
            <Link href="/safeguarding">Safeguarding</Link>
          </p>
        </div>
        <ul>
          {courses.map((c) => {
            const { note, icon: Icon } = COURSE_NOTES[c.title] ?? { note: "", icon: BookOpen };
            return <li key={c.href}><Icon size={26} strokeWidth={1.6} aria-hidden="true" /><div><Link href={c.href}>{c.title}</Link><span>{note}</span></div></li>;
          })}
        </ul>
      </div>
    </section>
  );
}

interface QuestionsProps extends Pick<CountryPageProps, "content" | "faqs" | "facts" | "cityLinks"> {
  reviewedDate: string;
  photo?: { src: string; alt: string; width: number; height: number; position?: string };
  /** Shown under the heading when the section has no photo. */
  aside?: ReactNode;
  /** Extra guide sections, shown closed under the questions. */
  children?: ReactNode;
}

export function Questions({ content, faqs, facts, cityLinks, reviewedDate, photo, aside, children }: QuestionsProps) {
  return (
    <section className={css.questions} aria-labelledby="country-faq-heading">
      <div className={css.wrap}>
        <div className={css.questionsSide}>
          <h2 id="country-faq-heading">Online Quran classes in {content.countryName}: common questions</h2>
          {photo && <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 1000px) 100vw, 32vw" loading="lazy" style={{ objectPosition: photo.position }} />}
          {aside}
        </div>
        <div>
          {faqs.map((f) => <Fold key={f.q} heading={f.q} level={3}><p>{richText(f.a)}</p></Fold>)}
          {children}
          {facts.length > 0 && (
            <Fold id="country-facts-heading" heading={`Planning Quran lessons in ${content.countryName}: facts from official sources`}>
              <ul>{facts.map((f) => <li key={f.text}>{f.text} <a href={f.url} target="_blank" rel="noopener noreferrer">({f.source}, {f.year})</a></li>)}</ul>
            </Fold>
          )}
          {cityLinks.length > 0 && (
            <>
              <h3 className={css.cities}>City scheduling notes</h3>
              <p className={css.links}>{cityLinks.map((c) => <Link key={c.href} href={c.href}>{c.label}</Link>)}</p>
            </>
          )}
          <p className={css.quiet}>Reviewed {reviewedDate}. Read our <Link href="/editorial-policy">editorial policy</Link>. Photographs are for illustration and do not show NoorPath tutors or students.</p>
        </div>
      </div>
    </section>
  );
}

export function Planner({ content, timezone }: { content: CountryContent; timezone: string }) {
  return (
    <>
      <p>{content.scheduleBullet}. NoorPath teaches online only and has no office in {content.countryName}.</p>
      <LocalTrialPlanner country={content.countryName} timezone={timezone} />
    </>
  );
}

export function FinalWords({ content, ctaLabel, whatsappUrl }: Pick<CountryPageProps, "content" | "ctaLabel" | "whatsappUrl">) {
  return (
    <>
      <h2 id="country-final-cta-heading">Book from {content.countryName}</h2>
      <p>{TRIAL_OFFER}, no card.</p>
      <Actions ctaLabel={ctaLabel} whatsappUrl={whatsappUrl} />
    </>
  );
}

export const kit = css;

/** Look up long-guide sections by id, so a renamed section fails the build instead of vanishing. */
export function guideParts(guide: CountryGuideContent) {
  return (id: string): CountryGuideSection => {
    const s = guide.sections.find((x) => x.id === id);
    if (!s) throw new Error(`Missing ${guide.country} guide section ${id}`);
    return s;
  };
}

/** Time-zone facts, local notes and the trial-time planner that sit behind each page's time section. */
export function TimeDetails({ content, timezone, label }: { content: CountryContent; timezone: string; label: string }) {
  return (
    <More label={label}>
      <p>{content.timeZonesIntro}</p>
      {content.timeZones.map((z) => <p key={z.zone}><strong>{z.zone}:</strong> {z.detail}</p>)}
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
  );
}
