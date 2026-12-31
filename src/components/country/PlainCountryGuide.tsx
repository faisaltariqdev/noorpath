import type { ReactNode } from "react";
import Link from "next/link";
import type { PlainBlock, PlainGuide } from "@/data/plainCountryGuides";

const INLINE = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;
const linkStyle = { color: "var(--emerald)", textDecoration: "underline", fontWeight: 600 } as const;

/** Remove **bold** and [link](href) marks, for structured data. */
export function plainText(text: string): string {
  return text.replace(INLINE, (_, bold, label) => bold ?? label);
}

/** Render **bold** and [link](href) marks. */
export function richText(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    out.push(text.slice(last, m.index));
    if (m[1]) out.push(<strong key={m.index}>{m[1]}</strong>);
    else if (m[3].startsWith("/")) out.push(<Link key={m.index} href={m[3]} style={linkStyle}>{m[2]}</Link>);
    else out.push(<a key={m.index} href={m[3]} target="_blank" rel="noopener noreferrer" style={linkStyle}>{m[2]}</a>);
    last = m.index + m[0].length;
  }
  out.push(text.slice(last));
  return out;
}

const textStyle = { color: "var(--slate)", fontSize: "1rem", lineHeight: 1.75, margin: "0 0 14px" } as const;
const cellStyle = { borderBottom: "1px solid var(--border)", padding: "10px 7px", textAlign: "left", verticalAlign: "top", lineHeight: 1.55, overflowWrap: "normal", wordBreak: "normal" } as const;

/** Paragraphs, lists and tables of one guide section. */
export function PlainBlocks({ heading, blocks }: { heading: string; blocks: PlainBlock[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        if (block.type === "p") return <p key={i} style={textStyle}>{richText(block.text)}</p>;
        if (block.type === "table")
          return (
            <div key={i} role="region" aria-label={`${heading} table`} tabIndex={0} style={{ overflowX: "auto", margin: "4px 0 18px" }}>
              <table style={{ borderCollapse: "collapse", fontSize: ".92rem", width: "100%" }}>
                <thead>
                  <tr>
                    {block.head.map((h, c) => (
                      <th key={c} scope="col" style={{ ...cellStyle, background: "var(--emerald)", color: "#fff" }}>
                        {h || "What to compare"}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, r) => (
                    <tr key={r}>
                      {row.map((cell, c) =>
                        c === 0 ? (
                          <th key={c} scope="row" style={{ ...cellStyle, color: "var(--charcoal)", fontWeight: 700 }}>{richText(cell)}</th>
                        ) : (
                          <td key={c} style={{ ...cellStyle, color: "var(--slate)", whiteSpace: cell.length < 9 ? "nowrap" : undefined }}>{richText(cell)}</td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        const List = block.type;
        return (
          <List key={i} style={{ ...textStyle, paddingLeft: 24, listStyle: block.type === "ol" ? "decimal" : "disc" }}>
            {block.items.map((item) => <li key={item} style={{ marginBottom: 6 }}>{richText(item)}</li>)}
          </List>
        );
      })}
    </>
  );
}

export default function PlainCountryGuide({ guide }: { guide: PlainGuide }) {
  return (
    <div>
      {guide.sections.map((section) => (
        <div key={section.id} id={section.id} className="content-card" style={{ marginBottom: 24, scrollMarginTop: 100 }}>
          <h2 style={{ color: "var(--charcoal)", fontSize: "1.45rem", lineHeight: 1.35, marginBottom: 14 }}>
            {section.heading}
          </h2>
          <PlainBlocks heading={section.heading} blocks={section.blocks} />
        </div>
      ))}
      <p style={{ color: "var(--muted)", fontSize: ".85rem", margin: 0 }}>
        Reviewed {guide.reviewedDate}. Read our{" "}
        <Link href="/editorial-policy" style={linkStyle}>editorial policy</Link>.
      </p>
    </div>
  );
}
