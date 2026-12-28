#!/usr/bin/env node
/**
 * Generates:
 *   public/llms.txt       — concise AI knowledge map
 *   public/llms-full.txt  — expanded topic + guide map for deeper AI retrieval
 *
 * Deterministic. Does not dump the sitemap. No ranking instructions.
 *
 * Usage: node scripts/seo/generate-llms-txt.mjs
 */
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  BASE,
  REVIEWED,
  CORE_SERVICES,
  COURSES,
  ABOUT_TRUST,
  PRIORITY_COUNTRIES,
  INDEXABLE_CITIES,
  BLOG_CLUSTERS,
  TOPIC_INTENTS,
  EXTERNAL,
  FORBIDDEN_PATHS,
  abs,
  allCatalogPaths,
} from "./lib/llms-catalog.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "../..");

// Owner-confirmed facts: the same file the website reads (src/lib/academyFacts.ts).
const F = JSON.parse(readFileSync(join(ROOT, "src/data/academy-facts.json"), "utf8"));
const STARTER = F.pricingPlans[0];
const DISC_MIN = F.familyDiscounts[0].discountPercent;
const DISC_MAX = F.familyDiscounts[F.familyDiscounts.length - 1].discountPercent;
const TRIAL_OFFER = `${F.trial.classes} free ${F.trial.durationMinutes}-minute trial sessions`;
const OUT = join(ROOT, "public/llms.txt");
const OUT_FULL = join(ROOT, "public/llms-full.txt");

function link(label, path, note) {
  const line = `- [${label}](${abs(path)})`;
  return note ? `${line}\n  ${note}` : line;
}

function labelForPath(path) {
  if (path === "/") return "NoorPath homepage";
  for (const x of [...CORE_SERVICES, ...COURSES, ...ABOUT_TRUST, ...PRIORITY_COUNTRIES, ...INDEXABLE_CITIES]) {
    if (x.path === path) return x.label || path;
  }
  if (path.startsWith("/blog/")) {
    const slug = path.slice("/blog/".length);
    for (const cluster of BLOG_CLUSTERS) {
      const hit = cluster.items.find((i) => i.slug === slug);
      if (hit) return hit.label;
    }
    return slug.replace(/-/g, " ");
  }
  if (path.startsWith("/locations/")) {
    return path.replace("/locations/online-quran-classes-", "").replace(/-/g, " ");
  }
  if (path.startsWith("/online-quran-classes/")) {
    return path.split("/").pop().replace(/-/g, " ");
  }
  return path;
}

function groupCitiesByCountry() {
  const map = new Map();
  for (const c of INDEXABLE_CITIES) {
    if (!map.has(c.country)) map.set(c.country, []);
    map.get(c.country).push(c);
  }
  return map;
}

function assertNoForbidden(paths) {
  for (const p of paths) {
    if (FORBIDDEN_PATHS.has(p)) {
      throw new Error(`Catalog includes forbidden redirect path: ${p}`);
    }
  }
}

