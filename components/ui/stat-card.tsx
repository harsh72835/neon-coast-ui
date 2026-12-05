import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * A KPI tile: label, big mono value, change vs. last period and an optional sparkline.
 * New component — not part of stock shadcn/ui.
 */
function StatCard({
  label,
  value,
  delta,
  deltaLabel = "vs last period",
  trend,
  icon,
  tone = "primary",
  invertDelta = false,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label: React.ReactNode
  value: React.ReactNode
  /** Percent change. Positive is good unless `invertDelta` (e.g. for costs or errors). */
  delta?: number
  deltaLabel?: string
  /** Values for the sparkline, oldest first. */
  trend?: number[]
  icon?: React.ReactNode
  tone?: "primary" | "secondary" | "accent" | "health" | "armor"
  invertDelta?: boolean
}) {
  const good = delta === undefined ? null : invertDelta ? delta <= 0 : delta >= 0
  return (
    <div
      data-slot="stat-card"
      className={cn("relative flex flex-col gap-3 overflow-hidden rounded-xl border-2 border-border bg-card p-5", className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="font-display text-lg uppercase leading-none tracking-[0.08em] text-muted-foreground">{label}</p>
        {icon && (
          <span aria-hidden className="grid size-8 place-items-center rounded-md bg-muted text-foreground [&_svg]:size-4">
            {icon}
          </span>
        )}
      </div>
      <p className="font-mono text-3xl font-bold leading-none tracking-tight tabular-nums">{value}</p>
      {delta !== undefined && (
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <span
            className={cn(
              "inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 font-mono font-bold",
              good ? "bg-health/15 text-health" : "bg-destructive/15 text-destructive"
            )}
          >
            <svg viewBox="0 0 24 24" aria-hidden className={cn("size-3", delta < 0 && "rotate-180")} fill="currentColor">
              <path d="M12 5l7 9H5z" />
            </svg>
            {Math.abs(delta)}%
            <span className="sr-only">{delta >= 0 ? "up" : "down"}</span>
          </span>
          {deltaLabel}
        </p>
      )}
      {trend && trend.length > 1 && <Sparkline values={trend} tone={tone} className="-mx-5 -mb-5 mt-1 h-14 w-[calc(100%+2.5rem)]" />}
    </div>
  )
}

/** A tiny area chart. Decorative: put the real numbers in text next to it. */
function Sparkline({
  values,
  tone = "primary",
  className,
  ...props
}: Omit<React.ComponentProps<"svg">, "values"> & { values: number[]; tone?: "primary" | "secondary" | "accent" | "health" | "armor" }) {
  const id = React.useId()
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const pts = values.map((v, i) => [(i / (values.length - 1)) * 100, 36 - ((v - min) / span) * 30])
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(2)},${y.toFixed(2)}`).join(" ")
  return (
    <svg
      data-slot="sparkline"
      viewBox="0 0 100 40"
      preserveAspectRatio="none"
      aria-hidden
      className={cn("block", className)}
      style={{ color: `var(--${tone})` }}
      {...props}
    >
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity={0.35} />
          <stop offset="100%" stopColor="currentColor" stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={`${line} L100,40 L0,40 Z`} fill={`url(#${id})`} />
      <path d={line} fill="none" stroke="currentColor" strokeWidth={2} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
    </svg>
  )
}

export { StatCard, Sparkline }
