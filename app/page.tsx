import Image from "next/image";
import Link from "next/link";
import DataToDecision from "@/components/DataToDecision";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard, { toCard } from "@/components/ProjectCard";
import WorkExplorer from "@/components/WorkExplorer";
import Contact from "@/components/Contact";
import { education, hero, site } from "@/content/site";
import { experience, industries } from "@/content/experience";
import { categories } from "@/content/roles";
import { categoryHref } from "@/content/categories";
import { Suspense } from "react";
import CategoryQueryRedirect from "@/components/work/CategoryQueryRedirect";
import { featuredProjects, projects } from "@/content/projects";
import { totalTableauViews } from "@/lib/data";

export default function Home() {
  const featured = featuredProjects();
  const tableau = projects.filter((p) => p.tableau);
  const concepts = projects.filter((p) => p.status === "Proposed concept");
  const strongest = ["llm-text-to-sql-agent", "churnguard-ai", "modern-data-stack-airflow-dbt", "salescomp360"]
    .map((s) => projects.find((p) => p.slug === s)!)
    .filter(Boolean);

  return (
    <>
      {/* Older /?area=<id> links open the matching category page. */}
      <Suspense fallback={null}>
        <CategoryQueryRedirect fallback="/" />
      </Suspense>
      {/* ───────── HERO ───────── */}
      <section aria-labelledby="hero-title" className="container-x pt-6 md:pt-10">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8 lg:gap-10">
          <div className="flex flex-col md:col-span-7">
            <h1 id="hero-title" className="display text-[30px] text-ink [text-wrap:balance] sm:text-[34px] lg:text-[36px]">
              {hero.headline}
            </h1>
            <p className="mt-5 max-w-[580px] text-[15px] leading-[1.6] text-muted md:text-[16px]">{hero.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/work/" className="btn-primary">
                Explore My Work <span aria-hidden>→</span>
              </Link>
              <a href="#contact" className="btn-ghost">
                Get in Touch
              </a>
            </div>
            <div className="mt-10 md:mt-auto md:pt-10">
              <p className="eyebrow text-muted">I work across</p>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[15px] text-ink">
                {categories.map((c) => (
                  <li key={c.id}>
                    <Link href={`/work/${c.id}/`} className="link-underline hover:text-accent">
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:col-span-5 md:col-start-8">
            <div className="md:flex-1">
              <DataToDecision />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 tabular-nums text-[13px] text-muted">
              <p>{hero.caption}</p>
              {site.openToWork ? (
                <p className="inline-flex items-center gap-2 text-ink">
                  <span className="pulse-dot h-2 w-2 rounded-full bg-accent" aria-hidden />
                  Open to new opportunities
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── AT A GLANCE ───────── */}
      <section aria-labelledby="snapshot-title" className="container-x section-y">
        <SectionHeading
          id="snapshot-title"
          kicker="At a glance"
          title="A quick overview"
          intro="Who I am, where I have worked and which projects to look at first."
        />
        <div className="mt-8 grid gap-px overflow-hidden rounded-[16px] border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          <Reveal className="bg-paper p-6">
            <p className="eyebrow text-muted">Who I am</p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink">
              I am a {site.role} based in {site.location}. I work on analytics, data engineering, AI and product, and I like to connect this work to what the business actually needs.
            </p>
          </Reveal>
          <Reveal className="bg-paper p-6" delay={60}>
            <p className="eyebrow text-muted">Industries</p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink">{industries.join(" · ")}</p>
            <p className="mt-2 text-[13.5px] text-muted">
              Five companies since 2017.{" "}
              <Link href="/experience/" className="link-underline text-ink">
                See experience
              </Link>
            </p>
          </Reveal>
          <Reveal className="bg-paper p-6" delay={120}>
            <p className="eyebrow text-muted">AI work</p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink">
              I have built a Text-to-SQL agent, a document Q&amp;A system that shows its sources, and a churn model with an AI assistant that suggests the next step.{" "}
              <Link href={categoryHref("ai-genai")} className="link-underline text-accent">
                AI projects
              </Link>
            </p>
          </Reveal>
          <Reveal className="bg-paper p-6">
            <p className="eyebrow text-muted">Product thinking</p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink">
              I have written {concepts.length} product concepts around my own prototypes. Each one covers the users, requirements, roadmap and how success would be measured.{" "}
              <Link href="/work/product/" className="link-underline text-accent">
                Product work
              </Link>
            </p>
          </Reveal>
          <Reveal className="bg-paper p-6" delay={60}>
            <p className="eyebrow text-muted">Education</p>
            <ul className="mt-3 space-y-2 text-[15px] leading-snug text-ink">
              {education.map((e) => (
                <li key={e.degree}>
                  {e.degree}
                  <span className="block text-[13.5px] text-muted">{e.school}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="bg-paper p-6" delay={120}>
            <p className="eyebrow text-muted">Start here</p>
            <ul className="mt-3 space-y-1.5 text-[15px]">
              {strongest.map((p) => (
                <li key={p.slug}>
                  <Link href={`/work/${p.slug}/`} className="link-underline text-ink">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ───────── FEATURED WORK ───────── */}
      <section aria-labelledby="featured-title" className="container-x section-y">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            id="featured-title"
            kicker="Selected work"
            title="Featured projects"
            intro="Each of these has a working repository and real output. Every project also says clearly what data it uses."
          />
          <Reveal>
            <Link href="/work/" className="link-underline tabular-nums text-[13px] text-ink">
              All work →
            </Link>
          </Reveal>
        </div>
        <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {featured.map((p, i) => {
            // With an odd number of featured projects, the first card spans both columns so no card is left alone in the last row.
            const wide = featured.length % 2 === 1 && i === 0;
            return (
              <Reveal key={p.slug} delay={wide ? 0 : ((i - (featured.length % 2)) % 2) * 120} className={wide ? "md:col-span-2" : undefined}>
                <ProjectCard project={toCard(p)} size={wide ? "wide" : "lg"} />
              </Reveal>
            );
          })}
        </div>

        {/* Tableau strip */}
        <Reveal className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-line pt-8">
            <div>
              <p className="eyebrow text-accent">Tableau Public</p>
              <h3 className="display mt-2 text-[20px] text-ink md:text-[22px]">Interactive dashboards</h3>
              <p className="mt-1 text-[14px] text-muted">
                {tableau.length} public dashboards with {totalTableauViews.toLocaleString("en-US")} views so far.
              </p>
            </div>
            <a href={site.links.tableau} target="_blank" rel="noopener noreferrer" className="link-underline tabular-nums text-[13px] text-ink">
              Tableau profile ↗
            </a>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {tableau.map((p) => (
              <Link key={p.slug} href={`/work/${p.slug}/`} className="group">
                <div className="overflow-hidden rounded-[12px] border border-line bg-white">
                  <Image
                    src={p.image!.src}
                    alt={p.image!.alt}
                    width={p.image!.width}
                    height={p.image!.height}
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <p className="mt-2 text-[14px] text-ink transition-colors group-hover:text-accent">{p.title}</p>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ───────── BY EXPERTISE ───────── */}
      <section aria-labelledby="roles-title" className="container-x section-y">
        <SectionHeading
          id="roles-title"
          kicker="Expertise"
          title="Work across data, analytics and AI"
          intro="Choose an area to see the projects I have built in it."
        />
        <div className="mt-8">
          <WorkExplorer limit={6} compact />
        </div>
        <p className="mt-10">
          <Link href="/work/" className="btn-ghost">
            See all {projects.length} projects →
          </Link>
        </p>
      </section>

      {/* ───────── EXPERIENCE PREVIEW ───────── */}
      <section aria-labelledby="exp-title" className="container-x section-y">
        <SectionHeading id="exp-title" kicker="Experience" title="Five companies in five industries" />
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {experience.map((e, i) => (
            <Reveal as="li" key={e.id} delay={i * 50}>
              <Link href={`/experience/#${e.id}`} className="group grid items-baseline gap-1 py-4 md:grid-cols-12 md:gap-4">
                <span className="display text-[18px] text-ink transition-colors group-hover:text-accent md:col-span-5 md:text-[20px]">{e.company}</span>
                <span className="eyebrow text-muted md:col-span-3">{e.industry}</span>
                <span className="tabular-nums text-[13px] text-muted md:col-span-3">{e.dates}</span>
                <span aria-hidden className="hidden text-right text-ink transition-transform group-hover:translate-x-1 md:col-span-1 md:block">→</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      <Contact />
    </>
  );
}
