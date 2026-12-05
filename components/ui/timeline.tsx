import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * A vertical list of events on a line: changelogs, order tracking, mission logs.
 * New component — not part of stock shadcn/ui.
 */
function Timeline({ className, ...props }: React.ComponentProps<"ol">) {
  return <ol data-slot="timeline" className={cn("relative grid gap-8 border-l-2 border-border pl-7 ml-3", className)} {...props} />
}

type TimelineStatus = "done" | "current" | "upcoming"

function TimelineItem({
  status = "done",
  className,
  children,
  ...props
}: React.ComponentProps<"li"> & { status?: TimelineStatus }) {
  return (
    <li
      data-slot="timeline-item"
      data-status={status}
      aria-current={status === "current" ? "step" : undefined}
      className={cn("relative grid gap-1", status === "upcoming" && "opacity-70", className)}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          "absolute top-1 -left-[calc(1.75rem+9px)] size-4 rotate-45 rounded-[3px] border-2",
          status === "done" && "border-secondary bg-secondary",
          status === "current" && "border-primary bg-primary shadow-[0_0_0_4px_color-mix(in_oklab,var(--primary)_25%,transparent),0_0_16px_var(--primary)]",
          status === "upcoming" && "border-input bg-background"
        )}
      />
      {children}
    </li>
  )
}

function TimelineTime({ className, ...props }: React.ComponentProps<"time">) {
  return <time data-slot="timeline-time" className={cn("font-mono text-xs uppercase tracking-wide text-secondary", className)} {...props} />
}

function TimelineTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return <h3 data-slot="timeline-title" className={cn("font-display text-xl uppercase leading-tight tracking-[0.04em]", className)} {...props} />
}

function TimelineDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="timeline-description" className={cn("text-sm leading-6 text-muted-foreground", className)} {...props} />
}

export { Timeline, TimelineItem, TimelineTime, TimelineTitle, TimelineDescription }
export type { TimelineStatus }
