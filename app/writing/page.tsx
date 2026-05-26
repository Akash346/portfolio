import type { Metadata } from "next";
import { writingSeeds } from "@/data/writing";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Chip } from "@/components/ui/Chip";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Engineering notes on production RAG, multi agent systems, automation pipelines, and full stack AI delivery.",
};

export default function WritingPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
      <SectionHeading
        eyebrow="Writing"
        title="Engineering notes"
        description="Drafts that unpack the architecture, tradeoffs, and edge cases behind the shipped work. Filled in over time."
      />

      <ul className="mt-10 space-y-4">
        {writingSeeds.map((w) => (
          <li
            key={w.slug}
            id={w.slug}
            className="rounded-2xl border border-border bg-surface/60 p-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Chip variant="ghost">{w.readTime}</Chip>
                {w.tags.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
              <span className="font-mono text-[11px] text-text-muted">
                {w.status === "draft" ? "Draft" : "Published"}
              </span>
            </div>
            <h3 className="mt-3 text-lg font-semibold text-text-main">{w.title}</h3>
            <p className="mt-1 text-sm text-text-muted">{w.summary}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
