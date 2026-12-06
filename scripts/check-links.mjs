#!/usr/bin/env node
/**
 * Verifies that every internal link and asset referenced by the exported site exists in out/.
 * Run after `npm run build`:  npm run check:links
 */
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "out");
const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = path.join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".html")) files.push(p);
  }
})(root);

const resolves = (url) => {
  const clean = decodeURIComponent(url.split("#")[0].split("?")[0]);
  if (!clean || clean === "/") return existsSync(path.join(root, "index.html"));
  const p = path.join(root, clean);
  if (existsSync(p) && statSync(p).isFile()) return true;
  if (existsSync(path.join(p, "index.html"))) return true;
  if (existsSync(p + ".html")) return true;
  return false;
};

let checked = 0;
const broken = [];
const attr = /(?:href|src)="([^"]+)"/g;
for (const file of files) {
  const html = readFileSync(file, "utf8");
  for (const m of html.matchAll(attr)) {
    const url = m[1];
    if (!url.startsWith("/") || url.startsWith("//")) continue;
    checked++;
    if (!resolves(url)) broken.push(`${path.relative(root, file)} -> ${url}`);
  }
  // in-page anchors
  for (const m of html.matchAll(/href="#([^"]+)"/g)) {
    checked++;
    if (!html.includes(`id="${m[1]}"`)) broken.push(`${path.relative(root, file)} -> #${m[1]} (missing anchor)`);
  }
}
console.log(`Checked ${checked} internal references across ${files.length} HTML files.`);
if (broken.length) {
  console.error(`Broken (${broken.length}):\n` + [...new Set(broken)].join("\n"));
  process.exit(1);
}
console.log("All internal links resolve.");
