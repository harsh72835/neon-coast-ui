"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

const SUN_MASK =
  "linear-gradient(#000 0 50%,transparent 50% 55%,#000 55% 66%,transparent 66% 71%,#000 71% 80%,transparent 80% 86%,#000 86% 92%,transparent 92%)"

/**
 * A full-bleed loading screen: dusk art, a rotating tip, a progress bar and a spinner.
 * Covers its positioned parent (or use `fixed`). New component — not part of stock shadcn/ui.
 */
function LoadingScreen({
  title = "Loading",
  subtitle,
  progress,
  tips = [],
  tipInterval = 6000,
  fixed = false,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  title?: React.ReactNode
  subtitle?: React.ReactNode
  /** 0–100. Leave undefined for an endless bar. */
  progress?: number
  tips?: React.ReactNode[]
  /** ms between tips. */
  tipInterval?: number
  /** Cover the whole window instead of the parent. */
  fixed?: boolean
}) {
  const [tip, setTip] = React.useState(0)
  React.useEffect(() => {
    if (tips.length < 2) return
    const id = setInterval(() => setTip((t) => (t + 1) % tips.length), tipInterval)
    return () => clearInterval(id)
  }, [tips.length, tipInterval])
  const pct = progress === undefined ? undefined : Math.max(0, Math.min(100, progress))
  return (
    <div
      data-slot="loading-screen"
      role="status"
      aria-live="polite"
      aria-busy={pct === undefined || pct < 100}
      className={cn("isolate z-40 flex flex-col overflow-hidden bg-background text-foreground", fixed ? "fixed inset-0" : "absolute inset-0", className)}
      {...props}
    >
      <style href="nc-loading" precedence="default">{`@keyframes nc-indeterminate{0%{transform:translateX(-100%)}100%{transform:translateX(250%)}}`}</style>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-dusk opacity-50" />
        <div
          className="absolute bottom-[30%] left-1/2 aspect-[2/1] w-[min(70%,560px)] -translate-x-1/2 rounded-t-full bg-sunset opacity-80"
          style={{ maskImage: SUN_MASK, WebkitMaskImage: SUN_MASK }}
        />
        <div className="absolute inset-x-0 bottom-0 h-[34%] origin-bottom opacity-30 [background-image:linear-gradient(var(--primary)_1px,transparent_1px),linear-gradient(90deg,var(--primary)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_top,black,transparent)] [transform:perspective(380px)_rotateX(58deg)]" />
      </div>
      <div className="flex flex-1 flex-col items-start justify-end gap-2 p-[6%]">
        {children}
        <p className="font-display text-5xl uppercase leading-none tracking-[0.03em] [text-shadow:0_2px_20px_var(--background)] sm:text-6xl">{title}</p>
        {subtitle && <p className="text-sm text-muted-foreground [text-shadow:0_1px_10px_var(--background)]">{subtitle}</p>}
      </div>
      <div className="grid gap-3 bg-background/80 px-[6%] py-5 backdrop-blur">
        {tips.length > 0 && (
          <p className="min-h-10 max-w-2xl text-sm">
            <span className="mr-2 font-display text-base uppercase tracking-[0.1em] text-secondary">Tip</span>
            {tips[tip]}
          </p>
        )}
        <div className="flex items-center gap-4">
          <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-muted" aria-hidden>
            {pct === undefined ? (
              <span className="absolute inset-y-0 w-2/5 rounded-full bg-sunset motion-reduce:w-full motion-reduce:[animation:none]" style={{ animation: "nc-indeterminate 1.4s ease-in-out infinite" }} />
            ) : (
              <span className="absolute inset-y-0 left-0 rounded-full bg-sunset shadow-[0_0_10px_var(--sunset-pink)] transition-[width] duration-300" style={{ width: `${pct}%` }} />
            )}
          </div>
          <span className="w-12 text-right font-mono text-sm tabular-nums text-muted-foreground">{pct === undefined ? "" : `${Math.round(pct)}%`}</span>
          <span aria-hidden className="size-5 animate-spin rounded-full border-2 border-muted border-t-primary motion-reduce:animate-none" />
        </div>
        <span className="sr-only">{pct === undefined ? "Loading" : `Loading, ${Math.round(pct)} percent`}</span>
      </div>
    </div>
  )
}

export { LoadingScreen }
