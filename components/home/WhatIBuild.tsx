import { Database, Cpu, Workflow, Layers } from "lucide-react";
import { capabilities } from "@/data/capabilities";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Chip } from "@/components/ui/Chip";

const icons = [Database, Cpu, Workflow, Layers];

export function WhatIBuild() {
  return (
    <section className="border-y border-border/60 bg-surface/30">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <SectionHeading
          eyebrow="What I build"
          title="Four shapes of AI work I ship"
          description="Different stacks, same engineering bar. Each of these maps to a project on this site."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((c, i) => {
            const Icon = icons[i % icons.length];
            return (
              <div
                key={c.title}
                className="rounded-2xl border border-border bg-background p-5"
              >
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-accent/20 to-accent-2/20 text-accent-2">
                  <Icon size={18} />
                </div>
                <h3 className="mt-4 text-base font-semibold text-text-main">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm text-text-muted">{c.blurb}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {c.stack.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
