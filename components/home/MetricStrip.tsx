import { headlineMetrics } from "@/data/metrics";

export function MetricStrip() {
  return (
    <section
      aria-labelledby="metrics-heading"
      className="border-b border-border/60 bg-surface/30"
    >
      <h2 id="metrics-heading" className="sr-only">
        Headline metrics
      </h2>
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden bg-border/60 sm:grid-cols-4">
        {headlineMetrics.map((m) => (
          <div
            key={m.value + m.label}
            className="bg-background px-5 py-6"
          >
            <p className="text-lg font-semibold tracking-tight text-text-main sm:text-xl">
              {m.value}
            </p>
            <p className="mt-1 text-[13px] text-text-muted">{m.label}</p>
            <p className="mt-1 text-[11px] text-text-muted/80 font-mono">{m.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
