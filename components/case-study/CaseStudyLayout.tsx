import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { Chip } from "@/components/ui/Chip";

export function CaseStudyLayout({
  project,
  children,
}: {
  project: Project;
  children: React.ReactNode;
}) {
  return (
    <article>
      {/* Dark hero band */}
      <header className="relative overflow-hidden border-b border-border/60">
        <div aria-hidden className="absolute inset-0 bg-grid opacity-[0.2]" />
        <div aria-hidden className="absolute inset-0 bg-radial-fade" />
        <div className="relative mx-auto max-w-4xl px-6 pt-14 pb-16">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1 text-xs text-text-muted hover:text-text-main"
          >
            <ArrowLeft size={12} /> All work
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Chip variant="accent">{project.category}</Chip>
            <Chip>{project.status}</Chip>
            <Chip variant="ghost">{project.year}</Chip>
            <Chip variant="ghost">{project.role}</Chip>
          </div>

          <h1 className="mt-5 text-3xl font-semibold tracking-tight text-text-main sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-text-muted sm:text-lg">
            {project.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>

          {project.metrics.length > 0 && (
            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-border/60 pt-6 sm:grid-cols-4">
              {project.metrics.map((m) => (
                <div key={m.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                    {m.label}
                  </dt>
                  <dd className="mt-1 text-base font-semibold text-text-main">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-3 py-1.5 text-xs text-text-main hover:border-accent-2"
              >
                Live site <ArrowUpRight size={12} />
              </a>
            )}
            {project.links.devpost && (
              <a
                href={project.links.devpost}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-3 py-1.5 text-xs text-text-main hover:border-accent-2"
              >
                Devpost <ArrowUpRight size={12} />
              </a>
            )}
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-3 py-1.5 text-xs text-text-main hover:border-accent-2"
              >
                GitHub <ArrowUpRight size={12} />
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Light body */}
      <div className="section-light">
        <div className="mx-auto max-w-3xl px-6 py-16">
          <div className="case-prose">{children}</div>
        </div>
      </div>
    </article>
  );
}
