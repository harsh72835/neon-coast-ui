"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

const STAR = "M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"

/**
 * Star rating input. Works as a radio group: click, or use the arrow keys.
 * Set `readOnly` to only display a score. New component — not part of stock shadcn/ui.
 */
function Rating({
  value: valueProp,
  defaultValue = 0,
  onValueChange,
  max = 5,
  readOnly = false,
  disabled = false,
  size = "default",
  label = "Rating",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  max?: number
  readOnly?: boolean
  disabled?: boolean
  size?: "sm" | "default" | "lg"
  label?: string
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const value = valueProp ?? inner
  const [hover, setHover] = React.useState<number | null>(null)
  const refs = React.useRef<(HTMLButtonElement | null)[]>([])
  const shown = hover ?? value
  const star = size === "sm" ? "size-4" : size === "lg" ? "size-8" : "size-6"

  const set = (v: number) => {
    if (readOnly || disabled) return
    if (valueProp === undefined) setInner(v)
    onValueChange?.(v)
  }

  if (readOnly) {
    return (
      <div data-slot="rating" role="img" aria-label={`${label}: ${value} out of ${max}`} className={cn("inline-flex gap-0.5", className)} {...props}>
        {Array.from({ length: max }, (_, i) => (
          <svg key={i} viewBox="0 0 24 24" aria-hidden className={cn(star, i < Math.round(value) ? "fill-sunset-gold drop-shadow-[0_0_5px_var(--sunset-gold)]" : "fill-muted")}>
            <path d={STAR} />
          </svg>
        ))}
      </div>
    )
  }

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let next = i
    if (e.key === "ArrowRight" || e.key === "ArrowUp") next = Math.min(max - 1, i + 1)
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") next = Math.max(0, i - 1)
    else if (e.key === "Home") next = 0
    else if (e.key === "End") next = max - 1
    else return
    e.preventDefault()
    set(next + 1)
    refs.current[next]?.focus()
  }

  return (
    <div
      data-slot="rating"
      role="radiogroup"
      aria-label={label}
      aria-disabled={disabled || undefined}
      onMouseLeave={() => setHover(null)}
      className={cn("inline-flex gap-0.5", disabled && "pointer-events-none opacity-50", className)}
      {...props}
    >
      {Array.from({ length: max }, (_, i) => {
        const on = i < shown
        const checked = value === i + 1
        return (
          <button
            key={i}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            aria-label={`${i + 1} star${i ? "s" : ""}`}
            tabIndex={checked || (value === 0 && i === 0) ? 0 : -1}
            disabled={disabled}
            onClick={() => set(value === i + 1 ? 0 : i + 1)}
            onMouseEnter={() => setHover(i + 1)}
            onKeyDown={(e) => onKey(e, i)}
            className="rounded-sm p-0.5 outline-none transition-transform hover:scale-110 focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden
              strokeWidth={1.5}
              strokeLinejoin="round"
              className={cn(star, "transition-colors", on ? "fill-sunset-gold stroke-sunset-gold drop-shadow-[0_0_6px_var(--sunset-gold)]" : "fill-transparent stroke-input")}
            >
              <path d={STAR} />
            </svg>
          </button>
        )
      })}
    </div>
  )
}

export { Rating }
