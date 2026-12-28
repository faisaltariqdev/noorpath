// Search-recovery guards. Run: npm run test:recovery
// - Location freeze (phase 1d): no new city slug, country hub or top-level route without
//   updating scripts/tests/frozen-routes.json on purpose.
// - 410 wiring (phase 1b): every GONE_PATHS entry reaches the Worker and has no page left.
// - Redirect sources (phase 1a/1c): every redirected URL has no page left and points at a real page.
// Optional: FACTS_OUT_DIR=<static export dir> also checks the built _redirects file.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../..");
const read = (p) => readFileSync(join(ROOT, p), "utf8");
const FROZEN = JSON.parse(read("scripts/tests/frozen-routes.json"));

const slugsIn = (file) => [...read(file).matchAll(/^\s+"?slug"?:\s*"([a-z0-9-]+)"/gm)].map((m) => m[1]);

// recoveryRedirects.ts is plain data; pull the literals out without a TS loader.
const recoverySrc = read("src/data/recoveryRedirects.ts");
const GONE_PATHS = [...recoverySrc.slice(recoverySrc.indexOf("export const GONE_PATHS")).matchAll(/"(\/[a-z0-9-]+)"/g)].map((m) => m[1]);
const families = [...recoverySrc.matchAll(/"([a-z0-9-]+)": \[([^\]]+)\]/g)].map((m) => ({
  family: m[1],
  letters: [...m[2].matchAll(/"([a-z]+)"/g)].map((x) => x[1]),
}));

test("no new city pages (location freeze)", () => {
  const allowed = new Set(FROZEN.cities);
  const current = [...new Set([...slugsIn("src/data/cities.ts"), ...slugsIn("src/data/citiesNew.ts")])];
  const added = current.filter((s) => !allowed.has(s) && s !== "abuja");
  assert.deepEqual(added, [], `New city slugs are frozen: ${added.join(", ")}`);
});

test("no new country hubs (location freeze)", () => {
  const allowed = new Set(FROZEN.locations);
  const added = [...new Set(slugsIn("src/data/locations.ts"))].filter((s) => !allowed.has(s));
  assert.deepEqual(added, [], `New country hubs are frozen: ${added.join(", ")}`);
});

test("no new top-level routes (location freeze)", () => {
  const allowed = new Set(FROZEN.appRoutes);
  const dirs = readdirSync(join(ROOT, "src/app")).filter((d) => statSync(join(ROOT, "src/app", d)).isDirectory());
  const added = dirs.filter((d) => !allowed.has(d));
  assert.deepEqual(added, [], `New top-level routes need owner sign-off and an update to frozen-routes.json: ${added.join(", ")}`);
});

test("410 pages reach the Worker and have no page left", () => {
  assert.equal(GONE_PATHS.length, 5);
  const wrangler = read("wrangler.jsonc");
  for (const path of GONE_PATHS) {
    assert.ok(wrangler.includes(`"${path}"`), `${path} missing from run_worker_first in wrangler.jsonc`);
    assert.ok(!existsSync(join(ROOT, "src/app", path)), `${path} still has a page under src/app`);
    assert.ok(!read("src/app/sitemap.ts").includes(path), `${path} still in sitemap.ts`);
    assert.ok(!read("scripts/seo/lib/llms-catalog.mjs").includes(path), `${path} still in llms-catalog.mjs`);
  }
});

test("letter redirects cover all 28 letters, once each", () => {
  const letters = families.flatMap((f) => f.letters);
  assert.equal(families.length, 5);
  assert.equal(letters.length, 28);
  assert.equal(new Set(letters).size, 28);
  for (const { family } of families) assert.ok(!letters.includes(family), `family slug ${family} collides with a letter slug`);
});

test("Abuja city page is gone from the city list and from links", () => {
  assert.match(read("src/data/cities.ts"), /REDIRECTED_CITY_SLUGS = new Set<string>\(\["abuja"\]\)/);
  for (const f of ["src/data/cityLandingPages.ts", "src/data/countryMarkets.ts", "scripts/seo/lib/llms-catalog.mjs"]) {
    assert.ok(!read(f).includes("/online-quran-classes/abuja"), `${f} still links to the Abuja page`);
  }
});

