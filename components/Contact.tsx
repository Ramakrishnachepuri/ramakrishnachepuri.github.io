import { CONTACT_EMAIL, site } from "@/content/site";
import Reveal from "./Reveal";

const channels = [
  { label: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, external: false },
  { label: "LinkedIn", value: "in/ramakrishna-chepuri", href: site.links.linkedin, external: true },
  { label: "GitHub", value: "Ramakrishnachepuri", href: site.links.github, external: true },
  { label: "Tableau Public", value: "Ramakrishna Chepuri", href: site.links.tableau, external: true },
];

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="container-x section-y scroll-mt-8">
      <div className="grid gap-8 md:grid-cols-12 md:gap-10">
        <Reveal className="md:col-span-5">
          <p className="eyebrow text-accent">Contact</p>
          <h2 id="contact-title" className="display mt-2 text-[22px] text-ink md:text-[26px]">
            Get in touch
          </h2>
          <p className="mt-3 max-w-md text-[15px] leading-[1.6] md:text-[16px] text-muted">
            I am open to roles in data, analytics, AI and product. If you have a role or a project in mind, please write to me. Email and LinkedIn are the quickest ways to reach me.
          </p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="btn-primary mt-6">
            Get in Touch <span aria-hidden>→</span>
          </a>
          {site.openToWork ? (
            <p className="mt-6 flex items-center gap-2 tabular-nums text-[13px] text-ink">
              <span className="pulse-dot h-2 w-2 rounded-full bg-accent" aria-hidden />
              Open to new opportunities · {site.location}
            </p>
          ) : null}
        </Reveal>
        <Reveal className="md:col-span-7" delay={120}>
          <ul className="divide-y divide-line border-y border-line">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center justify-between gap-6 py-4"
                >
                  <span className="eyebrow text-muted">{c.label}</span>
                  <span className="flex items-center gap-3 text-right text-[15px] text-ink transition-colors group-hover:text-accent">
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
