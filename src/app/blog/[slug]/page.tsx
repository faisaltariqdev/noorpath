import { NOINDEX_BLOG_SLUGS, NOINDEX_ROBOTS } from "@/data/noindex";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { blogPosts, getBlogPost } from "@/data/blog";
import { blogContent } from "@/data/blogContent";
import { backlinkAssetContent } from "@/data/backlinkAssetContent";
import { HAND_PICKED_RELATED } from "@/data/blogRelatedLinks";
import { BLOG_TOOL_LINKS } from "@/data/tools";
import { getBacklinkAsset } from "@/data/backlinkAssets";
import { FOUNDER_PERSON_ID, ORGANIZATION_ID, ORGANIZATION_REF } from "@/lib/organizationSchema";
import { faqPageJsonLdFromHtml } from "@/lib/faqFromHtml";
import { splitArticleHtml } from "@/lib/splitArticleHtml";
import { TRIAL_OFFER } from "@/lib/academyFacts";
import InlineTrialCTA from "@/components/InlineTrialCTA";
import CountryClassesCard from "@/components/CountryClassesCard";
import BlogAeoQuickSummary from "@/components/BlogAeoQuickSummary";
import { Clock, BookOpen, ArrowLeft } from "lucide-react";

function extractHeadings(html: string): { id: string; text: string }[] {
  const headingRegex = /<h2 id="([^"]+)">([^<]+)<\/h2>/gi;
  const headings: { id: string; text: string }[] = [];
  let match;
  while ((match = headingRegex.exec(html)) !== null) {
    headings.push({ id: match[1], text: match[2].replace(/&amp;/g, "&") });
  }
  return headings;
}

interface Props {
  params: Promise<{ slug: string }>;
}

const supportingResourceLinks: Record<string, string[]> = {
  "benefits-of-online-quran-classes": ["quran-learning-method-comparisons"],
  "how-to-choose-online-quran-teacher": [
    "quran-learning-method-comparisons",
    "quran-practice-and-progress-guide",
  ],
  "how-to-memorize-quran-faster": [
    "hifz-revision-schedule",
    "quran-memorization-retention-research",
  ],
  "online-hifz-classes-for-kids": ["hifz-revision-schedule"],
  "tajweed-rules-complete-guide": [
    "quran-pronunciation-troubleshooting",
    "tajweed-learning-format-comparison",
  ],
  "how-to-teach-quran-to-kids": ["quran-curriculum-and-lesson-planning"],
  "how-long-does-noorani-qaida-take": [
    "noorani-qaida-complete-guide",
    "best-age-to-start-quran-learning",
    "quran-practice-routine-at-home-kids",
  ],
  "parents-dont-speak-arabic-child-learn-quran": [
    "how-to-teach-quran-to-kids",
    "how-to-choose-online-quran-teacher",
    "quran-practice-routine-at-home-kids",
  ],
  "child-wont-sit-for-quran-class": [
    "quran-classes-for-shy-or-anxious-kids",
    "best-age-to-start-quran-learning",
    "online-quran-classes-for-kids-parent-guide",
  ],
  "quran-practice-routine-at-home-kids": [
    "how-long-does-noorani-qaida-take",
    "parents-dont-speak-arabic-child-learn-quran",
    "online-hifz-classes-for-kids",
  ],
  "hard-arabic-letters-for-kids-makharij": [
    "arabic-alphabet-for-kids",
    "noorani-qaida-complete-guide",
    "tajweed-rules-complete-guide",
  ],
};

