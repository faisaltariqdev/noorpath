import type { Metadata } from "next";
import Link from "next/link";
import FaqJsonLd from "@/components/FaqJsonLd";
import InteractiveNooraniQaidaSection from "@/components/home/InteractiveNooraniQaidaSection";
import { Book, Courses, Faq, Hero, HolyQuran, Home, HowItWorks, ParentPortal, Places, Pricing, Reviews, StartingPoint, Why, Worksheets, type LinkPair } from "@/components/home/HomeSections";
import css from "@/components/home/Home.module.css";
import { FAMILY_DISCOUNTS, PRICING_PLANS, TRIAL, TRIAL_OFFER, TUTOR_FACTS } from "@/lib/academyFacts";
import { PRIORITY_MARKETS } from "@/lib/geoSeo";

export const revalidate = false;

export const metadata: Metadata = {
  // Keyword-first homepage title with brand preserved at the end. The brand is still
  // present in the SERP title-link and site-name sources; the leading keyword phrase
  // targets commercial queries while the pipe keeps NoorPath visible.
  title: {
    absolute: "Online Quran Classes for Kids & Adults | NoorPath Academy",
  },
  description:
    `Learn Quran online with a personal tutor. Choose Noorani Qaida, Tajweed or Hifz for kids and adults. Try ${TRIAL.classes} free ${TRIAL.durationMinutes}-minute lessons. No card needed.`,
  // No trailing slash — consistent with trailingSlash:false in next.config.ts
  alternates: { canonical: "https://www.noorpath.online" },
  openGraph: {
    title: "Online Quran Classes for Kids & Adults | NoorPath Academy",
    description: `Learn Quran online with a personal tutor. Choose Noorani Qaida, Tajweed or Hifz for kids and adults. Try ${TRIAL.classes} free ${TRIAL.durationMinutes}-minute lessons. No card needed.`,
    url: "https://www.noorpath.online",
    type: "website",
    siteName: "NoorPath Academy",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "NoorPath Academy — Online Quran Learning" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NoorPath Academy | Online Quran Classes — Free Trial",
    description: "Live 1-on-1 online Quran classes for kids and adults. Noorani Qaida, Tajweed, Hifz & Arabic. 3 free trial sessions.",
    images: ["/og-image.png"],
  },
};

const courseCards = [
  { title: "Noorani Qaida", desc: "Arabic letters, vowel signs and reading foundations", level: "Beginner", href: "/courses/noorani-qaida-online" },
  { title: "Tajweed Rules", desc: "Guided recitation and practical rule application", level: "Beginner–Advanced", href: "/courses/tajweed-classes-online" },
  { title: "Hifz Program", desc: "Structured memorization and revision goals", level: "Intermediate–Advanced", href: "/hifz-quran-online" },
  { title: "Kids All-in-One", desc: "Qaida, selected daily duas and short Hadith topics", level: "Ages 4–12", href: "/online-quran-classes-for-kids" },
  { title: "Arabic Language", desc: "Quranic and Modern Standard Arabic study", level: "All levels", href: "/courses/arabic-language-online" },
  { title: "Islamic Studies", desc: "Fiqh, Seerah, Aqeedah, morals & Islamic character", level: "All ages", href: "/courses/islamic-studies-online" },
];

const priorityCountries = PRIORITY_MARKETS.slice(0, 6).map(({ country, slug }) => ({
  country,
  href: `/locations/${slug}`,
}));

const whyPoints = [
  { title: "Live One-to-One Lessons", desc: "Each online lesson is held live with one learner and one tutor." },
  { title: "Family Plans", desc: `${FAMILY_DISCOUNTS[0].discountPercent}% off for ${FAMILY_DISCOUNTS[0].siblings}, with larger listed discounts for additional siblings.` },
  { title: "Flexible Scheduling", desc: "Tutor matching considers the learner's timezone and current tutor availability." },
  { title: "Female Tutor Requests", desc: "Families may request a female tutor; matching is confirmed based on needs, schedule, and availability." },
];

