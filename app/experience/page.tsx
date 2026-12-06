import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import Contact from "@/components/Contact";
import { experience, ROLE_NOTE } from "@/content/experience";

export const metadata: Metadata = {
  title: "Experience",
  description: "Experience of Ramakrishna Chepuri in insurance, life sciences, precision instruments, biotechnology and genomics.",
  alternates: { canonical: "/experience/" },
};

export default function ExperiencePage() {
  return (
    <>
      <PageIntro
        title="Experience"
        intro="I have worked since 2017 in insurance, life sciences, precision instruments, biotechnology and genomics. I started on the business side, with products, customers and reports. Over the years my work moved into analytics and data engineering, and now into AI."
      />
      <section className="container-x pt-10 md:pt-14">
        <ExperienceTimeline items={experience} />
        <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-muted">{ROLE_NOTE}</p>
      </section>
      <Contact />
    </>
  );
}
