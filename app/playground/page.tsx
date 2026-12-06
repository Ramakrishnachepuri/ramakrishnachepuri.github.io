import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import Reveal from "@/components/Reveal";
import CompCurveExplorer from "@/components/CompCurveExplorer";
import RevenueAtRiskToy from "@/components/RevenueAtRiskToy";
import { explorations, notes } from "@/content/playground";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { repoMeta } from "@/lib/data";

export const metadata: Metadata = {
  title: "Playground",
  description: "Interactive experiments, dashboards and technical notes by Ramakrishna Chepuri.",
  alternates: { canonical: "/playground/" },
};

export default function PlaygroundPage() {
  const dashboards = projects.filter((p) => p.tableau && p.image);
  return (
    <>
      <PageIntro
        title="Playground"
        intro="Small experiments, interactive toys and notes from the projects — the place where I think out loud. Everything here runs in your browser."
      />

      <section aria-labelledby="exp-1" className="container-x pt-24">
        <Reveal className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="mono-label text-accent">Experiment 01 · Sales comp</p>
            <h2 id="exp-1" className="display mt-3 text-[30px] text-ink md:text-[38px]">
              How a payout curve feels
            </h2>
            <p className="mt-4 text-[16.5px] leading-relaxed text-muted">
              Drag attainment along the account-executive curve from the SalesComp360 plan book: threshold at 50%, target at 100%, accelerators to 125%, decelerating toward a cap.
            </p>
            <Link href="/work/salescomp360/" className="link-underline mt-5 inline-block font-mono text-[13px] text-ink">
              SalesComp360 case study →
            </Link>
          </div>
          <div className="md:col-span-8">
            <CompCurveExplorer />
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="exp-2" className="container-x pt-24">
        <Reveal className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="mono-label text-accent">Experiment 02 · Retention</p>
            <h2 id="exp-2" className="display mt-3 text-[30px] text-ink md:text-[38px]">
              Rank by value, not by fear
            </h2>
            <p className="mt-4 text-[16.5px] leading-relaxed text-muted">
              Switch between ranking accounts by churn probability and by expected revenue at risk — the idea that drives the call list in ChurnGuard AI.
            </p>
            <Link href="/work/churnguard-ai/" className="link-underline mt-5 inline-block font-mono text-[13px] text-ink">
              ChurnGuard AI case study →
            </Link>
          </div>
          <div className="md:col-span-8">
            <RevenueAtRiskToy />
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="dash" className="container-x pt-28">
        <Reveal>
          <p className="mono-label text-accent">Interactive dashboards</p>
          <h2 id="dash" className="display mt-3 text-[30px] text-ink md:text-[38px]">
            From Tableau Public
          </h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {dashboards.map((p) => (
            <Link key={p.slug} href={`/work/${p.slug}/`} className="group">
              <div className="overflow-hidden rounded-[14px] border border-line bg-white">
                <Image src={p.image!.src} alt={p.image!.alt} width={p.image!.width} height={p.image!.height} className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]" />
              </div>
              <p className="mt-3 text-[15px] text-ink group-hover:text-accent">{p.title}</p>
            </Link>
          ))}
        </div>
        <a href={site.links.tableau} target="_blank" rel="noopener noreferrer" className="link-underline mt-8 inline-block font-mono text-[13px]">
          Tableau profile ↗
        </a>
      </section>

      <section aria-labelledby="notes" className="container-x pt-28">
        <Reveal>
          <p className="mono-label text-accent">Technical notes</p>
          <h2 id="notes" className="display mt-3 text-[30px] text-ink md:text-[38px]">
            Design decisions, in a paragraph
          </h2>
          <p className="mt-3 max-w-2xl text-[16.5px] text-muted">
            Short notes pulled from the design-decision sections of my repositories. Long-form articles are coming.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-px overflow-hidden rounded-[20px] border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {notes.map((n) => (
            <a key={n.title} href={`${repoMeta(n.repo).url}${n.anchor}`} target="_blank" rel="noopener noreferrer" className="group bg-paper p-7 transition-colors hover:bg-white md:p-8">
              <p className="mono-label text-muted">{n.tag}</p>
              <h3 className="display mt-3 text-[21px] text-ink transition-colors group-hover:text-accent">{n.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{n.excerpt}</p>
              <p className="mt-5 font-mono text-[12px] text-ink">Read in the repo ↗</p>
            </a>
          ))}
        </div>
      </section>

      <section aria-labelledby="bench" className="container-x pt-28">
        <Reveal className="rounded-[20px] border border-line bg-white p-8 md:p-10">
          <p className="mono-label text-accent">On the bench</p>
          <h2 id="bench" className="display mt-3 text-[26px] text-ink md:text-[32px]">
            What I&rsquo;m exploring next
          </h2>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {explorations.map((e) => (
              <li key={e} className="flex gap-3 text-[16px] text-ink">
                <span aria-hidden className="mt-[10px] h-1 w-3 shrink-0 bg-accent" />
                {e}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </>
  );
}
