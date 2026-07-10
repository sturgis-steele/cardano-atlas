import * as React from "react";
import { cn } from "@/lib/utils";

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  tone?: "default" | "blue" | "green" | "amber" | "muted";
};

const tones = {
  default: "border-primary/30 bg-primary/10 text-primary",
  blue: "border-sky-400/30 bg-sky-400/10 text-sky-300 dark:text-sky-200",
  green: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300 dark:text-emerald-200",
  amber: "border-amber-400/30 bg-amber-400/10 text-amber-700 dark:text-amber-200",
  muted: "border-border bg-muted text-muted-foreground"
};

export function Badge({ className, tone = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center rounded-full border px-2.5 text-xs font-medium",
        tones[tone],
        className
      )}
      {...props}
    />
  );
}
