import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { writingSeeds } from "@/data/writing";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Chip } from "@/components/ui/Chip";

export function WritingSeeds() {
  const featured = writingSeeds.slice(0, 3);
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="flex items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Selected writing"
          title="Engineering notes in progress"
          description="Drafts on the architecture, tradeoffs, and edge cases behind the work."
        />
        <Link
          href="/writing"
          className="hidden md:inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-2 text-sm text-text-muted hover:text-text-main"
        >
          All writing <ArrowUpRight size={14} />
        </Link>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {featured.map((w) => (
          <Link
            key={w.slug}
            href={`/writing#${w.slug}`}
            className="group rounded-2xl border border-border bg-surface/60 p-5 transition-colors hover:border-accent-2/60"
          >
            <div className="flex items-center justify-between">
              <Chip variant="ghost">{w.readTime}</Chip>
              <span className="font-mono text-[11px] text-text-muted">
                {w.status === "draft" ? "Draft" : "Published"}
              </span>
            </div>
            <h3 className="mt-4 text-base font-semibold text-text-main">{w.title}</h3>
            <p className="mt-2 text-sm text-text-muted">{w.summary}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {w.tags.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>
            <div className="mt-4 inline-flex items-center gap-1 text-xs text-accent-2 group-hover:translate-x-0.5 transition-transform">
              Read note <ArrowUpRight size={12} />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
