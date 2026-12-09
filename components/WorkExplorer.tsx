import { ALL_CATEGORY, categoryInfo, type CategorySlug } from "@/content/categories";
import { projectsInCategory } from "@/content/projects";
import ProjectCard, { toCard } from "./ProjectCard";
import CategoryFilter from "./work/CategoryFilter";

type Props = {
  /** The selected category. Defaults to All Projects. */
  active?: CategorySlug;
  /** Limit the number of cards (homepage preview). */
  limit?: number;
  compact?: boolean;
};

/** Category filter, project count and project grid. Everything is derived from the catalog in content/projects.ts. */
export default function WorkExplorer({ active = ALL_CATEGORY, limit, compact = false }: Props) {
  const matching = projectsInCategory(active);
  const shown = limit ? matching.slice(0, limit) : matching;
  const info = categoryInfo(active);
  const noun = matching.length === 1 ? "project" : "projects";
  return (
    <div data-testid="work-explorer" data-category={active}>
      <CategoryFilter active={active} />

      <p className="mt-4 tabular-nums text-[13px] text-muted" data-testid="project-count" aria-live="polite">
        {limit && matching.length > shown.length ? `Showing ${shown.length} of ${matching.length} ${noun}` : `${matching.length} ${noun}`}
        {active !== ALL_CATEGORY ? ` in ${info.label}` : ""}
      </p>

      <h2 className="sr-only">Projects</h2>
      {shown.length ? (
        <ul className={`mt-8 grid gap-x-8 gap-y-12 ${compact ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2"}`} data-testid="project-grid">
          {shown.map((p) => (
            <li key={p.slug} data-testid="project-item" data-slug={p.slug}>
              <ProjectCard project={toCard(p)} size={compact ? "sm" : "md"} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-10 text-muted">There is no project in this area yet. Please choose another one.</p>
      )}
    </div>
  );
}
