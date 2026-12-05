import * as React from "react"

import { cn } from "@/lib/utils"

const STAR =
  "M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"

/**
 * A row of stars showing a 0–max level (alert level, difficulty, rating).
 * New component — not part of stock shadcn/ui.
 */
function HeatMeter({
  level,
  max = 5,
  pulsing = false,
  label = "Heat level",
  className,
  ...props
}: React.ComponentProps<"div"> & {
  level: number
  max?: number
  /** Blink the lit stars, e.g. while the level is about to drop. */
  pulsing?: boolean
  label?: string
}) {
  const lit = Math.max(0, Math.min(max, Math.round(level)))
  return (
    <div
      data-slot="heat-meter"
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={lit}
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    >
      {Array.from({ length: max }, (_, i) => {
        const on = i < lit
        return (
          <svg
            key={i}
            viewBox="0 0 24 24"
            aria-hidden
            className={cn(
              "size-6",
              on
                ? "fill-sunset-gold stroke-on-sunset drop-shadow-[0_0_6px_var(--sunset-gold)]"
                : "fill-transparent stroke-input",
              on && pulsing && "animate-heat-pulse"
            )}
            strokeWidth={1.5}
            strokeLinejoin="round"
          >
            <path d={STAR} />
          </svg>
        )
      })}
    </div>
  )
}

export { HeatMeter }
