/**
 * Browser version of the agent pipeline in offline mode.
 *
 * Ported from the Enterprise Data Intelligence Agent repo:
 *   analytics.analyze / detect_anomalies / choose_chart  (backend/app/tools/analytics.py)
 *   offline summarize                                   (backend/app/llm/offline.py)
 *   validate_numbers                                    (backend/app/agents/validation.py)
 *
 * The only thing not done in the browser is running SQL. The rows for each query the planner
 * can write were computed once on the project's synthetic DuckDB warehouse (read only) and are
 * looked up by the exact SQL text. If a query is not in that file, the demo says so.
 */
import { checkInput, route, resolveDates, tablesIn, writeSql, type Plan } from "./planner";

export type ColType = "number" | "string" | "date" | "bool";
export type Cell = string | number | boolean | null;
export type QueryResult = { columns: string[]; types: ColType[]; rows: Cell[][] };
export type DemoData = { note: string; dataAsOf: string; queries: Record<string, QueryResult> };

export type Step = { agent: string; title: string; status: "done" | "skipped" | "stopped"; detail: string; tool?: string };
export type Anomaly = { period: string; value: number; robust_z: number; typical: number };
export type Facts = {
  row_count: number;
  single_row?: Record<string, number | string>;
  metric?: string;
  total?: number;
  mean?: number;
  top?: { label: string; value: number };
  bottom?: { label: string; value: number };
  top_share_pct?: number;
  first_period?: { period: string; value: number };
  last_period?: { period: string; value: number };
  change_pct?: number;
  trend?: "rising" | "falling" | "flat";
  anomalies?: Anomaly[];
};
export type Chart = { kind: "line" | "bar"; metric: string; points: { label: string; value: number }[]; anomalies: string[] };

export type Run = {
  question: string;
  status: "ok" | "blocked" | "needs_approval" | "unsupported";
  answer: string;
  plan?: Plan;
  sql?: string;
  result?: QueryResult;
  facts?: Facts;
  chart?: Chart | null;
  validation?: { passed: boolean; detail: string };
  steps: Step[];
};

// ------------------------------------------------------------------ helpers
/** Python prints floats with at least one decimal (21.0). */
const pyFloat = (v: number) => (Number.isInteger(v) ? v.toFixed(1) : String(v));

const round = (v: number, n: number) => {
  const f = 10 ** n;
  return Math.round((v + Number.EPSILON * Math.sign(v)) * f) / f;
};

