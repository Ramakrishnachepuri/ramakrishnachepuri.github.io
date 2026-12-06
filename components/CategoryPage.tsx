import Link from "next/link";
import PageIntro from "./PageIntro";
import WorkExplorer from "./WorkExplorer";
import TableauEmbed from "./TableauEmbed";
import Reveal from "./Reveal";
import { toCard } from "./ProjectCard";
import { categories, type CategoryId } from "@/content/roles";
import { projectsByCategory } from "@/content/projects";
import { site } from "@/content/site";
import { tableauViews } from "@/lib/data";

export default function CategoryPage({ id }: { id: CategoryId }) {
  const cat = categories.find((c) => c.id === id)!;
  const list = projectsByCategory(id);
  const tableau = list.filter((p) => p.tableau && p.image);
  const others = categories.filter((c) => c.id !== id);
  return (
    <>
      <PageIntro title={cat.title} intro={cat.intro}>
        <p className="mt-6">
          <Link href="/work/" className="link-underline font-mono text-[13px] text-muted">
            ← All work
          </Link>
        </p>
      </PageIntro>

      <section className="container-x pt-16">
        <WorkExplorer projects={list.map(toCard)} fixedCategory={id} />
      </section>

      {tableau.length ? (
        <section aria-labelledby="tableau-gallery" className="container-x pt-28">
          <Reveal>
            <p className="mono-label text-accent">Tableau Public</p>
            <h2 id="tableau-gallery" className="display mt-3 text-[32px] text-ink md:text-[44px]">
              Try the dashboards
            </h2>
            <p className="mt-3 max-w-2xl text-[17px] text-muted">
              Each preview is the real dashboard image. Click to load the live, interactive version from Tableau Public.
            </p>
          </Reveal>
          <div className="mt-12 space-y-20">
            {tableau.map((p) => (
              <Reveal key={p.slug}>
                <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="display text-[24px] text-ink">{p.title}</h3>
                  <p className="font-mono text-[12px] text-muted">
                    {tableauViews(p.tableau!.workbook)?.toLocaleString("en-US")} views ·{" "}
                    <Link href={`/work/${p.slug}/`} className="link-underline text-ink">
                      Case study →
                    </Link>
                  </p>
                </div>
                <TableauEmbed workbook={p.tableau!.workbook} sheet={p.tableau!.sheet} title={p.title} image={p.image!} />
              </Reveal>
            ))}
          </div>
          <p className="mt-12 font-mono text-[13px]">
            <a href={site.links.tableau} target="_blank" rel="noopener noreferrer" className="link-underline">
              All dashboards on Tableau Public ↗
            </a>
          </p>
        </section>
      ) : null}

      {id === "data-engineering" || id === "analytics" ? (
        <section className="container-x pt-24">
          <Reveal className="rounded-[18px] border border-line bg-white p-7 md:p-9">
            <p className="mono-label text-muted">Also in my toolkit</p>
            <p className="mt-3 max-w-3xl text-[16.5px] leading-relaxed text-ink">
              {id === "data-engineering"
                ? "Databricks, Snowflake, PySpark and Azure / AWS from enterprise work — public case studies on these platforms are on my roadmap."
                : "Power BI from enterprise work — a public Power BI case study is on my roadmap."}
            </p>
          </Reveal>
        </section>
      ) : null}

      <section className="container-x pt-24">
        <p className="mono-label text-muted">Explore other disciplines</p>
        <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
          {others.map((c) => (
            <Link key={c.id} href={`/work/${c.id}/`} className="display link-underline text-[24px] text-ink hover:text-accent">
              {c.title}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
