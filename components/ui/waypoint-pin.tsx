import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * A map / world marker: a glowing pin with an icon, an optional label and distance.
 * Place it absolutely over a map or MinimapFrame; the tip sits on the point.
 * New component — not part of stock shadcn/ui.
 */
const waypointPinVariants = cva("", {
  variants: {
    tone: {
      waypoint: "[--nc-pin:var(--primary)]",
      objective: "[--nc-pin:var(--sunset-gold)]",
      friendly: "[--nc-pin:var(--secondary)]",
      danger: "[--nc-pin:var(--destructive)]",
      shop: "[--nc-pin:var(--health)]",
    },
  },
  defaultVariants: { tone: "waypoint" },
})

function WaypointPin({
  tone,
  icon,
  label,
  distance,
  pulse = false,
  size = 36,
  className,
  style,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> &
  VariantProps<typeof waypointPinVariants> & {
    icon?: React.ReactNode
    label?: React.ReactNode
    /** Already formatted, e.g. "320 m". */
    distance?: React.ReactNode
    /** Ripple at the tip, for the active destination. */
    pulse?: boolean
    size?: number
  }) {
  return (
    <div
      data-slot="waypoint-pin"
      className={cn(waypointPinVariants({ tone }), "pointer-events-auto inline-flex flex-col items-center", className)}
      style={style}
      {...props}
    >
      {(label || distance) && (
        <span className="mb-1 grid justify-items-center rounded-md bg-background/85 px-2 py-0.5 leading-tight shadow-[0_0_0_1px_var(--nc-pin)] backdrop-blur-sm">
          {label && <span className="font-display text-sm uppercase tracking-[0.06em] text-foreground">{label}</span>}
          {distance && <span className="font-mono text-[10px] text-muted-foreground">{distance}</span>}
        </span>
      )}
      <span className="relative" style={{ width: size, height: size * 1.25 }}>
        <svg viewBox="0 0 32 40" className="absolute inset-0 size-full drop-shadow-[0_0_8px_var(--nc-pin)]" aria-hidden>
          <path d="M16 39C16 39 3 24.5 3 15.5a13 13 0 0 1 26 0C29 24.5 16 39 16 39z" fill="var(--nc-pin)" stroke="var(--background)" strokeWidth="2" />
          <circle cx="16" cy="15.5" r="9" fill="var(--background)" opacity=".92" />
        </svg>
        <span aria-hidden className="absolute left-1/2 top-[38%] grid -translate-x-1/2 -translate-y-1/2 place-items-center text-[var(--nc-pin)] [&_svg]:size-[0.95em]" style={{ fontSize: size * 0.42 }}>
          {icon ?? <span className="block size-[0.45em] rounded-full bg-[var(--nc-pin)]" />}
        </span>
        {pulse && (
          <span aria-hidden className="absolute -bottom-1 left-1/2 size-4 -translate-x-1/2 rounded-full border-2 border-[var(--nc-pin)] animate-ping motion-reduce:hidden" />
        )}
      </span>
    </div>
  )
}

export { WaypointPin, waypointPinVariants }
