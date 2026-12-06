import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import WorkExplorer from "@/components/WorkExplorer";
import { toCard } from "@/components/ProjectCard";
import { projects } from "@/content/projects";
import { categories } from "@/content/roles";

export const metadata: Metadata = {
  title: "Selected Work",
  description: "Analytics, data engineering, AI and product case studies by Ramakrishna Chepuri — filter by category or by the role you're hiring for.",
  alternates: { canonical: "/work/" },
};

export default function WorkPage() {
  return (
    <>
      <PageIntro
        title="Selected work"
        intro="Four disciplines, one through-line: turning data into decisions. Filter by category, or by the role you're hiring for. Every case study states its data source and status."
      />
      <section className="container-x pt-12">
        <div className="grid gap-px overflow-hidden rounded-[18px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <Link key={c.id} href={`/work/${c.id}/`} className="group bg-paper p-6 transition-colors hover:bg-white">
              <p className="mono-label text-muted">{c.kicker}</p>
              <p className="display mt-3 text-[22px] text-ink transition-colors group-hover:text-accent">{c.title} →</p>
              <p className="mt-2 font-mono text-[12px] text-muted">{projects.filter((p) => p.category === c.id).length} projects</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="container-x pt-20">
        <WorkExplorer projects={projects.map(toCard)} showTabs />
      </section>
    </>
  );
}