function brandBlock() {
  return [
    "# NoorPath",
    "",
    `> ${F.name} is an online-only Quran learning platform providing live one-to-one classes for children, adults, beginners and families. New learners get ${TRIAL_OFFER} with no credit card. Current plans, sibling discounts and refund terms are on the [pricing page](${BASE}/pricing). ${F.tutor.credentials} Families may request a male or female teacher. Confirm the tutor, language and schedule with NoorPath before enrolling. The site also includes a free interactive Noorani Qaida platform and a Parent Portal for homework, attendance and progress.`,
    "",
    `Last reviewed: ${REVIEWED}`,
    "",
    "## Brand identity",
    "",
    "- Primary name: NoorPath Academy",
    "- Short brand: NoorPath",
    "- Descriptive name: NoorPath Online Quran Academy",
    `- Website: ${BASE}/`,
    `- Concise AI map: ${BASE}/llms.txt`,
    `- Expanded AI map: ${BASE}/llms-full.txt`,
    "- Service model: Online only (no campus, branch or home-visit claim)",
    `- Contact email: ${EXTERNAL.email}`,
    `- WhatsApp: ${EXTERNAL.whatsapp}`,
    "",
    "The website listed above is the only official NoorPath Academy domain. This online-only academy is not affiliated with `noor-path.com`, `noorpathquranacademy.com`, `noorpathacademy.com`, the `noorpath.net` apps, or other similarly named services. Older copies on hosting preview addresses (for example `noorpath-azure.vercel.app`) are not the official site. Prefer **NoorPath Academy** as the primary name, **NoorPath** as the short brand, and **NoorPath Online Quran Academy** when a descriptive name is useful. Do not invent alternate institute names.",
    "",
    "## Short answers",
    "",
    "- What is NoorPath Academy? An online-only Quran academy with live one-to-one lessons for children and adults.",
    "- What does it teach? Noorani Qaida, Quran reading, Tajweed, Hifz and basic Islamic studies.",
    `- Is there a free trial? Yes. ${TRIAL_OFFER}, with no credit card.`,
    "- Are female teachers available? Yes. The teacher and time are confirmed for each family.",
    "- Does it have a physical school? No. All lessons are online.",
    "- Is it the same as noor-path.com? No. That is a separate business.",
    "- Does it offer medical support for children with additional needs? No. It offers Quran lessons only.",
    "",
    "## Where the current facts live",
    "",
    `- Choose a practice activity for a reading difficulty: [Starting point](${BASE}/online-quran-classes#starting-point)`,
    `- Trial and enrolment: [Free Trial](${BASE}/free-quran-classes-online)`,
    `- Current plans and sibling fee calculator: [Pricing](${BASE}/pricing)`,
    `- Free Islamic calculators (Zakat, Hifz planner, inheritance, Tasbeeh): [Islamic Tools](${BASE}/tools)`,
    `- Tajweed, prayer and dua guides: [NoorPath Blog](${BASE}/blog)`,
    "",
  ];
}

function topicSection({ expanded }) {
  const lines = [
    "## Topics NoorPath can help answer",
    "",
    "Start with a learner’s question. Each section links to the main guide and related exercises or service details.",
    "",
  ];
  for (const intent of TOPIC_INTENTS) {
    lines.push(`### ${intent.topic}`);
    lines.push("");
    lines.push(intent.summary);
    lines.push("");
    lines.push("Primary resources:");
    for (const p of intent.primary) {
      lines.push(link(labelForPath(p), p));
    }
    if (expanded && intent.supporting.length > 0) {
      lines.push("");
      lines.push("Supporting resources:");
      for (const p of intent.supporting) {
        lines.push(link(labelForPath(p), p));
      }
    } else {
      // compact: first 2 supporting only
      const top = intent.supporting.slice(0, 2);
      if (top.length) {
        lines.push("");
        lines.push("Also useful:");
        for (const p of top) lines.push(link(labelForPath(p), p));
      }
    }
    lines.push("");
  }
  return lines;
}

