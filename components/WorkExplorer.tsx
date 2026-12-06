"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { categories, roles, type CategoryId, type RoleId } from "@/content/roles";
import ProjectCard, { type CardProject } from "./ProjectCard";

type Props = {
  projects: CardProject[];
  /** Show category tabs (on /work). Category pages pass a fixed category and hide tabs. */
  showTabs?: boolean;
  fixedCategory?: CategoryId;
  /** Limit the number of cards (homepage preview). */
  limit?: number;
  compact?: boolean;
};

export default function WorkExplorer({ projects, showTabs = false, fixedCategory, limit, compact = false }: Props) {
  const [category, setCategory] = useState<CategoryId | "all">(fixedCategory ?? "all");
  const [role, setRole] = useState<RoleId | "all">("all");

  // read ?role= and ?category= so recruiters can share a filtered link
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const r = q.get("role");
    const c = q.get("category");
    if (r && roles.some((x) => x.id === r)) setRole(r as RoleId);
    if (!fixedCategory && c && categories.some((x) => x.id === c)) setCategory(c as CategoryId);
  }, [fixedCategory]);

  const update = (next: { role?: RoleId | "all"; category?: CategoryId | "all" }) => {
    const r = next.role ?? role;
    const c = next.category ?? category;
    if (next.role !== undefined) setRole(r);
    if (next.category !== undefined) setCategory(c);
    const q = new URLSearchParams();
    if (r !== "all") q.set("role", r);
    if (!fixedCategory && c !== "all" && showTabs) q.set("category", c);
    const qs = q.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}`);
  };

  const filtered = useMemo(() => {
    const list = projects.filter(
      (p) => (category === "all" || p.category === category) && (role === "all" || p.roles.includes(role)),
    );
    return limit ? list.slice(0, limit) : list;
  }, [projects, category, role, limit]);

  const roleLabel = roles.find((r) => r.id === role)?.label;

  return (
    <div>
      {showTabs ? (
        <div role="tablist" aria-label="Category" className="flex flex-wrap gap-x-8 gap-y-3 border-b border-line">
          {[{ id: "all" as const, label: "All work" }, ...categories].map((c) => {
            const selected = category === c.id;
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={selected}
                onClick={() => update({ category: c.id })}
                className={`-mb-px border-b-2 pb-3 text-[14px] transition-colors md:text-[15px] ${
                  selected ? "border-accent font-medium text-accent" : "border-transparent text-muted hover:text-accent"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>
      ) : null}

      <div className={showTabs ? "mt-6" : ""}>
        <p className="eyebrow text-muted" id="role-filter-label">
          Filter by role
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-labelledby="role-filter-label">
          {[{ id: "all" as const, label: "All roles" }, ...roles].map((r) => {
            const on = role === r.id;
            return (
              <button
                key={r.id}
                type="button"
                aria-pressed={on}
                onClick={() => update({ role: r.id })}
                className={`rounded-full border px-3 py-1 text-[13px] transition-all duration-300 ${
                  on ? "border-accent bg-accent text-white" : "border-line bg-white text-ink/80 hover:border-accent/50 hover:text-accent"
                }`}
              >
                {r.label}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-4 tabular-nums text-[13px] text-muted" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "project" : "projects"}
        {roleLabel ? ` relevant to ${roleLabel}` : ""}
        {category !== "all" && !fixedCategory ? ` in ${categories.find((c) => c.id === category)?.label}` : ""}
      </p>

      <h2 className="sr-only">Projects</h2>
      {filtered.length ? (
        <div className={`mt-8 grid gap-x-8 gap-y-12 ${compact ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2"}`}>
          {filtered.map((p) => (
            <ProjectCard key={p.slug} project={p} size={compact ? "sm" : "md"} />
          ))}
        </div>
      ) : (
        <p className="mt-10 text-muted">No project here matches this role. Please choose another role.</p>
      )}

      {showTabs && category !== "all" ? (
        <p className="mt-10">
          <Link href={`/work/${category}/`} className="link-underline tabular-nums text-[13px]">
            Open the {categories.find((c) => c.id === category)?.label} page →
          </Link>
        </p>
      ) : null}
    </div>
  );
}
