
import { cva } from "class-variance-authority";

// Utility function to generate design system variations
export const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "underline-offset-4 hover:underline text-primary",
      },
      size: {
        default: "h-10 py-2 px-4",
        sm: "h-9 px-3 rounded-md",
        lg: "h-11 px-8 rounded-md",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

// Card variants for different use cases
export const cardVariants = cva(
  "rounded-lg border bg-card text-card-foreground shadow-sm",
  {
    variants: {
      variant: {
        default: "",
        primary: "border-primary/20 bg-primary/5",
        destructive: "border-destructive/20 bg-destructive/5",
        success: "border-green-500/20 bg-green-500/5",
        warning: "border-yellow-500/20 bg-yellow-500/5",
        info: "border-blue-500/20 bg-blue-500/5",
      }
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

// Sidebar item variants
export const sidebarItemVariants = cva(
  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all",
  {
    variants: {
      variant: {
        default: "hover:text-primary",
        nested: "pl-6 hover:text-primary",
      },
      active: {
        true: "bg-primary/10 text-primary",
        false: "text-muted-foreground",
      }
    },
    defaultVariants: {
      variant: "default",
      active: false,
    },
  }
);

// Badge variants
export const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/80",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground border",
        success: "bg-green-500/10 text-green-500 border border-green-500/20",
        warning: "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20",
        info: "bg-blue-500/10 text-blue-500 border border-blue-500/20",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

// Animation utility classes
export const animations = {
  fadeIn: "animate-fade-in",
  slideInLeft: "animate-slide-in-left",
  slideInRight: "animate-slide-in-right",
  pulse: "animate-pulse",
  spin: "animate-spin",
  ping: "animate-ping",
  bounce: "animate-bounce",
};
