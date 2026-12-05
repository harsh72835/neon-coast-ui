import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * An in-game phone: a tall rounded frame with a status bar, a title and a body.
 * Compose it with PhoneAppGrid (home screen) or PhoneMessage bubbles (a chat).
 * New component — not part of stock shadcn/ui.
 */
function PhonePanel({
  time = "21:47",
  title,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  time?: string
  title?: React.ReactNode
}) {
  return (
    <section
      data-slot="phone-panel"
      className={cn(
        "flex w-72 flex-col overflow-hidden rounded-[2rem] border-4 border-card bg-background text-foreground shadow-[0_0_0_1px_var(--input),0_18px_40px_-12px_var(--sunset-violet)]",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between px-5 pt-3 font-mono text-xs font-bold text-muted-foreground">
        <span>{time}</span>
        <span aria-hidden className="h-1.5 w-14 rounded-full bg-card" />
        <span aria-hidden className="flex items-end gap-0.5">
          <span className="h-1.5 w-1 rounded-sm bg-muted-foreground" />
          <span className="h-2 w-1 rounded-sm bg-muted-foreground" />
          <span className="h-2.5 w-1 rounded-sm bg-muted-foreground" />
        </span>
      </div>
      {title && (
        <h2 className="px-5 pt-3 font-display text-2xl uppercase leading-none tracking-[0.04em]">
          {title}
        </h2>
      )}
      <div className="flex flex-1 flex-col gap-3 p-4">{children}</div>
      <div aria-hidden className="mx-auto mb-2 h-1 w-24 rounded-full bg-muted-foreground/60" />
    </section>
  )
}

type PhoneApp = {
  label: string
  icon: React.ReactNode
  /** Tile fill. */
  tone?: "primary" | "secondary" | "accent" | "sunset" | "muted"
  onSelect?: () => void
  /** Small count bubble, e.g. unread messages. */
  badge?: number
}

const tileTone: Record<NonNullable<PhoneApp["tone"]>, string> = {
  primary: "bg-primary text-primary-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  accent: "bg-accent text-accent-foreground",
  sunset: "bg-sunset text-on-sunset",
  muted: "bg-muted text-foreground",
}

function PhoneAppGrid({
  apps,
  className,
  ...props
}: React.ComponentProps<"ul"> & { apps: PhoneApp[] }) {
  return (
    <ul
      data-slot="phone-app-grid"
      className={cn("grid grid-cols-3 gap-x-3 gap-y-4", className)}
      {...props}
    >
      {apps.map((app) => (
        <li key={app.label}>
          <button
            type="button"
            onClick={app.onSelect}
            className="group flex w-full flex-col items-center gap-1.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span
              className={cn(
                "relative grid size-14 place-items-center rounded-2xl transition-transform group-hover:-translate-y-0.5 group-active:translate-y-0 [&_svg]:size-6",
                tileTone[app.tone ?? "muted"]
              )}
            >
              {app.icon}
              {!!app.badge && (
                <span className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-destructive px-1 font-mono text-[11px] font-bold leading-5 text-destructive-foreground">
                  {app.badge}
                </span>
              )}
            </span>
            <span className="text-xs text-foreground">{app.label}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}

function PhoneMessage({
  from = "them",
  sender,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  from?: "me" | "them"
  /** Shown above incoming messages. */
  sender?: string
}) {
  const mine = from === "me"
  return (
    <div
      data-slot="phone-message"
      className={cn("flex max-w-[85%] flex-col gap-1", mine ? "self-end items-end" : "self-start", className)}
      {...props}
    >
      {sender && !mine && (
        <span className="px-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-secondary">
          {sender}
        </span>
      )}
      <div
        className={cn(
          "rounded-2xl px-3 py-2 text-sm leading-snug",
          mine
            ? "rounded-br-sm bg-primary text-primary-foreground"
            : "rounded-bl-sm bg-card text-card-foreground ring-1 ring-border"
        )}
      >
        {children}
      </div>
    </div>
  )
}

export { PhonePanel, PhoneAppGrid, PhoneMessage, type PhoneApp }
