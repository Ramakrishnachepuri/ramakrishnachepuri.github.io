import { CONTACT_EMAIL, site } from "@/content/site";
import Reveal from "./Reveal";

const channels = [
  { label: "LinkedIn", value: "in/ramakrishna-chepuri", href: site.links.linkedin, external: true },
  { label: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, external: false },
  { label: "GitHub", value: "Ramakrishnachepuri", href: site.links.github, external: true },
  { label: "Tableau Public", value: "Ramakrishna Chepuri", href: site.links.tableau, external: true },
];

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="container-x scroll-mt-10 pt-32">
      <div className="grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-6">
          <p className="mono-label text-accent">Contact</p>
          <h2 id="contact-title" className="display mt-4 text-[40px] text-ink md:text-[60px]">
            Let&rsquo;s build something <span className="text-accent">meaningful.</span>
          </h2>
          <p className="mt-6 max-w-md text-[18px] leading-[1.7] text-muted">
            Open to Data, Analytics Engineering, AI and AI Product roles. The fastest way to reach me is LinkedIn or email.
          </p>
          {site.openToWork ? (
            <p className="mt-8 inline-flex items-center gap-3 font-mono text-[12.5px] text-ink">
              <span className="pulse-dot h-2 w-2 rounded-full bg-accent" aria-hidden />
              Open to new opportunities · {site.location}
            </p>
          ) : null}
        </Reveal>
        <Reveal className="md:col-span-6" delay={120}>
          <ul className="divide-y divide-line border-y border-line">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center justify-between gap-6 py-6"
                >
                  <span className="mono-label text-muted">{c.label}</span>
                  <span className="flex items-center gap-3 text-right text-[17px] text-ink transition-colors group-hover:text-accent md:text-[20px]">
                    <span className="break-all">{c.value}</span>
                    <span aria-hidden className="transition-transform group-hover:translate-x-1">{c.external ? "↗" : "→"}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
