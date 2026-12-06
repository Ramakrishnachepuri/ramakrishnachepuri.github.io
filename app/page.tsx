import Image from "next/image";
import Link from "next/link";
import DataToDecision from "@/components/DataToDecision";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard, { toCard } from "@/components/ProjectCard";
import WorkExplorer from "@/components/WorkExplorer";
import SkillsGrid from "@/components/SkillsGrid";
import Contact from "@/components/Contact";
import { CONTACT_EMAIL, education, hero, site } from "@/content/site";
import { experience, industries } from "@/content/experience";
import { featuredProjects, projects } from "@/content/projects";
import { totalTableauViews } from "@/lib/data";

export default function Home() {
  const featured = featuredProjects();
  const tableau = projects.filter((p) => p.tableau);
  const strongest = ["llm-text-to-sql-agent", "churnguard-ai", "modern-data-stack-airflow-dbt", "salescomp360"]
    .map((s) => projects.find((p) => p.slug === s)!)
    .filter(Boolean);

  return (
    <>
      {/* ───────── HERO ───────── */}
      <section aria-labelledby="hero-title" className="container-x pt-8 md:pt-12">
        <div className="grid gap-14 md:grid-cols-12 md:gap-10">
          <div className="flex flex-col md:col-span-7">
            <h1 id="hero-title" className="display text-[40px] font-normal text-ink [text-wrap:balance] sm:text-[50px] lg:text-[60px]">
              <span className="block">{hero.headline[0]}</span>
              <span className="block">{hero.headline[1]}</span>
            </h1>
            <div className="mt-9 max-w-[600px] space-y-5 text-[17px] leading-[1.75] text-muted">
              {hero.intro.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/work/" className="btn-primary">
                Explore My Work <span aria-hidden>→</span>
              </Link>
              <a href="#contact" className="btn-ghost">
                Get in Touch
              </a>
            </div>
            <div className="mt-16 md:mt-auto md:pt-16">
              <p className="display text-[52px] text-accent sm:text-[64px] lg:whitespace-nowrap lg:text-[80px]">{hero.signature}</p>
              <p className="mt-2 text-[14px] text-muted">{hero.signatureCaption}</p>
            </div>
          </div>

          <div className="flex flex-col md:col-span-5 md:col-start-8">
            <div className="md:flex-1">
              <DataToDecision />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 font-mono text-[12px] text-muted">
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

      {/* ───────── 30-SECOND SNAPSHOT ───────── */}
      <section aria-labelledby="snapshot-title" className="container-x pt-32 md:pt-40">
        <SectionHeading
          id="snapshot-title"
          kicker="In 30 seconds"
          title="Data & AI, from pipeline to product."
          intro="A quick read for recruiters and hiring managers: who I am, what I build, and where to look first."
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-[20px] border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          <Reveal className="bg-paper p-7 md:p-8">
            <p className="mono-label text-muted">Who</p>
            <p className="mt-4 text-[17px] leading-relaxed text-ink">
              Data &amp; AI professional in {site.location}, connecting engineering, analytics, business strategy and product innovation.
            </p>
          </Reveal>
          <Reveal className="bg-paper p-7 md:p-8" delay={60}>
            <p className="mono-label text-muted">Path</p>
            <p className="mt-4 text-[17px] leading-relaxed text-ink">
              Biotechnology → Business Development → Business Analytics → Data Engineering → AI.{" "}
              <Link href="/story/" className="link-underline text-accent">
                My story
              </Link>
            </p>
          </Reveal>
          <Reveal className="bg-paper p-7 md:p-8" delay={120}>
            <p className="mono-label text-muted">Education</p>
            <ul className="mt-4 space-y-2 text-[17px] leading-relaxed text-ink">
              {education.map((e) => (
                <li key={e.degree}>
                  {e.degree}
                  {e.school ? <span className="text-muted"> — {e.school}</span> : null}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="bg-paper p-7 md:p-8">
            <p className="mono-label text-muted">Core stack</p>
            <p className="mt-4 text-[17px] leading-relaxed text-ink">
              Python · SQL · PySpark · Databricks · Snowflake · dbt · Airflow · Kafka · Tableau · Power BI · LLMs &amp; RAG
            </p>
          </Reveal>
          <Reveal className="bg-paper p-7 md:p-8" delay={60}>
            <p className="mono-label text-muted">Industries</p>
            <p className="mt-4 text-[17px] leading-relaxed text-ink">{industries.join(" · ")}</p>
            <p className="mt-3 text-[14px] text-muted">
              {experience.map((e) => e.company).join(", ")}.{" "}
              <Link href="/experience/" className="link-underline text-ink">
                Experience
              </Link>
            </p>
          </Reveal>
          <Reveal className="bg-paper p-7 md:p-8" delay={120}>
            <p className="mono-label text-muted">Start here</p>
            <ul className="mt-4 space-y-2 text-[16px]">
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
        <Reveal className="mt-8 flex flex-wrap items-center gap-3">
          <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Connect on LinkedIn <span aria-hidden>↗</span>
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="btn-ghost">
            Email me
          </a>
          <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            GitHub ↗
          </a>
        </Reveal>
      </section>

      {/* ───────── FEATURED WORK ───────── */}
      <section aria-labelledby="featured-title" className="container-x pt-32 md:pt-40">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            id="featured-title"
            kicker="Selected work"
            title="Built end to end, measured honestly."
            intro="Data platforms, analytics and AI — each with architecture, tests and documented results. Projects on synthetic data say so."
          />
          <Reveal>
            <Link href="/work/" className="link-underline font-mono text-[13px] text-ink">
              All work →
            </Link>
          </Reveal>
        </div>
        <div className="mt-16 grid gap-x-10 gap-y-20 md:grid-cols-2">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 120}>
              <ProjectCard project={toCard(p)} size="lg" />
            </Reveal>
          ))}
        </div>

        {/* Tableau strip */}
        <Reveal className="mt-28">
          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-line pt-10">
            <div>
              <p className="mono-label text-accent">Tableau Public</p>
              <h3 className="display mt-3 text-[28px] text-ink md:text-[34px]">Interactive dashboards</h3>
              <p className="mt-2 text-[15px] text-muted">{totalTableauViews.toLocaleString("en-US")} views across {tableau.length} public dashboards.</p>
            </div>
            <a href={site.links.tableau} target="_blank" rel="noopener noreferrer" className="link-underline font-mono text-[13px] text-ink">
              Tableau profile ↗
            </a>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {tableau.map((p) => (
              <Link key={p.slug} href={`/work/${p.slug}/`} className="group">
                <div className="overflow-hidden rounded-[14px] border border-line bg-white">
                  <Image
                    src={p.image!.src}
                    alt={p.image!.alt}
                    width={p.image!.width}
                    height={p.image!.height}
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <p className="mt-3 text-[15px] text-ink transition-colors group-hover:text-accent">{p.title}</p>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ───────── BY ROLE ───────── */}
      <section aria-labelledby="roles-title" className="container-x pt-32 md:pt-40">
        <SectionHeading
          id="roles-title"
          kicker="Hiring for a specific role?"
          title="See the work that matters to you."
          intro="Pick the role you're hiring for and the projects re-sort to the most relevant evidence."
        />
        <div className="mt-12">
          <WorkExplorer projects={projects.map(toCard)} limit={6} compact />
        </div>
        <p className="mt-12">
          <Link href="/work/" className="btn-ghost">
            Browse all {projects.length} projects →
          </Link>
        </p>
      </section>

      {/* ───────── EXPERTISE ───────── */}
      <section aria-labelledby="skills-title" className="container-x pt-32 md:pt-40">
        <SectionHeading
          id="skills-title"
          kicker="Technical expertise"
          title="Breadth that connects. Depth that ships."
          intro="Seven areas I work across — no percentage bars, just the tools and the projects that show them."
        />
        <div className="mt-14">
          <SkillsGrid />
        </div>
      </section>

      {/* ───────── EXPERIENCE PREVIEW ───────── */}
      <section aria-labelledby="exp-title" className="container-x pt-32 md:pt-40">
        <SectionHeading id="exp-title" kicker="Experience" title="Enterprise data across five industries." />
        <ul className="mt-12 divide-y divide-line border-y border-line">
          {experience.map((e, i) => (
            <Reveal as="li" key={e.id} delay={i * 50}>
              <Link href={`/experience/#${e.id}`} className="group grid items-baseline gap-2 py-7 md:grid-cols-12">
                <span className="display text-[24px] text-ink transition-colors group-hover:text-accent md:col-span-5 md:text-[30px]">{e.company}</span>
                <span className="mono-label text-muted md:col-span-2">{e.industry}</span>
                <span className="text-[15px] text-muted md:col-span-4">{e.focus.slice(0, 3).join(" · ")}</span>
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
