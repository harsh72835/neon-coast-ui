"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Counts down to a date: launches, sales, events, timed missions.
 * Renders placeholders on the server and starts ticking after hydration.
 * New component — not part of stock shadcn/ui.
 */
function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000))
  return { days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60 }
}

function Countdown({
  to,
  onComplete,
  showDays = true,
  labels = { days: "Days", hours: "Hrs", minutes: "Min", seconds: "Sec" },
  size = "default",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  to: Date | string | number
  onComplete?: () => void
  showDays?: boolean
  labels?: { days: string; hours: string; minutes: string; seconds: string }
  size?: "default" | "sm"
}) {
  const target = React.useMemo(() => new Date(to).getTime(), [to])
  const [left, setLeft] = React.useState<number | null>(null)
  const done = React.useRef(false)
  const onCompleteRef = React.useRef(onComplete)
  onCompleteRef.current = onComplete

  React.useEffect(() => {
    done.current = false
    const tick = () => {
      const ms = target - Date.now()
      setLeft(ms)
      if (ms <= 0 && !done.current) {
        done.current = true
        onCompleteRef.current?.()
      }
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [target])

  const p = left === null ? null : parts(left)
  const units = (["days", "hours", "minutes", "seconds"] as const).filter((u) => showDays || u !== "days")
  const sm = size === "sm"
  const fmt = (u: (typeof units)[number]) => (p ? String(p[u]).padStart(2, "0") : "--")
  const spoken = p ? units.map((u) => `${p[u]} ${labels[u]}`).join(", ") : ""

  return (
    <div data-slot="countdown" role="timer" aria-label={spoken || undefined} className={cn("inline-flex items-start", sm ? "gap-1.5" : "gap-2.5", className)} {...props}>
      {units.map((u, i) => (
        <React.Fragment key={u}>
          {i > 0 && (
            <span aria-hidden className={cn("font-display text-primary", sm ? "pt-0.5 text-2xl" : "pt-2 text-4xl")}>
              :
            </span>
          )}
          <span aria-hidden className="grid justify-items-center gap-1.5">
            <span
              className={cn(
                "grid place-items-center rounded-lg border-2 border-input border-b-4 bg-card font-mono font-bold tabular-nums leading-none shadow-[inset_0_-2px_0_color-mix(in_oklab,var(--foreground)_6%,transparent)]",
                sm ? "h-10 min-w-10 px-1.5 text-lg" : "h-16 min-w-16 px-2.5 text-3xl",
                u === "seconds" && "border-primary text-primary"
              )}
            >
              {fmt(u)}
            </span>
            <span className="font-display text-xs uppercase tracking-[0.12em] text-muted-foreground">{labels[u]}</span>
          </span>
        </React.Fragment>
      ))}
    </div>
  )
}

export { Countdown }
