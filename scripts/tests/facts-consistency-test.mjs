// Fact consistency checks (Phase 5). Run: npm run test:facts
// Optional: FACTS_OUT_DIR=<static export dir> also checks built commercial pages.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../..");
const F = JSON.parse(readFileSync(join(ROOT, "src/data/academy-facts.json"), "utf8"));
const TRIAL_OFFER = `${F.trial.classes} free ${F.trial.durationMinutes}-minute trial sessions`;

// Claims the owner has not evidenced. They must not come back through generated files.
const BANNED = [
  /holds? an ijazah or a quran teaching certificate/i,
  /(?<!claim that )every tutor (?:holds|has) an ijazah/i,
  /al-azhar (?:certified|credentials|graduates?)/i,
  /\bDBS\b/,
  /background[- ]checked/i,
];

const read = (p) => readFileSync(join(ROOT, p), "utf8");

for (const file of ["public/llms.txt", "public/llms-full.txt"]) {
  test(`${file} repeats the owner-confirmed facts`, () => {
    const s = read(file);
    assert.ok(s.includes(F.tutor.credentials), "tutor credentials sentence missing");
    assert.ok(s.includes(TRIAL_OFFER), "trial offer missing");
    assert.ok(s.includes(`${F.refundWindowDays}-day refund`), "refund window missing");
    for (const re of BANNED) assert.doesNotMatch(s, re);
  });
}

test("llms generator has no hard-coded tutor claims", () => {
  const s = read("scripts/seo/generate-llms-txt.mjs") + read("scripts/seo/lib/llms-catalog.mjs");
  for (const re of BANNED) assert.doesNotMatch(s, re);
  assert.doesNotMatch(s, /\bcertified\b/i);
});

test("academyFacts.ts reads the shared facts file", () => {
  const s = read("src/lib/academyFacts.ts");
  assert.match(s, /from "@\/data\/academy-facts\.json"/);
  assert.match(s, /export const TUTOR_FACTS = FACTS\.tutor;/);
  assert.match(s, /export const TRIAL = FACTS\.trial;/);
});

const OUT = process.env.FACTS_OUT_DIR || join(ROOT, "out");
const COMMERCIAL = [
  "one-on-one-quran-classes",
  "quran-teacher-online",
  "online-quran-classes",
  "female-quran-teacher-online",
  "noorani-qaida",
  "courses/noorani-qaida-online",
  "noorani-qaida/games",
];

test("built commercial pages show no monthly prices", { skip: !existsSync(OUT) && "no build output" }, () => {
  for (const page of COMMERCIAL) {
    const file = join(OUT, `${page}.html`);
    if (!existsSync(file)) continue;
    const text = readFileSync(file, "utf8")
      .replace(/<script[\s\S]*?<\/script>/g, "")
      .replace(/<[^>]+>/g, " ");
    assert.doesNotMatch(text, /\$\s?\d+\s*\/\s*(?:mo|month)\b/i, `${page} shows a monthly price`);
    for (const re of BANNED) assert.doesNotMatch(text, re, `${page}: ${re}`);
  }
});

// Guest posts must not pass ranking credit: every outside link (except scholarly
// citations on quran.com / sunnah.com) needs rel="sponsored nofollow".
test("guest post outside links are sponsored/nofollow", () => {
  const s = read("src/data/blogContentGuestPosts.ts");
  const bad = [...s.matchAll(/<a\b[^>]*>/g)]
    .map((m) => m[0])
    .filter((tag) => /href="https?:\/\//.test(tag))
    .filter((tag) => !/href="https?:\/\/(www\.)?(noorpath\.online|quran\.com|sunnah\.com)/.test(tag))
    .filter((tag) => !/rel="[^"]*\bsponsored\b[^"]*\bnofollow\b/.test(tag));
  assert.deepEqual(bad, [], "guest post links without rel=\"sponsored nofollow\"");
  const page = read("src/app/blog/[slug]/page.tsx");
  const bylines = [...page.matchAll(/<a href=\{post\.guestAuthorUrl\}[^>]*>/g)].map((m) => m[0]);
  assert.ok(bylines.length > 0, "guest author byline link not found");
  for (const tag of bylines) assert.match(tag, /rel="sponsored nofollow/);
});
