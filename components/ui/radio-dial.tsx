"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type RadioStation = { id: string; name: string; frequency: number; genre?: string; nowPlaying?: React.ReactNode }

/**
 * A car-radio tuner: a frequency band with the needle on the current station, the station
 * name and what's playing. Arrow keys or the buttons change station.
 * New component — not part of stock shadcn/ui.
 */
function RadioDial({
  stations,
  value: valueProp,
  defaultValue,
  onValueChange,
  min = 87.5,
  max = 108,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & {
  stations: RadioStation[]
  value?: string
  defaultValue?: string
  onValueChange?: (id: string) => void
  min?: number
  max?: number
}) {
  const sorted = React.useMemo(() => [...stations].sort((a, b) => a.frequency - b.frequency), [stations])
  const [inner, setInner] = React.useState(defaultValue ?? sorted[0]?.id)
  const value = valueProp ?? inner
  const idx = Math.max(0, sorted.findIndex((s) => s.id === value))
  const cur = sorted[idx]
  const pos = (f: number) => ((f - min) / (max - min)) * 100

  const go = (d: 1 | -1) => {
    const next = sorted[(idx + d + sorted.length) % sorted.length]
    if (valueProp === undefined) setInner(next.id)
    onValueChange?.(next.id)
  }
  const btn =
    "grid size-9 shrink-0 place-items-center rounded-md border-2 border-input text-foreground outline-none transition-colors hover:border-secondary hover:text-secondary focus-visible:ring-2 focus-visible:ring-ring"

  return (
    <div data-slot="radio-dial" className={cn("grid w-full max-w-md gap-4 rounded-xl border-2 border-input bg-card p-4", className)} {...props}>
      <div className="flex items-center gap-3">
        <span aria-hidden className="grid size-12 shrink-0 -rotate-3 place-items-center rounded-lg bg-sunset font-display text-xl text-on-sunset shadow-[3px_3px_0_var(--foreground)]">
          {cur?.name.replace(/[^A-Za-z0-9 ]/g, "").split(/\s+/).map((w) => w[0]).slice(0, 2).join("")}
        </span>
        <div className="grid min-w-0 flex-1 leading-tight" aria-live="polite">
          <span className="truncate font-display text-2xl uppercase tracking-[0.04em]">{cur?.name}</span>
          <span className="truncate text-xs text-muted-foreground">
            <span className="font-mono text-secondary">{cur?.frequency.toFixed(1)} FM</span>
            {cur?.genre ? ` · ${cur.genre}` : ""}
          </span>
        </div>
      </div>
      <div
        role="slider"
        tabIndex={0}
        aria-label="Radio station"
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={cur?.frequency}
        aria-valuetext={cur ? `${cur.name}, ${cur.frequency} FM` : undefined}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowUp") {
            e.preventDefault()
            go(1)
          } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
            e.preventDefault()
            go(-1)
          }
        }}
        className="relative h-12 overflow-hidden rounded-md bg-background outline-none ring-offset-2 ring-offset-card focus-visible:ring-2 focus-visible:ring-ring"
      >
        <div aria-hidden className="absolute inset-x-2 bottom-0 top-2 [background-image:repeating-linear-gradient(90deg,var(--muted-foreground)_0_1px,transparent_1px_8px)] opacity-40 [mask-image:linear-gradient(transparent,black)]" />
        {sorted.map((s) => (
          <span
            key={s.id}
            aria-hidden
            className={cn("absolute top-1 -translate-x-1/2 font-mono text-[9px]", s.id === cur?.id ? "text-primary" : "text-muted-foreground")}
            style={{ left: `calc(0.5rem + (100% - 1rem) * ${pos(s.frequency) / 100})` }}
          >
            {s.frequency.toFixed(1)}
          </span>
        ))}
        <span
          aria-hidden
          className="absolute bottom-0 top-3 w-0.5 -translate-x-1/2 bg-primary shadow-[0_0_10px_var(--primary)] transition-[left] duration-300 ease-out"
          style={{ left: `calc(0.5rem + (100% - 1rem) * ${cur ? pos(cur.frequency) / 100 : 0})` }}
        />
      </div>
      <div className="flex items-center gap-3">
        <button type="button" onClick={() => go(-1)} aria-label="Previous station" className={btn}>
          <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden><path d="M6 5h2v14H6zM20 5v14L9 12z" /></svg>
        </button>
        <div className="min-w-0 flex-1 text-center">
          <p className="font-display text-xs uppercase tracking-[0.14em] text-muted-foreground">Now playing</p>
          <p className="truncate text-sm">{cur?.nowPlaying ?? "—"}</p>
        </div>
        <button type="button" onClick={() => go(1)} aria-label="Next station" className={btn}>
          <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden><path d="M16 5h2v14h-2zM4 5v14l11-7z" /></svg>
        </button>
      </div>
    </div>
  )
}

export { RadioDial }
export type { RadioStation }