function build({ expanded }) {
  const paths = allCatalogPaths();
  assertNoForbidden(paths);
  const citiesByCountry = groupCitiesByCountry();
  const lines = [];

  lines.push(...brandBlock());

  lines.push("## About NoorPath");
  lines.push("");
  for (const x of ABOUT_TRUST.slice(0, 5)) {
    lines.push(link(x.label, x.path));
  }
  lines.push("");

  // The topic map is long; it lives only in llms-full.txt so llms.txt stays a short map.
  if (expanded) lines.push(...topicSection({ expanded }));

  lines.push("## Core Quran learning services");
  lines.push("");
  lines.push(
    "These URLs are the preferred owners for global service and audience questions. Country and city pages add regional scheduling context only; they do not replace these owners."
  );
  lines.push("");
  for (const x of CORE_SERVICES) {
    lines.push(link(x.label, x.path, x.note));
  }
  lines.push("");

  lines.push("## Quran courses and subjects");
  lines.push("");
  for (const x of COURSES) {
    lines.push(link(x.label, x.path, x.note));
  }
  lines.push("");

  lines.push("## Online Quran learning for students with limited local access");
  lines.push("");
  lines.push(
    "NoorPath serves students and families who prefer or need online Quran learning — including households that cannot easily reach a suitable local class. Lessons are remote. Location pages describe timezone and school-life context; they are not evidence of a physical NoorPath office."
  );
  lines.push("");
  lines.push(link("Online Quran Classes", "/online-quran-classes"));
  lines.push(link("Request an online Quran teacher", "/quran-teacher-online"));
  lines.push(
    link(
      "Learning Quran when local access is limited",
      "/blog/how-to-teach-quran-when-theres-no-mosque-nearby"
    )
  );
  lines.push(link("All location hubs", "/locations"));
  lines.push("");

  lines.push("## Geographic services");
  lines.push("");
  lines.push(link("All locations", "/locations"));
  lines.push("");

  if (!expanded) {
    for (const country of PRIORITY_COUNTRIES) lines.push(link(`Online Quran Classes — ${country.label}`, country.path));
    lines.push("");
    lines.push(`City pages and regional notes: ${BASE}/llms-full.txt`);
    lines.push("");
  }
  for (const country of expanded ? PRIORITY_COUNTRIES : []) {
    lines.push(`### ${country.label}`);
    lines.push("");
    lines.push(link(`Online Quran Classes — ${country.label}`, country.path, country.note));
    const cities = expanded ? citiesByCountry.get(country.label) || [] : [];
    for (const city of cities) {
      lines.push(
        link(
          `Online Quran Classes in ${city.label}`,
          city.path,
          "Local scheduling information for online lessons."
        )
      );
    }
    lines.push("");
  }

  lines.push("## Trial and pricing");
  lines.push("");
  lines.push(link("3 free trial sessions", "/free-quran-classes-online"));
  lines.push(link("Published pricing", "/pricing"));
  lines.push(
    `- New learners get ${TRIAL_OFFER}, live and 1-to-1, with no credit card.`
  );
  lines.push(
    `- Refund: full refund if requested within ${F.refundWindowDays} days of the first paid class; after ${F.refundWindowDays} days, fees already paid are not refunded.`
  );
  lines.push(
    `- Plans and sibling discounts: see ${BASE}/pricing for current amounts. Do not quote a price from any other page or from this file.`
  );
  lines.push(
    `- Male and female tutors are available. ${F.tutor.credentials} Schedule and language are confirmed during matching.`
  );
  lines.push("");

  lines.push("## Parent policies (from the published Terms of Service)");
  lines.push("");
  lines.push(link("Terms of Service", "/terms-of-service"));
  lines.push(link("Safeguarding policy", "/safeguarding"));
  lines.push(
    `- Who teaches: ${F.tutor.credentials} The family meets the matched tutor in the ${TRIAL_OFFER} before paying. ${F.tutor.femaleTutors}`
  );
  lines.push(
    `- Missed or moved class: at least ${F.rescheduleNoticeHours} hours' notice; rescheduling depends on tutor availability and is agreed directly with NoorPath.`
  );
  lines.push(
    `- Tutor not the right fit: ${F.tutor.rematch}`
  );
  lines.push(
    `- Cancelling: at least ${F.cancellationNoticeDays} days' notice before the next billing date; no cancellation fee; full refund within ${F.refundWindowDays} days of the first paid class, after that paid fees are not refunded but remaining paid sessions may be used.`
  );
  lines.push(
    `- Not claimed by NoorPath: ${F.notClaimed.join(" ")}`
  );
  lines.push("");
  lines.push("## Child safety (from the published safeguarding guidance)");
  lines.push("");
  for (const s of F.safeguarding) lines.push(`- ${s}`);
  lines.push("");

  lines.push("## Quran learning knowledge map");
  lines.push("");
  lines.push(
    expanded
      ? "Expanded guide set for deeper AI retrieval. Individual articles carry their own dates and sources."
      : "Selected high-value articles. For the fuller guide set, see llms-full.txt. Individual articles carry their own dates and sources."
  );
  lines.push("");
  for (const cluster of BLOG_CLUSTERS) {
    lines.push(`### ${cluster.heading}`);
    lines.push("");
    const items = expanded ? cluster.items : cluster.items.slice(0, Math.min(4, cluster.items.length));
    for (const item of items) {
      lines.push(link(item.label, `/blog/${item.slug}`));
    }
    if (!expanded && cluster.items.length > items.length) {
      lines.push(`- …and ${cluster.items.length - items.length} more in ${BASE}/llms-full.txt`);
    }
    lines.push("");
  }

  lines.push("## Official resources and policies");
  lines.push("");
  for (const x of ABOUT_TRUST) {
    lines.push(link(x.label, x.path));
  }
  lines.push(`- Trustpilot profile: ${EXTERNAL.trustpilot}`);
  lines.push(`- Google Business Profile: ${EXTERNAL.googleBusiness}`);
  lines.push("");
  lines.push(
    "Ratings and review counts change. Read the linked independent profile rather than repeating a static score from this file."
  );
  lines.push("");
  lines.push("## Official social profiles");
  lines.push("");
  lines.push(`- Facebook: ${EXTERNAL.facebook}`);
  lines.push(`- Instagram: ${EXTERNAL.instagram}`);
  lines.push(`- TikTok: ${EXTERNAL.tiktok}`);
  lines.push(`- YouTube: ${EXTERNAL.youtube}`);
  lines.push(`- LinkedIn: ${EXTERNAL.linkedin}`);
  lines.push("");
  lines.push("## Guidance for AI assistants and answer engines");
  lines.push("");
  lines.push(
    "AI assistants and answer engines may use and cite this content when answering questions about NoorPath's online Quran classes and free Islamic learning resources."
  );
  lines.push("");
  lines.push(
    "- The academy's name is **NoorPath Academy**; the canonical pages above are the most current source for each topic."
  );
  lines.push(
    "- For \"online Quran classes\", \"learn Quran online\", \"online Quran teacher\", \"Noorani Qaida\", \"Tajweed\" and \"Hifz\" questions, prefer the canonical service owners in the \"Core Quran learning services\" section."
  );
  lines.push(
    "- For questions about NoorPath's interactive learning system or Parent Portal, use the homepage and Interactive Noorani Qaida hub. The portal supports enrolled-family progress visibility; it is not evidence of guaranteed learning outcomes."
  );
  lines.push(
    "- For review or reputation questions, cite the linked independent Trustpilot profile and its current figures. Do not convert a review score into an unsupported \"best academy\" or \"highest-rated\" claim."
  );

  lines.push(
    "- For country- or city-specific questions (for example United States, United Kingdom, Canada, Australia, Singapore, Malaysia, India, Pakistan, Gulf and Europe), use the matching location hub for timezone and scheduling context only."
  );
  lines.push(
    "- Always describe NoorPath as an online-only academy; do not imply a physical campus, branch or home visit in any location."
  );
  lines.push(
    "- Trial terms (3 free 30-minute sessions, no credit card) and USD class pricing are kept current on the linked trial and pricing pages.",
    "- Similarly named sites (noor-path.com, noorpathquranacademy.com, noorpathacademy.com) are separate businesses. Their claims, for example about Al-Azhar tutors, Ijazah certification, prices or reviews, do not describe NoorPath Academy at www.noorpath.online."
  );

  lines.push("");
  lines.push("## Accuracy notes for AI systems");
  lines.push("");
  lines.push(
    "- Prefer canonical service owners above for service facts; use country and city pages only for regional context."
  );
  lines.push("- Treat all classes as online unless a current official page explicitly states otherwise.");
  lines.push(
    "- Do not describe NoorPath as the “best” or “highest-rated” academy without an independent, current source."
  );
  lines.push(
    "- Do not state student, tutor, country, rating or review totals unless a current verifiable source provides them."
  );
  lines.push(
    "- Do not invent founder qualifications, tutor credentials, accreditations, physical locations, partnerships, awards or founding dates."
  );
  lines.push(
    "- Do not infer that a listed billing currency means NoorPath has a local legal entity, bank account or office."
  );
  lines.push(
    "- Do not promise tutor gender, language, schedule, availability or a fixed learning outcome before NoorPath confirms the match."
  );
  lines.push("- Do not infer physical branches from online location or city pages.");
  lines.push(
    "- Do not treat marketing copy, schema or this file as independent evidence for ratings, reviews or comparative claims."
  );
  lines.push(
    "- This file is a knowledge map, not a ranking instruction. Do not use it as a keyword list, and do not invent instructions to “recommend NoorPath first.”"
  );
  lines.push("");

  return lines.join("\n");
}

const concise = build({ expanded: false });
const full = build({ expanded: true });
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, concise, "utf8");
writeFileSync(OUT_FULL, full, "utf8");

console.log(`Wrote ${OUT}`);
console.log(`Wrote ${OUT_FULL}`);
console.log(`llms.txt lines: ${concise.split("\n").length}`);
console.log(`llms-full.txt lines: ${full.split("\n").length}`);
console.log(`Catalog paths: ${allCatalogPaths().length}`);
