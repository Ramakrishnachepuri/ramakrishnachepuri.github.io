import PageIntro from "./PageIntro";
import ProjectCard, { toCard } from "./ProjectCard";
import Breadcrumb from "./work/Breadcrumb";
import CategoryFilter from "./work/CategoryFilter";
import { categories, type CategoryId } from "@/content/roles";
import { projectsByCategory } from "@/content/projects";

/**
 * A page for one of the original groupings (now used only by /work/product/, the product concepts).
 * The filter below links to the shared category pages, so filtering works the same everywhere.
 */
export default function CategoryPage({ id }: { id: CategoryId }) {
  const cat = categories.find((c) => c.id === id)!;
  const list = projectsByCategory(id);
  return (
    <>
      <PageIntro
        title={cat.title}
        intro={cat.intro}
        before={<Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Selected work", href: "/work/" }, { label: cat.title }]} />}
      />

      <section className="container-x pt-10 md:pt-12">
        <CategoryFilter label="Browse all projects by area" />
        <p className="mt-6 tabular-nums text-[13px] text-muted" data-testid="project-count">
          {list.length} {list.length === 1 ? "product concept" : "product concepts"}
        </p>
        <ul className="mt-8 grid gap-x-8 gap-y-12 md:grid-cols-2" data-testid="project-grid">
          {list.map((p) => (
            <li key={p.slug} data-testid="project-item" data-slug={p.slug}>
              <ProjectCard project={toCard(p)} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
