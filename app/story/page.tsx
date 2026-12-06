import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import Reveal from "@/components/Reveal";
import Contact from "@/components/Contact";
import { chapters, perspective, storyIntro } from "@/content/story";
import { education } from "@/content/site";

export const metadata: Metadata = {
  title: "My Story",
  description: "From biotechnology to business development, analytics, data engineering and AI — the path of Ramakrishna Chepuri.",
  alternates: { canonical: "/story/" },
};

export default function StoryPage() {
  return (
    <>
      <PageIntro title="From the lab to the lakehouse." intro={storyIntro} />

      <section aria-label="Path" className="container-x pt-16">
        <Reveal>
          <ol className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[13px] text-muted">
            {chapters.map((c, i) => (
              <li key={c.id} className="flex items-center gap-3">
                <a href={`#${c.id}`} className="link-underline text-ink">
                  {c.title}
                </a>
                {i < chapters.length - 1 ? <span aria-hidden>→</span> : null}
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <section className="container-x pt-20">
        <div className="space-y-24 md:space-y-32">
          {chapters.map((c) => (
            <Reveal key={c.id}>
              <div id={c.id} className="grid scroll-mt-10 gap-6 border-t border-line pt-10 md:grid-cols-12 md:gap-10">
                <div className="md:col-span-4">
                  <p className="font-mono text-[12px] text-accent">{c.label}</p>
                  <h2 className="display mt-3 text-[34px] text-ink md:text-[48px]">{c.title}</h2>
                  <p className="mono-label mt-4 text-muted">Lesson · {c.lesson}</p>
                </div>
                <p className="text-[19px] leading-[1.8] text-ink md:col-span-7 md:col-start-6 md:text-[21px]">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="lens" className="container-x pt-32">
        <Reveal>
          <p className="mono-label text-accent">Three lenses</p>
          <h2 id="lens" className="display mt-4 max-w-3xl text-[36px] text-ink md:text-[52px]">
            I understand the business problem <em className="not-italic text-accent">and</em> the engineering solution.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-px overflow-hidden rounded-[20px] border border-line bg-line md:grid-cols-3">
          {perspective.map((p, i) => (
            <Reveal key={p.title} delay={i * 80} className="bg-paper p-8">
              <p className="display text-[26px] text-ink">{p.title}</p>
              <p className="mt-3 text-[16.5px] leading-relaxed text-muted">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="edu" className="container-x pt-28">
        <Reveal>
          <p id="edu" className="mono-label text-accent">Education</p>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {education.map((e) => (
              <li key={e.degree} className="flex flex-wrap items-baseline justify-between gap-3 py-6">
                <span className="display text-[24px] text-ink md:text-[30px]">{e.degree}</span>
                {e.school ? <span className="text-[16px] text-muted">{e.school}</span> : null}
              </li>
            ))}
          </ul>
          <p className="mt-10">
            <Link href="/work/" className="btn-primary">
              See what I build <span aria-hidden>→</span>
            </Link>
          </p>
        </Reveal>
      </section>
      <Contact />
    </>
  );
}
