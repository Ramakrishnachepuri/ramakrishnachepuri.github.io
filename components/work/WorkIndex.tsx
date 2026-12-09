import Link from "next/link";
import StatusBadge, { statusLegend } from "../StatusBadge";
import WorkExplorer from "../WorkExplorer";
import Breadcrumb, { type Crumb } from "./Breadcrumb";
import TableauGallery from "./TableauGallery";
import { ALL_CATEGORY, categoryInfo, type CategorySlug } from "@/content/categories";
import { projects, projectsInCategory } from "@/content/projects";

/**
 * The Selected work page for one category (All Projects included).
 * Heading, description, breadcrumb, filter, count and cards all come from the catalog.
 */
export default function WorkIndex({ active }: { active: CategorySlug }) {
  const info = categoryInfo(active);
  const crumbs: Crumb[] = [{ label: "Home", href: "/" }, { label: "Selected work", href: "/work/" }];
  if (active !== ALL_CATEGORY) crumbs.push({ label: info.label });
  else crumbs[1] = { label: "Selected work" };
  const concepts = projects.filter((p) => p.status === "Proposed concept").length;
  return (
    <>
      <section className="container-x pt-6 md:pt-10">
        <div className="max-w-3xl">
          <Breadcrumb items={crumbs} />
          <h1 className="display mt-4 text-[28px] text-ink md:text-[36px]" data-testid="category-heading">
            {info.heading}
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-[1.6] text-muted md:text-[16px]" data-testid="category-description">
            {info.description}
          </p>
        </div>
        <ul className="mt-6 grid gap-3 md:grid-cols-3">
          {statusLegend.map((s) => (
            <li key={s.status} className="flex flex-col gap-1.5 text-[13px] leading-relaxed text-muted">
              <span>
                <StatusBadge status={s.status} />
              </span>
              {s.text}
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x pt-10 md:pt-12">
        <WorkExplorer active={active} />
      </section>

      {active !== ALL_CATEGORY ? <TableauGallery list={projectsInCategory(active)} /> : null}

      <section className="container-x section-y">
        <p className="text-[14px] text-muted">
          Looking for product thinking? See my{" "}
          <Link href="/work/product/" className="link-underline text-ink">
            {concepts} product concepts
          </Link>
          .
        </p>
      </section>
    </>
  );
}
