import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "bg-accent text-white hover:bg-accent/90 focus-visible:bg-accent/90 shadow-sm shadow-accent/30",
  secondary:
    "border border-border bg-surface text-text-main hover:border-accent-2 hover:text-text-main",
  ghost:
    "text-text-muted hover:text-text-main hover:bg-surface",
};

type ButtonProps = {
  href?: string;
  external?: boolean;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
};

export function Button({
  href,
  external,
  variant = "primary",
  className,
  children,
  ariaLabel,
}: ButtonProps) {
  const cls = cn(
    "inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-colors",
    styles[variant],
    className
  );

  if (!href) {
    return (
      <button className={cls} aria-label={ariaLabel}>
        {children}
      </button>
    );
  }

  if (external) {
    return (
      <a
        href={href}
        className={cls}
        target="_blank"
        rel="noreferrer"
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
