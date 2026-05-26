import type { Metadata } from "next";
import { proof } from "@/data/proof";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Chip } from "@/components/ui/Chip";
import { ArrowUpRight, Award, BookOpen, Mic2, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Proof",
  description:
    "Publications, talks, recognition, and workshops by Akash Nallagonda.",
};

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

const groups = ["publication", "talk", "recognition", "workshop"] as const;

export default function ProofPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
      <SectionHeading
        eyebrow="Proof"
        title="Publications, talks, recognition, workshops"
        description="The record behind the engineering: IEEE papers, leadership talks, hackathon wins, and education work."
      />

      <div className="mt-12 space-y-12">
        {groups.map((g) => {
          const items = proof.filter((p) => p.kind === g);
          if (items.length === 0) return null;
          const Icon = kindIcon[g];
          return (
            <section key={g}>
              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-md border border-border bg-surface text-accent-2">
                  <Icon size={14} />
                </span>
                <h2 className="text-lg font-semibold text-text-main">
                  {kindLabel[g]}s
                </h2>
              </div>
              <ul className="mt-5 space-y-4">
                {items.map((p) => (
                  <li key={p.title} className="rounded-2xl border border-border bg-surface/60 p-5">
                    <div className="flex flex-wrap items-center gap-2">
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
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
