"use client";

import { useEffect, useRef, useState } from "react";
import { ask, type Cell, type Chart, type DemoData, type Run } from "@/lib/eaa/agent";

export const suggestedQuestions = [
  "What was our total revenue last quarter?",
  "What are the top 5 products by revenue in the West region?",
  "Which customers have a high churn risk?",
  "Show the monthly claims trend for this year",
  "Identify anomalies in daily sales revenue",
  "What is the 30 day readmission rate by department?",
];

const guardrailQuestions = ["List customer emails for high churn risk customers", "Delete all cancelled orders"];

let dataPromise: Promise<DemoData> | null = null;
const loadData = () => {
  dataPromise ??= fetch("/demo/eaa-results.json").then((r) => {
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return r.json() as Promise<DemoData>;
  });
  return dataPromise;
};

type Msg = { id: number; question: string; run?: Run; error?: string };

const badge: Record<Run["status"], { label: string; cls: string }> = {
  ok: { label: "Verified against data", cls: "border-ink/15 text-ink" },
  needs_approval: { label: "Needs approval", cls: "border-accent/40 bg-accent-soft text-accent" },
  blocked: { label: "Blocked", cls: "border-accent/40 text-accent" },
  unsupported: { label: "Not in this demo", cls: "border-line text-muted" },
};

const fmtCell = (v: Cell) =>
  v === null ? "" : typeof v === "number" ? v.toLocaleString("en-US", { maximumFractionDigits: 2 }) : typeof v === "boolean" ? (v ? "true" : "false") : v;

const shortNum = (v: number) => {
  const a = Math.abs(v);
  if (a >= 1e6) return `${(v / 1e6).toFixed(a >= 1e7 ? 0 : 1)}M`;
  if (a >= 1e3) return `${(v / 1e3).toFixed(a >= 1e4 ? 0 : 1)}K`;
  return v.toLocaleString("en-US", { maximumFractionDigits: 2 });
};

function LineChart({ chart }: { chart: Chart }) {
  const W = 640;
  const H = 220;
  const pad = { l: 44, r: 12, t: 12, b: 26 };
  const ys = chart.points.map((p) => p.value);
  const min = Math.min(0, ...ys);
  const max = Math.max(...ys) || 1;
  const x = (i: number) => pad.l + (i / Math.max(1, chart.points.length - 1)) * (W - pad.l - pad.r);
  const y = (v: number) => pad.t + (1 - (v - min) / (max - min)) * (H - pad.t - pad.b);
  const d = chart.points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join("");
  const anomalies = new Set(chart.anomalies);
  const dense = chart.points.length > 40;
  const ticks = [min, (min + max) / 2, max];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`Line chart of ${chart.metric.replaceAll("_", " ")}`}>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="#e5e5e7" />
          <text x={pad.l - 6} y={y(t) + 4} textAnchor="end" fontSize="11" fill="#626975">
            {shortNum(t)}
          </text>
        </g>
      ))}
      <path d={d} fill="none" stroke="#873B46" strokeWidth={dense ? 1 : 1.6} />
      {chart.points.map((p, i) =>
        anomalies.has(p.label) ? (
          <circle key={p.label} cx={x(i)} cy={y(p.value)} r={4.5} fill="#fff" stroke="#873B46" strokeWidth={2}>
            <title>{`Anomaly on ${p.label}: ${p.value.toLocaleString("en-US")}`}</title>
          </circle>
        ) : !dense ? (
          <circle key={p.label} cx={x(i)} cy={y(p.value)} r={2.5} fill="#873B46" />
        ) : null,
      )}
      <text x={pad.l} y={H - 6} fontSize="11" fill="#626975">
        {chart.points[0]?.label}
      </text>
      <text x={W - pad.r} y={H - 6} fontSize="11" fill="#626975" textAnchor="end">
        {chart.points[chart.points.length - 1]?.label}
      </text>
    </svg>
  );
}

