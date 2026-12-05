"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

const fmt = (n: number, currency: string) =>
  `${n < 0 ? "-" : ""}${currency}${Math.abs(Math.round(n)).toLocaleString("en-US")}`

function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState(false)
  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(mq.matches)
    const on = () => setReduced(mq.matches)
    mq.addEventListener?.("change", on)
    return () => mq.removeEventListener?.("change", on)
  }, [])
  return reduced
}

/**
 * HUD cash display. When `value` changes it counts to the new amount and
 * flashes the difference (+ in accent, − in destructive) beside it.
 * New component — not part of stock shadcn/ui.
 */
function MoneyCounter({
  value,
  currency = "$",
  duration = 700,
  size = "default",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  value: number
  currency?: string
  /** Count-up length in ms. Ignored when the user prefers reduced motion. */
  duration?: number
  size?: "sm" | "default" | "lg"
}) {
  const reduced = usePrefersReducedMotion()
  const [shown, setShown] = React.useState(value)
  const [delta, setDelta] = React.useState<{ amount: number; key: number } | null>(null)
  const prev = React.useRef(value)

  React.useEffect(() => {
    const from = prev.current
    prev.current = value
    if (from === value) return
    setDelta({ amount: value - from, key: Date.now() })
    const hide = window.setTimeout(() => setDelta(null), 1600)
    if (reduced || duration <= 0) {
      setShown(value)
      return () => window.clearTimeout(hide)
    }
    let raf = 0
    const start = performance.now()
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setShown(from + (value - from) * eased)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(hide)
    }
  }, [value, duration, reduced])

  return (
    <div
      data-slot="money-counter"
      className={cn("inline-flex items-baseline gap-2 font-mono font-bold tabular-nums", className)}
      {...props}
    >
      <span
        className={cn(
          "text-foreground",
          size === "sm" && "text-sm",
          size === "default" && "text-xl",
          size === "lg" && "text-3xl"
        )}
        aria-live="polite"
        aria-atomic
      >
        {fmt(shown, currency)}
      </span>
      {delta && (
        <span
          key={delta.key}
          aria-hidden
          className={cn(
            "text-sm animate-in fade-in slide-in-from-bottom-1",
            delta.amount > 0 ? "text-accent" : "text-destructive"
          )}
        >
          {delta.amount > 0 ? "+" : "−"}
          {currency}
          {Math.abs(delta.amount).toLocaleString("en-US")}
        </span>
      )}
    </div>
  )
}

export { MoneyCounter }
