import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Progress through a multi-step flow (checkout, onboarding, setup).
 * Controlled: pass `current`. Optional `onStepClick` makes finished steps clickable.
 * New component — not part of stock shadcn/ui.
 */
type StepperStep = { title: React.ReactNode; description?: React.ReactNode }

function Stepper({
  steps,
  current,
  orientation = "horizontal",
  onStepClick,
  className,
  ...props
}: Omit<React.ComponentProps<"ol">, "children"> & {
  steps: StepperStep[]
  /** Index of the active step. Steps before it are done. Use steps.length when all are finished. */
  current: number
  orientation?: "horizontal" | "vertical"
  onStepClick?: (index: number) => void
}) {
  const vertical = orientation === "vertical"
  return (
    <ol
      data-slot="stepper"
      data-orientation={orientation}
      className={cn("flex w-full", vertical ? "flex-col" : "items-start", className)}
      {...props}
    >
      {steps.map((s, i) => {
        const state = i < current ? "done" : i === current ? "current" : "upcoming"
        const last = i === steps.length - 1
        const clickable = !!onStepClick && state === "done"
        const Marker = clickable ? "button" : "span"
        return (
          <li
            key={i}
            data-state={state}
            aria-current={state === "current" ? "step" : undefined}
            className={cn("relative flex", vertical ? "gap-4 pb-8 last:pb-0" : "flex-1 flex-col items-center gap-3 text-center", last && !vertical && "flex-none sm:flex-1")}
          >
            {!last && (
              <span
                aria-hidden
                className={cn(
                  "absolute rounded-full",
                  vertical ? "left-[19px] top-11 bottom-1 w-0.5" : "left-[calc(50%+26px)] right-[calc(-50%+26px)] top-[19px] h-0.5",
                  i < current ? "bg-sunset" : "bg-border"
                )}
              />
            )}
            <Marker
              {...(clickable ? { type: "button" as const, onClick: () => onStepClick!(i), "aria-label": `Go back to step ${i + 1}` } : {})}
              className={cn(
                "relative z-[1] grid size-10 shrink-0 place-items-center rounded-full border-2 font-display text-lg outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-ring",
                state === "done" && "border-secondary bg-secondary text-[#04201d]",
                state === "current" && "border-primary bg-background text-primary shadow-[0_0_16px_color-mix(in_oklab,var(--primary)_55%,transparent)]",
                state === "upcoming" && "border-input bg-background text-muted-foreground",
                clickable && "cursor-pointer hover:shadow-glow-secondary"
              )}
            >
              {state === "done" ? (
                <svg viewBox="0 0 24 24" aria-hidden className="size-5" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              ) : (
                i + 1
              )}
            </Marker>
            <span className={cn("grid gap-0.5", vertical ? "pt-1.5" : "px-2")}>
              <span className={cn("font-display text-lg uppercase leading-tight tracking-[0.05em]", state === "upcoming" ? "text-muted-foreground" : "text-foreground")}>
                {s.title}
                <span className="sr-only">{state === "done" ? " (completed)" : state === "current" ? " (current)" : ""}</span>
              </span>
              {s.description && <span className="text-xs text-muted-foreground">{s.description}</span>}
            </span>
          </li>
        )
      })}
    </ol>
  )
}

export { Stepper }
export type { StepperStep }