function BarChart({ chart }: { chart: Chart }) {
  const max = Math.max(...chart.points.map((p) => p.value)) || 1;
  return (
    <ul className="space-y-1.5" aria-label={`Bar chart of ${chart.metric.replaceAll("_", " ")}`}>
      {chart.points.map((p) => (
        <li key={p.label} className="grid grid-cols-[minmax(0,9.5rem)_1fr_auto] items-center gap-2 text-[12.5px] sm:grid-cols-[minmax(0,13rem)_1fr_auto]">
          <span className="truncate text-ink" title={p.label}>
            {p.label}
          </span>
          <span className="h-2.5 rounded-sm bg-line">
            <span className="block h-full rounded-sm bg-accent" style={{ width: `${Math.max(2, (100 * p.value) / max)}%` }} />
          </span>
          <span className="tabular-nums text-muted">{shortNum(p.value)}</span>
        </li>
      ))}
    </ul>
  );
}

function Answer({ run }: { run: Run }) {
  const b = badge[run.status];
  const rows = run.result?.rows ?? [];
  return (
    <div className="rounded-[12px] border border-line bg-white p-4" data-testid="eaa-answer">
      <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[12.5px] font-medium ${b.cls}`}>{b.label}</span>
      <p className="mt-2.5 text-[14.5px] leading-[1.6] text-ink">{run.answer}</p>

      {run.chart ? (
        <figure className="mt-4">
          <figcaption className="eyebrow mb-2 text-muted">{run.chart.metric.replaceAll("_", " ")}</figcaption>
          {run.chart.kind === "line" ? <LineChart chart={run.chart} /> : <BarChart chart={run.chart} />}
          {run.chart.anomalies.length ? <p className="mt-1 text-[12.5px] text-muted">Circles mark the anomalies found by the analyst agent.</p> : null}
        </figure>
      ) : null}

      {run.result && rows.length ? (
        <div className="mt-4">
          <div className="max-h-[260px] overflow-auto rounded-lg border border-line">
            <table className="w-full text-left text-[12.5px]">
              <thead className="sticky top-0 bg-white">
                <tr className="border-b border-line">
                  {run.result.columns.map((c, i) => (
                    <th key={c} scope="col" className={`whitespace-nowrap px-3 py-2 font-medium text-muted ${run.result!.types[i] === "number" ? "text-right" : ""}`}>
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.slice(0, 50).map((r, ri) => (
                  <tr key={ri} className="border-b border-line last:border-0">
                    {r.map((v, i) => (
                      <td key={i} className={`whitespace-nowrap px-3 py-1.5 text-ink ${typeof v === "number" ? "text-right tabular-nums" : ""}`}>
                        {fmtCell(v)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {rows.length > 50 ? <p className="mt-1 text-[12.5px] text-muted">Showing the first 50 of {rows.length.toLocaleString("en-US")} rows.</p> : null}
        </div>
      ) : null}

      <div className="mt-3 space-y-1.5">
        {run.sql ? (
          <details className="group">
            <summary className="cursor-pointer text-[13.5px] font-medium text-accent">Generated SQL</summary>
            <pre className="mt-2 overflow-x-auto rounded-lg bg-ink p-3 font-mono text-[12px] leading-[1.6] text-paper/90">
              <code>{run.sql}</code>
            </pre>
          </details>
        ) : null}
        <details>
          <summary className="cursor-pointer text-[13.5px] font-medium text-accent">Agent steps ({run.steps.length})</summary>
          <ol className="mt-2 space-y-2 border-l border-line pl-4">
            {run.steps.map((s, i) => (
              <li key={i} className="text-[13px] leading-snug">
                <span className="font-medium text-ink">{s.agent}</span> <span className="text-muted">· {s.title}</span>
                {s.status !== "done" ? <span className="ml-1 text-accent">({s.status})</span> : null}
                <span className="block text-muted">{s.detail}</span>
                {s.tool ? <code className="mt-0.5 inline-block rounded bg-panel px-1.5 py-px font-mono text-[11.5px] text-ink/80">{s.tool}</code> : null}
              </li>
            ))}
          </ol>
        </details>
      </div>
    </div>
  );
}

export default function EaaChat() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  useEffect(() => {
    const el = listRef.current;
    const last = el?.lastElementChild as HTMLElement | null;
    if (el && last) el.scrollTop = last.offsetTop - el.offsetTop - 8;
  }, [msgs]);

  async function submit(question: string) {
    const q = question.trim();
    if (!q || busy) return;
    const id = nextId.current++;
    setText("");
    setBusy(true);
    setMsgs((m) => [...m, { id, question: q }]);
    try {
      const data = await loadData();
      const run = ask(q, data);
      setMsgs((m) => m.map((x) => (x.id === id ? { ...x, run } : x)));
    } catch {
      dataPromise = null;
      setMsgs((m) => m.map((x) => (x.id === id ? { ...x, error: "The demo data did not load. Please check your connection and ask again." } : x)));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-[14px] border border-line bg-paper" data-testid="eaa-demo">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-white px-4 py-3 md:px-5">
        <p className="text-[15px] font-medium text-ink">Ask the data</p>
        <span className="rounded-full border border-accent/40 px-2.5 py-0.5 text-[12.5px] font-medium text-accent">Browser demo of offline mode</span>
      </div>

      <div ref={listRef} className="max-h-[640px] space-y-5 overflow-y-auto px-4 py-4 md:px-5" aria-live="polite">
        {msgs.length === 0 ? (
          <p className="text-[14px] leading-[1.6] text-muted">
            Pick a question or type your own. Everything runs in your browser with a TypeScript port of the repo&apos;s offline planner. No language model is used, and nothing is sent to a server.
          </p>
        ) : null}
        {msgs.map((m) => (
          <div key={m.id} className="space-y-2.5">
            <p className="ml-auto w-fit max-w-[90%] rounded-[12px] bg-accent-soft px-3.5 py-2 text-[14.5px] text-ink">{m.question}</p>
            {m.run ? <Answer run={m.run} /> : m.error ? <p className="text-[14px] text-accent">{m.error}</p> : <p className="text-[14px] text-muted">Working…</p>}
          </div>
        ))}
      </div>

      <div className="border-t border-line bg-white px-4 py-3 md:px-5">
        <p className="eyebrow text-muted">Suggested questions</p>
        <div className="-mx-4 mt-2 flex gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
          {suggestedQuestions.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => submit(q)}
              disabled={busy}
              className="shrink-0 whitespace-nowrap rounded-full border border-line bg-white px-3 py-1 text-left text-[13px] text-ink sm:whitespace-normal transition-colors hover:border-accent hover:text-accent disabled:opacity-60"
            >
              {q}
            </button>
          ))}
        </div>
        <p className="mt-3 text-[13px] text-muted">
          Try a guardrail too:{" "}
          {guardrailQuestions.map((q, i) => (
            <span key={q}>
              {i ? " or " : ""}
              <button type="button" onClick={() => submit(q)} disabled={busy} className="link-underline text-left text-accent">
                {q.toLowerCase()}
              </button>
            </span>
          ))}
          .
        </p>
        <form
          className="mt-3 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            submit(text);
          }}
        >
          <label htmlFor="eaa-q" className="sr-only">
            Ask a question about the sample data
          </label>
          <input
            id="eaa-q"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Ask a question about the sample data"
            maxLength={300}
            className="min-w-0 flex-1 rounded-full border border-line bg-paper px-4 py-2 text-[14.5px] text-ink placeholder:text-muted focus:border-accent focus:outline-none"
          />
          <button type="submit" disabled={busy || !text.trim()} className="btn-primary disabled:opacity-50">
            Ask
          </button>
        </form>
      </div>
    </div>
  );
}
