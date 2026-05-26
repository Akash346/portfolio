import { cn } from "@/lib/utils";

export function Chip({
  children,
  variant = "default",
  className,
}: {
  children: React.ReactNode;
  variant?: "default" | "accent" | "warm" | "ghost";
  className?: string;
}) {
  const variants: Record<string, string> = {
    default:
      "border border-border bg-surface text-text-muted",
    accent:
      "border border-accent/30 bg-accent/10 text-accent-2",
    warm:
      "border border-accent-warm/30 bg-accent-warm/10 text-accent-warm",
    ghost:
      "border border-border/60 bg-transparent text-text-muted",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 font-mono text-[11px] tracking-wide",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
