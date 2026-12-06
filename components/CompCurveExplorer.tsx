"use client";

import { useId, useState } from "react";
import { aeCoreCurve } from "@/content/playground";

const factorAt = (a: number) => {
  const c = aeCoreCurve;
  if (a < c[0][0]) return 0;
  for (let i = 1; i < c.length; i++) {
    if (a <= c[i][0]) {
      const [x0, y0] = c[i - 1];
      const [x1, y1] = c[i];
      return y0 + ((a - x0) / (x1 - x0)) * (y1 - y0);
    }
  }
  return c[c.length - 1][1];
};

const W = 520;
const H = 260;
const PAD = 36;
const sx = (a: number) => PAD + (a / 2.2) * (W - PAD * 2);
const sy = (f: number) => H - PAD - (f / 2.6) * (H - PAD * 2);

/** Interactive version of the AE_CORE payout curve from SalesComp360's plan book. */
export default function CompCurveExplorer() {
  const id = useId();
  const [att, setAtt] = useState(1.1);
  const [target, setTarget] = useState(59000);
  const f = factorAt(att);
  const pts: string[] = [];
  for (let a = 0; a <= 2.2001; a += 0.01) pts.push(`${sx(a).toFixed(1)},${sy(factorAt(a)).toFixed(1)}`);
  const zone = att < 0.5 ? "Below threshold, no payout" : att < 1 ? "Ramp to target" : att < 1.25 ? "Accelerator zone" : att < 1.5 ? "Accelerator, flattening" : "Decelerator toward cap";

  return (
    <div className="rounded-[20px] border border-line bg-white p-6 md:p-8">
      <div className="grid gap-8 md:grid-cols-5">
        <div className="md:col-span-3">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Payout curve. At ${(att * 100).toFixed(0)}% attainment the payout factor is ${f.toFixed(2)}.`}>
            {[0, 0.5, 1, 1.5, 2].map((a) => (
              <g key={a}>
                <line x1={sx(a)} x2={sx(a)} y1={PAD - 10} y2={H - PAD} stroke="#1D1D1F" strokeOpacity="0.07" />
                <text x={sx(a)} y={H - PAD + 18} textAnchor="middle" fontSize="10" fill="#626975" fontFamily="var(--font-inter), sans-serif">
                  {a * 100}%
                </text>
              </g>
            ))}
            {[0, 1, 2].map((v) => (
              <g key={v}>
                <line x1={PAD} x2={W - PAD} y1={sy(v)} y2={sy(v)} stroke="#1D1D1F" strokeOpacity="0.07" />
                <text x={PAD - 8} y={sy(v) + 3} textAnchor="end" fontSize="10" fill="#626975" fontFamily="var(--font-inter), sans-serif">
                  {v.toFixed(1)}×
                </text>
              </g>
            ))}
            <polyline points={pts.join(" ")} fill="none" stroke="#1D1D1F" strokeWidth="1.6" />
            <line x1={sx(att)} x2={sx(att)} y1={sy(f)} y2={H - PAD} stroke="#873B46" strokeDasharray="3 3" />
            <circle cx={sx(att)} cy={sy(f)} r="5.5" fill="#873B46" />
          </svg>
          <label htmlFor={`${id}-att`} className="eyebrow mt-4 block text-muted">
            Attainment: <span className="text-ink">{(att * 100).toFixed(0)}%</span>
          </label>
          <input
            id={`${id}-att`}
            type="range"
            min={0}
            max={2.2}
            step={0.01}
            value={att}
            onChange={(e) => setAtt(Number(e.target.value))}
            className="mt-3 w-full accent-[#873B46]"
          />
        </div>
        <div className="flex flex-col justify-between gap-6 md:col-span-2">
          <div>
            <p className="eyebrow text-muted">Payout factor</p>
            <p className="display mt-2 text-[36px] text-ink">{f.toFixed(2)}×</p>
            <p className="mt-1 text-[15px] text-accent">{zone}</p>
          </div>
          <div>
            <label htmlFor={`${id}-tgt`} className="eyebrow block text-muted">
              Target incentive (USD)
            </label>
            <input
              id={`${id}-tgt`}
              type="number"
              min={0}
              step={1000}
              value={target}
              onChange={(e) => setTarget(Math.max(0, Number(e.target.value)))}
              className="mt-2 w-full rounded-lg border border-line bg-paper px-3 py-2 tabular-nums text-[15px]"
            />
            <p className="mt-4 text-[15px] text-muted">
              Quota component payout ≈ <span className="font-medium text-ink">${Math.round(target * f).toLocaleString("en-US")}</span>
            </p>
            <p className="mt-2 text-[13px] leading-relaxed text-muted">
              This is a simplified view. The full engine also weights product mix, splits pay into 80% quota and 20% MBO, and pays quarterly advances with an annual true up.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
