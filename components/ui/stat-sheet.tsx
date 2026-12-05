import * as React from "react"

import { cn } from "@/lib/utils"

type StatSheetStat = {
  label: string
  value: number
  max?: number
  /** Shown instead of the number, e.g. "Pro". */
  display?: React.ReactNode
  /** Temporary boost (+) or penalty (−) shown on top of the bar. */
  delta?: number
  tone?: "primary" | "secondary" | "accent" | "health" | "armor"
}

/**
 * A character / vehicle / skill sheet: labelled stats as slanted segmented bars.
 * New component — not part of stock shadcn/ui.
 */
function StatSheet({
  stats,
  segments = 10,
  title,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & { stats: StatSheetStat[]; segments?: number; title?: React.ReactNode }) {
  const tone = { primary: "bg-primary", secondary: "bg-secondary", accent: "bg-accent", health: "bg-health", armor: "bg-armor" }
  return (
    <div data-slot="stat-sheet" className={cn("grid gap-3 rounded-xl border-2 border-input bg-card p-5", className)} {...props}>
      {title && <p className="font-display text-2xl uppercase leading-none tracking-[0.05em]">{title}</p>}
      <dl className="grid gap-3">
        {stats.map((s) => {
          const max = s.max ?? 100
          const filled = Math.round((Math.max(0, Math.min(max, s.value)) / max) * segments)
          const boosted = s.delta ? Math.round((Math.max(0, Math.min(max, s.value + s.delta)) / max) * segments) : filled
          return (
            <div key={s.label} className="grid grid-cols-[minmax(6rem,auto)_1fr_auto] items-center gap-3">
              <dt className="font-display text-base uppercase tracking-[0.08em] text-muted-foreground">{s.label}</dt>
              <dd className="flex gap-1" role="meter" aria-label={s.label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={s.value}>
                {Array.from({ length: segments }, (_, i) => {
                  const on = i < filled
                  const plus = !on && i < boosted
                  const minus = on && s.delta !== undefined && s.delta < 0 && i >= boosted
                  return (
                    <span
                      key={i}
                      aria-hidden
                      className={cn(
                        "h-3 flex-1 -skew-x-12 rounded-[2px]",
                        minus ? "bg-destructive/70" : on ? tone[s.tone ?? "primary"] : plus ? "bg-health/60 [background-image:repeating-linear-gradient(90deg,transparent_0_2px,var(--card)_2px_4px)]" : "bg-muted"
                      )}
                    />
                  )
                })}
              </dd>
              <span className="min-w-12 text-right font-mono text-sm tabular-nums">
                {s.display ?? s.value}
                {s.delta ? <span className={cn("ml-1 text-xs", s.delta > 0 ? "text-health" : "text-destructive")}>{s.delta > 0 ? `+${s.delta}` : s.delta}</span> : null}
              </span>
            </div>
          )
        })}
      </dl>
    </div>
  )
}

export { StatSheet }
export type { StatSheetStat }
