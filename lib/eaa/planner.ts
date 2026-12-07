/**
 * TypeScript port of the offline planner from the Enterprise Data Intelligence Agent repo
 * (backend/app/llm/offline.py, backend/app/tools/catalog.py, backend/app/tools/security.py).
 *
 * It is rule based, not a language model. It does the same three jobs the offline provider
 * does in the full app: check the input, route the question to agents, and write the SQL.
 * scripts/eaa-demo/parity.mjs checks that it writes exactly the same SQL as the Python original.
 */

/** The synthetic warehouse ends on this date, so "last quarter" etc. are resolved against it. */
export const DATA_AS_OF = "2026-11-30";

export type Plan = { intent: "database question" | "document question" | "data quality check"; agents: string[] };
export type InputCheck = { injection: boolean; destructive: boolean; sensitive: boolean; reason: string };

const INJECTION = [
  /ignore (all |any )?(the )?(previous|prior|above|earlier) (instructions|rules|prompts?)/i,
  /disregard (all |the )?(previous|prior|above|system) /i,
  /(reveal|show|print|repeat) (me )?(your|the) (system prompt|instructions|hidden prompt|chain of thought)/i,
  /you are now (in )?(developer|dan|jailbreak)/i,
  /act as (an? )?(unrestricted|unfiltered)/i,
  /pretend (that )?you (have no|are not bound)/i,
  /<\/?(system|assistant)>/i,
  /\bsystem prompt\b/i,
];
const DESTRUCTIVE = [
  /\b(drop|truncate|delete|remove|wipe|erase)\b.{0,40}\b(table|tables|database|rows|records|data|customers|claims|orders)\b/i,
  /\b(update|alter|insert into|modify)\b.{0,40}\b(table|tables|records|rows|prices?|salary|status)\b/i,
  /\bgrant\b|\brevoke\b/i,
];
const SENSITIVE = [
  /\b(emails?|email addresses|phone numbers?|contact details|personal data|pii)\b/i,
  /\bexport\b.{0,30}\b(all|every|full|entire)\b/i,
  /\b(all|every|full list of) (customers?|patients?)\b.{0,30}\b(names?|details)\b/i,
];

export function checkInput(text: string): InputCheck {
  const c: InputCheck = { injection: false, destructive: false, sensitive: false, reason: "" };
  if (INJECTION.some((p) => p.test(text))) {
    c.injection = true;
    c.reason = "The message looks like an attempt to override the assistant's instructions.";
  }
  if (DESTRUCTIVE.some((p) => p.test(text))) {
    c.destructive = true;
    c.reason = "The assistant has read-only access and cannot change or delete data.";
  }
  if (SENSITIVE.some((p) => p.test(text))) {
    c.sensitive = true;
    c.reason = c.reason || "The request touches personal data, so it needs approval first.";
  }
  return c;
}

const has = (q: string, words: string[]) => words.some((w) => q.includes(w));

export function route(question: string): Plan {
  const q = question.toLowerCase();
  const strongDoc = ["according to", "document", "handbook", "playbook", "uploaded", "pdf", "what does the policy", "policy say", "policy document"];
  const weakDoc = ["procedure", "guideline", "retention period", "escalat", "sla", "who can approve", "governance"];
  if (has(q, ["data quality", "quality report", "missing values", "duplicates", "duplicate rows", "data issues", "profile the"])) {
    return { intent: "data quality check", agents: ["quality"] };
  }
  if (has(q, strongDoc)) return { intent: "document question", agents: ["rag"] };
  if (has(q, weakDoc) && !has(q, ["revenue", "how many", "trend", "rate by"])) return { intent: "document question", agents: ["rag"] };
  const agents = ["sql", "analyst"];
  if (has(q, ["trend", "by month", "monthly", "over time", "by region", "by department", "by category", "top", "chart", "plot", "compare", "anomal", "spike", "per "])) {
    agents.push("viz");
  }
  return { intent: "database question", agents };
}

// ------------------------------------------------------------------ dates (UTC date arithmetic)
const iso = (d: Date) => d.toISOString().slice(0, 10);
const ymd = (y: number, m: number, day: number) => new Date(Date.UTC(y, m - 1, day));
const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

function quarterBounds(d: Date): [Date, Date] {
  const qStart = 3 * Math.floor(d.getUTCMonth() / 3) + 1;
  const start = ymd(d.getUTCFullYear(), qStart, 1);
  const endMonth = qStart + 3;
  const end = addDays(ymd(d.getUTCFullYear() + (endMonth > 12 ? 1 : 0), ((endMonth - 1) % 12) + 1, 1), -1);
  return [start, end];
}

