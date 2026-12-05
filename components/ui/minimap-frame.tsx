import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const frameVariants = cva(
  "relative isolate shrink-0 overflow-hidden border-2 border-secondary bg-muted shadow-glow-secondary",
  {
    variants: {
      shape: {
        circle: "rounded-full",
        square: "rounded-xl",
      },
      size: {
        sm: "size-32",
        default: "size-44",
        lg: "size-60",
      },
    },
    defaultVariants: { shape: "circle", size: "default" },
  }
)

/**
 * HUD minimap container: neon edge, compass "N" that orbits with `heading`,
 * and a player arrow in the centre. Put your map (img, canvas, tiles) in `children`;
 * without children it shows a placeholder street grid.
 * New component — not part of stock shadcn/ui.
 */
function MinimapFrame({
  heading = 0,
  label = "Minimap",
  shape,
  size,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof frameVariants> & {
    /** Player heading in degrees, 0 = north. Rotates the compass marker. */
    heading?: number
    label?: string
  }) {
  return (
    <div
      data-slot="minimap-frame"
      role="img"
      aria-label={`${label}, heading ${Math.round(((heading % 360) + 360) % 360)}°`}
      className={cn(frameVariants({ shape, size }), className)}
      {...props}
    >
      <div className="absolute inset-0 -z-10">
        {children ?? (
          <div
            aria-hidden
            className="size-full bg-[linear-gradient(var(--border)_2px,transparent_2px),linear-gradient(90deg,var(--border)_2px,transparent_2px)] bg-[size:28px_28px] bg-[position:-1px_-1px]"
          />
        )}
      </div>

      {/* compass ring: N sits on the edge and orbits opposite to the heading */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-1.5"
        style={{ transform: `rotate(${-heading}deg)` }}
      >
        <span
          className="absolute left-1/2 top-0 grid size-6 -translate-x-1/2 place-items-center rounded-full bg-background font-display text-sm leading-none text-secondary ring-1 ring-secondary"
          style={{ transform: `translateX(-50%) rotate(${heading}deg)` }}
        >
          N
        </span>
      </div>

      {/* player arrow, always points up */}
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="absolute left-1/2 top-1/2 size-6 -translate-x-1/2 -translate-y-1/2 fill-primary stroke-background drop-shadow-[0_0_6px_var(--primary)]"
        strokeWidth={2}
        strokeLinejoin="round"
      >
        <path d="M12 3l7 17-7-4-7 4z" />
      </svg>
    </div>
  )
}

export { MinimapFrame, frameVariants as minimapFrameVariants }
