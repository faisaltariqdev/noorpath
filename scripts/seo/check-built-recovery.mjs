#!/usr/bin/env node
/**
 * Recovery guard on the built static site (phase 4a). Reads only files; submits nothing anywhere.
 *
 * Fails on:
 *   1. sitemap URLs that are noindex (meta robots or _headers X-Robots-Tag), 410, redirected or missing
 *   2. links from the home page, the header nav or the footer to noindex / 410 / redirected / missing pages
 *   3. hidden text: elements hidden with inline CSS that still hold 30+ words of copy
 *   4. broken internal links anywhere (no built page, no static file, no redirect)
 *   5. sitemap pages more than 4 clicks from the home page
 *
 * Usage: node scripts/seo/check-built-recovery.mjs <out dir>
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const OUT = process.argv[2];
if (!OUT || !existsSync(join(OUT, "index.html"))) {
  console.error("usage: node scripts/seo/check-built-recovery.mjs <static export dir>");
  process.exit(2);
}
const SITE = "https://www.noorpath.online";
const ROOT = process.cwd();

const recoverySrc = readFileSync(join(ROOT, "src/data/recoveryRedirects.ts"), "utf8");
const GONE = new Set(
  [...recoverySrc.slice(recoverySrc.indexOf("export const GONE_PATHS")).matchAll(/"(\/[a-z0-9-]+)"/g)].map((m) => m[1]),
);

// _redirects: static "from to 301" rules (wildcards ignored).
const REDIRECTS = new Map();
for (const line of readFileSync(join(OUT, "_redirects"), "utf8").split("\n")) {
  const [from, to, code] = line.trim().split(/\s+/);
  if (from && to && /^30[18]$/.test(code ?? "") && !from.includes("*") && !from.includes(":")) REDIRECTS.set(from, to);
}

// _headers: paths served with X-Robots-Tag noindex.
const HEADER_NOINDEX = new Set();
{
  let current = null;
  for (const line of readFileSync(join(OUT, "_headers"), "utf8").split("\n")) {
    if (line.startsWith("/")) current = line.trim();
    else if (current && /x-robots-tag:\s*.*noindex/i.test(line)) HEADER_NOINDEX.add(current);
  }
}

const norm = (p) => {
  let path = decodeURI(p.split("#")[0].split("?")[0]);
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  if (path.endsWith(".html")) path = path.slice(0, -5);
  if (path === "/index") path = "/";
  return path || "/";
};

const htmlFile = (path) => {
  if (path === "/") return join(OUT, "index.html");
  for (const f of [join(OUT, `${path.slice(1)}.html`), join(OUT, path.slice(1), "index.html")]) if (existsSync(f)) return f;
  return null;
};

const cache = new Map();
const pageNoindex = (path) => {
  if (cache.has(path)) return cache.get(path);
  const file = htmlFile(path);
  const html = file ? readFileSync(file, "utf8") : "";
  const meta = /<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i.test(html);
  const result = meta || HEADER_NOINDEX.has(path) || HEADER_NOINDEX.has(`${path}.html`);
  cache.set(path, result);
  return result;
};

/** Why a path must not be linked or listed, or null if it is a live indexable page or a static file. */
function problem(rawPath) {
  const path = norm(rawPath);
  if (GONE.has(path)) return "410";
  if (REDIRECTS.has(path)) return `redirects to ${REDIRECTS.get(path)}`;
  if (htmlFile(path)) return pageNoindex(path) ? "noindex" : null;
  if (existsSync(join(OUT, path.slice(1))) && statSync(join(OUT, path.slice(1))).isFile()) return null; // asset
  return "missing";
}

const failures = [];
const fail = (kind, msg) => failures.push(`[${kind}] ${msg}`);

// 1. Sitemap
const sitemap = readFileSync(join(OUT, "sitemap.xml"), "utf8");
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
for (const url of sitemapUrls) {
  if (!url.startsWith(SITE)) continue;
  const why = problem(url.slice(SITE.length) || "/");
  if (why) fail("sitemap", `${url} is ${why}`);
}