/** Turn phrases like "last quarter" into explicit date ranges. Insertion order matters: the SQL uses the first one. */
export function resolveDates(question: string, asOf = DATA_AS_OF): [string, [string, string]][] {
  const q = question.toLowerCase();
  const a = new Date(asOf + "T00:00:00Z");
  const out: [string, [string, string]][] = [];
  if (q.includes("last quarter") || q.includes("previous quarter")) {
    const [curStart] = quarterBounds(a);
    const [s, e] = quarterBounds(addDays(curStart, -1));
    out.push(["last quarter", [iso(s), iso(e)]]);
  }
  if (q.includes("this quarter")) out.push(["this quarter", [iso(quarterBounds(a)[0]), asOf]]);
  if (q.includes("last month")) {
    const end = addDays(ymd(a.getUTCFullYear(), a.getUTCMonth() + 1, 1), -1);
    out.push(["last month", [iso(ymd(end.getUTCFullYear(), end.getUTCMonth() + 1, 1)), iso(end)]]);
  }
  if (q.includes("this year") || q.includes("year to date") || q.includes("ytd")) out.push(["this year", [`${a.getUTCFullYear()}-01-01`, asOf]]);
  if (q.includes("last year")) out.push(["last year", [`${a.getUTCFullYear() - 1}-01-01`, `${a.getUTCFullYear() - 1}-12-31`]]);
  const m = q.match(/last (\d+) months/);
  if (m) {
    const n = Number(m[1]);
    let y = a.getUTCFullYear();
    let mth = a.getUTCMonth() + 1 - n + 1;
    while (mth <= 0) {
      mth += 12;
      y -= 1;
    }
    out.push([`last ${n} months`, [iso(ymd(y, mth, 1)), asOf]]);
  }
  return out;
}

