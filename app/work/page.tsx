import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import WorkExplorer from "@/components/WorkExplorer";
import StatusBadge, { statusLegend } from "@/components/StatusBadge";
import { toCard } from "@/components/ProjectCard";
import { projects } from "@/content/projects";
import { categories } from "@/content/roles";

export const metadata: Metadata = {
  title: "Selected Work",
  description: "AI, analytics, data engineering and product projects by Ramakrishna Chepuri. Filter by area or by role.",
  alternates: { canonical: "/work/" },
};

export default function WorkPage() {
  return (
    <>
      <PageIntro
        title="Selected work"
        intro="My projects are grouped into four areas: AI, analytics, data engineering and product. You can filter them by area or by the role you are hiring for. Each project says what data it uses and how far along it is."
      />
      <section className="container-x pt-8 md:pt-10">
        <div className="grid gap-px overflow-hidden rounded-[14px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => (
            <Link key={c.id} href={`/work/${c.id}/`} className={`group p-5 transition-colors hover:bg-white ${i === 0 ? "bg-accent-soft" : "bg-paper"}`}>
              <p className={`eyebrow ${i === 0 ? "text-accent" : "text-muted"}`}>{c.kicker}</p>
              <p className="display mt-2 text-[18px] text-ink transition-colors group-hover:text-accent">{c.title} →</p>
              <p className="mt-1 tabular-nums text-[13px] text-muted">{projects.filter((p) => p.category === c.id).length} projects</p>
            </Link>
          ))}
        </div>
        <ul className="mt-5 grid gap-3 md:grid-cols-3">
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
      <section className="container-x pt-12 md:pt-14">
        <WorkExplorer projects={projects.map(toCard)} showTabs />
      </section>
    </>
  );
}
