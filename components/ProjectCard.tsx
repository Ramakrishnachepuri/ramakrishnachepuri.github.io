import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { categories, roles } from "@/content/roles";
import StatusBadge from "./StatusBadge";
import ProjectCover from "./ProjectCover";

export type CardProject = Pick<Project, "slug" | "title" | "tagline" | "category" | "status" | "roles" | "expertise" | "image" | "architecture" | "repo" | "tableau" | "value"> & { metric?: Project["results"][number] };

export const toCard = (p: Project): CardProject => ({
  slug: p.slug,
  title: p.title,
  tagline: p.tagline,
  category: p.category,
  status: p.status,
  roles: p.roles,
  expertise: p.expertise,
  image: p.image,
  architecture: p.architecture,
  value: p.value,
  repo: p.repo,
  tableau: p.tableau,
  metric: p.results[0],
});

const firstSentence = (t: string) => {
  const m = t.match(/^.*?[.!?](\s|$)/);
  return (m ? m[0] : t).trim();
};

export default function ProjectCard({ project, size = "md", priority = false }: { project: CardProject; size?: "sm" | "md" | "lg" | "wide"; priority?: boolean }) {
  const cat = categories.find((c) => c.id === project.category);
  return (
    <Link href={`/work/${project.slug}/`} className={`group block focus-visible:outline-offset-8 ${size === "wide" ? "md:grid md:grid-cols-12 md:items-center md:gap-8 lg:gap-10" : ""}`}>
      <div className={`relative overflow-hidden rounded-[14px] border border-line bg-white aspect-[16/10] ${size === "wide" ? "md:col-span-7" : ""}`}>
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
            <ProjectCover diagram={project.architecture} label={cat?.label ?? ""} metric={project.metric} concept={project.status === "Proposed concept"} small={size === "sm"} />
          </div>
        )}
      </div>
      <div className={size === "wide" ? "md:col-span-5" : undefined}>
      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <StatusBadge status={project.status} />
        <span className="eyebrow text-muted">{cat?.label}</span>
        {project.tableau ? <span className="eyebrow text-muted">· Tableau Public</span> : null}
      </div>
      <h3 className={`display mt-2 text-ink transition-colors group-hover:text-accent ${size === "sm" ? "text-[18px]" : "text-[18px] md:text-[20px]"}`}>
        {project.title}
      </h3>
      <p className="mt-1.5 max-w-xl text-[15px] leading-[1.6] text-ink/85">{project.tagline}</p>
      {size !== "sm" ? <p className="mt-1.5 line-clamp-2 max-w-xl text-[14px] leading-[1.6] text-muted">{firstSentence(project.value)}</p> : null}
      <p className="sr-only">Relevant for: {project.roles.map((r) => roles.find((x) => x.id === r)?.label).join(", ")}</p>
      <span className="mt-3 inline-flex items-center gap-1 text-[14px] font-medium text-accent">
        <span className="link-underline">View case study</span> <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
      </span>
      </div>
    </Link>
  );
}
