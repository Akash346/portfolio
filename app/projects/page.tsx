import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Production AI systems, automation pipelines, and full stack AI products by Akash Nallagonda.",
};

export default function ProjectsPage() {
  const tier1 = projects.filter((p) => p.tier === 1);
  const tier2 = projects.filter((p) => p.tier === 2);
  const tier3 = projects.filter((p) => p.tier === 3);

  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading
        eyebrow="Work"
        title="Production systems, supporting builds, and lab notes"
        description="Tier 1 is flagship case studies. Tier 2 is strong supporting work. Tier 3 is the archive and lab so the strongest work is never diluted."
      />

      <section className="mt-12">
        <h3 className="text-sm font-mono uppercase tracking-[0.18em] text-accent-2">
          Flagship case studies
        </h3>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {tier1.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h3 className="text-sm font-mono uppercase tracking-[0.18em] text-accent-2">
          Supporting work
        </h3>
        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {tier2.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h3 className="text-sm font-mono uppercase tracking-[0.18em] text-accent-warm">
          Archive and lab
        </h3>
        <p className="mt-2 max-w-2xl text-sm text-text-muted">
          Smaller pieces, side projects, and ongoing exploration. Kept here so the flagship work stays uncluttered.
        </p>
        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {tier3.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
