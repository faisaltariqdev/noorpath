import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/data/blog";
import BlogSearchList from "@/components/BlogSearchList";
import { TRIAL } from "@/lib/academyFacts";

export const revalidate = false;

export const metadata: Metadata = {
  title: {
    absolute: "Islamic Blog: Duas, Quran & Parent Guides | NoorPath",
  },
  description:
    "The NoorPath Academy blog for Muslim families: Quran learning tips, authentic duas for kids, Tajweed guides and Islamic parenting, written by Faisal Tariq.",
  alternates: { canonical: "https://www.noorpath.online/blog" },
  openGraph: {
    title: "Islamic Blog — Quran Learning & Islamic Guides | NoorPath Academy",
    description: "NoorPath Academy guides on Quran learning, Tajweed, duas for kids, and Islamic parenting for families worldwide.",
    url: "https://www.noorpath.online/blog",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "NoorPath Academy Islamic Blog" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Islamic Blog — Quran & Islamic Guides | NoorPath Academy",
    description: "Quran learning guides, duas for kids, Tajweed tips, Islamic parenting and more.",
    images: ["/og-image.png"],
  },
};

const blogJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://www.noorpath.online/blog",
      name: "NoorPath Academy Islamic Blog",
      description: "NoorPath Academy guides on Quran learning, Tajweed, duas for kids, and Islamic parenting.",
      url: "https://www.noorpath.online/blog",
      publisher: { "@type": "Organization", "@id": "https://www.noorpath.online/#organization", name: "NoorPath Academy", url: "https://www.noorpath.online" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.noorpath.online" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.noorpath.online/blog" },
      ],
    },
  ],
};

export default function BlogPage() {
  const sorted = [...blogPosts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />

      <div className="page-hero">
        <div className="max-w-[1200px] mx-auto px-4 page-hero-content">
          <nav aria-label="Breadcrumb" style={{ marginBottom: 16 }}>
            <Link href="/" style={{ color: "var(--gold-lt)", fontSize: ".85rem" }}>Home</Link>
            <span style={{ color: "rgba(255,255,255,.4)", margin: "0 8px" }}>›</span>
            <span style={{ color: "rgba(255,255,255,.6)", fontSize: ".85rem" }}>Blog</span>
          </nav>
          <h1>Islamic Blog & Quran Learning Resources</h1>
          <p>Find a practice idea for tonight, look up a prayer, or prepare for your child’s first lesson.</p>
        </div>
      </div>
      <nav aria-label="Popular learning questions" className="max-w-[1200px] mx-auto px-4 pt-10 grid gap-4 md:grid-cols-3">
        {([
          ["Helping a child", [
            ["child-wont-sit-for-quran-class", "My child won’t sit through a lesson"],
            ["quran-homework-kids-wont-practice", "What if practice turns into an argument?"],
            ["how-to-teach-quran-to-kids", "How can I help a beginner at home?"],
            ["quran-for-children-with-dyslexia", "Reading support for children with dyslexia"],
          ]],
          ["Prayers and everyday Arabic", [
            ["attahiyat-full-arabic-english-tashahhud", "Read Attahiyat one greeting at a time"],
            ["dua-e-masura-arabic-english", "Learn the dua before salam"],
            ["jazakallah-khair-meaning", "How do I reply to Jazakallah khair?"],
            ["ayat-e-karima", "What does the dua of Yunus mean?"],
          ]],
          ["Choosing a teacher", [
            ["online-quran-trial-what-to-expect", "What happens during the trial?"],
            ["how-to-know-if-online-quran-tutor-is-good", "How will I know the tutor is a good fit?"],
            ["adult-embarrassed-to-learn-quran-beginner", "Can I start again as an adult?"],
            ["online-quran-classes-uk-kids-guide", "Planning a lesson after school in the UK"],
          ]],
        ] as const).map(([heading, links]) => (
          <div key={heading} className="p-6 bg-emerald-50/60 rounded-2xl">
            <h2 className="text-lg font-bold mb-2">{heading}</h2>
            {links.map(([slug, label]) => <Link className="block py-2 text-sm font-semibold text-emerald-900 underline underline-offset-4" key={slug} href={"/blog/" + slug}>{label}</Link>)}
          </div>
        ))}
      </nav>
      <p className="max-w-[1200px] mx-auto px-4 mt-6 text-sm">
        <Link className="underline" href="/author">Meet our authors</Link> · <Link className="underline" href="/editorial-policy">Sources and corrections</Link>
      </p>

      {/* Searchable article list — grid is prerendered, search/filter hydrate on top */}
      <BlogSearchList
        posts={sorted.map((p) => ({
          slug: p.slug, title: p.title, excerpt: p.excerpt, category: p.category,
          author: p.author, readTime: p.readTime, keywords: p.keywords,
        }))}
      />

      {/* CTA */}
      <section className="cta-section">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h2 style={{ fontFamily: "'Playfair Display',serif", color: "#fff", fontSize: "2rem", marginBottom: 16 }}>
            Ready to Start Learning the Quran?
          </h2>
          <p style={{ color: "rgba(255,255,255,.75)", marginBottom: 28 }}>Explore live one-to-one Quran classes and request 3 free 30-minute trial sessions before enrolment.</p>
          <Link href="/free-quran-classes-online" className="btn-primary-np">Start {TRIAL.classes} Free Trial Sessions →</Link>
        </div>
      </section>
    </>
  );
}
