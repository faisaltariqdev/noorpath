#!/usr/bin/env node
/**
 * Reads the built HTML and fails when Course markup is incomplete or misplaced.
 * Usage: node scripts/seo/check-course-schema.mjs [folder]   (default: out, then .next/server/app)
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.argv[2] ?? ["out", ".next/server/app"].find((dir) => existsSync(dir));
if (!root) {
  console.error("No built pages found. Run the build first.");
  process.exit(1);
}

const htmlFiles = readdirSync(root, { recursive: true }).map(String).filter((f) => f.endsWith(".html"));
const problems = [];
let courses = 0;

function walk(node, parentKey, file) {
  if (Array.isArray(node)) {
    for (const item of node) walk(item, parentKey, file);
    return;
  }
  if (!node || typeof node !== "object") return;
  if (node["@type"] === "Course") {
    courses += 1;
    const label = `${file}: Course "${node.name ?? "(no name)"}"`;
    for (const field of ["name", "description", "provider"]) {
      if (!node[field]) problems.push(`${label} has no ${field}`);
    }
    if ("courseMode" in node) problems.push(`${label} has courseMode; it belongs on CourseInstance`);
  }
  if (parentKey === "hasCourse") problems.push(`${file}: hasCourse is not an Organization property`);
  for (const [key, value] of Object.entries(node)) walk(value, key, file);
}

for (const file of htmlFiles) {
  const html = readFileSync(join(root, file), "utf8");
  for (const [, json] of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      walk(JSON.parse(json), "", file);
    } catch (error) {
      problems.push(`${file}: JSON-LD does not parse (${error.message})`);
    }
  }
}

console.log(`${htmlFiles.length} pages, ${courses} Course nodes, ${problems.length} problems`);
for (const problem of problems.slice(0, 40)) console.log(`  ✗ ${problem}`);
if (htmlFiles.length === 0 || problems.length) process.exit(1);
