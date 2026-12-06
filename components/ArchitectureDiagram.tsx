import type { Diagram } from "@/content/projects";

/** Clean, accessible architecture diagram: stages left → right, each with its components. */
export default function ArchitectureDiagram({ diagram, title }: { diagram: Diagram; title: string }) {
  const lanes = diagram.lanes;
  return (
    <figure className="rounded-[20px] border border-line bg-white p-5 md:p-8">
      <div aria-label={`${title} architecture`} role="group">
        <ol className="flex flex-col items-stretch md:flex-row">
          {lanes.map((lane, i) => (
            <li key={lane.title} className="flex flex-1 flex-col items-stretch md:flex-row">
              <div className="flex flex-1 flex-col">
                <p className="mono-label mb-4 text-muted">
                  <span className="text-accent">{String(i + 1).padStart(2, "0")}</span> {lane.title}
                </p>
                <div className="flex flex-1 flex-col justify-center gap-3">
                  {lane.nodes.map((n) => (
                    <div
                      key={n.label}
                      className={`rounded-xl border px-3.5 py-3 ${n.accent ? "border-accent/50 bg-accent-soft/60" : "border-ink/12 bg-paper"}`}
                    >
                      <p className={`text-[14px] font-medium leading-snug ${n.accent ? "text-accent" : "text-ink"}`}>{n.label}</p>
                      {n.sub ? <p className="mt-1 font-mono text-[11px] leading-snug text-muted">{n.sub}</p> : null}
                    </div>
                  ))}
                </div>
              </div>
              {i < lanes.length - 1 ? (
                <div aria-hidden className="flex h-10 shrink-0 items-center justify-center md:h-auto md:w-10 md:pt-8">
                  <svg viewBox="0 0 40 12" className="w-8 rotate-90 text-ink/40 md:rotate-0">
                    <path d="M0 6h34M30 1.5 35 6l-5 4.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </div>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
      {diagram.note ? <figcaption className="mt-6 border-t border-line pt-5 text-[14px] leading-relaxed text-muted">{diagram.note}</figcaption> : null}
    </figure>
  );
}