const faqs = [
  {
    q: "What is the official NoorPath Academy website?",
    a: "The official website is https://www.noorpath.online. NoorPath Academy provides live one-to-one online Quran classes. It is not affiliated with noor-path.com, noorpathquranacademy.com, noorpathacademy.com or the noorpath.net apps.",
  },
  { q: "How do online Quran classes work?", a: "Classes are live on Zoom or Google Meet, with one tutor and one learner. You need a phone, tablet or computer with a stable internet connection. The tutor shares the learning material on screen. Lessons are not pre-recorded." },
  { q: "What age groups do you accept?", a: "NoorPath accepts trial requests for children from age 4, teenagers, adults and older learners. Tutor matching considers the learner's age, current level and lesson goals." },
  { q: "Do you offer free trial sessions?", a: `Yes. New learners get ${TRIAL_OFFER} with no credit card required. Tutor availability is confirmed after the request.` },
  { q: "Are there family discount plans?", a: `Yes. Published sibling discounts are ${FAMILY_DISCOUNTS.map((item) => `${item.siblings}: ${item.discountPercent}% off`).join("; ")}. Contact us to confirm the applicable plan.` },
  { q: "Can I request a female Quran teacher?", a: `Yes. ${TUTOR_FACTS.femaleTutors} Choose a female tutor when you book the free trial. We match every learner by level, needs, timezone and tutor availability.` },
  { q: "What is Noorani Qaida?", a: "Noorani Qaida is a step-by-step beginner course for reading the Arabic of the Quran. It starts with single letters, then short vowels, joining letters and first words." },
  { q: "How long does it take to complete Noorani Qaida?", a: "Completion time is individual and depends on the learner's starting level, lesson frequency, practice, and pace. The tutor can suggest an illustrative learning path after assessing the learner." },
  { q: "Do parents get a portal to track progress?", a: "Yes. Enrolled families receive secure Parent Portal access (admin.noorpath.online) to check homework, daily progress, quizzes, attendance, reports, and announcements for all children — on phone or computer." },
  {
    q: "Can I stay with my child during a trial?",
    a: "Yes. A parent or guardian books the trial and stays the main contact. You can sit in or stay nearby. Ask the tutor to show you one thing your child can practise between lessons.",
  },
];

const homepagePlans = PRICING_PLANS.map((plan) => ({
  ...plan,
  highlight: plan.name === "Standard",
  features: [
    `${plan.sessionsPerWeek} live one-to-one ${plan.sessionsPerWeek === 1 ? "class" : "classes"} per week`,
    `${plan.sessionMinutes}-minute sessions`,
  ],
}));

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.noorpath.online/#webpage",
      url: "https://www.noorpath.online",
      name: "NoorPath Academy | Online Quran Classes for Kids & Adults",
      isPartOf: { "@type": "WebSite", "@id": "https://www.noorpath.online/#website", url: "https://www.noorpath.online" },
      inLanguage: "en",
      mainEntity: { "@id": "https://www.noorpath.online/#organization" },
      about: [
        { "@id": "https://www.noorpath.online/#organization" },
        { "@type": "Thing", name: "Quran", alternateName: ["Qur'an", "Koran"], sameAs: "https://en.wikipedia.org/wiki/Quran" },
        { "@type": "Thing", name: "Tajwid", alternateName: ["Tajweed"], sameAs: "https://en.wikipedia.org/wiki/Tajwid" },
        { "@type": "Thing", name: "Hifz", alternateName: ["Quran memorization", "Hifz ul Quran"], sameAs: "https://en.wikipedia.org/wiki/Hifz" },
        { "@type": "Thing", name: "Noorani Qaida", alternateName: ["Noorani Qaidah", "Qaida"] },
      ],
      mentions: [
        { "@type": "Thing", name: "Arabic", sameAs: "https://en.wikipedia.org/wiki/Arabic" },
        { "@type": "Thing", name: "Islamic studies", sameAs: "https://en.wikipedia.org/wiki/Islamic_studies" },
      ],
      audience: [
        { "@type": "Audience", audienceType: "Parents of Muslim children" },
        { "@type": "Audience", audienceType: "Adult beginners and new Muslims" },
      ],
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#home h1", "#home .np-quick-answer"],
      },
    },
    {
      "@type": "ItemList",
      name: "NoorPath Academy Online Courses",
      itemListElement: [
        { "@type": "ListItem", position: 1, url: "https://www.noorpath.online/courses/noorani-qaida-online", name: "Noorani Qaida Online" },
        { "@type": "ListItem", position: 2, url: "https://www.noorpath.online/learn-tajweed-online", name: "Learn Tajweed Online" },
        { "@type": "ListItem", position: 3, url: "https://www.noorpath.online/hifz-quran-online", name: "Hifz Quran Online" },
        { "@type": "ListItem", position: 4, url: "https://www.noorpath.online/online-quran-classes-for-kids", name: "Online Quran Classes for Kids" },
        { "@type": "ListItem", position: 5, url: "https://www.noorpath.online/courses/arabic-language-online", name: "Arabic Language Online" },
        { "@type": "ListItem", position: 6, url: "https://www.noorpath.online/courses/islamic-studies-online", name: "Islamic Studies Online" },
      ],
    },
  ],
};

