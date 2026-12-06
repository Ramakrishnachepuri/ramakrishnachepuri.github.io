import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import ProjectCard, { toCard } from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import StatusBadge from "@/components/StatusBadge";
import TableauEmbed from "@/components/TableauEmbed";
import { getProject, projects, tableauViewUrl } from "@/content/projects";
import { categories, roles } from "@/content/roles";
import { formatMonthYear, repoMeta, tableauViews } from "@/lib/data";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.tagline,
    alternates: { canonical: `/work/${p.slug}/` },
    openGraph: {
      title: p.title,
      description: p.tagline,
      ...(p.image ? { images: [{ url: p.image.src, width: p.image.width, height: p.image.height, alt: p.image.alt }] } : {}),
    },
  };
}

function Block({ label, children, id }: { label: string; children: React.ReactNode; id?: string }) {
  return (
    <section aria-labelledby={id} className="container-x pt-24 md:pt-32">
      <Reveal>
        <h2 id={id} className="mono-label font-normal text-accent">
          {label}
        </h2>
        <div className="mt-6">{children}</div>
      </Reveal>
    </section>
  );
}

export default async function CaseStudy({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const cat = categories.find((c) => c.id === p.category)!;
  const repo = p.repo ? repoMeta(p.repo) : null;
  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];
  const related = (p.related ?? []).map((s) => getProject(s)).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const views = p.tableau ? tableauViews(p.tableau.workbook) : undefined;

  return (
    <article>
      {/* Hero */}
      <header className="container-x pt-8 md:pt-12">
        <div>
          <Link href={`/work/${p.category}/`} className="link-underline font-mono text-[13px] text-muted">
            ← {cat.title}
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <StatusBadge status={p.status} />
            {p.statusNote ? <span className="text-[13.5px] text-muted">{p.statusNote}</span> : null}
          </div>
          <h1 className="display mt-6 max-w-5xl text-[46px] text-ink md:text-[84px]">{p.title}</h1>
          <p className="mt-6 max-w-3xl text-[20px] leading-[1.6] text-muted md:text-[24px]">{p.tagline}</p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            {repo ? (
              <a href={repo.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
                View source on GitHub <span aria-hidden>↗</span>
              </a>
            ) : null}
            {p.tableau ? (
              <a href={tableauViewUrl(p.tableau.workbook, p.tableau.sheet)} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Open on Tableau Public <span aria-hidden>↗</span>
              </a>
            ) : null}
            <span className="font-mono text-[12px] text-muted">
              {[
                repo?.language,
                repo?.updatedAt ? `Updated ${formatMonthYear(repo.updatedAt)}` : "",
                repo && repo.stars > 0 ? `★ ${repo.stars}` : "",
                views ? `${views.toLocaleString("en-US")} views` : "",
              ]
                .filter(Boolean)
                .join(" · ")}
            </span>
          </div>
          <p className="mt-8 max-w-3xl border-l-2 border-accent pl-4 text-[14.5px] leading-relaxed text-muted">
            <span className="font-medium text-ink">Data &amp; status. </span>
            {p.dataNote}
          </p>
        </div>
      </header>

      {/* Hero visual */}
      <div className="container-x pt-14">
        <div>
          {p.tableau && p.image ? (
            <TableauEmbed workbook={p.tableau.workbook} sheet={p.tableau.sheet} title={p.title} image={p.image} />
          ) : p.architecture ? (
            <ArchitectureDiagram diagram={p.architecture} title={p.title} />
          ) : null}
        </div>
      </div>

      {/* Overview */}
      <Block label="Overview" id="overview">
        <p className="display max-w-5xl text-[26px] leading-[1.35] text-ink md:text-[36px]">{p.overview}</p>
      </Block>

      {/* Problem / Solution */}
      <section className="container-x pt-20">
        <div className="grid gap-px overflow-hidden rounded-[20px] border border-line bg-line md:grid-cols-2">
          <Reveal className="bg-paper p-8 md:p-10">
            <p className="mono-label text-muted">The business problem</p>
            <p className="mt-4 text-[18px] leading-[1.75] text-ink">{p.problem}</p>
          </Reveal>
          <Reveal className="bg-paper p-8 md:p-10" delay={100}>
            <p className="mono-label text-muted">{p.status === "Concept" ? "Proposed solution" : "The solution"}</p>
            <p className="mt-4 text-[18px] leading-[1.75] text-ink">{p.solution}</p>
          </Reveal>
        </div>
      </section>

      {/* Results */}
      {p.results.length ? (
        <Block label="Results" id="results">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {p.results.map((m) => (
              <div key={m.label} className="border-t border-ink pt-5">
                <p className="display text-[44px] text-ink md:text-[52px]">{m.value}</p>
                <p className="mt-2 text-[16px] font-medium text-ink">{m.label}</p>
                {m.note ? <p className="mt-2 text-[14px] leading-relaxed text-muted">{m.note}</p> : null}
              </div>
            ))}
          </div>
          {p.resultsNote ? <p className="mt-10 max-w-3xl text-[14.5px] leading-relaxed text-muted">{p.resultsNote}</p> : null}
        </Block>
      ) : null}

      {/* Architecture (shown here when the hero showed the dashboard) */}
      {p.architecture && p.tableau ? (
        <Block label="Architecture" id="architecture">
          <ArchitectureDiagram diagram={p.architecture} title={p.title} />
        </Block>
      ) : null}

      {/* Methodology + stack */}
      <Block label={p.status === "Concept" ? "Approach" : "Implementation"} id="method">
        <div className="grid gap-14 md:grid-cols-12">
          <ol className="space-y-6 md:col-span-8">
            {p.methodology.map((m, i) => (
              <li key={m} className="grid grid-cols-[44px_1fr] gap-2">
                <span className="font-mono text-[13px] text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[17px] leading-[1.75] text-ink">{m}</span>
              </li>
            ))}
          </ol>
          <div className="md:col-span-4">
            <p className="mono-label text-muted">{p.status === "Concept" ? "Toolkit" : "Tech stack"}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
            <p className="mono-label mt-10 text-muted">Relevant roles</p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink">{p.roles.map((r) => roles.find((x) => x.id === r)?.label).join(" · ")}</p>
          </div>
        </div>
      </Block>

      {/* Real output */}
      {p.sample ? (
        <Block label={p.sample.title} id="sample">
          <pre className="overflow-x-auto rounded-[18px] bg-ink p-6 font-mono text-[12.5px] leading-[1.7] text-paper/90 md:p-8 md:text-[13.5px]">
            <code>{p.sample.code}</code>
          </pre>
        </Block>
      ) : null}

      {/* Screenshots */}
      {p.screenshots?.length ? (
        <Block label="Screenshots" id="screens">
          <div className="space-y-12">
            {p.screenshots.map((s) => (
              <figure key={s.src}>
                <div className="overflow-hidden rounded-[18px] border border-line bg-white">
                  <Image src={s.src} alt={s.alt} width={s.width} height={s.height} className="h-auto w-full" />
                </div>
                <figcaption className="mt-3 font-mono text-[12px] text-muted">{s.caption}</figcaption>
              </figure>
            ))}
          </div>
        </Block>
      ) : null}

      {/* Concept detail */}
      {p.concept ? (
        <>
          <Block label="Personas" id="personas">
            <div className="grid gap-6 md:grid-cols-3">
              {p.concept.personas.map((x) => (
                <div key={x.name} className="rounded-[18px] border border-line bg-white p-7">
                  <p className="display text-[22px] text-ink">{x.name}</p>
                  <p className="mono-label mt-5 text-muted">Needs</p>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-ink">{x.need}</p>
                  <p className="mono-label mt-5 text-muted">Pain today</p>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-muted">{x.pain}</p>
                </div>
              ))}
            </div>
          </Block>
          <Block label="Requirements (PRD excerpt)" id="prd">
            <ul className="divide-y divide-line border-y border-line">
              {p.concept.requirements.map((r) => (
                <li key={r.text} className="grid grid-cols-[90px_1fr] gap-4 py-4">
                  <span className={`font-mono text-[12px] uppercase tracking-wider ${r.priority === "Must" ? "text-accent" : "text-muted"}`}>{r.priority}</span>
                  <span className="text-[16.5px] leading-relaxed text-ink">{r.text}</span>
                </li>
              ))}
            </ul>
          </Block>
          <Block label="Roadmap" id="roadmap">
            <div className="grid gap-6 md:grid-cols-3">
              {p.concept.roadmap.map((r) => (
                <div key={r.phase} className="border-t-2 border-ink pt-5">
                  <p className="display text-[28px] text-ink">{r.phase}</p>
                  <ul className="mt-4 space-y-2 text-[15.5px] leading-relaxed text-muted">
                    {r.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Block>
          <Block label="Success metrics" id="metrics">
            <div className="overflow-x-auto rounded-[18px] border border-line bg-white">
              <table className="w-full min-w-[620px] text-left text-[15px]">
                <thead>
                  <tr className="border-b border-line">
                    <th scope="col" className="mono-label px-6 py-4 font-normal text-muted">Metric</th>
                    <th scope="col" className="mono-label px-6 py-4 font-normal text-muted">Definition</th>
                    <th scope="col" className="mono-label px-6 py-4 font-normal text-muted">Type</th>
                  </tr>
                </thead>
                <tbody>
                  {p.concept.metrics.map((m) => (
                    <tr key={m.name} className="border-b border-line last:border-0">
                      <td className="px-6 py-4 font-medium text-ink">{m.name}</td>
                      <td className="px-6 py-4 text-muted">{m.definition}</td>
                      <td className={`px-6 py-4 font-mono text-[12px] ${m.type === "North star" ? "text-accent" : "text-muted"}`}>{m.type}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 text-[14.5px] text-muted">
              <span className="text-ink">Key risks: </span>
              {p.concept.risks.join(" · ")}
            </p>
          </Block>
        </>
      ) : null}

      {/* Learnings */}
      <Block label="Key learnings" id="learnings">
        <div className="grid gap-8 md:grid-cols-3">
          {p.learnings.map((l, i) => (
            <p key={l} className="border-t border-line pt-5 text-[17px] leading-[1.7] text-ink">
              <span className="mr-2 font-mono text-[12px] text-accent">{String(i + 1).padStart(2, "0")}</span>
              {l}
            </p>
          ))}
        </div>
        {p.openItems?.length ? (
          <div className="mt-14">
            <p className="mono-label text-muted">What&rsquo;s next</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.openItems.map((o) => (
                <li key={o} className="chip">
                  {o}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </Block>

      {/* Related */}
      {related.length ? (
        <section className="container-x pt-28">
          <h2 className="mono-label font-normal text-muted">Related</h2>
          <div className="mt-8 grid gap-x-10 gap-y-14 md:grid-cols-2">
            {related.map((r) => (
              <ProjectCard key={r.slug} project={toCard(r)} />
            ))}
          </div>
        </section>
      ) : null}

      {/* Next */}
      <section className="container-x pt-28">
        <Link href={`/work/${next.slug}/`} className="group block border-t border-line pt-10">
          <p className="mono-label text-muted">Next project</p>
          <p className="display mt-3 text-[34px] text-ink transition-colors group-hover:text-accent md:text-[56px]">
            {next.title} <span aria-hidden className="inline-block transition-transform group-hover:translate-x-2">→</span>
          </p>
        </Link>
      </section>
    </article>
  );
}
