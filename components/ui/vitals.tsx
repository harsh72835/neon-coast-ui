import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Health and armor as two arcs around a centre (portrait, minimap or icon).
 * Health turns red and pulses when low. New component — not part of stock shadcn/ui.
 */
function Vitals({
  health,
  armor,
  max = 100,
  lowAt = 0.25,
  size = 120,
  children,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  health: number
  armor?: number
  max?: number
  lowAt?: number
  size?: number
}) {
  const h = Math.max(0, Math.min(1, health / max))
  const a = armor === undefined ? undefined : Math.max(0, Math.min(1, armor / max))
  const low = h <= lowAt
  // Two half rings that fill upward from the bottom: health on the left, armor on the right.
  const G = 8 // degrees of gap at top and bottom
  const pt = (deg: number) => {
    const r = (deg * Math.PI) / 180
    return `${(50 + 44 * Math.cos(r)).toFixed(2)} ${(50 + 44 * Math.sin(r)).toFixed(2)}`
  }
  // SVG angles: 90° = bottom, 180° = left, 270° = top. Left side runs 90→270 clockwise.
  const left = (f: number) => `M${pt(90 + G)} A44 44 0 0 1 ${pt(90 + G + (180 - 2 * G) * f)}`
  const right = (f: number) => `M${pt(90 - G)} A44 44 0 0 0 ${pt(90 - G - (180 - 2 * G) * f)}`
  return (
    <div
      data-slot="vitals"
      className={cn("relative inline-grid place-items-center", className)}
      style={{ width: size, height: size }}
      role="group"
      aria-label={`Health ${Math.round(health)} of ${max}${armor !== undefined ? `, armor ${Math.round(armor)} of ${max}` : ""}`}
      {...props}
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible" aria-hidden>
        <path d={left(1)} fill="none" strokeWidth="7" strokeLinecap="round" className="stroke-muted" />
        {h > 0 && (
          <path
            d={left(h)}
            fill="none"
            strokeWidth="7"
            strokeLinecap="round"
            className={cn(low ? "stroke-destructive animate-heat-pulse" : "stroke-health")}
            style={{ filter: `drop-shadow(0 0 4px var(${low ? "--destructive" : "--health"}))` }}
          />
        )}
        {a !== undefined && (
          <>
            <path d={right(1)} fill="none" strokeWidth="7" strokeLinecap="round" className="stroke-muted" />
            {a > 0 && <path d={right(a)} fill="none" strokeWidth="7" strokeLinecap="round" className="stroke-armor" style={{ filter: "drop-shadow(0 0 4px var(--armor))" }} />}
          </>
        )}
      </svg>
      <div className="relative grid size-[72%] place-items-center overflow-hidden rounded-full border-2 border-input bg-card">
        {children ?? (
          <span className="grid justify-items-center leading-none" aria-hidden>
            <span className={cn("font-mono text-xl font-bold tabular-nums", low ? "text-destructive" : "text-health")} style={{ fontSize: size / 5.5 }}>
              {Math.round(health)}
            </span>
            {armor !== undefined && <span className="mt-1 font-mono text-[10px] text-armor">AR {Math.round(armor)}</span>}
          </span>
        )}
      </div>
    </div>
  )
}

export { Vitals }
