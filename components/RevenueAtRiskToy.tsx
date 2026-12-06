"use client";

import { useState } from "react";

type Acct = { name: string; p: number; mrr: number };

const initial: Acct[] = [
  { name: "Account A", p: 0.6, mrr: 49 },
  { name: "Account B", p: 0.08, mrr: 4000 },
  { name: "Account C", p: 0.25, mrr: 900 },
];

/** Probability vs expected revenue at risk: the ranking idea behind ChurnGuard AI. */
export default function RevenueAtRiskToy() {
  const [rows, setRows] = useState(initial);
  const [by, setBy] = useState<"risk" | "value">("value");
  const ranked = [...rows].sort((a, b) => (by === "risk" ? b.p - a.p : b.p * b.mrr - a.p * a.mrr));
  const set = (i: number, k: "p" | "mrr", v: number) => setRows((r) => r.map((x, j) => (j === i ? { ...x, [k]: v } : x)));

  return (
    <div className="rounded-[20px] border border-line bg-white p-6 md:p-8">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Rank accounts by">
        <span className="eyebrow mr-2 text-muted">Rank by</span>
        {(["risk", "value"] as const).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={by === k}
            onClick={() => setBy(k)}
            className={`rounded-full border px-3.5 py-1.5 text-[13.5px] ${by === k ? "border-accent bg-accent text-white" : "border-line text-ink/80 hover:border-accent/50"}`}
          >
            {k === "risk" ? "Churn probability" : "Expected MRR at risk"}
          </button>
        ))}
      </div>
      <ol className="mt-6 divide-y divide-line">
        {ranked.map((a, rank) => {
          const i = rows.indexOf(a);
          return (
            <li key={a.name} className="grid grid-cols-12 items-center gap-3 py-4">
              <span className="col-span-1 tabular-nums text-[13px] text-accent">{rank + 1}</span>
              <span className="col-span-3 text-[15px] text-ink">{a.name}</span>
              <label className="col-span-4 flex items-center gap-2 tabular-nums text-[13px] text-muted">
                <span className="sr-only">{a.name} churn probability</span>
                <input type="range" min={0} max={1} step={0.01} value={a.p} onChange={(e) => set(i, "p", Number(e.target.value))} className="w-full accent-[#873B46]" />
                {(a.p * 100).toFixed(0)}%
              </label>
              <label className="col-span-2 tabular-nums text-[13px] text-muted">
                <span className="sr-only">{a.name} monthly recurring revenue</span>
                <input type="number" min={0} value={a.mrr} onChange={(e) => set(i, "mrr", Math.max(0, Number(e.target.value)))} className="w-full rounded-md border border-line bg-paper px-2 py-1 text-ink" />
              </label>
              <span className="col-span-2 text-right tabular-nums text-[13px] text-ink">${Math.round(a.p * a.mrr).toLocaleString("en-US")}</span>
            </li>
          );
        })}
      </ol>
      <p className="mt-4 text-[13px] leading-relaxed text-muted">
        Columns: rank, account, chance of churn in the next 30 days, monthly revenue (MRR), and expected MRR at risk (chance × MRR). An 8% risk on a $4,000 account matters more than a 60% risk on a $49 account.
      </p>
    </div>
  );
}
