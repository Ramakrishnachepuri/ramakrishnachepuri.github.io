import Link from "next/link";
import Reveal from "../Reveal";
import TableauEmbed from "../TableauEmbed";
import type { Project } from "@/content/projects";
import { site } from "@/content/site";
import { tableauViews } from "@/lib/data";

/** Live Tableau Public dashboards for the projects in a list that have one. */
export default function TableauGallery({ list }: { list: Project[] }) {
  const tableau = list.filter((p) => p.tableau && p.image);
  if (!tableau.length) return null;
  return (
    <section aria-labelledby="tableau-gallery" className="container-x section-y">
      <Reveal>
        <p className="eyebrow text-accent">Tableau Public</p>
        <h2 id="tableau-gallery" className="display mt-2 text-[22px] text-ink md:text-[26px]">
          Try the dashboards
        </h2>
        <p className="mt-2 max-w-2xl text-[15px] leading-[1.6] text-muted md:text-[16px]">
          Each preview is an image of the real dashboard. Click on it to load the live version from Tableau Public and use the filters yourself.
        </p>
      </Reveal>
      <div className="mt-8 space-y-12">
        {tableau.map((p) => (
          <Reveal key={p.slug}>
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="display text-[18px] text-ink md:text-[20px]">{p.title}</h3>
              <p className="tabular-nums text-[13px] text-muted">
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
      <p className="mt-8 tabular-nums text-[13px]">
        <a href={site.links.tableau} target="_blank" rel="noopener noreferrer" className="link-underline">
          All dashboards on Tableau Public ↗
        </a>
      </p>
    </section>
  );
}
