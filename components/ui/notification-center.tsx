"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

type NotificationItem = {
  id: string
  title: React.ReactNode
  description?: React.ReactNode
  /** Already formatted, e.g. "2m ago". */
  time?: string
  read?: boolean
  icon?: React.ReactNode
  tone?: "default" | "success" | "warning" | "danger"
}

/**
 * A bell button with an unread count that opens a list of notifications.
 * You own the data: pass `items` and handle `onMarkAllRead` / `onItemClick`.
 * New component — not part of stock shadcn/ui.
 */
function NotificationCenter({
  items,
  onMarkAllRead,
  onItemClick,
  title = "Notifications",
  emptyText = "You’re all caught up.",
  footer,
  align = "end",
  className,
}: {
  items: NotificationItem[]
  onMarkAllRead?: () => void
  onItemClick?: (item: NotificationItem) => void
  title?: string
  emptyText?: React.ReactNode
  footer?: React.ReactNode
  align?: "start" | "center" | "end"
  className?: string
}) {
  const unread = items.filter((i) => !i.read).length
  const dot = { default: "bg-primary", success: "bg-health", warning: "bg-accent", danger: "bg-destructive" }
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className={cn("relative", className)} aria-label={unread ? `${title}, ${unread} unread` : title}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0" />
          </svg>
          {unread > 0 && (
            <span aria-hidden className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full border-2 border-background bg-primary px-1 font-mono text-[10px] font-bold leading-none text-primary-foreground shadow-[0_0_10px_var(--primary)]">
              {unread > 99 ? "99+" : unread}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent align={align} className="w-[min(92vw,380px)] p-0">
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
          <p className="font-display text-xl uppercase leading-none tracking-[0.06em]">
            {title}
            {unread > 0 && <span className="ml-2 font-mono text-xs text-primary">{unread} new</span>}
          </p>
          {onMarkAllRead && unread > 0 && (
            <button type="button" onClick={onMarkAllRead} className="rounded text-xs font-semibold text-secondary outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring">
              Mark all read
            </button>
          )}
        </div>
        {items.length === 0 ? (
          <p className="px-4 py-10 text-center text-sm text-muted-foreground">{emptyText}</p>
        ) : (
          <ul className="max-h-[22rem] overflow-y-auto py-1">
            {items.map((n) => {
              const body = (
                <>
                  <span aria-hidden className="relative mt-0.5 grid size-9 shrink-0 place-items-center rounded-md bg-muted text-foreground [&_svg]:size-4">
                    {n.icon ?? <span className={cn("size-2.5 rounded-full", dot[n.tone ?? "default"])} />}
                  </span>
                  <span className="grid min-w-0 flex-1 gap-0.5 text-left">
                    <span className={cn("text-sm", n.read ? "text-muted-foreground" : "font-semibold text-foreground")}>{n.title}</span>
                    {n.description && <span className="text-xs leading-5 text-muted-foreground">{n.description}</span>}
                    {n.time && <span className="font-mono text-[11px] text-secondary">{n.time}</span>}
                  </span>
                  {!n.read && (
                    <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary shadow-[0_0_8px_var(--primary)]">
                      <span className="sr-only">Unread</span>
                    </span>
                  )}
                </>
              )
              const cls = cn("flex w-full items-start gap-3 px-4 py-3", !n.read && "bg-primary/[0.06]")
              return (
                <li key={n.id} className="border-b border-border/60 last:border-0">
                  {onItemClick ? (
                    <button type="button" onClick={() => onItemClick(n)} className={cn(cls, "outline-none hover:bg-muted focus-visible:bg-muted")}>
                      {body}
                    </button>
                  ) : (
                    <div className={cls}>{body}</div>
                  )}
                </li>
              )
            })}
          </ul>
        )}
        {footer && <div className="border-t border-border p-2">{footer}</div>}
      </PopoverContent>
    </Popover>
  )
}

export { NotificationCenter }
export type { NotificationItem }
