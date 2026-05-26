import { skillGroups } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Chip } from "@/components/ui/Chip";
import { cn } from "@/lib/utils";

export function SkillsGrid() {
  const production = skillGroups.filter((g) => !g.exploring);
  const exploring = skillGroups.filter((g) => g.exploring);

  return (
    <section className="border-y border-border/60 bg-surface/30">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <SectionHeading
          eyebrow="Technical stack"
          title="The stack I actually ship with"
          description="Grouped by what they do, not by alphabetical order. Production tools first. Things I am still exploring are clearly labeled."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {production.map((g) => (
            <SkillCard key={g.key} group={g} />
          ))}
        </div>

        {exploring.length > 0 && (
          <div className="mt-10">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-warm">
              Currently exploring
            </p>
            <p className="mt-2 max-w-2xl text-sm text-text-muted">
              Tools I am actively learning and prototyping with. Not yet shipped in production, and labeled as such.
            </p>
            <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {exploring.map((g) => (
                <SkillCard key={g.key} group={g} exploringVisual />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function SkillCard({
  group,
  exploringVisual,
}: {
  group: (typeof skillGroups)[number];
  exploringVisual?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border bg-background p-5",
        exploringVisual ? "border-accent-warm/30" : "border-border"
      )}
    >
      <h3 className="text-base font-semibold text-text-main">{group.title}</h3>
      <p className="mt-1.5 text-sm text-text-muted">{group.blurb}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {group.items.map((s) => (
          <Chip key={s} variant={exploringVisual ? "warm" : "default"}>
            {s}
          </Chip>
        ))}
      </div>
    </div>
  );
}
