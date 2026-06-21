import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Reusable Button component with multiple variants.
 */
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'glass';
  size?: 'sm' | 'md' | 'lg' | 'icon';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants = {
      primary: "bg-primary text-white hover:bg-emerald shadow-lg shadow-primary/10",
      secondary: "bg-secondary text-foreground hover:bg-accent hover:text-accent-foreground",
      outline: "border border-border bg-transparent hover:bg-accent hover:text-accent-foreground",
      ghost: "bg-transparent hover:bg-accent hover:text-accent-foreground",
      destructive: "bg-destructive text-white hover:bg-destructive/90",
      glass: "glass-card hover:glass-card-hover",
    };

    const sizes = {
      sm: "h-9 px-3 text-xs rounded-lg",
      md: "h-11 px-5 py-2.5 text-sm rounded-xl",
      lg: "h-14 px-10 text-lg rounded-2xl",
      icon: "h-10 w-10 p-2 rounded-xl flex items-center justify-center",
    };

    return (
      <button
        className={cn(
          "inline-flex items-center justify-center font-bold transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:ring-2 focus:ring-primary",
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
