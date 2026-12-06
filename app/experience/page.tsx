import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import Contact from "@/components/Contact";
import { experience } from "@/content/experience";

export const metadata: Metadata = {
  title: "Experience",
  description: "Enterprise data, analytics and engineering experience across insurance, life sciences, precision instruments, biotechnology and genomics.",
  alternates: { canonical: "/experience/" },
};

export default function ExperiencePage() {
  return (
    <>
      <PageIntro
        title="Experience"
        intro="Enterprise data across insurance, life sciences, precision instruments, biotechnology and genomics — from data reporting and business development to cloud data engineering. Select a role to expand it."
      />
      <section className="container-x pt-20">
        <ExperienceTimeline items={experience} />
      </section>
      <Contact />
    </>
  );
}
