"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

type PauseMenuItem = {
  label: string
  /** Short hint on the right, e.g. a key or a value ("On", "Esc"). */
  hint?: string
  onSelect?: () => void
  destructive?: boolean
  disabled?: boolean
}

/**
 * A pause screen built on the themed Dialog: big title, a vertical list of
 * options navigable with ↑/↓ (and Tab), the focused one lit in pink.
 * New component — not part of stock shadcn/ui.
 */
function PauseMenu({
  open,
  defaultOpen,
  onOpenChange,
  title = "Paused",
  description,
  items,
  className,
}: {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  title?: React.ReactNode
  description?: React.ReactNode
  items: PauseMenuItem[]
  className?: string
}) {
  const listRef = React.useRef<HTMLUListElement>(null)

  const onKeyDown = (e: React.KeyboardEvent<HTMLUListElement>) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "Home" && e.key !== "End") return
    const buttons = Array.from(
      listRef.current?.querySelectorAll<HTMLButtonElement>("button:not(:disabled)") ?? []
    )
    if (!buttons.length) return
    e.preventDefault()
    const i = buttons.indexOf(document.activeElement as HTMLButtonElement)
    const next =
      e.key === "Home" ? 0
      : e.key === "End" ? buttons.length - 1
      : e.key === "ArrowDown" ? (i + 1) % buttons.length
      : (i - 1 + buttons.length) % buttons.length
    buttons[next].focus()
  }

  return (
    <Dialog open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} className={cn("gap-6 sm:max-w-sm", className)}>
        <DialogHeader className="text-left">
          <DialogTitle className="text-5xl">{title}</DialogTitle>
          {description ? (
            <DialogDescription>{description}</DialogDescription>
          ) : (
            <DialogDescription className="sr-only">Pause menu</DialogDescription>
          )}
        </DialogHeader>
        <ul ref={listRef} role="menu" onKeyDown={onKeyDown} className="flex flex-col gap-1">
          {items.map((item) => (
            <li key={item.label} role="none">
              <button
                type="button"
                role="menuitem"
                disabled={item.disabled}
                onClick={item.onSelect}
                className={cn(
                  "group flex w-full items-center justify-between rounded-md border-l-4 border-transparent px-3 py-2 text-left font-display text-2xl uppercase leading-none tracking-[0.05em] outline-none transition-colors",
                  "hover:border-primary hover:bg-muted focus-visible:border-primary focus-visible:bg-muted focus-visible:text-primary",
                  "disabled:pointer-events-none disabled:opacity-40",
                  item.destructive ? "text-destructive" : "text-foreground"
                )}
              >
                <span>{item.label}</span>
                {item.hint && (
                  <span className="font-mono text-xs font-bold normal-case tracking-normal text-muted-foreground">
                    {item.hint}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  )
}

export { PauseMenu, type PauseMenuItem }
