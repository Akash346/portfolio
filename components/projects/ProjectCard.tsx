import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";
import { Chip } from "@/components/ui/Chip";

export function ProjectCard({ project }: { project: Project }) {
  const href = project.links.caseStudy ?? `/projects/${project.slug}`;
  return (
    <Link
      href={href}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface/60 p-5 transition-colors hover:border-accent-2/60 hover:bg-surface"
    >
      <div className="flex items-center gap-2">
        <Chip variant="accent">{project.category}</Chip>
        <Chip>{project.status}</Chip>
        <Chip variant="ghost">{project.year}</Chip>
      </div>
      <h3 className="mt-4 text-lg font-semibold tracking-tight text-text-main">
        {project.title}
      </h3>
      <p className="text-sm text-text-muted">{project.subtitle}</p>
      <p className="mt-3 text-sm text-text-muted line-clamp-3">{project.summary}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.slice(0, 5).map((s) => (
          <Chip key={s}>{s}</Chip>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between text-sm">
        <span className="text-text-muted">
          {project.tier === 3 ? "Lab note" : "Read case study"}
        </span>
        <span className="inline-flex items-center gap-1 text-accent-2 group-hover:translate-x-0.5 transition-transform">
          <ArrowUpRight size={14} />
        </span>
      </div>
      {project.links.live && (
        <span className="absolute right-4 top-4 inline-flex items-center gap-1 text-[11px] font-mono text-text-muted">
          <ExternalLink size={12} /> live
        </span>
      )}
    </Link>
  );
}
