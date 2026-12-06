import type { Experience } from "@/content/experience";
import Reveal from "./Reveal";

export default function ExperienceTimeline({ items }: { items: Experience[] }) {
  return (
    <ol className="relative">
      <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-line md:left-[calc(25%+5px)]" />
      {items.map((e, i) => (
        <Reveal as="li" key={e.id} delay={i * 40}>
          <div id={e.id} className="relative grid scroll-mt-8 gap-1 pb-10 pl-8 md:grid-cols-4 md:gap-8 md:pl-0">
            <div className="md:pr-8 md:text-right">
              <p className="text-[14px] font-medium text-ink">{e.dates}</p>
              <p className="eyebrow mt-1 text-muted">{e.industry}</p>
            </div>
            <span
              aria-hidden
              className={`absolute left-0 top-1 h-[11px] w-[11px] rounded-full border-2 md:left-[25%] ${i === 0 ? "border-accent bg-accent" : "border-accent/50 bg-paper"}`}
            />
            <div className="mt-2 md:col-span-3 md:mt-0 md:pl-8">
              <h3 className="display text-[20px] text-ink md:text-[23px]">{e.company}</h3>
              <p className="mt-0.5 text-[15px] text-ink/80">{e.role}</p>
              <p className="mt-2 text-[14px] text-accent">
                <span className="text-muted">Focus: </span>
                {e.focus.join(" · ")}
              </p>
              <p className="mt-3 max-w-2xl text-[15px] leading-[1.6] text-ink/80 md:text-[16px]">{e.summary}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
