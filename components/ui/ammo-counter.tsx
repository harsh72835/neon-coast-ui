import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Clip / reserve readout with a row of rounds. Turns red and pulses when the clip runs low.
 * New component — not part of stock shadcn/ui.
 */
function AmmoCounter({
  clip,
  clipSize,
  reserve,
  weapon,
  icon,
  reloading = false,
  lowAt = 0.25,
  showRounds = true,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  clip: number
  clipSize: number
  /** Rounds left outside the clip. Pass Infinity for unlimited. */
  reserve?: number
  weapon?: React.ReactNode
  icon?: React.ReactNode
  reloading?: boolean
  /** Fraction of the clip that counts as low. */
  lowAt?: number
  /** Draw one pip per round (hidden automatically above 40). */
  showRounds?: boolean
}) {
  const low = !reloading && clip <= Math.ceil(clipSize * lowAt)
  const empty = clip === 0
  const pips = showRounds && clipSize <= 40
  return (
    <div
      data-slot="ammo-counter"
      data-low={low || undefined}
      role="status"
      aria-label={`${typeof weapon === "string" ? `${weapon}: ` : ""}${reloading ? "reloading" : `${clip} of ${clipSize} in clip`}${reserve !== undefined ? `, ${reserve === Infinity ? "unlimited" : reserve} in reserve` : ""}`}
      className={cn("inline-grid min-w-56 gap-2 rounded-lg border-2 border-input bg-card/90 px-4 py-3", low && "border-destructive", className)}
      {...props}
    >
      {(weapon || icon) && (
        <div aria-hidden className="flex items-center justify-between gap-3">
          {weapon && <span className="font-display text-base uppercase tracking-[0.1em] text-muted-foreground">{weapon}</span>}
          {icon && <span className="text-foreground [&_svg]:h-6 [&_svg]:w-auto">{icon}</span>}
        </div>
      )}
      <div aria-hidden className="flex items-baseline gap-2 font-mono font-bold leading-none tabular-nums">
        {reloading ? (
          <span className="animate-pulse font-display text-3xl font-normal uppercase tracking-[0.08em] text-secondary">Reloading</span>
        ) : (
          <>
            <span className={cn("text-4xl", low && "animate-heat-pulse text-destructive", empty && "text-destructive")}>{String(clip).padStart(2, "0")}</span>
            <span className="text-lg text-muted-foreground">/</span>
            <span className="text-xl text-muted-foreground">{reserve === undefined ? clipSize : reserve === Infinity ? "∞" : reserve}</span>
          </>
        )}
      </div>
      {pips && (
        <div aria-hidden className="flex flex-wrap gap-[3px]">
          {Array.from({ length: clipSize }, (_, i) => (
            <span
              key={i}
              className={cn(
                "h-3 w-1.5 rounded-t-full transition-colors",
                reloading ? "bg-input/50" : i < clip ? (low ? "bg-destructive" : "bg-sunset-gold") : "bg-input/40"
              )}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export { AmmoCounter }
