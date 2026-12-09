"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Monogram from "./Monogram";
import { hero, nav, site } from "@/content/site";
import { categories } from "@/content/roles";
import { categoryInfo, resolveCategory } from "@/content/categories";

/** Older category addresses and the category each one now shows. */
const legacyCategory: Record<string, string> = { ai: "ai-genai", analytics: "bi-analytics", "data-engineering": "data-engineering" };

const external = [
  { href: site.links.github, label: "GitHub" },
  { href: site.links.tableau, label: "Tableau" },
  { href: site.links.linkedin, label: "LinkedIn" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href.replace(/\/$/, ""));
}

function labelFor(pathname: string): string {
  const p = pathname.replace(/\/$/, "") || "/";
  if (p === "/") return hero.label;
  if (p === "/work") return "Selected work";
  if (p.startsWith("/work/category/")) return `Selected work · ${categoryInfo(resolveCategory(p.split("/")[3])).label}`;
  if (p.startsWith("/work/")) {
    const seg = p.split("/")[2];
    if (legacyCategory[seg]) return `Selected work · ${categoryInfo(resolveCategory(legacyCategory[seg])).label}`;
    const cat = categories.find((c) => c.id === seg);
    return cat ? `Selected work · ${cat.label}` : "Selected work · Case study";
  }
  if (p.startsWith("/experience")) return "Experience";
  if (p.startsWith("/playground")) return "Playground";
  if (p.startsWith("/story")) return "My story";
  return "";
}

export default function Header() {
  const pathname = usePathname() || "/";
  const label = labelFor(pathname);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="relative z-40">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-ink focus:px-3 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <div className="container-x flex items-center justify-between pt-6 md:pt-8">
        <Link href="/" aria-label="Ramakrishna Chepuri, home" className="text-ink transition-colors hover:text-accent">
          <Monogram className="h-8 w-auto md:h-9" />
        </Link>
        <p className="eyebrow hidden text-muted md:block">{site.tagline}</p>
        <button
          type="button"
          className="eyebrow -mr-2 p-2 text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div className="container-x mt-6 hidden grid-cols-12 items-end gap-x-10 md:mt-8 md:grid">
        <div className="col-span-4">
          {label ? <p className="eyebrow text-accent">{label}</p> : null}
        </div>
        <nav aria-label="Primary" className="col-span-8 flex flex-wrap items-center justify-end gap-x-5 gap-y-2 text-[14px] lg:gap-x-6">
          {nav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`link-underline ${active ? "font-medium text-accent" : "text-ink/80 hover:text-accent"}`}
              >
                {item.label}
              </Link>
            );
          })}
          <span aria-hidden className="h-4 w-px bg-line" />
          {external.map((e) => (
            <a key={e.label} href={e.href} target="_blank" rel="noopener noreferrer" className="link-underline text-muted hover:text-accent">
              {e.label} <span aria-hidden>↗</span>
            </a>
          ))}
        </nav>
      </div>

      {label ? (
        <div className="container-x mt-6 md:hidden">
          <p className="eyebrow text-accent">{label}</p>
        </div>
      ) : null}

      <div
        id="mobile-nav"
        hidden={!open}
        className="fixed inset-0 top-0 z-50 bg-paper md:hidden"
      >
        <div className="container-x flex items-center justify-between pt-6">
          <Link href="/" aria-label="Home" className="text-ink">
            <Monogram className="h-8 w-auto" />
          </Link>
          <button type="button" className="eyebrow -mr-2 p-2" onClick={() => setOpen(false)}>
            Close
          </button>
        </div>
        <nav aria-label="Mobile" className="container-x mt-10 flex flex-col gap-4">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              className="display text-[22px] text-ink aria-[current=page]:text-accent"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-8 flex flex-wrap gap-5 text-[14px] text-muted">
            {external.map((e) => (
              <a key={e.label} href={e.href} target="_blank" rel="noopener noreferrer">
                {e.label} ↗
              </a>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
