#!/usr/bin/env node
/**
 * Tracking smoke test (Phase 1). No dependencies: run with `npm run test:tracking`.
 *
 * 1. Source checks: one generate_lead call site, Consent Mode v2 present,
 *    WhatsApp tracking done in one place only.
 * 2. Unit checks for isNoorPathWhatsAppHref (NoorPath chat links vs share links).
 * 3. If a static export exists in ./out, every built page must not contain
 *    Google tag scripts before consent, and /thank-you must not fire its own lead.
 */
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import assert from "node:assert/strict";
import { test } from "node:test";

const root = new URL("../..", import.meta.url).pathname;

function walk(dir, exts, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, exts, out);
    else if (exts.some((e) => name.endsWith(e))) out.push(p);
  }
  return out;
}

const srcFiles = walk(join(root, "src"), [".ts", ".tsx"]);
const read = (p) => readFileSync(p, "utf8");

test("generate_lead is sent from exactly one place", () => {
  const hits = srcFiles.filter((f) => /["']generate_lead["']/.test(read(f)));
  assert.deepEqual(hits.map((f) => relative(root, f)), ["src/lib/trackLead.ts"]);
});

test("thank-you page sends no lead event of its own", () => {
  const s = read(join(root, "src/app/thank-you/page.tsx"));
  assert.ok(!/gtag|generate_lead|np_lead_tracked/.test(s));
});

test("Consent Mode v2: default denied, then update granted, before config", () => {
  const s = read(join(root, "src/components/TrackingConsent.tsx"));
  for (const key of ["analytics_storage", "ad_storage", "ad_user_data", "ad_personalization"]) {
    assert.ok(s.includes(key), `missing ${key}`);
  }
  const iDefault = s.indexOf("gtag('consent','default'");
  const iUpdate = s.indexOf("gtag('consent','update'");
  const iConfig = s.indexOf("gtag('config'");
  assert.ok(iDefault > -1 && iUpdate > iDefault && iConfig > iUpdate, "order must be default → update → config");
  assert.ok(/choice === "analytics" &&/.test(s), "Google tags must still load only after analytics consent");
});

test("WhatsApp clicks are tracked by the single site-wide listener only", () => {
  const callers = srcFiles.filter((f) => /trackWhatsAppClick\(/.test(read(f)));
  assert.deepEqual(callers.map((f) => relative(root, f)).sort(), [
    "src/components/TrackingConsent.tsx",
    "src/lib/trackWhatsAppClick.ts",
  ]);
});

test("isNoorPathWhatsAppHref matches chat links, not share links", async () => {
  const src = read(join(root, "src/lib/trackWhatsAppClick.ts"));
  const fn = src.match(/const NOORPATH_WHATSAPP_NUMBER = "(\d+)"/);
  assert.ok(fn, "number constant missing");
  const number = fn[1];
  // Re-implement against the same rules to keep this test dependency-free.
  const body = src.slice(src.indexOf("export function isNoorPathWhatsAppHref"), src.indexOf("/**\n * Fire GA4"));
  const js = body
    .replace("export function", "function")
    .replace(/\(href: string \| null\): boolean/, "(href)");
  const isLink = new Function("NOORPATH_WHATSAPP_NUMBER", `${js}; return isNoorPathWhatsAppHref;`)(number);
  assert.equal(isLink(`https://wa.me/${number}`), true);
  assert.equal(isLink(`https://wa.me/${number}?text=Hello`), true);
  assert.equal(isLink(`https://api.whatsapp.com/send?phone=${number}`), true);
  assert.equal(isLink("https://wa.me/?text=share%20this"), false);
  assert.equal(isLink("https://wa.me/441234567890"), false);
  assert.equal(isLink("/contact"), false);
  assert.equal(isLink(null), false);
});

const outDir = process.env.TRACKING_OUT_DIR || join(root, "out");
test("built pages load no Google tag before consent", { skip: !existsSync(outDir) && "no ./out build" }, () => {
  const pages = walk(outDir, [".html"]);
  assert.ok(pages.length > 0);
  const offenders = pages.filter((p) => /<script[^>]+googletagmanager\.com\/gtag\/js/.test(read(p)));
  assert.deepEqual(offenders.map((p) => relative(outDir, p)), []);
});
