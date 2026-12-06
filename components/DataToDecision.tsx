"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

/**
 * Hero visual: Data → Analytics → AI → Product.
 * Pure SVG + CSS animation (no libraries). Subtle cursor parallax; all motion stops under
 * prefers-reduced-motion (handled in globals.css and below).
 */

const INK = "#1D1D1F";
const ACCENT = "#873B46";

const stages = [
  { id: "data", n: "01", label: "Data", desc: "Ingest · model · govern", y: 92, depth: 10 },
  { id: "analytics", n: "02", label: "Analytics", desc: "Measure · visualise · explain", y: 288, depth: 6 },
  { id: "ai", n: "03", label: "AI", desc: "Retrieve · reason · predict", y: 404, depth: 8 },
  { id: "product", n: "04", label: "Product", desc: "Decide · ship · measure", y: 498, depth: 4 },
] as const;

// deterministic pseudo-random so server and client render identically
const rand = (i: number) => {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

const COLS = 15;
const ROWS = 4;
const dots = Array.from({ length: COLS * ROWS }, (_, k) => {
  const c = k % COLS;
  const r = Math.floor(k / COLS);
  const v = rand(k + 3);
  return { x: 104 + c * 24, y: 50 + r * 22, kind: v > 0.93 ? 2 : v > 0.55 ? 1 : 0, delay: (rand(k + 101) * 3).toFixed(2) };
});

const sources = [104, 152, 200, 248, 296, 344, 392, 440];
const flowPaths = sources.map((x) => `M${x} 124 C ${x} 160, 272 156, 272 192`);

const bars = [30, 44, 38, 58, 52, 70, 64, 82, 78];
const barX = (i: number) => 116 + i * 36;
const BASE = 334;
const trend = bars.map((h, i) => [barX(i) + 9, BASE - h - 10] as const);
const trendD = trend.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
const trendLen = Math.round(
  trend.slice(1).reduce((s, [x, y], i) => s + Math.hypot(x - trend[i][0], y - trend[i][1]), 0),
);

const layers = [
  { x: 168, ys: [364, 388, 412, 436] },
  { x: 272, ys: [356, 376, 396, 416, 436] },
  { x: 376, ys: [372, 396, 420] },
];
const hot = [1, 2, 1]; // highlighted node index per layer
const edges: { x1: number; y1: number; x2: number; y2: number; hot: boolean }[] = [];
for (let l = 0; l < layers.length - 1; l++) {
  for (let a = 0; a < layers[l].ys.length; a++) {
    for (let b = 0; b < layers[l + 1].ys.length; b++) {
      edges.push({
        x1: layers[l].x,
        y1: layers[l].ys[a],
        x2: layers[l + 1].x,
        y2: layers[l + 1].ys[b],
        hot: a === hot[l] && b === hot[l + 1],
      });
    }
  }
}

const layerStyle = (depth: number): CSSProperties => ({
  transform: `translate(calc(var(--mx, 0) * ${depth}px), calc(var(--my, 0) * ${depth}px))`,
});

export default function DataToDecision() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const my = ((e.clientY - r.top) / r.height - 0.5) * 2;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", mx.toFixed(3));
        el.style.setProperty("--my", my.toFixed(3));
      });
    };
    const onLeave = () => {
      el.style.setProperty("--mx", "0");
      el.style.setProperty("--my", "0");
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const dim = (i: number) => (active === null || active === i ? 1 : 0.38);
  const caption = active === null ? "Data → Analytics → AI → Product" : stages[active].desc;

  return (
    <div
      ref={ref}
      className="relative aspect-[480/560] w-full overflow-hidden bg-panel md:aspect-auto md:h-full md:min-h-[560px]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(29,29,31,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(29,29,31,.045) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
      onMouseLeave={() => setActive(null)}
    >
      <svg
        viewBox="0 0 480 540"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label="Illustration: data points flow through a pipeline into a chart, then a neural network, then a product decision."
      >
        {/* faint grid */}
        <defs>
          <filter id="rc-shadow" x="-10%" y="-20%" width="120%" height="160%">
            <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor={INK} floodOpacity="0.08" />
          </filter>
        </defs>

        {/* stage labels */}
        {stages.map((s, i) => (
          <g key={s.id} style={{ transition: "opacity .4s" }} opacity={active === null || active === i ? 1 : 0.5}>
            <text
              x="26"
              y={s.y}
              fontFamily="var(--font-inter), ui-sans-serif, sans-serif"
              fontSize="9.5"
              letterSpacing="1.6"
              fill={active === i ? ACCENT : INK}
              fillOpacity={active === i ? 1 : 0.62}
            >
              {s.n}
              <tspan dx="8">{s.label.toUpperCase()}</tspan>
            </text>
            <line x1="26" x2="80" y1={s.y + 9} y2={s.y + 9} stroke={active === i ? ACCENT : INK} strokeOpacity={active === i ? 0.9 : 0.18} />
          </g>
        ))}

        {/* 01 DATA: grid of points + converging pipeline */}
        <g className="rc-layer" style={{ ...layerStyle(stages[0].depth), opacity: dim(0), transition: "opacity .4s, transform .6s" }} onMouseEnter={() => setActive(0)}>
          <rect x="88" y="30" width="370" height="196" fill="transparent" />
          {dots.map((d, k) =>
            d.kind === 0 ? (
              <circle key={k} cx={d.x} cy={d.y} r="2.6" fill="none" stroke={INK} strokeOpacity="0.35" />
            ) : (
              <circle
                key={k}
                cx={d.x}
                cy={d.y}
                r={d.kind === 2 ? 3.4 : 2.6}
                fill={d.kind === 2 ? ACCENT : INK}
                className="rc-twinkle"
                style={{ animationDelay: `${d.delay}s` }}
              />
            ),
          )}
          {flowPaths.map((d, i) => (
            <path key={`b${i}`} d={d} fill="none" stroke={INK} strokeOpacity="0.16" strokeWidth="1" />
          ))}
          {flowPaths.map((d, i) => (
            <path
              key={`f${i}`}
              d={d}
              fill="none"
              stroke={i === 2 || i === 6 ? ACCENT : INK}
              strokeOpacity={i === 2 || i === 6 ? 0.9 : 0.5}
              strokeWidth="1.2"
              className="rc-flow"
              style={{ animationDelay: `${-i * 0.2}s` }}
            />
          ))}
          <rect x="226" y="192" width="92" height="24" rx="12" fill="#fff" stroke={INK} strokeOpacity="0.8" />
          <text x="272" y="207.5" textAnchor="middle" fontFamily="var(--font-inter), ui-sans-serif, sans-serif" fontSize="8.5" letterSpacing="1.2" fill={INK}>
            TRANSFORM
          </text>
        </g>

        {/* connector */}
        <line x1="272" y1="216" x2="272" y2="236" stroke={INK} strokeOpacity="0.5" className="rc-flow" />

        {/* 02 ANALYTICS: bars + trend */}
        <g className="rc-layer" style={{ ...layerStyle(stages[1].depth), opacity: dim(1), transition: "opacity .4s, transform .6s" }} onMouseEnter={() => setActive(1)}>
          <rect x="88" y="232" width="370" height="108" fill="transparent" />
          <line x1="104" x2="440" y1={BASE} y2={BASE} stroke={INK} strokeOpacity="0.55" />
          {[0, 1, 2].map((g) => (
            <line key={g} x1="104" x2="440" y1={BASE - 28 * (g + 1)} y2={BASE - 28 * (g + 1)} stroke={INK} strokeOpacity="0.07" strokeDasharray="2 4" />
          ))}
          {bars.map((h, i) => (
            <rect
              key={i}
              x={barX(i)}
              y={BASE - h}
              width="18"
              height={h}
              fill={INK}
              fillOpacity={i === bars.length - 2 ? 0.9 : 0.13}
              className="rc-bar"
              style={{ animationDelay: `${0.3 + i * 0.07}s` }}
            />
          ))}
          <path
            d={trendD}
            fill="none"
            stroke={ACCENT}
            strokeWidth="1.6"
            strokeLinejoin="round"
            className="rc-draw"
            style={{ ["--len" as string]: trendLen } as CSSProperties}
          />
          {trend.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.2" fill="#fff" stroke={ACCENT} strokeWidth="1.2" />
          ))}
        </g>

        {/* connector */}
        <line x1="272" y1="338" x2="272" y2="352" stroke={INK} strokeOpacity="0.5" className="rc-flow" />

        {/* 03 AI: small network */}
        <g className="rc-layer" style={{ ...layerStyle(stages[2].depth), opacity: dim(2), transition: "opacity .4s, transform .6s" }} onMouseEnter={() => setActive(2)}>
          <rect x="88" y="346" width="370" height="104" fill="transparent" />
          {edges.map((e, i) => (
            <line key={i} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke={e.hot ? ACCENT : INK} strokeOpacity={e.hot ? 0.95 : 0.12} strokeWidth={e.hot ? 1.3 : 1} className={e.hot ? "rc-flow" : undefined} />
          ))}
          {layers.map((l, li) =>
            l.ys.map((y, ni) => {
              const isHot = hot[li] === ni;
              return (
                <circle
                  key={`${li}-${ni}`}
                  cx={l.x}
                  cy={y}
                  r="4"
                  fill={isHot ? ACCENT : "#fff"}
                  stroke={isHot ? ACCENT : INK}
                  strokeOpacity={isHot ? 1 : 0.7}
                  className={isHot ? "rc-node" : undefined}
                  style={isHot ? { animationDelay: `${li * 0.4}s` } : undefined}
                />
              );
            }),
          )}
        </g>

        {/* connector: output node → product card */}
        <path d="M376 396 C 420 396, 420 440, 376 466" fill="none" stroke={ACCENT} strokeOpacity="0.8" className="rc-flow" />

        {/* 04 PRODUCT: decision card */}
        <g className="rc-layer" style={{ ...layerStyle(stages[3].depth), opacity: dim(3), transition: "opacity .4s, transform .6s" }} onMouseEnter={() => setActive(3)}>
          <g className="rc-card">
            <rect x="136" y="466" width="272" height="56" rx="12" fill="#fff" stroke={INK} strokeOpacity="0.1" filter="url(#rc-shadow)" />
            <text x="154" y="486" fontFamily="var(--font-inter), ui-sans-serif, sans-serif" fontSize="8" letterSpacing="1.4" fill={ACCENT}>
              DECISION
            </text>
            <rect x="154" y="494" width="132" height="5" rx="2.5" fill={INK} fillOpacity="0.75" />
            <rect x="154" y="505" width="88" height="5" rx="2.5" fill={INK} fillOpacity="0.18" />
            <rect x="318" y="482" width="72" height="24" rx="12" fill={INK} />
            <text x="354" y="497.5" textAnchor="middle" fontFamily="var(--font-inter), ui-sans-serif, sans-serif" fontSize="8.5" letterSpacing="1" fill="#FAFAFA">
              ACT →
            </text>
          </g>
        </g>
      </svg>
      <p aria-hidden className="pointer-events-none absolute right-4 top-3 tabular-nums text-[13px] tracking-wide text-muted">
        {caption}
      </p>
    </div>
  );
}
