import type { Diagram, Metric } from "@/content/projects";

/**
 * Typographic cover for projects without a real screenshot:
 * the headline result (from the repo) above a miniature of the real architecture.
 */
export default function ProjectCover({ diagram, label, metric, concept, small = false }: { diagram?: Diagram; label: string; metric?: Metric; concept?: boolean; small?: boolean }) {
  const lanes = diagram?.lanes ?? [];
  return (
    <div
      className="relative flex h-full w-full flex-col justify-between bg-panel p-6 md:p-7"
      style={{
        backgroundImage:
          "linear-gradient(rgba(29,29,31,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(29,29,31,.04) 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }}
    >
      <div className="flex items-start justify-between gap-4">
        <p className="eyebrow text-muted">{label}</p>
        {concept ? <p className="eyebrow text-accent">Proposed concept</p> : null}
      </div>

      {metric ? (
        <div>
          <p className={`display text-ink ${small ? "text-[24px]" : "text-[26px] sm:text-[30px]"}`}>{metric.value}</p>
          <p className="mt-1 max-w-[80%] text-[13px] text-muted">{metric.label}</p>
        </div>
      ) : (
        <div>
          <p className={`display text-ink ${small ? "text-[18px]" : "text-[20px] sm:text-[22px]"}`}>
            {concept ? "Users · Requirements · Roadmap" : lanes.map((l) => l.title).slice(0, 3).join(" → ")}
          </p>
          <p className="mt-1 max-w-[80%] text-[13px] text-muted">{concept ? "From the problem to how success is measured" : lanes.map((l) => l.title).slice(3).join(" → ")}</p>
        </div>
      )}

      {lanes.length ? (
        <div className="flex items-stretch gap-1.5" aria-hidden>
          {lanes.map((l, i) => (
            <div key={l.title} className="flex min-w-0 flex-1 items-center gap-1.5">
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <p
                  className={
                    small
                      ? `truncate rounded-md border bg-white px-1 py-1.5 text-center tabular-nums text-[8.5px] uppercase tracking-wider ${l.nodes.some((n) => n.accent) ? "border-accent/50 text-accent" : "border-ink/12 text-ink/70"}`
                      : "truncate tabular-nums text-[8.5px] uppercase tracking-wider text-muted"
                  }
                >
                  {l.title}
                </p>
                {l.nodes.slice(0, small ? 0 : metric ? 2 : 3).map((n) => (
                  <div
                    key={n.label}
                    className={`hidden truncate rounded-md border bg-white px-1.5 py-1.5 text-[10px] leading-tight sm:block ${
                      n.accent ? "border-accent/50 text-accent" : "border-ink/12 text-ink/75"
                    }`}
                  >
                    {n.label}
                  </div>
                ))}
              </div>
              {i < lanes.length - 1 ? <span className={`h-px w-2 shrink-0 bg-ink/30 ${small ? "" : "mt-3"}`} /> : null}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
