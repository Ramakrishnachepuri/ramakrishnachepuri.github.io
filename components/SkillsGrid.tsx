import Link from "next/link";
import { skillGroups } from "@/content/skills";
import { getProject } from "@/content/projects";
import Reveal from "./Reveal";

export default function SkillsGrid() {
  return (
    <div className="grid gap-px overflow-hidden rounded-[20px] border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
      {skillGroups.map((g, i) => (
        <Reveal key={g.title} delay={(i % 3) * 80} className="bg-paper p-7 md:p-8">
          <p className="font-mono text-[11px] text-accent">{String(i + 1).padStart(2, "0")}</p>
          <h3 className="display mt-3 text-[22px] text-ink">{g.title}</h3>
          <p className="mt-4 text-[15.5px] leading-[1.75] text-muted">{g.skills.join(" · ")}</p>
          {g.evidence?.length ? (
            <p className="mt-5 font-mono text-[11.5px] text-muted">
              See:{" "}
              {g.evidence.map((slug, j) => {
                const p = getProject(slug);
                return p ? (
                  <span key={slug}>
                    {j ? ", " : ""}
                    <Link href={`/work/${slug}/`} className="link-underline text-ink">
                      {p.title}
                    </Link>
                  </span>
                ) : null;
              })}
            </p>
          ) : null}
        </Reveal>
      ))}
    </div>
  );
}
