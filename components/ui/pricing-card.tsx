import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * A plan card for pricing pages. `featured` gives the sunset border and a ribbon.
 * New component — not part of stock shadcn/ui.
 */
const pricingCardVariants = cva(
  "relative flex flex-col gap-6 rounded-xl p-6 text-card-foreground sm:p-7",
  {
    variants: {
      variant: {
        default: "border-2 border-border bg-card",
        featured: "border-sunset bg-card shadow-[0_24px_60px_-28px_var(--sunset-pink)]",
        neon: "border-2 border-secondary bg-card shadow-glow-secondary",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

function PricingCard({
  className,
  variant,
  ribbon,
  children,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof pricingCardVariants> & {
    /** Small tilted label on the top edge, e.g. "Most popular". */
    ribbon?: React.ReactNode
  }) {
  return (
    <div data-slot="pricing-card" data-variant={variant ?? "default"} className={cn(pricingCardVariants({ variant }), className)} {...props}>
      {ribbon && (
        <span className="absolute -top-3.5 right-5 -rotate-3 rounded-md border-2 border-foreground bg-sunset px-2.5 py-0.5 font-display text-sm uppercase tracking-[0.08em] text-on-sunset shadow-[2px_2px_0_var(--foreground)]">
          {ribbon}
        </span>
      )}
      {children}
    </div>
  )
}

function PricingCardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="pricing-card-header" className={cn("grid gap-1.5", className)} {...props} />
}

function PricingCardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="pricing-card-title"
      className={cn("font-display text-2xl uppercase leading-none tracking-[0.06em] text-secondary", className)}
      {...props}
    />
  )
}

function PricingCardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="pricing-card-description" className={cn("min-h-10 text-sm text-muted-foreground", className)} {...props} />
}

function PricingCardPrice({
  amount,
  currency = "$",
  period,
  className,
  ...props
}: React.ComponentProps<"p"> & { amount: React.ReactNode; currency?: string; period?: string }) {
  return (
    <p data-slot="pricing-card-price" className={cn("flex items-end gap-1", className)} {...props}>
      <span className="self-start pt-2 font-display text-2xl text-muted-foreground">{currency}</span>
      <span className="font-display text-6xl leading-[0.85] tracking-[0.01em]">{amount}</span>
      {period && <span className="pb-1 font-mono text-xs text-muted-foreground">/{period}</span>}
    </p>
  )
}

function PricingCardFeatures({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="pricing-card-features" className={cn("grid gap-2.5 text-sm", className)} {...props} />
}

function PricingCardFeature({
  included = true,
  className,
  children,
  ...props
}: React.ComponentProps<"li"> & { included?: boolean }) {
  return (
    <li
      data-slot="pricing-card-feature"
      data-included={included}
      className={cn("flex items-start gap-2.5", !included && "text-muted-foreground line-through decoration-muted-foreground/50", className)}
      {...props}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className={cn("mt-0.5 size-4 shrink-0", included ? "text-secondary" : "text-muted-foreground")}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {included ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <path d="M6 6l12 12M18 6L6 18" />}
      </svg>
      <span>
        {children}
        {!included && <span className="sr-only"> (not included)</span>}
      </span>
    </li>
  )
}

function PricingCardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="pricing-card-footer" className={cn("mt-auto grid gap-2", className)} {...props} />
}

export {
  PricingCard,
  PricingCardHeader,
  PricingCardTitle,
  PricingCardDescription,
  PricingCardPrice,
  PricingCardFeatures,
  PricingCardFeature,
  PricingCardFooter,
  pricingCardVariants,
}
