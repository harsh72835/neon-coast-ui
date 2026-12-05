import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * A feature tile for landing pages: icon, title, short description.
 * New component — not part of stock shadcn/ui.
 */
const featureCardVariants = cva(
  "group/feature relative flex flex-col gap-4 rounded-xl p-6 text-card-foreground transition-[border-color,box-shadow,transform] outline-none focus-visible:ring-2 focus-visible:ring-ring",
  {
    variants: {
      variant: {
        default: "border-2 border-border bg-card",
        ghost: "border-2 border-transparent",
        neon: "border-2 border-border bg-card hover:border-secondary hover:shadow-glow-secondary",
      },
      interactive: {
        true: "hover:-translate-y-0.5 hover:border-primary hover:shadow-[0_0_0_1px_var(--primary),0_0_22px_color-mix(in_oklab,var(--primary)_40%,transparent)]",
        false: "",
      },
    },
    defaultVariants: { variant: "default", interactive: false },
  }
)

function FeatureCard({
  className,
  variant,
  interactive,
  asChild = false,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof featureCardVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "div"
  return <Comp data-slot="feature-card" className={cn(featureCardVariants({ variant, interactive: interactive ?? asChild }), className)} {...props} />
}

function FeatureCardIcon({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="feature-card-icon"
      aria-hidden
      className={cn(
        "grid size-12 -rotate-6 place-items-center rounded-lg bg-sunset text-on-sunset shadow-[3px_3px_0_var(--foreground)] transition-transform group-hover/feature:rotate-0 [&_svg]:size-6",
        className
      )}
      {...props}
    />
  )
}

function FeatureCardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return <h3 data-slot="feature-card-title" className={cn("font-display text-2xl uppercase leading-none tracking-[0.04em]", className)} {...props} />
}

function FeatureCardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="feature-card-description" className={cn("text-sm leading-6 text-muted-foreground", className)} {...props} />
}

function FeatureGrid({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="feature-grid" className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-3", className)} {...props} />
}

export { FeatureCard, FeatureCardIcon, FeatureCardTitle, FeatureCardDescription, FeatureGrid, featureCardVariants }
