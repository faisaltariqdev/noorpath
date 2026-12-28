import Link from "next/link";
import type { PageCopy, PageCopyLink } from "@/lib/pageCopy";

function withBold(text: string) {
  return text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

const linkStyle = { color: "var(--emerald)", fontWeight: 700 };
const headingStyle = {
  fontFamily: "var(--font-playfair), serif",
  fontSize: "1.35rem",
  color: "var(--charcoal)",
  margin: "0 0 12px",
};

function LinkRow({ links }: { links: PageCopyLink[] }) {
  return (
    <p style={{ margin: "14px 0 0", display: "flex", flexWrap: "wrap", gap: "8px 18px" }}>
      {links.map((l) => (
        <Link key={l.href} href={l.href} style={linkStyle}>
          {l.label} →
        </Link>
      ))}
    </p>
  );
}

/** Main text sections of a page, one card per heading. */
export function PageCopySections({ copy }: { copy: PageCopy }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {copy.sections.map((s) => (
        <div key={s.heading} className="content-card lg:last:odd:col-span-2">
          <h2 style={headingStyle}>{s.heading}</h2>
          {s.paragraphs.map((p) => (
            <p key={p} style={{ color: "var(--slate)", lineHeight: 1.75, margin: "0 0 10px" }}>
              {withBold(p)}
            </p>
          ))}
          {s.items && (
            <ul style={{ color: "var(--slate)", lineHeight: 1.7, margin: 0, paddingLeft: 20 }}>
              {s.items.map((item) => (
                <li key={item} style={{ marginBottom: 6 }}>
                  {withBold(item)}
                </li>
              ))}
            </ul>
          )}
          {s.links && <LinkRow links={s.links} />}
        </div>
      ))}
    </div>
  );
}

/** Visible questions. Render FaqJsonLd (or the page's own FAQPage node) from the same `copy.faqs`. */
export function PageCopyFaqs({ copy, heading = "Common questions" }: { copy: PageCopy; heading?: string }) {
  return (
    <div className="max-w-[820px] mx-auto">
      <h2 style={{ ...headingStyle, fontSize: "1.6rem", textAlign: "center", marginBottom: 24 }}>{heading}</h2>
      {copy.faqs.map((f) => (
        <details key={f.q} style={{ borderBottom: "1px solid var(--border)", padding: "18px 0" }}>
          <summary style={{ fontWeight: 600, color: "var(--charcoal)", cursor: "pointer" }}>{f.q}</summary>
          <p style={{ color: "var(--slate)", margin: "10px 0 0", lineHeight: 1.75 }}>{f.a}</p>
        </details>
      ))}
      {copy.links.length > 0 && <LinkRow links={copy.links} />}
    </div>
  );
}
