"use client"

import * as React from "react"
import * as ProgressPrimitive from "@radix-ui/react-progress"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const indicatorVariants = cva("h-full w-full flex-1 transition-transform duration-300", {
  variants: {
    tone: {
      default: "bg-primary",
      health: "bg-health",
      armor: "bg-armor",
      sunset: "bg-sunset",
    },
  },
  defaultVariants: { tone: "default" },
})

function Progress({
  className,
  value,
  tone,
  segmented = false,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root> &
  VariantProps<typeof indicatorVariants> & {
    /** Splits the bar into HUD-style cells. */
    segmented?: boolean
  }) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={value}
      className={cn(
        "relative h-2.5 w-full -skew-x-12 overflow-hidden rounded-sm bg-muted",
        className
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={indicatorVariants({ tone })}
        style={{ transform: `translateX(-${100 - (value ?? 0)}%)` }}
      />
      {segmented && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent_0,transparent_calc(10%-2px),var(--background)_calc(10%-2px),var(--background)_10%)]"
        />
      )}
    </ProgressPrimitive.Root>
  )
}

export { Progress }
