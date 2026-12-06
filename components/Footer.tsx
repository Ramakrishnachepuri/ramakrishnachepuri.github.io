import Link from "next/link";
import Monogram from "./Monogram";
import { CONTACT_EMAIL, nav, site } from "@/content/site";
import { githubFetchedAt } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-line">
      <div className="container-x grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <Monogram className="h-8 w-auto text-ink" />
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted">
            Data &amp; AI professional connecting engineering, analytics, business strategy and product innovation.
          </p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="link-underline mt-4 inline-block text-[15px] text-ink">
            {CONTACT_EMAIL}
          </a>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 md:col-span-7 md:grid-cols-3">
          <div>
            <p className="mono-label text-muted">Site</p>
            <ul className="mt-4 space-y-2 text-[15px]">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="link-underline">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mono-label text-muted">Work</p>
            <ul className="mt-4 space-y-2 text-[15px]">
              <li><Link href="/work/analytics/" className="link-underline">Analytics</Link></li>
              <li><Link href="/work/data-engineering/" className="link-underline">Data Engineering</Link></li>
              <li><Link href="/work/ai/" className="link-underline">Artificial Intelligence</Link></li>
              <li><Link href="/work/product/" className="link-underline">Product Management</Link></li>
            </ul>
          </div>
          <div>
            <p className="mono-label text-muted">Elsewhere</p>
            <ul className="mt-4 space-y-2 text-[15px]">
              <li><a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline">LinkedIn ↗</a></li>
              <li><a href={site.links.github} target="_blank" rel="noopener noreferrer" className="link-underline">GitHub ↗</a></li>
              <li><a href={site.links.tableau} target="_blank" rel="noopener noreferrer" className="link-underline">Tableau Public ↗</a></li>
            </ul>
          </div>
        </nav>
      </div>
      <div className="container-x">
        <div className="flex flex-col justify-between gap-2 border-t border-line py-6 font-mono text-[11.5px] text-muted md:flex-row">
        <p>© {new Date().getFullYear()} {site.name} · {site.location}</p>
        <p>Built with Next.js · Repository metadata synced from GitHub {githubFetchedAt}</p>
        </div>
      </div>
    </footer>
  );
}
