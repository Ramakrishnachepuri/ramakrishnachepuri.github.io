import Link from "next/link";
import { categoryHref, categoryOptions, type CategorySlug } from "@/content/categories";
import { categoryCounts } from "@/content/projects";
import ActiveChipIntoView from "./ActiveChipIntoView";

/**
 * The category filter. Each option is a real link to a static page (/work/ or /work/category/<id>/),
 * so direct links, refresh and browser back/forward all work on GitHub Pages.
 * `active` is left out on pages that are not a category view (for example the product concepts page).
 */
export default function CategoryFilter({ active, label = "Explore my expertise" }: { active?: CategorySlug; label?: string }) {
  const counts = categoryCounts();
  return (
    <nav aria-labelledby="category-filter-label" data-testid="category-filter">
      <p className="text-[13px] font-medium text-muted" id="category-filter-label">
        {label}
      </p>
      <ul id="category-filter-list" className="no-scrollbar relative -mx-6 mt-3 flex gap-2 overflow-x-auto px-6 md:-mx-10 md:px-10 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0">
        {categoryOptions.map((o) => {
          const on = active === o.id;
          return (
            <li key={o.id} className="shrink-0">
              <Link
                href={categoryHref(o.id)}
                scroll={false}
                aria-current={on ? "page" : undefined}
                data-category={o.id}
                className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-[7px] text-[13.5px] font-medium leading-5 transition-colors duration-150 ease-out ${
                  on ? "border-accent bg-accent text-white" : "border-line bg-white text-ink hover:border-accent/40 hover:text-accent"
                }`}
              >
                <span data-testid="category-label">{o.label}</span>
                <span className={`tabular-nums text-[12px] ${on ? "text-white/80" : "text-muted"}`} data-testid="category-count" aria-label={`${counts[o.id]} projects`}>
                  {counts[o.id]}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      {active ? <ActiveChipIntoView listId="category-filter-list" /> : null}
    </nav>
  );
}
