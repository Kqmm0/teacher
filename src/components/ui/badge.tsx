import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "success" | "warning" | "locked" | "accent" | "outline";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-surface-alt text-foreground/70",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  locked: "bg-gray-100 text-locked",
  accent: "bg-accent-soft text-accent",
  outline: "border border-border bg-transparent text-muted",
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
