import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { categories, roles } from "@/content/roles";
import StatusBadge from "./StatusBadge";
import ProjectCover from "./ProjectCover";

export type CardProject = Pick<Project, "slug" | "title" | "tagline" | "category" | "status" | "roles" | "image" | "architecture" | "stack" | "repo" | "tableau"> & { metric?: Project["results"][number] };

export const toCard = (p: Project): CardProject => ({
  slug: p.slug,
  title: p.title,
  tagline: p.tagline,
  category: p.category,
  status: p.status,
  roles: p.roles,
  image: p.image,
  architecture: p.architecture,
  stack: p.stack,
  repo: p.repo,
  tableau: p.tableau,
  metric: p.results[0],
});

export default function ProjectCard({ project, size = "md", priority = false }: { project: CardProject; size?: "sm" | "md" | "lg"; priority?: boolean }) {
  const cat = categories.find((c) => c.id === project.category);
  return (
    <Link href={`/work/${project.slug}/`} className="group block focus-visible:outline-offset-8">
      <div className={`relative overflow-hidden rounded-[18px] border border-line bg-white ${size === "lg" ? "aspect-[16/10]" : "aspect-[16/10]"}`}>
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            priority={priority}
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03]"
          />
        ) : (
          <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.02]">
            <ProjectCover diagram={project.architecture} label={cat?.label ?? ""} metric={project.metric} concept={project.status === "Concept"} small={size === "sm"} stack={project.stack} />
          </div>
        )}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <StatusBadge status={project.status} />
        <span className="mono-label text-muted">{cat?.label}</span>
        {project.tableau ? <span className="mono-label text-muted">· Tableau Public</span> : null}
      </div>
      <h3 className={`display mt-3 text-ink transition-colors group-hover:text-accent ${size === "lg" ? "text-[30px] md:text-[34px]" : size === "sm" ? "text-[22px]" : "text-[26px]"}`}>
        {project.title}
      </h3>
      <p className="mt-2 max-w-xl text-[16px] leading-relaxed text-muted">{project.tagline}</p>
      <p className="sr-only">Relevant for: {project.roles.map((r) => roles.find((x) => x.id === r)?.label).join(", ")}</p>
      <span className="mt-4 inline-flex items-center gap-1 font-mono text-[12.5px] text-ink">
        <span className="link-underline">View case study</span> <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}
