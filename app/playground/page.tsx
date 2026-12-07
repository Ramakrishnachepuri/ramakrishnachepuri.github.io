import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import Reveal from "@/components/Reveal";
import CompCurveExplorer from "@/components/CompCurveExplorer";
import EaaDemo from "@/components/eaa/EaaDemo";
import RevenueAtRiskToy from "@/components/RevenueAtRiskToy";
import { notes } from "@/content/playground";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { repoMeta } from "@/lib/data";

export const metadata: Metadata = {
  title: "Playground",
  description: "AI experiments, interactive tools, dashboards and short technical notes by Ramakrishna Chepuri.",
  alternates: { canonical: "/playground/" },
};

function Notes({ items }: { items: typeof notes }) {
  return (
    <div className="mt-6 grid gap-px overflow-hidden rounded-[14px] border border-line bg-line md:grid-cols-2">
      {items.map((n) => (
        <a
          key={n.title}
          href={`${repoMeta(n.repo).url}${n.anchor}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group bg-paper p-6 transition-colors hover:bg-white"
        >
          <p className="eyebrow text-muted">{n.tag}</p>
          <h3 className="display mt-2 text-[18px] text-ink transition-colors group-hover:text-accent">{n.title}</h3>
          <p className="mt-2 text-[15px] leading-[1.6] text-muted">{n.excerpt}</p>
          <p className="mt-4 text-[14px] font-medium text-accent">Read in the repository ↗</p>
        </a>
      ))}
    </div>
  );
}

export default function PlaygroundPage() {
  const dashboards = projects.filter((p) => p.tableau && p.image);
  const aiNotes = notes.filter((n) => n.area === "ai");
  const dataNotes = notes.filter((n) => n.area === "data");
  return (
    <>
      <PageIntro
        title="Playground"
        intro="This is where I try out ideas from my projects. You will find small AI experiments, interactive tools, dashboards and short notes on design decisions. Everything runs in your browser."
      />

      {/* AI experiments first */}
      <section aria-labelledby="exp-agent" className="container-x section-y">
        <Reveal className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow text-accent">AI experiment · Agents</p>
            <h2 id="exp-agent" className="display mt-2 text-[22px] text-ink md:text-[26px]">
              Ask business questions, see every step
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-muted md:text-[16px]">
              A browser demo of the Enterprise Data Intelligence Agent in offline mode. You get the answer, the SQL, a chart, the rows and each agent step. Questions outside the demo get an honest reply, not a made up one.
            </p>
            <Link href="/work/enterprise-data-intelligence-agent/" className="link-underline mt-4 inline-block text-[14px] font-medium text-accent">
              Enterprise Data Intelligence Agent case study →
            </Link>
          </div>
          <div className="md:col-span-8">
            <EaaDemo />
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="exp-ai" className="container-x section-y">
        <Reveal className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow text-accent">AI experiment · Retention</p>
            <h2 id="exp-ai" className="display mt-2 text-[22px] text-ink md:text-[26px]">
              Rank accounts by value, not only by risk
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-muted md:text-[16px]">
              Switch between ranking accounts by churn probability and by expected revenue at risk. The second view is how ChurnGuard AI builds its weekly call list.
            </p>
            <Link href="/work/churnguard-ai/" className="link-underline mt-4 inline-block text-[14px] font-medium text-accent">
              ChurnGuard AI case study →
            </Link>
          </div>
          <div className="md:col-span-8">
            <RevenueAtRiskToy />
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="notes-ai" className="container-x section-y">
        <Reveal>
          <p className="eyebrow text-accent">Notes on building with AI</p>
          <h2 id="notes-ai" className="display mt-2 text-[22px] text-ink md:text-[26px]">
            Design decisions from my AI projects
          </h2>
          <p className="mt-2 max-w-2xl text-[15px] leading-[1.6] text-muted md:text-[16px]">
            Short notes taken from the design sections of my repositories. Each one links to the full reasoning.
          </p>
        </Reveal>
        <Notes items={aiNotes} />
      </section>

      <section aria-labelledby="exp-comp" className="container-x section-y">
        <Reveal className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow text-accent">Interactive · Sales compensation</p>
            <h2 id="exp-comp" className="display mt-2 text-[22px] text-ink md:text-[26px]">
              How a payout curve works
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-muted md:text-[16px]">
              Move the attainment slider along the account executive curve from the SalesComp360 plan book. Payout starts at 50%, reaches target at 100%, speeds up until 125% and then slows down towards a cap.
            </p>
            <Link href="/work/salescomp360/" className="link-underline mt-4 inline-block text-[14px] font-medium text-accent">
              SalesComp360 case study →
            </Link>
          </div>
          <div className="md:col-span-8">
            <CompCurveExplorer />
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="notes-data" className="container-x section-y">
        <Reveal>
          <p className="eyebrow text-accent">Notes on data engineering</p>
          <h2 id="notes-data" className="display mt-2 text-[22px] text-ink md:text-[26px]">
            Keeping pipelines correct
          </h2>
        </Reveal>
        <Notes items={dataNotes} />
      </section>

      <section aria-labelledby="dash" className="container-x section-y">
        <Reveal>
          <p className="eyebrow text-accent">Interactive dashboards</p>
          <h2 id="dash" className="display mt-2 text-[22px] text-ink md:text-[26px]">
            From Tableau Public
          </h2>
        </Reveal>
        <div className="mt-6 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {dashboards.map((p) => (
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
              <p className="mt-2 text-[14px] text-ink group-hover:text-accent">{p.title}</p>
            </Link>
          ))}
        </div>
        <a href={site.links.tableau} target="_blank" rel="noopener noreferrer" className="link-underline mt-6 inline-block text-[14px] font-medium text-accent">
          Tableau Public profile ↗
        </a>
      </section>
    </>
  );
}