// 2. Home page, header nav and footer
const internalHrefs = (html) =>
  [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)]
    .map((m) => m[1].replace(/&amp;/g, "&"))
    .map((h) => (h.startsWith(SITE) ? h.slice(SITE.length) || "/" : h))
    .filter((h) => h.startsWith("/") && !h.startsWith("//") && !h.startsWith("/api/"));

const home = readFileSync(join(OUT, "index.html"), "utf8");
const chrome = [
  ...(home.match(/<header\b[\s\S]*?<\/header>/g) ?? []),
  ...(home.match(/<footer\b[\s\S]*?<\/footer>/g) ?? []),
  ...(home.match(/<nav\b[\s\S]*?<\/nav>/g) ?? []),
].join("\n");
for (const href of new Set([...internalHrefs(home), ...internalHrefs(chrome)])) {
  const why = problem(href);
  if (why) fail("home/nav/footer", `${href} is ${why}`);
}

// 3 + 4. Walk every built page
const pages = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (name === "_next") continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else if (name.endsWith(".html")) pages.push(full);
  }
})(OUT);

const HIDDEN = /<(div|p|span|section)\b[^>]*style="[^"]*(display:\s*none|visibility:\s*hidden|font-size:\s*0(?:px)?\s*[;"]|text-indent:\s*-\d{3,})[^"]*"[^>]*>([\s\S]*?)<\/\1>/gi;
const broken = new Map();
for (const file of pages) {
  const html = readFileSync(file, "utf8");
  const page = "/" + relative(OUT, file).replace(/\.html$/, "").replace(/(^|\/)index$/, "");
  const body = html.replace(/<script\b[\s\S]*?<\/script>/gi, "").replace(/<style\b[\s\S]*?<\/style>/gi, "");
  for (const m of body.matchAll(HIDDEN)) {
    const words = m[3].replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    if (words >= 30) fail("hidden-text", `${page}: ${words} words inside an element styled "${m[2]}"`);
  }
  if (page === "/404" || page.startsWith("/_not-found")) continue;
  for (const href of internalHrefs(body)) {
    if (problem(href) === "missing") {
      const key = norm(href);
      if (!broken.has(key)) broken.set(key, page);
    }
  }
}
for (const [target, from] of broken) fail("broken-link", `${target} (first seen on ${from})`);

// 5. Click depth from the home page (following redirects, not following noindex pages' links is
//    unnecessary: Google follows links on noindex,follow pages, so they count).
const linksOf = new Map();
const outLinks = (path) => {
  if (linksOf.has(path)) return linksOf.get(path);
  const file = htmlFile(path);
  const html = file ? readFileSync(file, "utf8").replace(/<script\b[\s\S]*?<\/script>/gi, "") : "";
  const targets = new Set(
    internalHrefs(html).map((h) => {
      let p = norm(h);
      for (let i = 0; i < 3 && REDIRECTS.has(p); i++) p = norm(REDIRECTS.get(p));
      return p;
    }),
  );
  linksOf.set(path, targets);
  return targets;
};
const depth = new Map([["/", 0]]);
let frontier = ["/"];
for (let d = 1; d <= 4 && frontier.length; d++) {
  const next = [];
  for (const p of frontier) for (const t of outLinks(p)) if (!depth.has(t) && htmlFile(t)) { depth.set(t, d); next.push(t); }
  frontier = next;
}
for (const url of sitemapUrls) {
  const path = norm(url.slice(SITE.length) || "/");
  if (!depth.has(path)) fail("click-depth", `${path} is more than 4 clicks from the home page`);
}

console.log(`Checked ${sitemapUrls.length} sitemap URLs, ${pages.length} pages, ${REDIRECTS.size} redirects, ${GONE.size} gone paths.`);
if (failures.length) {
  console.error(failures.slice(0, 200).join("\n"));
  console.error(`\n${failures.length} recovery guard failure(s).`);
  process.exit(1);
}
console.log("Recovery guard passed.");