const popularCourses: readonly LinkPair[] = [
  ["/courses/noorani-qaida-online", "Learn Noorani Qaida Online"],
  ["/courses/tajweed-classes-online", "Online Tajweed Classes"],
  ["/hifz-quran-online", "Online Quran Hifz Program"],
  ["/online-quran-classes-for-kids", "Online Quran Classes for Kids"],
  ["/female-quran-teacher-online", "Female Quran Teacher Online"],
  ["/noorani-qaida/games", "Free Noorani Qaida Games & Quizzes"],
  ["/courses/arabic-language-online", "Arabic Language Course Online"],
  ["/courses/islamic-studies-online", "Islamic Studies Online"],
  ["/pricing", "Quran Class Pricing & Plans"],
  ["/blog/noorpath-academy-vision-online-quran-education", "Our Vision & Mission"],
];

const popularPages: readonly LinkPair[] = [
  ["/learn-quran-online", "Learn Quran Online"],
  ["/online-quran-classes-for-kids", "Online Quran Classes for Kids"],
  ["/learn-tajweed-online", "Learn Tajweed Online"],
  ["/hifz-quran-online", "Hifz Quran Online"],
  ["/quran-teacher-online", "Online Quran Teacher"],
  ["/free-quran-classes-online", "Free Quran Classes Online"],
  ["/online-quran-for-beginners", "Online Quran for Beginners"],
  ["/one-on-one-quran-classes", "One-on-One Quran Classes"],
  ["/quran-classes-for-sisters", "Quran Classes for Sisters"],
  ["/quran-classes-for-working-professionals", "Classes for Working Professionals"],
  ["/female-quran-teacher-online", "Female Quran Teacher Online"],
  ["/online-quran-classes-for-adults", "Quran Classes for Adults"],
  ["/online-quran-classes", "Online Quran Classes"],
  ["/online-quran-classes-no-masjid-nearby", "No Masjid Nearby? Learn Online"],
  ["/quran-classes-near-me", "Quran Classes Near Me (Online)"],
  ["/learn-quran-as-a-revert", "Learn Quran as a Revert"],
  ["/special-needs-quran-classes", "Special Needs Quran Classes"],
  ["/online-madrasah", "Online Madrasah for Kids"],
  ["/nazra-quran-online", "Nazra Quran Online"],
  ["/online-quran-classes-in-urdu", "Quran Classes in Urdu"],
  ["/pricing", "Pricing & Plans"],
  ["/about", "About NoorPath Academy"],
  ["/founder", "Founder"],
  ["/contact", "Contact NoorPath Academy"],
  ["/blog", "Islamic Blog & Resources"],
];

export default function HomePage() {
  return (
    <Home>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <HowItWorks />
      <StartingPoint />
      <Courses courses={courseCards} />
      <InteractiveNooraniQaidaSection />
      <Why points={whyPoints} />
      <ParentPortal />
      <Reviews />
      <Pricing plans={homepagePlans} />
      <HolyQuran />
      <Worksheets />
      <FaqJsonLd faqs={faqs} pageUrl="https://www.noorpath.online" />
      <Faq faqs={faqs} />
      <Book />
      <Places countries={priorityCountries} groups={[{ title: "Popular Courses", links: popularCourses }, { title: "Popular Pages", links: popularPages }]}>
        <p className={css.about}>
          <strong>NoorPath Academy</strong> is an <Link href="/online-quran-classes">online-only Quran academy</Link>.
          Start with <Link href="/online-quran-for-beginners">Quran lessons for beginners</Link>,{" "}
          <Link href="/learn-tajweed-online">Tajweed lessons</Link> or{" "}
          <Link href="/courses/daily-duas-for-kids">daily duas for children</Link>, and
          meet your <Link href="/quran-teacher-online">online Quran teacher</Link> in a free trial.
          Photos and video are for illustration and do not show NoorPath tutors or students.
        </p>
      </Places>
    </Home>
  );
}
