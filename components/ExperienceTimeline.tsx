"use client";

import { useEffect, useState } from "react";
import type { Experience } from "@/content/experience";
import { PLACEHOLDER_DATES, PLACEHOLDER_ROLE } from "@/content/experience";

export default function ExperienceTimeline({ items }: { items: Experience[] }) {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id && items.some((e) => e.id === id)) setOpen(id);
  }, [items]);
  return (
    <ol className="relative">
      <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-line md:left-[calc(25%+7px)]" />
      {items.map((e) => {
        const isOpen = open === e.id;
        const rolePending = e.role === PLACEHOLDER_ROLE;
        const datesPending = e.dates === PLACEHOLDER_DATES;
        return (
          <li key={e.id} id={e.id} className="relative scroll-mt-10 grid gap-2 pb-12 pl-10 md:grid-cols-4 md:gap-10 md:pl-0">
            <div className="md:pr-10 md:text-right">
              <p className={`font-mono text-[12.5px] ${datesPending ? "italic text-muted/80" : "text-muted"}`}>{e.dates}</p>
              <p className="mono-label mt-2 text-muted">{e.industry}</p>
            </div>
            <span
              aria-hidden
              className={`absolute left-0 top-1 h-[15px] w-[15px] rounded-full border-2 bg-paper transition-colors md:left-[25%] ${
                isOpen ? "border-accent bg-accent" : "border-ink/40"
              }`}
            />
            <div className="md:col-span-3 md:pl-10">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`exp-${e.id}`}
                onClick={() => setOpen(isOpen ? null : e.id)}
                className="group w-full text-left"
              >
                <h3 className="display text-[28px] text-ink transition-colors group-hover:text-accent md:text-[36px]">{e.company}</h3>
                <p className={`mt-1 text-[17px] ${rolePending ? "italic text-muted/80" : "text-ink/80"}`}>{e.role}</p>
                <p className="mt-3 max-w-2xl text-[16.5px] leading-relaxed text-muted">{e.summary}</p>
                <span className="mt-4 inline-flex items-center gap-2 font-mono text-[12.5px] text-ink">
                  {isOpen ? "Hide details" : "Show details"}
                  <span aria-hidden className={`transition-transform ${isOpen ? "rotate-45" : ""}`}>+</span>
                </span>
              </button>
              <div id={`exp-${e.id}`} hidden={!isOpen} className="mt-6 rounded-[18px] border border-line bg-white p-6 md:p-8">
                <div className="grid gap-8 md:grid-cols-2">
                  <div>
                    <p className="mono-label text-muted">Focus areas</p>
                    <ul className="mt-3 space-y-2 text-[15.5px] text-ink">
                      {e.focus.map((f) => (
                        <li key={f} className="flex gap-3">
                          <span aria-hidden className="mt-[9px] h-1 w-3 shrink-0 bg-accent" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="mono-label text-muted">Stack</p>
                    {e.stack.length ? (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {e.stack.map((s) => (
                          <span key={s} className="chip">{s}</span>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-3 text-[15px] italic text-muted">To be added.</p>
                    )}
                  </div>
                </div>
                <div className="mt-8 border-t border-line pt-6">
                  <p className="mono-label text-muted">Highlights</p>
                  {e.highlights.length ? (
                    <ul className="mt-3 space-y-2 text-[15.5px] leading-relaxed text-ink">
                      {e.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-3 text-[15px] italic text-muted">Detailed case study coming soon.</p>
                  )}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