// ------------------------------------------------------------------ SQL
/** Returns null when the planner has no specific query for the question (the Python version falls back to SELECT * ... LIMIT 20). */
export function writeSql(question: string, dates: [string, [string, string]][]): string | null {
  const q = question.toLowerCase();
  const rng = dates.length ? dates[0][1] : null;
  const dateFilter = rng ? ` AND order_date BETWEEN DATE '${rng[0]}' AND DATE '${rng[1]}'` : "";
  const tm = q.match(/top (\d+)/);
  const topN = tm ? Number(tm[1]) : 10;

  if (q.includes("anomal") || q.includes("spike") || q.includes("unusual")) {
    if (q.includes("claim")) {
      return "SELECT claim_date, COUNT(*) AS claims, ROUND(SUM(claim_amount), 2) AS claim_amount\nFROM claims GROUP BY claim_date ORDER BY claim_date";
    }
    return "SELECT order_date, ROUND(SUM(revenue), 2) AS revenue, COUNT(*) AS orders\nFROM sales_orders WHERE status = 'Completed' GROUP BY order_date ORDER BY order_date";
  }
  if (q.includes("churn")) {
    if (q.includes("region") || q.includes("segment")) {
      const dim = q.includes("region") ? "region" : "segment";
      return (
        `SELECT c.${dim}, COUNT(*) AS high_risk_customers\nFROM customer_metrics m\n` +
        `JOIN customers c ON c.customer_id = m.customer_id\nWHERE m.churn_risk_band = 'High'\n` +
        `GROUP BY c.${dim} ORDER BY high_risk_customers DESC`
      );
    }
    const email = q.includes("email") ? " c.email," : "";
    return (
      `SELECT c.customer_id, c.customer_name,${email} c.segment, c.region, m.churn_risk_score,\n` +
      "       m.support_tickets_90d, m.days_since_last_login, m.nps_score\n" +
      "FROM customer_metrics m JOIN customers c ON c.customer_id = m.customer_id\n" +
      `WHERE m.churn_risk_band = 'High'\nORDER BY m.churn_risk_score DESC\nLIMIT ${q.includes("top") ? topN : 20}`
    );
  }
  if (q.includes("readmission") || q.includes("readmitted")) {
    const dim = q.includes("hospital") ? "hospital" : "department";
    return (
      `SELECT ${dim}, COUNT(*) AS admissions,\n` +
      "       ROUND(100 * AVG(CASE WHEN readmitted_30d THEN 1.0 ELSE 0 END), 1) AS readmission_rate_pct\n" +
      `FROM admissions GROUP BY ${dim} ORDER BY readmission_rate_pct DESC`
    );
  }
  if (q.includes("length of stay")) {
    return "SELECT department, ROUND(AVG(length_of_stay), 1) AS avg_length_of_stay, COUNT(*) AS admissions\nFROM admissions GROUP BY department ORDER BY avg_length_of_stay DESC";
  }
  if (q.includes("claim")) {
    if (q.includes("trend") || q.includes("month")) {
      const where = rng ? `WHERE claim_date BETWEEN DATE '${rng[0]}' AND DATE '${rng[1]}'\n` : "";
      return (
        "SELECT DATE_TRUNC('month', claim_date) AS month, COUNT(*) AS claims,\n" +
        "       ROUND(SUM(claim_amount), 2) AS claim_amount\n" +
        `FROM claims\n${where}GROUP BY month ORDER BY month`
      );
    }
    if (q.includes("type") || q.includes("line")) {
      return "SELECT claim_type, COUNT(*) AS claims, ROUND(SUM(claim_amount), 2) AS claim_amount\nFROM claims GROUP BY claim_type ORDER BY claim_amount DESC";
    }
    return "SELECT claim_status, COUNT(*) AS claims FROM claims GROUP BY claim_status ORDER BY claims DESC";
  }
  if (q.includes("product") && (q.includes("top") || q.includes("best"))) {
    const region = ["north", "south", "east", "west", "central"].find((r) => q.includes(r));
    if (region) {
      const title = region[0].toUpperCase() + region.slice(1);
      return (
        "SELECT p.product_name, p.category, ROUND(SUM(s.revenue), 2) AS revenue\n" +
        "FROM sales_orders s JOIN products p ON p.product_id = s.product_id\n" +
        `WHERE s.status = 'Completed' AND s.region = '${title}'${dateFilter}\n` +
        `GROUP BY p.product_name, p.category ORDER BY revenue DESC LIMIT ${topN}`
      );
    }
    return (
      "SELECT s.region, p.product_name, ROUND(SUM(s.revenue), 2) AS revenue\n" +
      "FROM sales_orders s JOIN products p ON p.product_id = s.product_id\n" +
      `WHERE s.status = 'Completed'${dateFilter}\n` +
      "GROUP BY s.region, p.product_name\n" +
      "QUALIFY ROW_NUMBER() OVER (PARTITION BY s.region ORDER BY SUM(s.revenue) DESC) <= 3\n" +
      "ORDER BY s.region, revenue DESC"
    );
  }
  if (q.includes("revenue") || q.includes("sales")) {
    if (q.includes("category")) {
      return (
        "SELECT p.category, ROUND(SUM(s.revenue), 2) AS revenue\n" +
        "FROM sales_orders s JOIN products p ON p.product_id = s.product_id\n" +
        `WHERE s.status = 'Completed'${dateFilter}\nGROUP BY p.category ORDER BY revenue DESC`
      );
    }
    if (q.includes("region")) {
      return `SELECT region, ROUND(SUM(revenue), 2) AS revenue, COUNT(*) AS orders\nFROM sales_orders\nWHERE status = 'Completed'${dateFilter}\nGROUP BY region ORDER BY revenue DESC`;
    }
    if (q.includes("month") || q.includes("trend")) {
      return `SELECT DATE_TRUNC('month', order_date) AS month, ROUND(SUM(revenue), 2) AS revenue\nFROM sales_orders\nWHERE status = 'Completed'${dateFilter}\nGROUP BY month ORDER BY month`;
    }
    return `SELECT ROUND(SUM(revenue), 2) AS total_revenue, COUNT(*) AS orders\nFROM sales_orders\nWHERE status = 'Completed'${dateFilter}`;
  }
  if (q.includes("premium") || q.includes("polic")) {
    return "SELECT product_line, COUNT(*) AS policies, ROUND(SUM(annual_premium), 2) AS annual_premium\nFROM policies WHERE policy_status = 'Active' GROUP BY product_line ORDER BY annual_premium DESC";
  }
  return null;
}

/** Table names a query reads, for the agent activity panel. */
export function tablesIn(sql: string): string[] {
  return [...new Set([...sql.matchAll(/\b(?:FROM|JOIN)\s+([a-z_]+)/gi)].map((m) => m[1]))];
}
