"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { categories, expertise, type CategoryId, type ExpertiseId } from "@/content/roles";
import ProjectCard, { type CardProject } from "./ProjectCard";

type Area = ExpertiseId | "all";

type Props = {
  projects: CardProject[];
  /** Category pages pass their category so only those projects are listed. */
  fixedCategory?: CategoryId;
  /** Limit the number of cards (homepage preview). */
  limit?: number;
  compact?: boolean;
};

const options: { id: Area; label: string }[] = [{ id: "all", label: "All Projects" }, ...expertise];

export default function WorkExplorer({ projects, fixedCategory, limit, compact = false }: Props) {
  const [area, setArea] = useState<Area>("all");
  const gridRef = useRef<HTMLDivElement>(null);
  const [reserved, setReserved] = useState(0);

  // ?area= lets a filtered view be shared as a link
  useEffect(() => {
    const a = new URLSearchParams(window.location.search).get("area");
    if (a && expertise.some((x) => x.id === a)) setArea(a as ExpertiseId);
  }, []);

  // Keep the height of the full list as the minimum, so the page does not jump when a filter shows fewer cards.
  useEffect(() => {
    const el = gridRef.current;
    if (!el || area !== "all" || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => setReserved(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [area]);

  const choose = (next: Area) => {
    setArea(next);
    const q = new URLSearchParams(window.location.search);
    q.delete("role");
    q.delete("category");
    if (next === "all") q.delete("area");
    else q.set("area", next);
    const qs = q.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}`);
  };

  const inScope = useMemo(() => projects.filter((p) => !fixedCategory || p.category === fixedCategory), [projects, fixedCategory]);
  const matching = useMemo(() => inScope.filter((p) => area === "all" || p.expertise.includes(area)), [inScope, area]);
  const shown = limit ? matching.slice(0, limit) : matching;
  const areaLabel = expertise.find((x) => x.id === area)?.label;

  return (
    <div>
      <p className="text-[13px] font-medium text-muted" id="expertise-filter-label">
        Explore my expertise
      </p>
      <div
        className="no-scrollbar -mx-6 mt-3 flex gap-2 overflow-x-auto px-6 md:-mx-10 md:px-10 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0"
        role="group"
        aria-labelledby="expertise-filter-label"
      >
        {options.map((o) => {
          const on = area === o.id;
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={on}
              onClick={() => choose(o.id)}
              className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-[7px] text-[13.5px] font-medium leading-5 transition-colors duration-150 ease-out ${
                on ? "border-accent bg-accent text-white" : "border-line bg-white text-ink hover:border-accent/40 hover:text-accent"
              }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>

      <p className="mt-4 tabular-nums text-[13px] text-muted" aria-live="polite">
        {limit && matching.length > shown.length ? `Showing ${shown.length} of ${matching.length} projects` : `${matching.length} ${matching.length === 1 ? "project" : "projects"}`}
        {areaLabel ? ` in ${areaLabel}` : fixedCategory ? ` in ${categories.find((c) => c.id === fixedCategory)?.label}` : ""}
      </p>

      <h2 className="sr-only">Projects</h2>
      <div style={reserved ? { minHeight: reserved } : undefined}>
        <div ref={gridRef}>
          {shown.length ? (
            <div className={`mt-8 grid gap-x-8 gap-y-12 ${compact ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2"}`}>
              {shown.map((p) => (
                <ProjectCard key={p.slug} project={p} size={compact ? "sm" : "md"} />
              ))}
            </div>
          ) : (
            <p className="mt-10 text-muted">There is no project in this area here yet. Please choose another one.</p>
          )}
        </div>
      </div>
    </div>
  );
}
