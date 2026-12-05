import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * A job / quest / task card: status, title, who gave it, reward, difficulty and objectives.
 * New component — not part of stock shadcn/ui.
 */
const missionCardVariants = cva("relative flex flex-col gap-4 overflow-hidden rounded-xl border-2 bg-card p-5 text-card-foreground", {
  variants: {
    status: {
      available: "border-border",
      active: "border-primary shadow-[0_0_0_1px_var(--primary),0_0_24px_color-mix(in_oklab,var(--primary)_35%,transparent)]",
      completed: "border-health/60",
      failed: "border-destructive/60 opacity-80",
    },
  },
  defaultVariants: { status: "available" },
})

const STATUS_LABEL = { available: "Available", active: "In progress", completed: "Completed", failed: "Failed" } as const
const STATUS_CLS = {
  available: "bg-muted text-muted-foreground",
  active: "bg-primary text-primary-foreground",
  completed: "bg-health text-[#04200f]",
  failed: "bg-destructive text-white",
} as const

function MissionCard({
  status = "available",
  className,
  children,
  ...props
}: React.ComponentProps<"article"> & VariantProps<typeof missionCardVariants>) {
  const s = status ?? "available"
  return (
    <article data-slot="mission-card" data-status={s} className={cn(missionCardVariants({ status: s }), className)} {...props}>
      <span className={cn("w-fit -skew-x-12 rounded-sm px-2 py-0.5 font-display text-sm uppercase tracking-[0.12em]", STATUS_CLS[s])}>
        <span className="inline-block skew-x-12">{STATUS_LABEL[s]}</span>
      </span>
      {children}
    </article>
  )
}

function MissionCardHeader({ className, ...props }: React.ComponentProps<"header">) {
  return <header data-slot="mission-card-header" className={cn("grid gap-1", className)} {...props} />
}

function MissionCardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return <h3 data-slot="mission-card-title" className={cn("font-display text-3xl uppercase leading-none tracking-[0.03em]", className)} {...props} />
}

function MissionCardMeta({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="mission-card-meta" className={cn("text-sm text-muted-foreground [&_strong]:font-semibold [&_strong]:text-secondary", className)} {...props} />
}

function MissionCardStats({
  reward,
  difficulty,
  maxDifficulty = 5,
  time,
  className,
  ...props
}: Omit<React.ComponentProps<"dl">, "children"> & { reward?: React.ReactNode; difficulty?: number; maxDifficulty?: number; time?: React.ReactNode }) {
  return (
    <dl data-slot="mission-card-stats" className={cn("grid grid-cols-3 gap-2 rounded-lg bg-muted/60 p-3", className)} {...props}>
      {reward !== undefined && (
        <div className="grid gap-0.5">
          <dt className="font-display text-xs uppercase tracking-[0.12em] text-muted-foreground">Reward</dt>
          <dd className="font-mono text-lg font-bold text-health">{reward}</dd>
        </div>
      )}
      {difficulty !== undefined && (
        <div className="grid gap-0.5">
          <dt className="font-display text-xs uppercase tracking-[0.12em] text-muted-foreground">Difficulty</dt>
          <dd className="flex items-center gap-0.5 pt-1" aria-label={`${difficulty} of ${maxDifficulty}`}>
            {Array.from({ length: maxDifficulty }, (_, i) => (
              <span key={i} aria-hidden className={cn("h-3 w-2 -skew-x-12 rounded-[1px]", i < difficulty ? "bg-accent" : "bg-input/60")} />
            ))}
          </dd>
        </div>
      )}
      {time !== undefined && (
        <div className="grid gap-0.5">
          <dt className="font-display text-xs uppercase tracking-[0.12em] text-muted-foreground">Time</dt>
          <dd className="font-mono text-lg font-bold">{time}</dd>
        </div>
      )}
    </dl>
  )
}

function MissionCardObjectives({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="mission-card-objectives" aria-label="Objectives" className={cn("grid gap-2 text-sm", className)} {...props} />
}

function MissionCardObjective({
  done = false,
  optional = false,
  className,
  children,
  ...props
}: React.ComponentProps<"li"> & { done?: boolean; optional?: boolean }) {
  return (
    <li data-slot="mission-card-objective" data-done={done} className={cn("flex items-start gap-2.5", done && "text-muted-foreground", className)} {...props}>
      <span
        aria-hidden
        className={cn("mt-0.5 grid size-4 shrink-0 rotate-45 place-items-center rounded-[3px] border-2", done ? "border-secondary bg-secondary" : "border-input")}
      >
        {done && (
          <svg viewBox="0 0 24 24" className="size-3 -rotate-45 text-background" fill="none" stroke="currentColor" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        )}
      </span>
      <span className={cn(done && "line-through decoration-muted-foreground/60")}>
        {children}
        {optional && <span className="ml-1.5 font-mono text-[10px] uppercase text-accent">Optional</span>}
        <span className="sr-only">{done ? " (done)" : " (to do)"}</span>
      </span>
    </li>
  )
}

function MissionCardFooter({ className, ...props }: React.ComponentProps<"footer">) {
  return <footer data-slot="mission-card-footer" className={cn("mt-auto flex flex-wrap items-center gap-2 pt-1", className)} {...props} />
}

export { MissionCard, MissionCardHeader, MissionCardTitle, MissionCardMeta, MissionCardStats, MissionCardObjectives, MissionCardObjective, MissionCardFooter, missionCardVariants }
