import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Primitive Badge component for status and markers.
 */
export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'destructive' | 'gold';
}

function Badge({ className, variant = 'primary', ...props }: BadgeProps) {
  const variants = {
    primary: "bg-primary text-white border-transparent",
    secondary: "bg-secondary text-foreground border-transparent",
    outline: "text-foreground border-border",
    destructive: "bg-destructive text-white border-transparent",
    gold: "bg-gold/20 text-gold border-gold/30",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold transition-colors uppercase tracking-widest",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}

export { Badge };
