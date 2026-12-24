import Link from "next/link";
import { TOOL_LINKS } from "@/data/tools";

/** Links from one tool page to the other free tools. */
export default function MoreTools({ current }: { current: string }) {
  return (
    <nav aria-labelledby="more-tools-heading" className="max-w-5xl mx-auto mt-12">
      <h2 id="more-tools-heading" className="font-serif text-xl sm:text-2xl font-bold text-[var(--charcoal)] mb-4">
        More free tools
      </h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 list-none p-0 m-0">
        {TOOL_LINKS.filter((tool) => tool.href !== current).map((tool) => (
          <li key={tool.href}>
            <Link
              href={tool.href}
              className="block h-full p-4 rounded-2xl bg-white border border-[var(--border)] hover:border-[var(--emerald)] transition-colors"
              style={{ textDecoration: "none" }}
            >
              <span className="block font-bold text-sm text-[var(--emerald)]">{tool.label}</span>
              <span className="block text-xs text-[var(--slate)] mt-1 leading-relaxed">{tool.note}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
