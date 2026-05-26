import Link from "next/link";
import { ArrowUpRight, Award, BookOpen, Mic2, Users } from "lucide-react";
import { proof } from "@/data/proof";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Chip } from "@/components/ui/Chip";

const kindIcon = {
  publication: BookOpen,
  talk: Mic2,
  recognition: Award,
  workshop: Users,
} as const;

const kindLabel = {
  publication: "Publication",
  talk: "Talk",
  recognition: "Recognition",
  workshop: "Workshop",
} as const;

export function ProofTimeline() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="flex items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Proof of work"
          title="Published, presented, recognized"
          description="Conference papers, leadership talks, hackathon wins, and education work that backs up the engineering."
        />
        <Link
          href="/proof"
          className="hidden md:inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-2 text-sm text-text-muted hover:text-text-main"
        >
          Full proof page <ArrowUpRight size={14} />
        </Link>
      </div>

      <ol className="mt-10 relative space-y-5 border-l border-border/60 pl-6">
        {proof.map((p) => {
          const Icon = kindIcon[p.kind];
          return (
            <li key={p.title + p.year} className="relative">
              <span className="absolute -left-[31px] top-1 grid h-6 w-6 place-items-center rounded-full border border-border bg-background text-accent-2">
                <Icon size={12} />
              </span>
              <div className="rounded-xl border border-border bg-surface/50 p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Chip variant="accent">{kindLabel[p.kind]}</Chip>
                  <Chip>{p.year}</Chip>
                  <span className="font-mono text-[11px] text-text-muted">{p.venue}</span>
                </div>
                <h3 className="mt-3 text-base font-semibold text-text-main">{p.title}</h3>
                <p className="mt-1 text-sm text-text-muted">{p.description}</p>
                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs text-accent-2 hover:underline"
                  >
                    Source <ArrowUpRight size={12} />
                  </a>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
