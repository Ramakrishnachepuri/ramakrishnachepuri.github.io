import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import Reveal from "@/components/Reveal";
import Contact from "@/components/Contact";
import { chapters, perspective, storyIntro, storyTitle } from "@/content/story";
import { education } from "@/content/site";

export const metadata: Metadata = {
  title: "My Story",
  description: "How Ramakrishna Chepuri moved from biotechnology and business development into analytics, data engineering and AI.",
  alternates: { canonical: "/story/" },
};

export default function StoryPage() {
  return (
    <>
      <PageIntro title={storyTitle} intro={storyIntro} />

      <section aria-labelledby="journey" className="container-x section-y">
        <Reveal>
          <p id="journey" className="eyebrow text-accent">
            The journey
          </p>
        </Reveal>
        <ol className="mt-5 grid gap-px overflow-hidden rounded-[14px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {chapters.map((c, i) => (
            <Reveal as="li" key={c.id} delay={i * 60} className="relative bg-paper p-5">
              <div id={c.id} className="flex items-center gap-2">
                <span aria-hidden className={`h-2 w-2 shrink-0 rounded-full ${i === chapters.length - 1 ? "bg-accent" : "border border-accent"}`} />
                <span className="tabular-nums text-[13px] text-muted">Step {i + 1}</span>
                {i < chapters.length - 1 ? (
                  <span aria-hidden className="ml-auto hidden text-[14px] text-accent lg:inline">
                    →
                  </span>
                ) : null}
              </div>
              <h2 className="display mt-3 text-[18px] text-ink">{c.title}</h2>
              <p className="mt-2 text-[14px] leading-[1.6] text-muted">{c.body}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section aria-labelledby="lens" className="container-x section-y">
        <Reveal>
          <p className="eyebrow text-accent">How I work</p>
          <h2 id="lens" className="display mt-2 max-w-2xl text-[22px] text-ink md:text-[26px]">
            I try to understand the business problem as well as the technical one.
          </h2>
        </Reveal>
        <div className="mt-6 grid gap-px overflow-hidden rounded-[14px] border border-line bg-line md:grid-cols-3">
          {perspective.map((p, i) => (
            <Reveal key={p.title} delay={i * 80} className="bg-paper p-6">
              <p className="display text-[18px] text-ink">{p.title}</p>
              <p className="mt-2 text-[15px] leading-[1.6] text-muted">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="edu" className="container-x section-y">
        <Reveal>
          <p id="edu" className="eyebrow text-accent">
            Education
          </p>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {education.map((e) => (
              <li key={e.degree} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <span className="display text-[17px] text-ink md:text-[18px]">{e.degree}</span>
                <span className="text-[14px] text-muted sm:text-right">{e.school}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8">
            <Link href="/work/" className="btn-primary">
              See my work <span aria-hidden>→</span>
            </Link>
          </p>
        </Reveal>
      </section>
      <Contact />
    </>
  );
}
