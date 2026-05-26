import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { featuredProjects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Chip } from "@/components/ui/Chip";

export function FeaturedProjects() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="flex items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Featured AI systems"
          title="Production work, not demos"
          description="Four shipped systems chosen to show range: enterprise RAG, document AI middleware, an automation pipeline that replaces a vector database, and a full stack AI product."
        />
        <Link
          href="/projects"
          className="hidden md:inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-2 text-sm text-text-muted hover:text-text-main"
        >
          View all projects <ArrowUpRight size={14} />
        </Link>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {featuredProjects.map((p) => (
          <Link
            key={p.slug}
            href={p.links.caseStudy ?? `/projects/${p.slug}`}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface/70 p-6 transition-all hover:border-accent-2/60 hover:bg-surface"
          >
            <div className="flex items-center gap-2">
              <Chip variant="accent">{p.category}</Chip>
              <Chip>{p.status}</Chip>
              <Chip variant="ghost">{p.year}</Chip>
            </div>

            <h3 className="mt-5 text-xl font-semibold tracking-tight text-text-main">
              {p.title}
            </h3>
            <p className="mt-1 text-sm text-text-muted">{p.subtitle}</p>
            <p className="mt-4 text-sm text-text-muted line-clamp-3">{p.summary}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {p.stack.slice(0, 6).map((s) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </div>

            {p.metrics.length > 0 && (
              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-border/60 pt-5">
                {p.metrics.slice(0, 2).map((m) => (
                  <div key={m.label}>
                    <p className="text-sm font-semibold text-text-main">{m.value}</p>
                    <p className="text-[11px] text-text-muted font-mono">{m.label}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 flex items-center justify-between text-sm">
              <span className="text-text-muted">Read case study</span>
              <span className="inline-flex items-center gap-1 text-accent-2 group-hover:translate-x-0.5 transition-transform">
                <ArrowUpRight size={16} />
              </span>
            </div>

            {p.links.live && (
              <span className="absolute right-5 top-5 inline-flex items-center gap-1 text-[11px] font-mono text-text-muted">
                <ExternalLink size={12} /> live
              </span>
            )}
          </Link>
        ))}
      </div>

      <div className="mt-8 md:hidden">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-2 text-sm text-text-muted hover:text-text-main"
        >
          View all projects <ArrowUpRight size={14} />
        </Link>
      </div>
    </section>
  );
}
