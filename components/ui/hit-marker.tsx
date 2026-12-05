"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

const KEYFRAMES = `@keyframes nc-hit{0%{opacity:0;transform:scale(1.5) rotate(45deg)}15%{opacity:1;transform:scale(1) rotate(45deg)}100%{opacity:0;transform:scale(.9) rotate(45deg)}}@keyframes nc-vignette{0%{opacity:var(--nc-v)}100%{opacity:0}}`

/**
 * A crosshair hit confirmation. Change `hitKey` (e.g. a counter) to flash it again.
 * `kind="kill"` is red and larger. Decorative: announce hits in text if they matter.
 * New component — not part of stock shadcn/ui.
 */
function HitMarker({
  hitKey,
  kind = "hit",
  size = 40,
  crosshair = true,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  hitKey?: number | string
  kind?: "hit" | "kill"
  size?: number
  /** Show a small dot crosshair when idle. */
  crosshair?: boolean
}) {
  const kill = kind === "kill"
  return (
    <div data-slot="hit-marker" aria-hidden className={cn("pointer-events-none relative grid place-items-center", className)} style={{ width: size, height: size }} {...props}>
      <style href="nc-hit" precedence="default">
        {KEYFRAMES}
      </style>
      {crosshair && <span className="size-1.5 rounded-full bg-foreground/80 shadow-[0_0_4px_var(--background)]" />}
      {hitKey !== undefined && (
        <span
          key={hitKey}
          className="absolute inset-0 motion-reduce:[animation-duration:1ms]"
          style={{ animation: `nc-hit ${kill ? 520 : 320}ms ease-out forwards`, transform: "rotate(45deg)" }}
        >
          {[0, 90, 180, 270].map((r) => (
            <span
              key={r}
              className={cn("absolute left-1/2 top-0 w-[3px] -translate-x-1/2 rounded-full", kill ? "h-[34%] bg-destructive shadow-[0_0_8px_var(--destructive)]" : "h-[30%] bg-foreground shadow-[0_0_6px_var(--background)]")}
              style={{ transformOrigin: `50% ${size / 2}px`, transform: `translateX(-50%) rotate(${r}deg)` }}
            />
          ))}
        </span>
      )}
    </div>
  )
}

/**
 * A red edge vignette for taking damage. `intensity` 0–1 sets the steady level (low health);
 * changing `hitKey` adds a quick flash. Covers its positioned parent; never blocks clicks.
 */
function DamageVignette({
  intensity = 0,
  hitKey,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & { intensity?: number; hitKey?: number | string }) {
  const bg = "radial-gradient(ellipse at center, transparent 45%, color-mix(in oklab, var(--destructive) 55%, transparent) 100%)"
  return (
    <div data-slot="damage-vignette" aria-hidden className={cn("pointer-events-none absolute inset-0 z-10", className)} {...props}>
      <style href="nc-hit" precedence="default">
        {KEYFRAMES}
      </style>
      <div className="absolute inset-0 transition-opacity duration-500" style={{ background: bg, opacity: Math.max(0, Math.min(1, intensity)) }} />
      {hitKey !== undefined && (
        <div key={hitKey} className="absolute inset-0 motion-reduce:hidden" style={{ background: bg, ["--nc-v" as string]: 1, animation: "nc-vignette 600ms ease-out forwards" }} />
      )}
    </div>
  )
}

export { HitMarker, DamageVignette }
