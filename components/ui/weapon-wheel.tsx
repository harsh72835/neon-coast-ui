"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type WeaponWheelItem = { id: string; label: string; icon?: React.ReactNode; detail?: React.ReactNode; disabled?: boolean }

function sector(i: number, n: number, rOut: number, rIn: number) {
  const gap = 1.2
  const a0 = ((360 / n) * i - 90 - 180 / n + gap / 2) * (Math.PI / 180)
  const a1 = ((360 / n) * (i + 1) - 90 - 180 / n - gap / 2) * (Math.PI / 180)
  const p = (r: number, a: number) => `${(100 + r * Math.cos(a)).toFixed(2)} ${(100 + r * Math.sin(a)).toFixed(2)}`
  const large = 360 / n - gap > 180 ? 1 : 0
  return `M${p(rOut, a0)} A${rOut} ${rOut} 0 ${large} 1 ${p(rOut, a1)} L${p(rIn, a1)} A${rIn} ${rIn} 0 ${large} 0 ${p(rIn, a0)} Z`
}

/**
 * A radial picker (weapons, emotes, quick actions). Click a slice or use the arrow keys;
 * the centre shows the highlighted item. New component — not part of stock shadcn/ui.
 */
function WeaponWheel({
  items,
  value: valueProp,
  defaultValue,
  onValueChange,
  label = "Weapon wheel",
  size = 320,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & {
  items: WeaponWheelItem[]
  value?: string
  defaultValue?: string
  onValueChange?: (id: string) => void
  label?: string
  size?: number
}) {
  const [inner, setInner] = React.useState(defaultValue ?? items[0]?.id)
  const value = valueProp ?? inner
  const [hover, setHover] = React.useState<string | null>(null)
  const refs = React.useRef<(HTMLButtonElement | null)[]>([])
  const n = items.length
  const shownId = hover ?? value
  const shown = items.find((i) => i.id === shownId)

  const select = (id: string) => {
    if (valueProp === undefined) setInner(id)
    onValueChange?.(id)
  }
  const move = (from: number, dir: 1 | -1) => {
    for (let k = 1; k <= n; k++) {
      const j = (from + dir * k + n) % n
      if (!items[j].disabled) {
        select(items[j].id)
        refs.current[j]?.focus()
        return
      }
    }
  }

  return (
    <div
      data-slot="weapon-wheel"
      role="radiogroup"
      aria-label={label}
      className={cn("relative select-none", className)}
      style={{ width: size, height: size }}
      onMouseLeave={() => setHover(null)}
      {...props}
    >
      <svg viewBox="0 0 200 200" className="absolute inset-0 size-full" aria-hidden>
        <circle cx="100" cy="100" r="99" className="fill-background/70 stroke-input" strokeWidth="1.5" />
        {items.map((it, i) => {
          const sel = it.id === value
          const hot = it.id === hover
          return (
            <path
              key={it.id}
              d={sector(i, n, 96, 46)}
              className={cn(
                "transition-[fill,stroke] duration-150",
                it.disabled ? "fill-muted/40 stroke-border" : sel ? "fill-primary/25 stroke-primary" : hot ? "fill-secondary/15 stroke-secondary" : "fill-card stroke-border"
              )}
              strokeWidth={sel ? 2 : 1}
              style={sel ? { filter: "drop-shadow(0 0 6px var(--primary))" } : undefined}
            />
          )
        })}
        <circle cx="100" cy="100" r="42" className="fill-card stroke-input" strokeWidth="1.5" />
      </svg>
      {items.map((it, i) => {
        const a = ((360 / n) * i - 90) * (Math.PI / 180)
        const r = 0.355 // fraction of size from centre
        const sel = it.id === value
        return (
          <button
            key={it.id}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role="radio"
            aria-checked={sel}
            aria-label={it.label}
            disabled={it.disabled}
            tabIndex={sel ? 0 : -1}
            onClick={() => select(it.id)}
            onMouseEnter={() => !it.disabled && setHover(it.id)}
            onFocus={() => setHover(it.id)}
            onBlur={() => setHover(null)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                e.preventDefault()
                move(i, 1)
              } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                e.preventDefault()
                move(i, -1)
              }
            }}
            className={cn(
              "absolute grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-35 [&_svg]:size-7",
              sel ? "text-primary drop-shadow-[0_0_6px_var(--primary)]" : "text-foreground"
            )}
            style={{ left: `${50 + r * 100 * Math.cos(a)}%`, top: `${50 + r * 100 * Math.sin(a)}%` }}
          >
            {it.icon ?? <span className="font-display text-lg">{it.label.slice(0, 2)}</span>}
          </button>
        )
      })}
      <div aria-live="polite" className="pointer-events-none absolute left-1/2 top-1/2 grid w-[38%] -translate-x-1/2 -translate-y-1/2 justify-items-center text-center leading-tight">
        <span className="line-clamp-2 font-display text-lg uppercase tracking-[0.04em]">{shown?.label}</span>
        {shown?.detail && <span className="mt-0.5 font-mono text-xs text-secondary">{shown.detail}</span>}
      </div>
    </div>
  )
}

export { WeaponWheel }
export type { WeaponWheelItem }
