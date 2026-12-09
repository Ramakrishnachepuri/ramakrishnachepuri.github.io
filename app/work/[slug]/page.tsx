import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import EaaDemo from "@/components/eaa/EaaDemo";
import MedBridgeDemo from "@/components/medbridge/MedBridgeDemo";
import ProjectCard, { toCard } from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import StatusBadge from "@/components/StatusBadge";
import TableauEmbed from "@/components/TableauEmbed";
import { getProject, primaryCategory, projects, tableauViewUrl } from "@/content/projects";
import { categoryHref, categoryInfo } from "@/content/categories";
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

function Block({ label, children, id, n }: { label: string; children: React.ReactNode; id?: string; n?: string }) {
  return (
    <section aria-labelledby={id} className="container-x pt-14 md:pt-20">
      <Reveal>
        <div className="grid gap-4 border-t border-line pt-6 md:grid-cols-12 md:gap-8">
          <h2 id={id} className="flex items-baseline gap-3 md:col-span-3">
            {n ? <span className="tabular-nums text-[13px] text-accent">{n}</span> : null}
            <span className="display text-[18px] text-ink md:text-[20px]">{label}</span>
          </h2>
          <div className="min-w-0 md:col-span-9">{children}</div>
        </div>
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
  const concept = p.status === "Proposed concept";
  const hasVisuals = Boolean((p.tableau && p.image) || p.screenshots?.length || p.sample);

  // numbered sections, in the order they appear
  let n = 0;
  const num = () => String(++n).padStart(2, "0");

  return (
    <article>
      {/* Hero */}
      <header className="container-x pt-6 md:pt-10">
        <Link
          href={concept ? "/work/product/" : categoryHref(primaryCategory(p))}
          className="link-underline tabular-nums text-[13px] text-muted"
          data-testid="case-study-back"
        >
          ← {concept ? cat.title : categoryInfo(primaryCategory(p)).label}
        </Link>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <StatusBadge status={p.status} />
          {p.statusNote ? <span className="text-[13px] text-muted">{p.statusNote}</span> : null}
        </div>
        <h1 className="display mt-4 max-w-4xl text-[28px] text-ink md:text-[36px]">{p.title}</h1>
        <p className="mt-3 max-w-3xl text-[16px] leading-[1.6] text-ink/85 md:text-[18px]">{p.tagline}</p>
        <p className="mt-4 max-w-3xl text-[15px] leading-[1.6] text-muted md:text-[16px]">{p.overview}</p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          {repo ? (
            <a href={repo.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
              GitHub source <span aria-hidden>↗</span>
            </a>
          ) : null}
          {p.tableau ? (
            <a href={tableauViewUrl(p.tableau.workbook, p.tableau.sheet)} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Live dashboard <span aria-hidden>↗</span>
            </a>
          ) : null}
          {p.appUrl ? (
            <a href={p.appUrl} target="_blank" rel="noopener noreferrer" className="btn-primary" data-testid="open-full-app">
              Open full app <span aria-hidden>↗</span>
            </a>
          ) : null}
          {p.browserDemo ? (
            <a href="#demo" className="btn-ghost">
              Try the browser demo <span aria-hidden>↓</span>
            </a>
          ) : null}
          <span className="tabular-nums text-[13px] text-muted">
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
        <p className="mt-6 max-w-3xl border-l-2 border-accent pl-4 text-[13.5px] leading-relaxed text-muted">
          <span className="font-medium text-ink">About the data: </span>
          {p.dataNote}
        </p>
      </header>

      <Block label="Business problem" id="problem" n={num()}>
        <p className="max-w-3xl text-[15px] leading-[1.6] text-ink md:text-[16px]">{p.problem}</p>
      </Block>

      {p.vision ? (
        <Block label="Product vision" id="vision" n={num()}>
          <p className="max-w-3xl text-[15px] leading-[1.6] text-ink md:text-[16px]">{p.vision}</p>
        </Block>
      ) : null}

      {p.targetUsers?.length ? (
        <Block label="Who it is for" id="users" n={num()}>
          <div className="grid gap-4 md:grid-cols-3">
            {p.targetUsers.map((x) => (
              <div key={x.name} className="rounded-[14px] border border-line bg-white p-5">
                <p className="text-[15.5px] font-medium text-ink">{x.name}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{x.need}</p>
              </div>
            ))}
          </div>
        </Block>
      ) : null}

      <Block label={concept ? "Proposed solution" : "Solution"} id="solution" n={num()}>
        <p className="max-w-3xl text-[15px] leading-[1.6] text-ink md:text-[16px]">{p.solution}</p>
      </Block>

      {p.features?.length ? (
        <Block label="What it does" id="features" n={num()}>
          <div className="grid gap-4 md:grid-cols-2">
            {p.features.map((f) => (
              <div key={f.title} className="rounded-[14px] border border-line bg-white p-5">
                <p className="text-[15.5px] font-medium text-ink">{f.title}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{f.text}</p>
              </div>
            ))}
          </div>
        </Block>
      ) : null}

      {p.architecture ? (
        <Block label={concept ? "Product flow" : "Project architecture"} id="architecture" n={num()}>
          <ArchitectureDiagram diagram={p.architecture} title={p.title} />
        </Block>
      ) : null}

      {p.workflow ? (
        <Block label="Agentic workflow" id="workflow" n={num()}>
          <ArchitectureDiagram diagram={p.workflow} title={`${p.title} agent workflow`} />
        </Block>
      ) : null}

      {p.browserDemo === "medbridge" ? (
        <Block label="Try it in your browser" id="demo" n={num()}>
          {p.demoNote ? (
            <p className="mb-4 max-w-3xl border-l-2 border-accent pl-4 text-[14px] leading-relaxed text-ink" data-testid="demo-version-note">
              {p.demoNote}
            </p>
          ) : null}
          <p className="max-w-3xl text-[15px] leading-[1.6] text-ink md:text-[16px]">
            This is the MedBridge interface running on this page with synthetic data. Reading a PDF report (with pdf.js), finding the tests, flagging them against the report&apos;s own
            ranges, the data quality checks, the emergency and safety rules, the timeline and the doctor questions all run live in your browser. Medicine lookups call RxNav, openFDA and
            MedlinePlus Connect directly, and use a saved copy if those calls fail.
          </p>
          <p className="mt-2 max-w-3xl text-[13.5px] leading-relaxed text-muted">
            One thing is different from the app: there is no language model here. The assistant answers for the suggested questions were recorded from the real backend running a small
            local model, and each one is labelled with the model and date. Any other question gets an honest &quot;outside this demo&quot; reply. Please do not upload real medical
            records. Files you choose are read in your browser and are never sent or stored.
          </p>
          {p.appUrl ? (
            <p className="mt-4">
              <a href={p.appUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Open full app <span aria-hidden>↗</span>
              </a>
              <span className="ml-3 text-[13.5px] text-muted">The same demo on its own page, full width.</span>
            </p>
          ) : null}
          <div className="mt-6">
            <MedBridgeDemo />
          </div>
        </Block>
      ) : null}

      {p.browserDemo === "eaa" ? (
        <Block label="Try it in your browser" id="demo" n={num()}>
          <p className="max-w-3xl text-[15px] leading-[1.6] text-ink md:text-[16px]">
            This is a small working version of the agent that runs on this page. It uses a TypeScript port of the repo&apos;s offline planner, so the input guard, routing, SQL writing,
            analysis, chart and number validation all happen in your browser. The full app uses a real language model, and you can run it locally from the repository.
          </p>
          <p className="mt-2 max-w-3xl text-[13.5px] leading-relaxed text-muted">
            One thing is different from the app: the browser does not run a database. The rows for each SQL query the planner can write were computed once on the synthetic DuckDB warehouse
            and are looked up by the exact SQL. If a question needs a query that is not in that set, the demo says so instead of making up an answer.
          </p>
          <div className="mt-6">
            <EaaDemo />
          </div>
        </Block>
      ) : null}

      <Block label={concept ? "Approach" : "Implementation"} id="method" n={num()}>
        <div className="grid gap-10 lg:grid-cols-12">
          <ol className="space-y-3 lg:col-span-8">
            {p.methodology.map((m, i) => (
              <li key={m} className="grid grid-cols-[32px_1fr] gap-2">
                <span className="pt-[3px] tabular-nums text-[13px] text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[15px] leading-[1.6] text-ink">{m}</span>
              </li>
            ))}
          </ol>
          <div className="lg:col-span-4">
            <p className="eyebrow text-muted">{concept ? "Methods used" : "Tools used"}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
            <p className="eyebrow mt-6 text-muted">Relevant roles</p>
            <p className="mt-2 text-[13.5px] leading-relaxed text-ink">{p.roles.map((r) => roles.find((x) => x.id === r)?.label).join(" · ")}</p>
          </div>
        </div>
      </Block>

      {p.security?.length ? (
        <Block label={p.securityLabel ?? "Security design"} id="security" n={num()}>
          <ul className="max-w-3xl space-y-3">
            {p.security.map((x) => (
              <li key={x} className="flex gap-3 text-[15px] leading-[1.6] text-ink">
                <span aria-hidden className="mt-[11px] h-px w-3 shrink-0 bg-accent" />
                {x}
              </li>
            ))}
          </ul>
        </Block>
      ) : null}

      {p.concept ? (
        <>
          <Block label="Users" id="personas" n={num()}>
            <div className="grid gap-4 md:grid-cols-3">
              {p.concept.personas.map((x) => (
                <div key={x.name} className="rounded-[14px] border border-line bg-white p-5">
                  <p className="text-[15.5px] font-medium text-ink">{x.name}</p>
                  <p className="eyebrow mt-4 text-muted">Needs</p>
                  <p className="mt-1 text-[14px] leading-relaxed text-ink">{x.need}</p>
                  <p className="eyebrow mt-4 text-muted">Pain today</p>
                  <p className="mt-1 text-[14px] leading-relaxed text-muted">{x.pain}</p>
                </div>
              ))}
            </div>
          </Block>
          <Block label="Requirements" id="prd" n={num()}>
            <ul className="divide-y divide-line border-y border-line">
              {p.concept.requirements.map((r) => (
                <li key={r.text} className="grid grid-cols-[70px_1fr] gap-3 py-3">
                  <span className={`text-[13px] font-medium ${r.priority === "Must" ? "text-accent" : "text-muted"}`}>{r.priority}</span>
                  <span className="text-[15px] leading-relaxed text-ink">{r.text}</span>
                </li>
              ))}
            </ul>
          </Block>
          <Block label="Roadmap" id="roadmap" n={num()}>
            <div className="grid gap-5 md:grid-cols-3">
              {p.concept.roadmap.map((r) => (
                <div key={r.phase} className="border-t-2 border-ink pt-3">
                  <p className="text-[15.5px] font-medium text-ink">{r.phase}</p>
                  <ul className="mt-2 space-y-1.5 text-[14px] leading-relaxed text-muted">
                    {r.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Block>
        </>
      ) : null}

      <Block label={p.resultsLabel ?? (concept ? "Expected value" : "Business value")} id="value" n={num()}>
        <p className="max-w-3xl text-[15px] leading-[1.6] text-ink md:text-[16px]">{p.value}</p>
        {p.results.length ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {p.results.map((m) => (
              <div key={m.label} className="border-t border-ink pt-3">
                <p className="display text-[22px] text-ink md:text-[24px]">{m.value}</p>
                <p className="mt-1 text-[14px] font-medium text-ink">{m.label}</p>
                {m.note ? <p className="mt-1 text-[13px] leading-relaxed text-muted">{m.note}</p> : null}
              </div>
            ))}
          </div>
        ) : null}
        {p.testing?.length ? (
          <div className="mt-8">
            <p className="eyebrow text-muted">How it was tested</p>
            <ul className="mt-3 max-w-3xl space-y-3">
              {p.testing.map((t) => (
                <li key={t} className="flex gap-3 text-[15px] leading-[1.6] text-ink">
                  <span aria-hidden className="mt-[11px] h-px w-3 shrink-0 bg-accent" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {p.resultsNote ? <p className="mt-6 max-w-3xl text-[13.5px] leading-relaxed text-muted">{p.resultsNote}</p> : null}
        {p.concept ? (
          <div className="mt-8 overflow-x-auto rounded-[14px] border border-line bg-white">
            <table className="w-full min-w-[560px] text-left text-[14px]">
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="eyebrow px-5 py-3 font-normal text-muted">Metric</th>
                  <th scope="col" className="eyebrow px-5 py-3 font-normal text-muted">Definition</th>
                  <th scope="col" className="eyebrow px-5 py-3 font-normal text-muted">Type</th>
                </tr>
              </thead>
              <tbody>
                {p.concept.metrics.map((m) => (
                  <tr key={m.name} className="border-b border-line last:border-0">
                    <td className="px-5 py-3 font-medium text-ink">{m.name}</td>
                    <td className="px-5 py-3 text-muted">{m.definition}</td>
                    <td className={`px-5 py-3 tabular-nums text-[13px] ${m.type === "North star" ? "text-accent" : "text-muted"}`}>{m.type}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
        {p.concept ? (
          <p className="mt-4 text-[13.5px] text-muted">
            <span className="text-ink">Key risks: </span>
            {p.concept.risks.join(" · ")}
          </p>
        ) : null}
      </Block>

      {p.bugsFixed?.length ? (
        <Block label="Bugs found and fixed" id="bugs" n={num()}>
          <div className="grid gap-4 md:grid-cols-2">
            {p.bugsFixed.map((b) => (
              <div key={b.title} className="rounded-[14px] border border-line bg-white p-5">
                <p className="text-[15.5px] font-medium text-ink">{b.title}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{b.text}</p>
              </div>
            ))}
          </div>
        </Block>
      ) : null}

      {p.limitations?.length ? (
        <Block label="Honest limitations" id="limitations" n={num()}>
          <ul className="max-w-3xl space-y-3">
            {p.limitations.map((x) => (
              <li key={x} className="flex gap-3 text-[15px] leading-[1.6] text-ink">
                <span aria-hidden className="mt-[11px] h-px w-3 shrink-0 bg-accent" />
                {x}
              </li>
            ))}
          </ul>
        </Block>
      ) : null}

      {p.cost?.length ? (
        <Block label="Running cost" id="cost" n={num()}>
          <div className="overflow-x-auto rounded-[14px] border border-line bg-white">
            <table className="w-full min-w-[520px] text-left text-[14px]">
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="eyebrow px-5 py-3 font-normal text-muted">Service</th>
                  <th scope="col" className="eyebrow px-5 py-3 font-normal text-muted">Plan</th>
                  <th scope="col" className="eyebrow px-5 py-3 font-normal text-muted">Cost</th>
                </tr>
              </thead>
              <tbody>
                {p.cost.map((c) => (
                  <tr key={c.service} className="border-b border-line last:border-0">
                    <td className="px-5 py-3 font-medium text-ink">{c.service}</td>
                    <td className="px-5 py-3 text-muted">{c.plan}</td>
                    <td className="px-5 py-3 tabular-nums text-ink">{c.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Block>
      ) : null}

      {p.roadmap?.length ? (
        <Block label="Product roadmap" id="roadmap" n={num()}>
          <div className="grid gap-5 md:grid-cols-3">
            {p.roadmap.map((r) => (
              <div key={r.phase} className="border-t-2 border-ink pt-3">
                <p className="text-[15.5px] font-medium text-ink">{r.phase}</p>
                <ul className="mt-2 space-y-1.5 text-[14px] leading-relaxed text-muted">
                  {r.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Block>
      ) : null}

      {p.useCases?.length ? (
        <Block label="Business use cases" id="use-cases" n={num()}>
          <div className="grid gap-4 md:grid-cols-2">
            {p.useCases.map((u) => (
              <div key={u.title} className="rounded-[14px] border border-line bg-white p-5">
                <p className="text-[15.5px] font-medium text-ink">{u.title}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{u.text}</p>
              </div>
            ))}
          </div>
        </Block>
      ) : null}

      {hasVisuals ? (
        <Block label={p.tableau ? "Live dashboard" : "Screenshots and output"} id="visuals" n={num()}>
          <div className="space-y-8">
            {p.tableau && p.image ? <TableauEmbed workbook={p.tableau.workbook} sheet={p.tableau.sheet} title={p.title} image={p.image} /> : null}
            {p.screenshots?.map((s) => (
              <figure key={s.src}>
                <div className="overflow-hidden rounded-[14px] border border-line bg-white">
                  <Image src={s.src} alt={s.alt} width={s.width} height={s.height} className="h-auto w-full" />
                </div>
                <figcaption className="mt-2 tabular-nums text-[13px] text-muted">{s.caption}</figcaption>
              </figure>
            ))}
            {p.sample ? (
              <figure>
                <figcaption className="eyebrow mb-2 text-muted">{p.sample.title}</figcaption>
                <pre className="overflow-x-auto rounded-[14px] bg-ink p-5 font-mono text-[12px] leading-[1.7] text-paper/90 md:p-6 md:text-[12.5px]">
                  <code>{p.sample.code}</code>
                </pre>
              </figure>
            ) : null}
          </div>
        </Block>
      ) : null}

      <Block label="What I learned" id="learnings" n={num()}>
        <ul className="space-y-3">
          {p.learnings.map((l) => (
            <li key={l} className="flex gap-3 text-[15px] leading-[1.6] text-ink">
              <span aria-hidden className="mt-[11px] h-px w-3 shrink-0 bg-accent" />
              {l}
            </li>
          ))}
        </ul>
        {p.openItems?.length ? (
          <div className="mt-6">
            <p className="eyebrow text-muted">Next steps</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {p.openItems.map((o) => (
                <li key={o} className="chip">
                  {o}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </Block>

      {repo || p.tableau ? (
        <Block label="Source and demo" id="source" n={num()}>
          <ul className="divide-y divide-line border-y border-line">
            {repo ? (
              <li>
                <a href={repo.url} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 py-3">
                  <span className="eyebrow text-muted">GitHub</span>
                  <span className="break-all text-right text-[15px] text-ink group-hover:text-accent">{repo.url.replace("https://", "")} ↗</span>
                </a>
              </li>
            ) : null}
            {p.appUrl ? (
              <li>
                <a href={p.appUrl} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 py-3">
                  <span className="eyebrow text-muted">Full app</span>
                  <span className="break-all text-right text-[15px] text-ink group-hover:text-accent">{p.appUrl.replace("https://", "")} ↗</span>
                </a>
              </li>
            ) : null}
            {p.tableau ? (
              <li>
                <a href={tableauViewUrl(p.tableau.workbook, p.tableau.sheet)} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 py-3">
                  <span className="eyebrow text-muted">Live demo</span>
                  <span className="text-right text-[15px] text-ink group-hover:text-accent">Open on Tableau Public ↗</span>
                </a>
              </li>
            ) : null}
          </ul>
        </Block>
      ) : null}

      {/* Related */}
      {related.length ? (
        <section className="container-x section-y">
          <h2 className="eyebrow font-normal text-muted">Related</h2>
          <div className="mt-6 grid gap-x-8 gap-y-10 md:grid-cols-2">
            {related.map((r) => (
              <ProjectCard key={r.slug} project={toCard(r)} />
            ))}
          </div>
        </section>
      ) : null}

      {/* Next */}
      <section className="container-x section-y">
        <Link href={`/work/${next.slug}/`} className="group block border-t border-line pt-6">
          <p className="eyebrow text-muted">Next project</p>
          <p className="display mt-2 text-[20px] text-ink transition-colors group-hover:text-accent md:text-[22px]">
            {next.title} <span aria-hidden className="inline-block transition-transform group-hover:translate-x-2">→</span>
          </p>
        </Link>
      </section>
    </article>
  );
}
