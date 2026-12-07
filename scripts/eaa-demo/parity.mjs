#!/usr/bin/env node
/**
 * Checks the TypeScript port of the offline planner against the Python original.
 * Usage (from the site root):
 *   npx tsc lib/eaa/planner.ts lib/eaa/agent.ts --outDir /tmp/eaa --module commonjs --target es2022 --skipLibCheck
 *   node scripts/eaa-demo/parity.mjs /tmp/eaa <reference.json from build_demo_data.py>
 * Compares SQL, answer text, validation and chart type for every reference question.
 */
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);
const [dir, refPath] = process.argv.slice(2);
const agent = require(path.resolve(dir, "agent.js"));
const planner = require(path.resolve(dir, "planner.js"));
const data = JSON.parse(readFileSync(new URL("../../public/demo/eaa-results.json", import.meta.url)));
const ref = JSON.parse(readFileSync(refPath));

let bad = 0;
for (const r of ref) {
  const sql = planner.writeSql(r.question, planner.resolveDates(r.question));
  const run = agent.ask(r.question, data);
  const answer = run.answer;
  // the Python reference is the offline summary before the "see the table" prefix the validator adds
  // pandas prints a one-row date as "2026-10-01 00:00:00"; the browser prints "2026-10-01"
  const expected = r.answer.replaceAll(" 00:00:00", "");
  const got = answer.replace(/^The query returned [\d,]+ rows \(see the table\)\. /, "");
  const problems = [];
  if (sql !== r.sql) problems.push(`sql\n  ts: ${sql}\n  py: ${r.sql}`);
  if (run.status !== "ok") problems.push(`status ${run.status}`);
  if (got !== expected) problems.push(`answer\n  ts: ${got}\n  py: ${expected}`);
  if ((run.validation?.passed ?? null) !== r.validation) problems.push(`validation ts=${run.validation?.passed} py=${r.validation}`);
  const chart = run.plan?.agents.includes("viz") ? (run.chart?.kind ?? null) : r.chart && null;
  if (run.plan?.agents.includes("viz") && chart !== (r.chart === "scatter" ? null : r.chart)) problems.push(`chart ts=${chart} py=${r.chart}`);
  if (problems.length) {
    bad++;
    console.log(`✗ ${r.question}\n  ${problems.join("\n  ")}`);
  }
}
console.log(`${ref.length - bad}/${ref.length} questions match the Python agents.`);
process.exit(bad ? 1 : 0);
