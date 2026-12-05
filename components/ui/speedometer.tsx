import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * An arc gauge for speed, RPM, boost or any 0–max reading, with a redline zone.
 * New component — not part of stock shadcn/ui.
 */
const START = 135 // degrees, measured clockwise from 3 o'clock
const SWEEP = 270

function polar(cx: number, cy: number, r: number, deg: number) {
  const a = (deg * Math.PI) / 180
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const
}
function arc(r: number, from: number, to: number) {
  const [x1, y1] = polar(100, 100, r, from)
  const [x2, y2] = polar(100, 100, r, to)
  return `M${x1.toFixed(2)} ${y1.toFixed(2)} A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`
}

function Speedometer({
  value,
  max = 200,
  unit = "MPH",
  redline = 0.85,
  ticks = 10,
  label,
  gear,
  size = 220,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  value: number
  max?: number
  unit?: string
  /** Fraction of the dial (0–1) where the red zone starts. Set 1 to hide it. */
  redline?: number
  /** Numbered major ticks. */
  ticks?: number
  /** Accessible name; defaults to "Speed". */
  label?: string
  /** Small readout under the number, e.g. "4" or "N". */
  gear?: React.ReactNode
  size?: number
}) {
  const id = React.useId()
  const v = Math.max(0, Math.min(max, value))
  const f = v / max
  const valueDeg = START + SWEEP * f
  const inRed = f >= redline
  return (
    <div
      data-slot="speedometer"
      role="meter"
      aria-label={label ?? "Speed"}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={Math.round(v)}
      aria-valuetext={`${Math.round(v)} ${unit}`}
      className={cn("relative inline-grid place-items-center", className)}
      style={{ width: size, height: size }}
      {...props}
    >
      <svg viewBox="0 0 200 200" className="absolute inset-0 size-full overflow-visible" aria-hidden>
        <defs>
          <linearGradient id={`${id}g`} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--sunset-gold)" />
            <stop offset="55%" stopColor="var(--sunset-orange)" />
            <stop offset="100%" stopColor="var(--sunset-pink)" />
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" r="96" className="fill-card stroke-input" strokeWidth="2" />
        <path d={arc(80, START, START + SWEEP)} className="fill-none stroke-muted" strokeWidth="10" strokeLinecap="round" />
        {redline < 1 && (
          <path d={arc(80, START + SWEEP * redline, START + SWEEP)} className="fill-none stroke-destructive/40" strokeWidth="10" strokeLinecap="round" />
        )}
        {f > 0 && (
          <path
            d={arc(80, START, valueDeg)}
            fill="none"
            stroke={`url(#${id}g)`}
            strokeWidth="10"
            strokeLinecap="round"
            style={{ filter: "drop-shadow(0 0 6px var(--sunset-pink))", transition: "d 160ms linear" }}
          />
        )}
        {Array.from({ length: ticks * 2 + 1 }, (_, i) => {
          const t = i / (ticks * 2)
          const major = i % 2 === 0
          const deg = START + SWEEP * t
          const [x1, y1] = polar(100, 100, 66, deg)
          const [x2, y2] = polar(100, 100, major ? 58 : 62, deg)
          const [tx, ty] = polar(100, 100, 46, deg)
          return (
            <g key={i}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={major ? 2 : 1} className={t >= redline ? "stroke-destructive" : "stroke-muted-foreground"} />
              {major && (
                <text x={tx} y={ty} textAnchor="middle" dominantBaseline="central" className={cn("font-mono text-[9px]", t >= redline ? "fill-destructive" : "fill-muted-foreground")}>
                  {Math.round(max * t)}
                </text>
              )}
            </g>
          )
        })}
        {(() => {
          const [nx, ny] = polar(100, 100, 74, valueDeg)
          return <line x1="100" y1="100" x2={nx} y2={ny} strokeWidth="3" strokeLinecap="round" className="stroke-foreground" style={{ transition: "all 160ms linear" }} />
        })()}
        <circle cx="100" cy="100" r="6" className="fill-primary" />
      </svg>
      <div className="absolute inset-x-0 bottom-[6%] grid justify-items-center leading-none" aria-hidden>
        <span className={cn("font-mono font-bold tabular-nums tracking-tight", inRed && "text-destructive")} style={{ fontSize: size / 7 }}>
          {Number.isInteger(max) && max > 20 ? Math.round(v) : v.toFixed(1)}
        </span>
        <span className="mt-1 flex items-center gap-1.5 font-display text-xs uppercase tracking-[0.16em] text-secondary">
          {unit}
          {gear !== undefined && (
            <span className="grid h-5 min-w-5 place-items-center rounded border border-input bg-background px-1 font-display text-sm tracking-normal text-primary">{gear}</span>
          )}
        </span>
      </div>
    </div>
  )
}

export { Speedometer }