test("footer links only to indexable city pages", () => {
  const indexable = read("src/data/cities.ts").match(/INDEXABLE_CITY_SLUGS = new Set<string>\(\[\s*([^\]]+)\]/)[1];
  const allowed = new Set([...indexable.matchAll(/"([a-z-]+)"/g)].map((m) => m[1]));
  const linked = [...read("src/components/Footer.tsx").matchAll(/"\/online-quran-classes\/([a-z-]+)"/g)].map((m) => m[1]);
  assert.ok(linked.length > 0);
  assert.deepEqual(linked.filter((s) => !allowed.has(s)), [], "footer links to noindex city pages");
});

test("noindex pages are not blocked in robots.txt (Google must be able to read the tag)", () => {
  const robots = read("src/app/robots.ts");
  const privatePaths = robots.match(/const PRIVATE_PATHS = \[([^\]]*)\]/)[1];
  assert.ok(!privatePaths.includes("/thank-you"), "/thank-you is noindex; blocking it hides the tag");
  const page = [read("src/app/thank-you/page.tsx"), existsSync(join(ROOT, "src/app/thank-you/layout.tsx")) ? read("src/app/thank-you/layout.tsx") : ""].join("\n");
  assert.match(page, /index:\s*false/, "/thank-you must keep its noindex robots metadata");
});

const OUT = process.env.FACTS_OUT_DIR;
test("built _redirects has the recovery 301s and no 410 path", { skip: !OUT && "FACTS_OUT_DIR not set" }, () => {
  const redirects = readFileSync(join(OUT, "_redirects"), "utf8");
  for (const { family, letters } of families) {
    for (const l of letters) {
      assert.match(redirects, new RegExp(`^/noorani-qaida/arabic-letters/${l} /noorani-qaida/arabic-letters/${family} 301$`, "m"));
    }
    assert.ok(existsSync(join(OUT, `noorani-qaida/arabic-letters/${family}.html`)) || existsSync(join(OUT, `noorani-qaida/arabic-letters/${family}/index.html`)), `${family} page not built`);
  }
  assert.match(redirects, /^\/online-quran-classes\/abuja \/locations\/online-quran-classes-nigeria 301$/m);
  for (const [from, to] of [
    ["/blog/jazakallah-khair-reply", "/blog/jazakallah-khair-meaning"],
    ["/blog/jazakallah-khair-in-arabic", "/blog/jazakallah-khair-meaning"],
    ["/author/founder", "/author/faisal-tariq"],
    ["/noorani-qaida/tajweed/makharij", "/noorani-qaida/tajweed"],
    ["/noorani-qaida/tajweed/waqf", "/noorani-qaida/tajweed"],
    ["/blog/why-online-quran-classes-are-ideal-for-busy-muslim-families", "/blog/quran-lessons-for-busy-parents"],
    ["/blog/learn-quran-as-an-adult-never-too-late", "/blog/learn-quran-online-adult-beginner-guide"],
    ["/blog/online-quran-classes-for-homeschool-families", "/blog/muslim-homeschool-quran-curriculum"],
    ["/noorani-qaida/guides/for-parents", "/noorani-qaida/guides/how-to-teach-noorani-qaida"],
    ["/noorani-qaida/guides/practice", "/noorani-qaida/guides/how-to-teach-noorani-qaida"],
    ["/blog/benefits-of-online-quran-classes", "/blog/is-online-quran-learning-as-effective-as-in-person"],
    ["/blog/after-school-quran-classes-for-kids-in-india", "/locations/online-quran-classes-india"],
    ["/blog/balancing-school-and-online-quran-in-pakistan", "/locations/online-quran-classes-pakistan"],
  ]) {
    assert.ok(redirects.split("\n").includes(`${from} ${to} 301`), `missing 301 ${from} -> ${to}`);
    assert.ok(!existsSync(join(OUT, `${from.slice(1)}.html`)), `${from} still built`);
  }
  // No redirect may point at another redirect or at a 410 page.
  const rules = redirects.split("\n").filter((l) => / 301$/.test(l) && !l.includes("*")).map((l) => l.split(" "));
  const sources = new Set(rules.map(([f]) => f));
  const chains = rules.filter(([, t]) => sources.has(t.split("#")[0]) || GONE_PATHS.includes(t));
  assert.deepEqual(chains, [], "redirect chains");
  for (const p of GONE_PATHS) {
    assert.ok(!existsSync(join(OUT, `${p.slice(1)}.html`)) && !existsSync(join(OUT, p.slice(1), "index.html")), `${p} still built`);
  }
});