export const dynamicParams = false;
export const revalidate = false;

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  const asset = getBacklinkAsset(slug);
  const ogImage = post.coverImage ?? "/og-image.png";
  const ogImageHeight = post.coverImage
    ? asset?.assetType === "Infographic"
      ? 1500
      : 800
    : 630;
  return {
    ...(NOINDEX_BLOG_SLUGS.has(slug) ? { robots: NOINDEX_ROBOTS } : {}),
    title: { absolute: post.title },
    description: post.description,
    keywords: post.keywords,
    authors: [{ name: post.author, url: post.guestAuthorUrl ?? "https://www.noorpath.online/author/faisal-tariq" }],
    alternates: { canonical: `https://www.noorpath.online/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `https://www.noorpath.online/blog/${post.slug}`,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updatedAt ?? post.date,
      authors: [post.author],
      siteName: "NoorPath Academy",
      locale: (post.inLanguage ?? "en").replace("-", "_"),
      images: [
        {
          url: ogImage,
          width: 1200,
          height: ogImageHeight,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: post.title,
      description: post.description,
      images: [ogImage],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const asset = getBacklinkAsset(slug);
  const supportingResources = (supportingResourceLinks[slug] ?? [])
    .map((resourceSlug) => getBacklinkAsset(resourceSlug))
    .filter((resource): resource is NonNullable<typeof resource> =>
      Boolean(resource)
    );
  const related = asset
    ? asset.relatedSlugs
        .map((relatedSlug) => getBlogPost(relatedSlug))
        .filter((relatedPost): relatedPost is NonNullable<typeof relatedPost> =>
          Boolean(relatedPost)
        )
    : [
        ...(HAND_PICKED_RELATED[slug] ?? []).map((relatedSlug) => getBlogPost(relatedSlug)),
        ...blogPosts.filter((p) => p.category === post.category && !HAND_PICKED_RELATED[slug]?.includes(p.slug)),
      ]
        .filter((p): p is NonNullable<typeof p> => Boolean(p) && p?.slug !== slug)
        .slice(0, 4);

  const richContent = backlinkAssetContent[slug] ?? blogContent[slug];
  const articleImage = post.coverImage
    ? `https://www.noorpath.online${post.coverImage}`
    : "https://www.noorpath.online/og-image.png";
  const articleImageHeight = post.coverImage
    ? asset?.assetType === "Infographic"
      ? 1500
      : 800
    : 630;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": asset?.schemaType ?? "Article",
        "@id": `https://www.noorpath.online/blog/${post.slug}#article`,
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.updatedAt ?? post.date,
        image: { "@type": "ImageObject", url: articleImage, width: 1200, height: articleImageHeight },
        author: post.guestAuthorUrl
          ? { "@type": "Organization", name: post.author, url: post.guestAuthorUrl }
          : {
              "@type": "Person",
              ...(post.author === "Faisal Tariq" ? { "@id": FOUNDER_PERSON_ID } : {}),
              name: post.author,
              jobTitle: post.authorTitle,
              url: "https://www.noorpath.online/author/faisal-tariq",
              worksFor: ORGANIZATION_REF,
            },
        publisher: {
          "@type": "Organization",
          "@id": ORGANIZATION_ID,
          name: "NoorPath Academy",
          url: "https://www.noorpath.online",
          logo: {
            "@type": "ImageObject",
            url: "https://www.noorpath.online/logo.png",
          },
        },
        url: `https://www.noorpath.online/blog/${post.slug}`,
        mainEntityOfPage: { "@type": "WebPage", "@id": `https://www.noorpath.online/blog/${post.slug}` },
        keywords: post.keywords.join(", "),
        articleSection: post.category,
        inLanguage: post.inLanguage ?? "en",
        isAccessibleForFree: true,
        about: ORGANIZATION_REF,
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [
            ".answer-box",
            "#blog-hero-title",
            ".highlight-box",
            ".quick-answer",
            ".article-takeaway",
            ".faq-acc",
          ],
        },
        ...(asset?.sourceUrls.length
          ? { citation: asset.sourceUrls }
          : {}),
        wordCount: richContent
          ? richContent.content
              .replace(/<[^>]+>/g, " ")
              .trim()
              .split(/\s+/).length
          : undefined,
      },
      ...(asset?.datasetPath && asset.datasetMetadata
        ? [
            {
              "@type": "Dataset",
              "@id": `https://www.noorpath.online/blog/${post.slug}#dataset`,
              name: asset.datasetMetadata.name,
              description: asset.datasetMetadata.description,
              creator: ORGANIZATION_REF,
              publisher: ORGANIZATION_REF,
              dateModified: post.updatedAt ?? post.date,
              temporalCoverage: asset.datasetMetadata.temporalCoverage,
              spatialCoverage: asset.datasetMetadata.spatialCoverage.map(
                (name) => ({ "@type": "Place", name })
              ),
              variableMeasured: asset.datasetMetadata.variableMeasured,
              isAccessibleForFree: true,
              license: "https://creativecommons.org/licenses/by/4.0/",
              creditText: "NoorPath Academy (noorpath.online)",
              distribution: {
                "@type": "DataDownload",
                encodingFormat: "text/csv",
                contentUrl: `https://www.noorpath.online${asset.datasetPath}`,
              },
            },
          ]
        : []),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.noorpath.online" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.noorpath.online/blog" },
          { "@type": "ListItem", position: 3, name: post.title, item: `https://www.noorpath.online/blog/${post.slug}` },
        ],
      },
    ],
  };

  // FAQPage JSON-LD must match visible FAQs (Google structured-data honesty).
  const faqSchema = richContent ? faqPageJsonLdFromHtml(richContent.content) : null;
  const headings = richContent ? extractHeadings(richContent.content) : [];
  const articleParts = richContent
    ? splitArticleHtml(richContent.content, 3)
    : { before: "", after: "" };

  const isCtrRescuePage = [
    "attahiyat-full-arabic-english-tashahhud",
    "jazakallah-khair-meaning",
    "barakallah-meaning",
    "bismillah-meaning-in-english",
    "what-is-wazifa-in-islam",
    "dua-e-masura-arabic-english",
    "safar-ki-dua-travel-dua-arabic-english",
    "la-ilaha-illallah-meaning",
    "muslim-population-statistics-uk-usa",
  ].includes(slug);

  // High-traffic phrase pages: the reader just learnt a phrase or dua, so ask the next natural question
  // instead of the generic prompt. Every line stays within the published trial offer (TRIAL_OFFER).
  const PHRASE_CTA: Record<string, string> = {
    "attahiyat-full-arabic-english-tashahhud": "Not sure your Attahiyat is pronounced correctly?",
    "dua-e-masura-arabic-english": "Learning Dua Masura by heart?",
    "safar-ki-dua-travel-dua-arabic-english": "Want your child to say duas with correct Arabic?",
    "dua-before-school-for-kids": "Want your child to say duas with correct Arabic?",
    "jazakallah-khair-meaning": "Want to read and say phrases like this in Arabic with confidence?",
    "barakallah-meaning": "Want to read and say phrases like this in Arabic with confidence?",
    "bismillah-meaning-in-english": "Want to read Arabic yourself, or teach your child?",
    "assalamu-alaikum-meaning-and-reply": "Want your child to greet and make dua in correct Arabic?",
    "ameen-meaning-in-islam": "Want your child to say duas and ameen with correct Arabic?",
    "fi-amanillah-meaning": "Want your child to learn everyday duas in correct Arabic?",
    "la-ilaha-illallah-meaning": "Want to read Arabic yourself, or teach your child?",
    "what-is-wazifa-in-islam": "Want to read the Quran properly yourself?",
    "4-quls": "Want to recite the 4 Quls with correct Tajweed?",
    "dua-e-qunoot-arabic-english": "Want to recite Dua Qunoot with correct Arabic?",
    "morning-evening-adhkar-dhikr": "Want your child to learn these adhkar with correct Arabic?",
    "signs-of-qiyamah": "Want to read the Quran with understanding, or teach your child?",
  };
  const ctaQuestion = PHRASE_CTA[slug] ?? "Want to read Arabic like this yourself, or teach your child?";
  const ctaIsContextual = slug in PHRASE_CTA;

  const hasAnswerBox = Boolean(richContent?.content && richContent.content.includes("answer-box"));

  const speakableSchema = (isCtrRescuePage || hasAnswerBox)
    ? {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `https://www.noorpath.online/blog/${post.slug}#speakable`,
        url: `https://www.noorpath.online/blog/${post.slug}`,
        name: post.title,
        description: post.description,
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [".answer-box"],
        },
      }
    : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {speakableSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />
      )}
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}

      {/* Inject blog-post-specific CSS */}
      {richContent?.style && (
        <style dangerouslySetInnerHTML={{ __html: richContent.style }} />
      )}

      {/* Hero */}
      <div className="page-hero">
        <div className="max-w-[1200px] mx-auto px-4 page-hero-content">
          <nav aria-label="Breadcrumb" style={{ marginBottom: 16 }}>
            <Link href="/" style={{ color: "var(--gold-lt)", fontSize: ".85rem" }}>Home</Link>
            <span style={{ color: "rgba(255,255,255,.4)", margin: "0 8px" }}>›</span>
            <Link href="/blog" style={{ color: "var(--gold-lt)", fontSize: ".85rem" }}>Blog</Link>
            <span style={{ color: "rgba(255,255,255,.4)", margin: "0 8px" }}>›</span>
            <span style={{ color: "rgba(255,255,255,.6)", fontSize: ".85rem" }}>{post.category}</span>
          </nav>
          <span className="blog-tag" style={{ background: "rgba(255,255,255,.1)", color: "rgba(255,255,255,.9)" }}>
            {post.category}
          </span>
          <h1 id="blog-hero-title" style={{ marginTop: 12, maxWidth: 820 }}>{post.title}</h1>
          {/* Author + date + read time row */}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16, marginTop: 18, paddingTop: 18, borderTop: "1px solid rgba(255,255,255,.1)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#0a6e4f,#c9922a)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: ".9rem", flexShrink: 0 }}>
                {post.guestAuthorUrl ? post.author.charAt(0) : "FT"}
              </div>
              <div>
                {post.guestAuthorUrl ? (
                  <a href={post.guestAuthorUrl} rel="sponsored nofollow noopener" style={{ color: "#fff", fontWeight: 600, fontSize: ".87rem", textDecoration: "none" }}>
                    {post.author}
                  </a>
                ) : (
                  <Link href="/author/faisal-tariq" style={{ color: "#fff", fontWeight: 600, fontSize: ".87rem", textDecoration: "none" }}>
                    {post.author}
                  </Link>
                )}
                <div style={{ color: "rgba(255,255,255,.5)", fontSize: ".75rem" }}>{post.authorTitle}</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 14, color: "rgba(255,255,255,.55)", fontSize: ".82rem", marginLeft: "auto" }}>
              <span className="last-updated-date" style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <BookOpen size={13} /> Last updated: {new Date(post.updatedAt ?? post.date).toLocaleDateString(post.inLanguage ?? "en-US", { year: "numeric", month: "long", day: "numeric" })}
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <Clock size={13} /> {post.readTime} read
              </span>
            </div>
          </div>
        </div>
      </div>

      <section style={{ padding: "56px 0" }}>
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* ── Main content ─────────────────────────────────── */}
            <div className="lg:col-span-2">
              <div className="px-4 py-7 sm:px-8 sm:py-9" style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: 20 }}>

                {post.coverImage && (
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    width={1200}
                    height={675}
                    priority
                    sizes="(max-width: 900px) 100vw, 760px"
                    style={{
                      width: "100%",
                      height: "auto",
                      borderRadius: 14,
                      marginBottom: 28,
                      objectFit: "cover",
                    }}
                  />
                )}

                {/* AEO Quick Summary & Direct Answer Key Takeaways for Readers & AI Search */}
                {post.excerpt && (
                  <BlogAeoQuickSummary
                    excerpt={post.excerpt}
                    category={post.category}
                    readTime={post.readTime}
                  />
                )}

                {headings.length > 2 && (
                  <nav
                    aria-label="Table of contents"
                    style={{
                      background: "rgba(10,110,79,.05)",
                      border: "1px solid rgba(10,110,79,.1)",
                      borderRadius: 14,
                      marginBottom: 32,
                      padding: "20px 24px",
                    }}
                  >
                    <div style={{ color: "var(--charcoal)", fontWeight: 800, fontSize: ".9rem", marginBottom: 14, textTransform: "uppercase", letterSpacing: ".05em" }}>
                      In this article
                    </div>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 10 }}>
                      {headings.map((h) => (
                        <li key={h.id}>
                          <a
                            href={`#${h.id}`}
                            style={{
                              color: "var(--emerald)",
                              fontSize: ".95rem",
                              fontWeight: 600,
                              textDecoration: "none",
                              display: "flex",
                              gap: 8,
                            }}
                          >
                            <span style={{ opacity: .4 }}>•</span> {h.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                )}

                {asset && (
                  <aside
                    aria-label="Resource download and citation"
                    style={{
                      background: "var(--ivory)",
                      border: "1px solid var(--border)",
                      borderRadius: 14,
                      marginBottom: 28,
                      padding: 20,
                    }}
                  >
                    <div
                      style={{
                        color: "var(--emerald)",
                        fontSize: ".75rem",
                        fontWeight: 800,
                        letterSpacing: ".08em",
                        marginBottom: 8,
                        textTransform: "uppercase",
                      }}
                    >
                      {asset.assetType} · Free to cite
                    </div>
                    <p
                      style={{
                        color: "var(--muted)",
                        fontSize: ".86rem",
                        lineHeight: 1.7,
                        marginBottom: 14,
                      }}
                    >
                      Cite the page URL and access date. Downloadable files retain
                      their source notes and methodology.
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                      {asset.downloadPath && (
                        <a
                          href={asset.downloadPath}
                          download
                          style={{
                            background: "var(--emerald)",
                            borderRadius: 9,
                            color: "#fff",
                            fontSize: ".82rem",
                            fontWeight: 700,
                            padding: "9px 13px",
                            textDecoration: "none",
                          }}
                        >
                          Download SVG
                        </a>
                      )}
                      {asset.datasetPath && (
                        <a
                          href={asset.datasetPath}
                          download
                          style={{
                            background: "var(--emerald)",
                            borderRadius: 9,
                            color: "#fff",
                            fontSize: ".82rem",
                            fontWeight: 700,
                            padding: "9px 13px",
                            textDecoration: "none",
                          }}
                        >
                          Download source CSV
                        </a>
                      )}
                      <Link
                        href={asset.commercialParent.href}
                        style={{
                          border: "1px solid var(--border)",
                          borderRadius: 9,
                          color: "var(--emerald)",
                          fontSize: ".82rem",
                          fontWeight: 700,
                          padding: "9px 13px",
                          textDecoration: "none",
                        }}
                      >
                        {asset.commercialParent.label}
                      </Link>
                    </div>
                    <p
                      style={{
                        color: "var(--muted)",
                        fontSize: ".75rem",
                        lineHeight: 1.6,
                        margin: "14px 0 0",
                        overflowWrap: "anywhere",
                      }}
                    >
                      Suggested citation: {post.author}. “{post.title}.”
                      NoorPath Academy, {post.updatedAt ?? post.date}.{" "}
                      https://www.noorpath.online/blog/{post.slug}
                    </p>
                    {asset.downloadPath && (
                      <details style={{ marginTop: 12 }}>
                        <summary
                          style={{
                            color: "var(--emerald)",
                            cursor: "pointer",
                            fontSize: ".8rem",
                            fontWeight: 700,
                          }}
                        >
                          Website embed code
                        </summary>
                        <code
                          style={{
                            background: "#fff",
                            border: "1px solid var(--border)",
                            borderRadius: 8,
                            color: "var(--slate)",
                            display: "block",
                            fontSize: ".72rem",
                            lineHeight: 1.6,
                            marginTop: 9,
                            overflowWrap: "anywhere",
                            padding: 10,
                            whiteSpace: "pre-wrap",
                          }}
                        >
                          {`<a href="https://www.noorpath.online/blog/${post.slug}"><img src="https://www.noorpath.online${asset.downloadPath}" alt="${post.title} by NoorPath Academy"></a>`}
                        </code>
                      </details>
                    )}
                  </aside>
                )}

                {richContent ? (
                  <>
                    <div
                      className="article-body"
                      dangerouslySetInnerHTML={{ __html: articleParts.before }}
                    />
                    {articleParts.after ? (
                      <aside
                        aria-label="Free trial classes"
                        style={{
                          alignItems: "center",
                          background: "rgba(10,110,79,.06)",
                          border: "1px solid rgba(10,110,79,.18)",
                          borderRadius: 14,
                          display: "flex",
                          flexWrap: "wrap",
                          gap: "10px 16px",
                          justifyContent: "space-between",
                          margin: "28px 0",
                          padding: "14px 18px",
                        }}
                      >
                        <span style={{ color: "var(--charcoal)", fontSize: ".92rem", lineHeight: 1.5 }}>
                          <strong>{ctaQuestion}</strong>{" "}
                          {ctaIsContextual ? "A live tutor can listen and correct you. " : ""}
                          {TRIAL_OFFER} with a live tutor — no card.
                        </span>
                        <a
                          href="#book-trial"
                          style={
                            ctaIsContextual
                              ? { background: "var(--emerald)", borderRadius: 10, color: "#fff", fontWeight: 700, fontSize: ".9rem", padding: "10px 18px", textDecoration: "none", whiteSpace: "nowrap" }
                              : { color: "var(--emerald)", fontWeight: 700, fontSize: ".9rem", textDecoration: "none", whiteSpace: "nowrap" }
                          }
                        >
                          Book free classes →
                        </a>
                      </aside>
                    ) : null}
                    {articleParts.after ? (
                      <div
                        className="article-body"
                        dangerouslySetInnerHTML={{ __html: articleParts.after }}
                      />
                    ) : null}
                  </>
                ) : (
                  /* Fallback for posts without extracted content */
                  <>
                    <p style={{ fontSize: "1.05rem", color: "var(--slate)", lineHeight: 1.8, marginBottom: 24, padding: "20px 24px", background: "rgba(10,110,79,.05)", borderLeft: "4px solid var(--emerald)", borderRadius: "0 12px 12px 0" }}>
                      {post.excerpt}
                    </p>
                    <InlineTrialCTA placement="mid-article" />
                    <p style={{ color: "var(--muted)", lineHeight: 1.8, marginBottom: 20 }}>
                      This comprehensive guide on <strong>{post.title.split("—")[0].trim()}</strong> covers everything you need to know — from the basics to advanced concepts, with practical examples and Islamic references.
                    </p>
                    <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.5rem", color: "var(--charcoal)", marginBottom: 16 }}>
                      Why This Topic Matters for Every Muslim
                    </h2>
                    <p style={{ color: "var(--muted)", lineHeight: 1.8, marginBottom: 20 }}>
                      Understanding {post.title.split("—")[0].trim().split("(")[0].trim()} is a fundamental part of Islamic education.
                    </p>
                  </>
                )}

                {supportingResources.length > 0 && (
                  <aside
                    aria-label="Related canonical resources"
                    style={{
                      background: "rgba(10,110,79,.05)",
                      border: "1px solid rgba(10,110,79,.15)",
                      borderRadius: 14,
                      marginTop: 28,
                      padding: 20,
                    }}
                  >
                    <h2
                      style={{
                        color: "var(--charcoal)",
                        fontSize: "1.05rem",
                        marginBottom: 10,
                      }}
                    >
                      Related canonical resources
                    </h2>
                    <p
                      style={{
                        color: "var(--muted)",
                        fontSize: ".84rem",
                        lineHeight: 1.65,
                        marginBottom: 10,
                      }}
                    >
                      Use these source-led pages for the detailed framework,
                      comparison or evidence review.
                    </p>
                    <div style={{ display: "grid", gap: 8 }}>
                      {supportingResources.map((resource) => (
                        <Link
                          key={resource.slug}
                          href={`/blog/${resource.slug}`}
                          style={{
                            color: "var(--emerald)",
                            fontSize: ".86rem",
                            fontWeight: 700,
                            textDecoration: "none",
                          }}
                        >
                          → {resource.title}
                        </Link>
                      ))}
                    </div>
                  </aside>
                )}

                {/* Author bio block (guest posts get a guest note instead of the staff bio) */}
                {post.guestAuthorUrl ? (
                  <div className="author-bio np-author-bio" style={{ background: "var(--ivory)", border: "1px solid var(--border)", borderRadius: 16, padding: 22, marginTop: 40 }}>
                    <p style={{ margin: 0, color: "var(--muted)", fontSize: ".88rem", lineHeight: 1.7 }}>
                      This is a guest post by <strong>{post.author}</strong>. The views, claims and links in it are the guest author&apos;s own.
                    </p>
                    <p style={{ margin: "10px 0 0", color: "var(--muted)", fontSize: ".88rem", lineHeight: 1.7 }}>
                      About the author: visit {post.author} at{" "}
                      <a href={post.guestAuthorUrl} rel="sponsored nofollow noopener" style={{ color: "var(--emerald)", fontWeight: 600 }}>
                        {post.guestAuthorUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                      </a>
                      .
                    </p>
                  </div>
                ) : (
                <div className="author-bio np-author-bio" style={{ display: "flex", gap: 16, alignItems: "center", background: "var(--ivory)", border: "1px solid var(--border)", borderRadius: 16, padding: 22, marginTop: 40 }}>
                  <img
                    src="/assets/faisal-tariq-founder.png"
                    alt={post.author}
                    width={64}
                    height={64}
                    loading="lazy"
                    decoding="async"
                    style={{ width: 64, height: 64, borderRadius: "50%", objectFit: "cover", flexShrink: 0, border: "2px solid var(--emerald)" }}
                  />
                  <p style={{ margin: 0, color: "var(--muted)", fontSize: ".88rem", lineHeight: 1.7 }}>
                    <strong>{post.author}</strong> is a {post.authorTitle} at NoorPath Academy with 10+ years of experience teaching Quran recitation, Tajweed, and Islamic Studies. <Link href={`/author/${post.authorSlug || "faisal-tariq"}`} style={{ color: "var(--emerald)", fontWeight: 600 }}>About {post.author}</Link>
                  </p>
                </div>
                )}

                <div id="book-trial" style={{ scrollMarginTop: 90 }}>
                  <InlineTrialCTA
                    placement="end-article"
                    title="Want to discuss a learning plan?"
                    subtitle={`Book ${TRIAL_OFFER} — we'll match a tutor after your request.`}
                  />
                </div>
              </div>

              <Link
                href="/blog"
                style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "var(--emerald)", fontWeight: 600, marginTop: 24, textDecoration: "none", fontSize: ".9rem" }}
              >
                <ArrowLeft size={16} /> Back to All Articles
              </Link>
            </div>

            {/* ── Sidebar ───────────────────────────────────────── */}
            <div>
              {/* CTA card */}
              <div style={{ background: "linear-gradient(135deg, #0a3d28, #0d5436)", borderRadius: 20, padding: 24, textAlign: "center", marginBottom: 20 }}>
                <div style={{ fontSize: "2.2rem", marginBottom: 12 }}>🕌</div>
                <h3 style={{ fontFamily: "'Playfair Display',serif", color: "#fff", fontSize: "1.1rem", marginBottom: 10 }}>
                  Start Learning Quran Online
                </h3>
                <p style={{ color: "rgba(255,255,255,.75)", fontSize: ".83rem", marginBottom: 18, lineHeight: 1.6 }}>
                  3 free 30-minute trial classes. No credit card required. Tutor availability is confirmed after your request.
                </p>
                <Link
                  href="/free-quran-classes-online"
                  style={{ display: "block", background: "var(--gold)", color: "var(--charcoal)", padding: "11px", borderRadius: 10, fontWeight: 700, textDecoration: "none", fontSize: ".88rem" }}
                >
                  Book Free Trial →
                </Link>
              </div>

              <CountryClassesCard />

              {BLOG_TOOL_LINKS[slug] && (
                <div className="content-card" style={{ marginBottom: 20 }}>
                  <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.1rem", color: "var(--charcoal)", marginBottom: 8 }}>
                    {BLOG_TOOL_LINKS[slug].title}
                  </h3>
                  <p style={{ color: "var(--slate)", fontSize: ".88rem", lineHeight: 1.6, marginBottom: 12 }}>{BLOG_TOOL_LINKS[slug].text}</p>
                  <Link href={BLOG_TOOL_LINKS[slug].href} style={{ color: "var(--emerald)", fontWeight: 700, fontSize: ".9rem" }}>
                    Open the tool →
                  </Link>
                </div>
              )}

              {/* Related posts */}
              {related.length > 0 && (
                <div className="content-card" style={{ marginBottom: 20 }}>
                  <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.1rem", color: "var(--charcoal)", marginBottom: 16 }}>
                    Related Articles
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                    {related.map((r) => (
                      <Link
                        key={r.slug}
                        href={`/blog/${r.slug}`}
                        style={{ textDecoration: "none", padding: "12px 0", borderBottom: "1px solid var(--border)", display: "block" }}
                      >
                        <div style={{ fontSize: ".78rem", color: "var(--emerald)", fontWeight: 600, marginBottom: 4 }}>{r.category}</div>
                        <div style={{ fontSize: ".88rem", color: "var(--charcoal)", fontWeight: 600, lineHeight: 1.4 }}>
                          {r.title.split("—")[0].trim()}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* All posts */}
              <div className="content-card">
                <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1rem", color: "var(--charcoal)", marginBottom: 14 }}>
                  All Articles
                </h3>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                  {blogPosts.slice(0, 10).map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={`/blog/${p.slug}`}
                        style={{
                          color: p.slug === slug ? "var(--charcoal)" : "var(--emerald)",
                          fontSize: ".83rem",
                          textDecoration: "none",
                          fontWeight: p.slug === slug ? 700 : 400,
                        }}
                      >
                        {p.slug === slug ? "▶ " : "→ "}
                        {p.title.split("—")[0].trim().substring(0, 48)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* End-of-post conversion banner — shown on informational/educational posts only */}
      {!["About NoorPath", "Online Learning"].includes(post.category) && (
        <section className="cta-section" aria-label="Start your child's Quran journey">
          <div className="max-w-[1200px] mx-auto px-4 text-center">
            <h2 style={{ fontFamily: "'Playfair Display',serif", color: "#fff", fontSize: "clamp(1.6rem, 4vw, 2.2rem)", marginBottom: 14, lineHeight: 1.25 }}>
              Start Your Child&apos;s Quran Journey
            </h2>
            <p style={{ color: "rgba(255,255,255,.78)", fontSize: "1.05rem", marginBottom: 28, lineHeight: 1.65 }}>
              3 free 30-minute trial classes · No credit card · Live one-to-one lessons with a tutor
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: 14 }}>
              <Link href="/free-quran-classes-online" className="btn-primary-np">
                Book Free Trial →
              </Link>
              <Link
                href="/pricing"
                style={{
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: ".97rem",
                  textDecoration: "none",
                  borderBottom: "2px solid rgba(255,255,255,.35)",
                  paddingBottom: 2,
                  transition: "border-color .2s",
                }}
              >
                See pricing →
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
