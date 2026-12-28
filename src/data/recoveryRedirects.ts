/**
 * Search-recovery URL changes (December 2026 onward). Single source of truth for:
 *   - RECOVERY_REDIRECTS: old URL -> new URL, written to out/_redirects as 301s by
 *     scripts/cloudflare-build.mjs.
 *   - GONE_PATHS: pages removed for good, answered with HTTP 410 by worker/index.ts.
 *     Every path here must also be listed in "run_worker_first" in wrangler.jsonc
 *     (checked by scripts/tests/recovery-urls-test.mjs).
 *
 * Rollback: delete the entry (and restore the page from git) and rebuild.
 * Plain module (no "@/" imports) so the Worker bundle and Node scripts can import it too.
 */

/** 28 single-letter pages merged into 5 letter-family pages (phase 1a). */
const LETTER_FAMILIES: Record<string, string[]> = {
  "alif-baa-family": ["alif", "ba", "ta", "tha", "noon", "ya"],
  "jeem-ayn-family": ["jeem", "haa", "kha", "ain", "ghain"],
  "non-joining-letters": ["dal", "dhal", "ra", "zain", "waw"],
  "seen-saad-taa-family": ["seen", "sheen", "saad", "daad", "taa", "dhaa"],
  "faa-qaaf-kaaf-laam-meem-haa": ["fa", "qaf", "kaf", "lam", "meem", "ha"],
};

const letterRedirects = Object.fromEntries(
  Object.entries(LETTER_FAMILIES).flatMap(([family, letters]) =>
    letters.map((letter) => [`/noorani-qaida/arabic-letters/${letter}`, `/noorani-qaida/arabic-letters/${family}`]),
  ),
);

export const RECOVERY_REDIRECTS: Record<string, string> = {
  ...letterRedirects,
  // Phase 1c: template city page with no unique local content -> country hub.
  "/online-quran-classes/abuja": "/locations/online-quran-classes-nigeria",
  // Phase 2a: thin posts published 8 Dec 2026 that split the jazakallah queries. Their
  // unique parts (Arabic for a woman/group, pronunciation, other replies) moved to the winner.
  "/blog/jazakallah-khair-reply": "/blog/jazakallah-khair-meaning",
  "/blog/jazakallah-khair-in-arabic": "/blog/jazakallah-khair-meaning",
  // Phase 2a: /author/founder was a byte-identical copy of the founder's author page.
  "/author/founder": "/author/faisal-tariq",
  // Phase 2a: seven near-duplicate single-rule Tajweed pages -> one Tajweed basics page.
  ...Object.fromEntries(
    ["makharij", "noon-sakinah-tanween", "meem-sakinah", "madd", "qalqalah", "ghunnah", "waqf"].map((rule) => [
      `/noorani-qaida/tajweed/${rule}`,
      "/noorani-qaida/tajweed",
    ]),
  ),
  // Guest post for another Quran academy, removed on the owner's request (29 Dec 2026).
  "/blog/why-online-quran-classes-are-ideal-for-busy-muslim-families": "/blog/quran-lessons-for-busy-parents",
  // Page merges, group 1 (29 Dec 2026): no Google clicks or views Sep-Nov; useful text moved to the target.
  "/blog/learn-quran-as-an-adult-never-too-late": "/blog/learn-quran-online-adult-beginner-guide",
  "/blog/online-quran-classes-for-homeschool-families": "/blog/muslim-homeschool-quran-curriculum",
  "/noorani-qaida/guides/for-parents": "/noorani-qaida/guides/how-to-teach-noorani-qaida",
  "/noorani-qaida/guides/practice": "/noorani-qaida/guides/how-to-teach-noorani-qaida",
  "/blog/benefits-of-online-quran-classes": "/blog/is-online-quran-learning-as-effective-as-in-person",
  "/blog/after-school-quran-classes-for-kids-in-india": "/locations/online-quran-classes-india",
  "/blog/balancing-school-and-online-quran-in-pakistan": "/locations/online-quran-classes-pakistan",
};

/** Phase 1b: thin native-language pages (English lessons only), no traffic and no backlinks. */
export const GONE_PATHS: string[] = [
  "/koraanin-opetus-verkossa",
  "/online-koranundervisning",
  "/clases-de-coran-online",
  "/corsi-di-corano-online",
  "/cours-de-coran-en-ligne",
];

export const LETTER_FAMILY_SLUGS = Object.keys(LETTER_FAMILIES);
