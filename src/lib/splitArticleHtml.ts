const VOID_TAGS = new Set([
  "area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr",
]);

const BLOCK_TAGS = new Set([
  "address", "article", "aside", "blockquote", "details", "div", "dl", "fieldset", "figcaption", "figure",
  "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "header", "hr", "main", "nav", "ol", "p", "pre",
  "section", "table", "ul",
]);

/**
 * Make an HTML fragment self-contained the way a browser would parse it: drop closing
 * tags that close nothing, close an open <p> when a block starts inside it, and close
 * anything still open at the end. A stray </div> in post HTML otherwise closes React's
 * wrapper early and every post that has one fails hydration.
 */
export function balanceHtml(html: string): string {
  const tagRe = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][a-zA-Z0-9-]*)\b[^>]*?(\/?)>/g;
  const stack: string[] = [];
  let out = "";
  let last = 0;
  let rawUntil = -1;
  let match: RegExpExecArray | null;

  while ((match = tagRe.exec(html)) !== null) {
    if (match.index < rawUntil || !match[2]) continue;
    const closing = match[1] === "/";
    const tag = match[2].toLowerCase();
    const selfClosing = match[3] === "/";

    if (tag === "script" || tag === "style") {
      if (!closing) {
        const end = html.toLowerCase().indexOf(`</${tag}`, tagRe.lastIndex);
        rawUntil = end === -1 ? html.length : end;
      }
      continue;
    }
    if (VOID_TAGS.has(tag) || selfClosing) continue;

    if (!closing) {
      if (BLOCK_TAGS.has(tag) && stack[stack.length - 1] === "p") {
        out += html.slice(last, match.index) + "</p>";
        last = match.index;
        stack.pop();
      }
      stack.push(tag);
      continue;
    }

    const openIdx = stack.lastIndexOf(tag);
    if (openIdx === -1) {
      out += html.slice(last, match.index);
      last = tagRe.lastIndex;
      continue;
    }
    const toClose = stack.splice(openIdx).reverse().slice(0, -1);
    if (toClose.length) {
      out += html.slice(last, match.index) + toClose.map((t) => `</${t}>`).join("");
      last = match.index;
    }
  }

  out += html.slice(last);
  while (stack.length) out += `</${stack.pop()}>`;
  return out;
}

/**
 * Split article HTML after the Nth top-level closing </p> for mid-article CTA insertion.
 *
 * Only a </p> that closes a paragraph at the top level of the article counts. Cutting
 * inside an open element (a box, a list, <details>) leaves an unclosed tag in the first
 * half, the browser then re-nests the page differently from React's tree, and hydration
 * fails on every post that has it. If no safe point exists, the article is not split.
 */
export function splitArticleHtml(
  html: string,
  afterParagraphs = 3
): { before: string; after: string } {
  if (!html) return { before: "", after: "" };
  html = balanceHtml(html);

  const tagRe = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][a-zA-Z0-9-]*)\b[^>]*?(\/?)>/g;
  const stack: string[] = [];
  let found = 0;
  let cutAt = -1;
  let rawUntil = -1;
  let match: RegExpExecArray | null;

  while ((match = tagRe.exec(html)) !== null) {
    if (match.index < rawUntil) continue;
    if (!match[2]) continue; // comment
    const closing = match[1] === "/";
    const tag = match[2].toLowerCase();
    const selfClosing = match[3] === "/";

    if (!closing && (tag === "script" || tag === "style")) {
      const end = html.toLowerCase().indexOf(`</${tag}`, tagRe.lastIndex);
      rawUntil = end === -1 ? html.length : end;
      continue;
    }
    if (VOID_TAGS.has(tag) || selfClosing) continue;

    if (!closing) {
      stack.push(tag);
      continue;
    }

    const openIdx = stack.lastIndexOf(tag);
    if (openIdx === -1) continue; // stray closing tag: ignore
    stack.length = openIdx;

    if (tag === "p" && stack.length === 0) {
      found += 1;
      if (found === afterParagraphs) {
        cutAt = tagRe.lastIndex;
        break;
      }
    }
  }

  if (cutAt === -1 || cutAt >= html.length) {
    return { before: html, after: "" };
  }

  return {
    before: html.slice(0, cutAt),
    after: html.slice(cutAt),
  };
}
