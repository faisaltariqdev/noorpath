import Link from "next/link";
import { BookOpen } from "lucide-react";

// The individual Surah and Para reader pages are noindex (Dec 2026), so the home page links to
// the indexable /holy-quran index instead of straight to reader pages.
const links = [
  { href: "/holy-quran#surahs-heading", label: "All 114 Surahs" },
  { href: "/holy-quran#paras-heading", label: "All 30 Paras" },
];

export default function HolyQuranPublicSection() {
  return (
    <section id="holy-quran" style={{ background: "var(--ivory)", padding: "72px 0" }}>
      <div className="max-w-[1100px] mx-auto px-4">
        <span className="section-eyebrow">Free public reader</span>
        <h2 className="section-title">
          Read the <em className="accent">Holy Quran</em> online
        </h2>
        <p style={{ maxWidth: 680, color: "var(--muted)", lineHeight: 1.7, marginBottom: 22 }}>
          Open any Surah or Para in verified Uthmani Arabic, including Yaseen, Al-Mulk, Al-Kahf and Juz Amma, without creating an account.
          Live classes remain a separate path if you want a teacher.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 22 }}>
          {links.map((item) => (
            <Link key={item.href} href={item.href} className="btn-outline-np">
              {item.label}
            </Link>
          ))}
        </div>
        <Link href="/holy-quran" className="btn-primary-np">
          <BookOpen size={16} aria-hidden="true" /> Open Holy Quran reader
        </Link>
      </div>
    </section>
  );
}
