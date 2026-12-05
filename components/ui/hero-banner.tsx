import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * The top section of a landing page: dusk sky, striped sunset sun and a perspective grid.
 * Compose with the parts below. New component — not part of stock shadcn/ui.
 */
const heroBannerVariants = cva("relative isolate overflow-hidden", {
  variants: {
    backdrop: {
      sunset: "",
      grid: "",
      plain: "",
    },
    align: {
      left: "",
      center: "text-center",
    },
  },
  defaultVariants: { backdrop: "sunset", align: "left" },
})

const SUN_MASK =
  "linear-gradient(#000 0 50%,transparent 50% 54%,#000 54% 65%,transparent 65% 70%,#000 70% 79%,transparent 79% 86%,#000 86% 92%,transparent 92%)"

function HeroBanner({
  className,
  backdrop = "sunset",
  align = "left",
  children,
  ...props
}: React.ComponentProps<"section"> & VariantProps<typeof heroBannerVariants>) {
  return (
    <section data-slot="hero-banner" data-align={align} className={cn(heroBannerVariants({ backdrop, align }), "border-b border-border", className)} {...props}>
      {backdrop !== "plain" && (
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-dusk opacity-35" />
          {backdrop === "sunset" && (
            <div
              className={cn(
                "absolute aspect-[2/1] rounded-t-full bg-sunset",
                align === "center"
                  ? "bottom-[30%] left-1/2 w-[min(90vw,720px)] -translate-x-1/2 opacity-25"
                  : "bottom-[38%] right-[4%] hidden w-[min(42vw,520px)] opacity-90 lg:block"
              )}
              style={{ maskImage: SUN_MASK, WebkitMaskImage: SUN_MASK }}
            />
          )}
          <div
            className="absolute inset-x-0 bottom-0 h-[42%] origin-bottom opacity-30 [background-image:linear-gradient(var(--primary)_1px,transparent_1px),linear-gradient(90deg,var(--primary)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_top,black,transparent)] [transform:perspective(420px)_rotateX(58deg)]"
          />
        </div>
      )}
      <div className={cn("relative mx-auto grid max-w-6xl gap-6 px-6 py-20 sm:py-28", align === "center" && "justify-items-center")}>{children}</div>
    </section>
  )
}

function HeroBannerEyebrow({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="hero-banner-eyebrow"
      className={cn(
        "inline-flex w-fit -rotate-2 items-center gap-2 rounded-md border-2 border-foreground bg-primary px-3 py-1 font-display text-base uppercase tracking-[0.08em] text-primary-foreground shadow-[3px_3px_0_var(--foreground)]",
        className
      )}
      {...props}
    />
  )
}

function HeroBannerTitle({ className, ...props }: React.ComponentProps<"h1">) {
  return (
    <h1
      data-slot="hero-banner-title"
      className={cn("max-w-4xl font-display text-6xl uppercase leading-[0.88] tracking-[0.02em] [text-shadow:0_2px_24px_var(--background)] sm:text-8xl [&_em]:not-italic [&_em]:text-sunset [&_em]:[text-shadow:none]", className)}
      {...props}
    />
  )
}

function HeroBannerDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="hero-banner-description" className={cn("max-w-xl text-lg leading-8 text-muted-foreground", className)} {...props} />
}

function HeroBannerActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="hero-banner-actions" className={cn("flex flex-wrap gap-3 pt-2", className)} {...props} />
}

export { HeroBanner, HeroBannerEyebrow, HeroBannerTitle, HeroBannerDescription, HeroBannerActions, heroBannerVariants }