export function fmt(v: number): string {
  if (Math.abs(v) >= 100 || Number.isInteger(v)) {
    // Python's format rounds a value exactly halfway to the even number (98,882.5 -> 98,882)
    const fl = Math.floor(v);
    const r = v - fl === 0.5 ? (fl % 2 === 0 ? fl : fl + 1) : Math.round(v);
    return r.toLocaleString("en-US", { maximumFractionDigits: 0 });
  }
  return v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

const isNum = (t: ColType) => t === "number";

function timeCol(r: QueryResult): number | null {
  const tc = r.types.indexOf("date");
  if (tc < 0) return null;
  const vals = r.rows.map((x) => x[tc]);
  if (new Set(vals).size === vals.length) return tc;
  // pandas counts bool as numeric, so "other" columns are string/date only
  const others = r.columns.map((_, i) => i).filter((i) => i !== tc && (r.types[i] === "string" || r.types[i] === "date"));
  if (others.length === 1 && new Set(r.rows.map((x) => x[others[0]])).size <= 6) return tc;
  return null;
}

function catCols(r: QueryResult, tc: number | null): number[] {
  return r.columns.map((_, i) => i).filter((i) => i !== tc && (r.types[i] === "string" || r.types[i] === "date"));
}

// ------------------------------------------------------------------ analyst agent
export function analyze(r: QueryResult, lookForAnomalies = false): Facts {
  const facts: Facts = { row_count: r.rows.length };
  if (!r.rows.length) return facts;
  const nums = r.columns.map((_, i) => i).filter((i) => isNum(r.types[i]));
  const tc = timeCol(r);
  const cats = catCols(r, tc);
  if (r.rows.length === 1) {
    facts.single_row = Object.fromEntries(r.columns.map((c, i) => [c, nums.includes(i) ? Number(r.rows[0][i]) : String(r.rows[0][i])]));
    return facts;
  }
  if (!nums.length) return facts;
  const last = r.columns[nums[nums.length - 1]];
  let metricIdx = nums.length > 1 && ["revenue", "amount", "total", "rate", "count", "cost", "sum"].some((k) => last.includes(k)) ? nums[nums.length - 1] : nums[0];
  for (const i of nums) {
    if (["revenue", "amount", "total", "cost", "premium", "claims", "count", "orders"].some((k) => r.columns[i].toLowerCase().includes(k))) {
      metricIdx = i;
      break;
    }
  }
  const metric = r.columns[metricIdx];
  const s = r.rows.map((x) => Number(x[metricIdx]));
  facts.metric = metric;
  const nonAdditive = ["rate", "pct", "avg", "average", "mean", "score", "ratio"].some((k) => metric.toLowerCase().includes(k));
  if (!nonAdditive) facts.total = round(s.reduce((a, b) => a + b, 0), 2);
  facts.mean = round(s.reduce((a, b) => a + b, 0) / s.length, 2);
  if (cats.length) {
    const label = cats.find((c) => r.columns[c].toLowerCase().includes("name")) ?? cats[0];
    const iMax = s.indexOf(Math.max(...s));
    const iMin = s.indexOf(Math.min(...s));
    facts.top = { label: String(r.rows[iMax][label]), value: round(s[iMax], 2) };
    facts.bottom = { label: String(r.rows[iMin][label]), value: round(s[iMin], 2) };
    if (facts.total && !nonAdditive) facts.top_share_pct = round((100 * facts.top.value) / facts.total, 1);
  }
  if (tc !== null) {
    const ts = r.rows.map((x, i) => ({ p: String(x[tc]), y: s[i] })).sort((a, b) => (a.p < b.p ? -1 : a.p > b.p ? 1 : 0));
    const y = ts.map((t) => t.y);
    if (y.length >= 2) {
      const first = y[0];
      const lastV = y[y.length - 1];
      facts.first_period = { period: ts[0].p, value: round(first, 2) };
      facts.last_period = { period: ts[ts.length - 1].p, value: round(lastV, 2) };
      if (first) facts.change_pct = round((100 * (lastV - first)) / Math.abs(first), 1);
      // least squares slope, same as numpy.polyfit(x, y, 1)[0]
      const n = y.length;
      const mx = (n - 1) / 2;
      const my = y.reduce((a, b) => a + b, 0) / n;
      let sxy = 0;
      let sxx = 0;
      y.forEach((v, i) => {
        sxy += (i - mx) * (v - my);
        sxx += (i - mx) ** 2;
      });
      const slope = sxy / sxx;
      facts.trend = slope > 0.01 * Math.abs(my) ? "rising" : slope < -0.01 * Math.abs(my) ? "falling" : "flat";
    }
    if (y.length >= 6 && (lookForAnomalies || y.length >= 60)) facts.anomalies = detectAnomalies(ts);
  }
  return facts;
}

/** Robust z-score (median / MAD) anomalies in a time series. */
export function detectAnomalies(ts: { p: string; y: number }[], z = 3): Anomaly[] {
  const ys = ts.map((t) => t.y);
  const med = median(ys);
  const mad = median(ys.map((v) => Math.abs(v - med))) || 1e-9;
  return ts
    .map((t) => ({ t, rz: (0.6745 * (t.y - med)) / mad }))
    .filter((x) => Math.abs(x.rz) >= z)
    .map((x) => ({ period: x.t.p, value: round(x.t.y, 2), robust_z: round(x.rz, 1), typical: round(med, 2) }))
    .sort((a, b) => Math.abs(b.robust_z) - Math.abs(a.robust_z))
    .slice(0, 5);
}

// ------------------------------------------------------------------ visualization agent
export function chooseChart(r: QueryResult, facts: Facts): Chart | null {
  if (r.rows.length < 2 || r.columns.length < 2 || r.columns.length > 5) return null;
  const nums = r.columns.map((_, i) => i).filter((i) => isNum(r.types[i]));
  if (!nums.length || !facts.metric) return null;
  const m = r.columns.indexOf(facts.metric);
  const tc = timeCol(r);
  const cats = catCols(r, tc);
  if (tc !== null) {
    const points = r.rows.map((x) => ({ label: String(x[tc]), value: Number(x[m]) })).sort((a, b) => (a.label < b.label ? -1 : 1));
    return { kind: "line", metric: facts.metric, points, anomalies: (facts.anomalies ?? []).map((a) => a.period) };
  }
  if (cats.length) {
    // a unique name column is the clearest bar label; otherwise join the text columns (region · product)
    const name = cats.find((c) => r.columns[c].toLowerCase().includes("name"));
    const labelCols = name !== undefined && new Set(r.rows.map((x) => x[name])).size === r.rows.length ? [name] : cats;
    const points = r.rows
      .map((x) => ({ label: labelCols.map((c) => String(x[c])).join(" · "), value: Number(x[m]) }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 25);
    return { kind: "bar", metric: facts.metric, points, anomalies: [] };
  }
  return null;
}

// ------------------------------------------------------------------ summary (offline provider)
export function summarize(facts: Facts): string {
  if (!facts.row_count) return "The query returned no rows, so there is nothing to report for this question.";
  if (facts.single_row) {
    const parts = Object.entries(facts.single_row).map(([k, v]) => `${k.replaceAll("_", " ")} is ${typeof v === "number" ? fmt(v) : v}`);
    return "For this question, " + parts.join(", and ") + ".";
  }
  const out: string[] = [];
  const m = (facts.metric ?? "value").replaceAll("_", " ");
  if (facts.top && facts.bottom) {
    out.push(`${facts.top.label} is highest with ${fmt(facts.top.value)} ${m}` + (facts.top_share_pct !== undefined ? ` (${pyFloat(facts.top_share_pct)}% of the total).` : "."));
    out.push(`${facts.bottom.label} is lowest with ${fmt(facts.bottom.value)}.`);
  }
  if (facts.trend && facts.first_period && facts.last_period) {
    out.push(
      `The trend is ${facts.trend}: ${m} went from ${fmt(facts.first_period.value)} in ${facts.first_period.period} to ${fmt(facts.last_period.value)} in ${facts.last_period.period}.`,
    );
  }
  if (facts.anomalies?.length) {
    const a = facts.anomalies[0];
    out.push(`The biggest anomaly is on ${a.period} with ${fmt(a.value)} against a typical ${fmt(a.typical)}.`);
  }
  if (!out.length && facts.total !== undefined) out.push(`The result has ${facts.row_count} rows with a total ${m} of ${fmt(facts.total)}.`);
  if (!out.length) out.push(`The query returned ${facts.row_count.toLocaleString("en-US")} rows. They are listed in the table.`);
  return out.join(" ");
}

// ------------------------------------------------------------------ validation agent
const NUM = /(?<![\w.\-])-?\d[\d,]*(?:\.\d+)?\s*(?:%|million|mn|m\b|k\b|thousand|billion|bn)?/gi;

function collect(obj: unknown, out: number[]) {
  if (obj === null || obj === undefined || typeof obj === "boolean") return;
  if (typeof obj === "number") out.push(obj);
  else if (typeof obj === "string") for (const m of obj.replaceAll(",", "").matchAll(/(?<!\d)-?\d+(?:\.\d+)?/g)) out.push(Number(m[0]));
  else if (Array.isArray(obj)) obj.forEach((v) => collect(v, out));
  else if (typeof obj === "object") Object.values(obj as object).forEach((v) => collect(v, out));
}

function parse(token: string): number | null {
  let t = token.trim().toLowerCase();
  let mult = 1;
  for (const [suf, k] of [["billion", 1e9], ["bn", 1e9], ["million", 1e6], ["mn", 1e6], ["thousand", 1e3], ["m", 1e6], ["k", 1e3], ["%", 1]] as const) {
    if (t.endsWith(suf)) {
      mult = k;
      t = t.slice(0, -suf.length).trim();
      break;
    }
  }
  const v = Number(t.replaceAll(",", ""));
  return Number.isFinite(v) && t !== "" ? v * mult : null;
}

const matches = (v: number, allowed: number[]) =>
  allowed.some((a) => Math.abs(v - a) <= Math.max(0.51, 0.006 * Math.abs(a)) || Math.abs(v - 100 * a) <= Math.max(0.051, 0.006 * Math.abs(100 * a)));

export function validateNumbers(answer: string, sources: unknown[]): { passed: boolean; detail: string } {
  const allowed: number[] = [];
  sources.forEach((s) => collect(s, allowed));
  for (let i = 0; i <= 12; i++) allowed.push(i);
  if (!answer) return { passed: false, detail: "Empty answer." };
  const bad: string[] = [];
  for (const m of answer.matchAll(NUM)) {
    const v = parse(m[0]);
    if (v !== null && !matches(v, allowed)) bad.push(m[0].trim());
  }
  if (bad.length) return { passed: false, detail: `Numbers not found in the data: ${bad.slice(0, 5).join(", ")}` };
  return { passed: true, detail: "All numbers trace back to the query result." };
}

// ------------------------------------------------------------------ the run
const UNSUPPORTED =
  "This browser demo only handles the kinds of questions shown above, such as revenue, top products, churn risk, claims, readmissions and anomalies. I did not run anything for this one, so there is no answer to show. For any other question, document search or a data quality report, please run the repo locally for the full agent.";

export function ask(question: string, data: DemoData): Run {
  const steps: Step[] = [];
  const check = checkInput(question);
  if (check.injection || check.destructive) {
    steps.push({ agent: "Input guard", title: "Input check", status: "stopped", detail: check.reason, tool: "check_input" });
    return { question, status: "blocked", answer: `I can't help with that. ${check.reason} I can still answer read-only questions about the data.`, steps };
  }
  steps.push({
    agent: "Input guard",
    title: "Input check",
    status: "done",
    detail: check.sensitive ? "Personal data requested, approval needed." : "No injection or destructive intent.",
    tool: "check_input",
  });
  const plan = route(question);
  steps.push({ agent: "Supervisor", title: "Planned the work", status: "done", detail: `Intent: ${plan.intent}. Agents: ${plan.agents.join(", ")}. Routed by the offline planner.` });
  if (check.sensitive) {
    steps.push({ agent: "Human approval", title: "Waiting for approval", status: "stopped", detail: "The query would read personal data." });
    return {
      question,
      status: "needs_approval",
      plan,
      answer:
        "This request touches personal data, so the full app pauses here and asks a person to approve it before anything runs. The browser demo never shows personal data, so it stops at this step.",
      steps,
    };
  }
  if (plan.intent !== "database question") {
    return { question, status: "unsupported", plan, answer: UNSUPPORTED, steps };
  }
  const sql = writeSql(question, resolveDates(question));
  const result = sql ? data.queries[sql] : undefined;
  if (!sql || !result) {
    steps.push({ agent: "SQL agent", title: "Write SQL", status: "stopped", detail: sql ? "This query is not in the browser demo's result set." : "No matching query pattern in the offline planner." });
    return { question, status: "unsupported", plan, sql: sql ?? undefined, answer: UNSUPPORTED, steps };
  }
  steps.push({ agent: "SQL agent", title: "Write SQL", status: "done", detail: `Tables: ${tablesIn(sql).join(", ")}. Read only query.`, tool: "validate_sql" });
  steps.push({
    agent: "SQL agent",
    title: "Run query",
    status: "done",
    detail: `${result.rows.length.toLocaleString("en-US")} ${result.rows.length === 1 ? "row" : "rows"}. Result of this exact SQL, run earlier on the synthetic DuckDB warehouse (read only).`,
    tool: "run_sql",
  });
  const anomalyQ = ["anomal", "spike", "unusual", "outlier"].some((w) => question.toLowerCase().includes(w));
  const facts = analyze(result, anomalyQ);
  const computed = Object.keys(facts).filter((k) => k !== "row_count");
  steps.push({ agent: "Data analyst", title: "Analysed the result", status: "done", detail: `Computed: ${computed.join(", ") || "no numeric columns"}`, tool: "analyze" });
  let chart: Chart | null = null;
  if (plan.agents.includes("viz")) {
    chart = chooseChart(result, facts);
    steps.push({ agent: "Visualization", title: "Built a chart", status: chart ? "done" : "skipped", detail: chart ? `${chart.kind} chart` : "Result shape does not need a chart", tool: "chart" });
  }
  let answer = summarize(facts);
  const rowsAsRecords = result.rows.slice(0, 200).map((r) => Object.fromEntries(result.columns.map((c, i) => [c, r[i]])));
  const validation = validateNumbers(answer, [facts, rowsAsRecords, question, sql, [result.rows.length, 15]]);
  steps.push({ agent: "Validation", title: "Validated answer", status: "done", detail: `numbers match query result: ${validation.passed ? "ok" : validation.detail}` });
  const n = result.rows.length;
  if (n > 15 && !answer.includes(n.toLocaleString("en-US")) && !answer.includes(String(n))) answer = `The query returned ${n.toLocaleString("en-US")} rows (see the table). ${answer}`;
  return { question, status: "ok", plan, sql, result, facts, chart, validation, answer, steps };
}
